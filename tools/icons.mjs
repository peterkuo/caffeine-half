// Generate calm roasted-espresso app icons featuring a minimal cup + half-life decay curve.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function u32(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([u32(data.length), input, u32(crc32(input))]);
}

function mix(a, b, t) {
  const k = Math.max(0, Math.min(1, t));
  const ar = (a >> 16) & 255, ag = (a >> 8) & 255, ab = a & 255;
  const br = (b >> 16) & 255, bg = (b >> 8) & 255, bb = b & 255;
  const r = Math.round(ar + (br - ar) * k);
  const g = Math.round(ag + (bg - ag) * k);
  const bl = Math.round(ab + (bb - ab) * k);
  return (r << 16) | (g << 8) | bl;
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1;
  const len2 = dx * dx + dy * dy;
  const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / len2));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function sampleColor(u, v) {
  const bg = 0x7a4424;      // Roasted espresso badge
  const bgDark = 0x62341a;  // Subtle warm depth
  const cream = 0xf6f2eb;   // Warm oat paper stroke
  const sage = 0x95d5b2;    // Calm safe-sleep line dot

  let col = mix(bg, bgDark, v * 0.65);

  // Subtle horizontal dashed threshold line at v = 0.68
  if (Math.abs(v - 0.68) < 0.011 && u >= 0.16 && u <= 0.84) {
    const dash = Math.floor((u - 0.16) / 0.068) % 2 === 0;
    if (dash) col = mix(col, cream, 0.28);
  }

  // Soft filled glow under half-life decay curve
  const curveY = t => 0.23 + 0.56 * (1 - Math.pow(0.5, t * 3.1));
  if (u >= 0.18 && u <= 0.82) {
    const t = (u - 0.18) / 0.64;
    const cy = curveY(t);
    if (v > cy && v < 0.80) {
      const fade = Math.max(0, 1 - (v - cy) / 0.42);
      col = mix(col, cream, 0.14 * fade);
    }
  }

  // Crisp exponential decay curve stroke (anti-aliased)
  const steps = 40;
  let minD = 9;
  for (let i = 0; i < steps; i++) {
    const t0 = i / steps, t1 = (i + 1) / steps;
    const d = distToSegment(
      u, v,
      0.18 + t0 * 0.64, curveY(t0),
      0.18 + t1 * 0.64, curveY(t1)
    );
    if (d < minD) minD = d;
  }
  if (minD < 0.042) {
    col = mix(col, cream, (0.042 - minD) / 0.014);
  }

  // Vertical rising intake stem at u = 0.18
  const stemD = distToSegment(u, v, 0.18, 0.79, 0.18, 0.23);
  if (stemD < 0.036) {
    col = mix(col, cream, (0.036 - stemD) / 0.014);
  }

  // Peak dot at (0.18, 0.23)
  const peakD = Math.hypot(u - 0.18, v - 0.23);
  if (peakD < 0.058) col = mix(col, cream, (0.058 - peakD) / 0.016);

  // Safe-sleep crossing point where curveY(t) == 0.68 -> t = log2(0.56 / 0.11)/3.1 ~= 0.757
  const crossT = -Math.log2(1 - (0.68 - 0.23) / 0.56) / 3.1;
  const crossU = 0.18 + crossT * 0.64;
  const crossD = Math.hypot(u - crossU, v - 0.68);
  if (crossD < 0.068) col = mix(col, cream, (0.068 - crossD) / 0.016);
  if (crossD < 0.042) col = mix(col, sage, (0.042 - crossD) / 0.014);

  return col;
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  for (let y = 0; y < n; y++) {
    const v = (y + 0.5) / n;
    for (let x = 0; x < n; x++) {
      const u = (x + 0.5) / n;
      data.writeUIntBE(sampleColor(u, v), y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([u32(n), u32(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
console.log('Generated icons/app-180.png, app-192.png, app-512.png');
