'use strict';

const el = id => document.getElementById(id);
const LANG_KEY = 'caffeine-half.language';
const DATA_KEY = 'caffeine-half.data.v1';
const SCHEMA_VERSION = 1;
const DAY_MS = 86_400_000;
const HOUR_MS = 3_600_000;
const MIN_MS = 60_000;

const DEFAULT_PREFS = Object.freeze({
  halfLifeHours: 5,
  sleepThresholdMg: 50,
  dailyLimitMg: 400
});

const DRINK_PRESETS = Object.freeze([
  { id: 'americano', mg: 150, icon: 'cup' },
  { id: 'latte', mg: 75, icon: 'latte' },
  { id: 'espresso', mg: 63, icon: 'shot' },
  { id: 'coldbrew', mg: 200, icon: 'iced' },
  { id: 'tea', mg: 45, icon: 'tea' },
  { id: 'matcha', mg: 70, icon: 'bowl' },
  { id: 'cola', mg: 35, icon: 'can' },
  { id: 'energy', mg: 110, icon: 'bolt' }
]);

const ICONS = Object.freeze({
  cup: '<path d="M5 7h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V7Z"/><path d="M16 9h2.2a2.3 2.3 0 0 1 0 4.6H16"/><path d="M4 20h13"/>',
  latte: '<path d="M6 8h12l-1 10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2L6 8Z"/><path d="M6 8c1.5-2.5 4.5-2.5 6 0 1.5-2.5 4.5-2.5 6 0"/>',
  shot: '<path d="M7 9h8v5a4 4 0 0 1-8 0V9Z"/><path d="M15 10.5h1.5a1.5 1.5 0 0 1 0 3H15"/><path d="M6 19h10"/>',
  iced: '<path d="M7 6h10l-1.3 13a2 2 0 0 1-2 1.8h-3.4a2 2 0 0 1-2-1.8L7 6Z"/><path d="M12 6 14.5 2.5"/><path d="M8 11h8"/>',
  tea: '<path d="M6 8h12v5a6 6 0 0 1-12 0V8Z"/><path d="M12 8V4"/><path d="M10 4h4"/>',
  bowl: '<path d="M4 11h16a8 8 0 0 1-16 0Z"/><path d="M8 20h8"/>',
  can: '<rect x="7" y="4" width="10" height="16" rx="2"/><path d="M7 9h10M7 15h10"/>',
  bolt: '<path d="M13 2 5 13h6l-1 9 9-12h-6l0-8Z"/>',
  edit: '<path d="M4 20h4l10-10-4-4L4 16v4Z"/><path d="m12.5 7.5 4 4"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13"/>'
});

const UI_TEXT = Object.freeze({
  en: {
    appTitle: 'Caffeine Half-Life',
    activeNow: 'In your body now',
    sampleTag: 'Sample data',
    clearSamples: 'Start fresh',
    todayTotal: "Today's intake",
    curveTitle: 'Half-life curve',
    legCurve: 'Residual',
    legThresh: '{mg} mg sleep line',
    legSafe: 'Safe sleep',
    legIntake: 'Intake',
    quickAdd: 'Quick add',
    tapLogsNow: 'Tap to log now',
    customDrink: 'Custom drink',
    labelName: 'Drink name',
    labelMg: 'mg',
    labelDay: 'Day',
    labelTime: 'Time',
    today: 'Today',
    yesterday: 'Yesterday',
    tomorrow: 'Tomorrow',
    now: 'Now',
    cancel: 'Cancel',
    save: 'Save',
    logDrink: 'Log drink',
    intakeLog: 'Intake log',
    emptyHint: 'No drinks logged yet. Tap a preset above or load a sample day.',
    loadSample: 'Load sample day',
    exportJson: 'Backup JSON',
    importJson: 'Restore',
    clearAll: 'Clear all',
    confirmClear: 'Confirm clear?',
    editTitle: 'Edit entry',
    shareStatus: "Share today's status",
    prefsTitle: 'Preferences',
    prefHalfLife: 'Half-life (hours)',
    hlFast: 'Fast 3.5 h',
    hlAvg: 'Average 5 h',
    hlSlow: 'Slow 7 h',
    prefThreshold: 'Sleep threshold',
    prefLimit: 'Daily reference limit',
    resetPrefs: 'Reset defaults',
    howTitle: 'How it works',
    howFormula: 'Each drink decays with first-order kinetics: C(t) = dose × 0.5^((t − t₀) / half-life). The default 5-hour half-life reflects the average healthy adult.',
    howPrivacy: 'All entries stay strictly in your browser storage. No account, no server upload, and offline single-file HTML ready. Export JSON regularly to back up.',
    howBetaLang: 'Beta UI is currently full English and Traditional Chinese. Other languages use English product copy while help controls follow your selection.',
    disclaimer: 'Educational estimate only — not medical advice. Caffeine sensitivity and metabolism vary widely by person, sleep debt, medications, and pregnancy.',
    installNow: 'Install app',
    otherApps: 'More apps by TaiOne ↗',
    undo: 'Undo',
    safeNow: 'Below {mg} mg — safe to sleep now',
    safeAt: 'Below {mg} mg at {time} (in {dur})',
    safeBeyond: 'Still above {mg} mg after 72h',
    halfLifeMeta: 'Half-life: {h} h',
    peakMeta: 'Scheduled later: {mg} mg',
    peakNone: 'Today peak: {mg} mg',
    leftNow: '{mg} mg left',
    scheduledTag: 'Scheduled',
    ariaEdit: 'Edit',
    ariaDelete: 'Delete',
    defaultDrink: 'Custom drink',
    addedToast: 'Added {name} ({mg} mg)',
    removedToast: 'Removed {name} ({mg} mg)',
    clearedToast: 'Cleared {n} entries',
    samplesCleared: 'Sample data cleared',
    samplesLoaded: 'Loaded 3 sample drinks',
    updatedToast: 'Entry updated',
    prefsResetToast: 'Preferences reset to defaults',
    backupDone: 'JSON backup downloaded',
    importDone: 'Restored {n} entries',
    importFail: 'Could not read backup file. Please choose a valid Caffeine Half-Life JSON file.',
    storageCorrupt: 'Saved data looked corrupted and was reset safely.',
    storageFull: 'Could not save to browser storage.',
    shareCopied: 'Summary copied to clipboard',
    shareSummary: 'Caffeine Half-Life · Now ~{now} mg · {sleep} (Today: {today}/{limit} mg, T½ {hl} h)',
    errorMsg: 'An unexpected error occurred.',
    reloadBtn: 'Recover',
    curveAria: 'Caffeine decay curve showing {now} mg now and sleep threshold at {mg} mg.',
    drinks: {
      americano: 'Americano',
      latte: 'Latte',
      espresso: 'Espresso',
      coldbrew: 'Cold Brew',
      tea: 'Tea',
      matcha: 'Matcha',
      cola: 'Cola',
      energy: 'Energy Drink'
    }
  },
  'zh-TW': {
    appTitle: '咖啡因半衰期代謝儀',
    activeNow: '目前體內殘留',
    sampleTag: '範例資料',
    clearSamples: '從空白開始',
    todayTotal: '今日總攝取',
    curveTitle: '半衰期代謝曲線',
    legCurve: '體內殘留',
    legThresh: '{mg} mg 入睡線',
    legSafe: '安心入睡點',
    legIntake: '攝取時間',
    quickAdd: '一鍵速記',
    tapLogsNow: '點擊即刻記錄',
    customDrink: '自訂飲品',
    labelName: '飲品名稱',
    labelMg: '毫克',
    labelDay: '日期',
    labelTime: '時間',
    today: '今天',
    yesterday: '昨天',
    tomorrow: '明天',
    now: '現在',
    cancel: '取消',
    save: '儲存',
    logDrink: '記錄飲品',
    intakeLog: '攝取紀錄',
    emptyHint: '目前沒有紀錄。點擊上方飲品速記，或載入範例體驗曲線。',
    loadSample: '載入範例紀錄',
    exportJson: '備份 JSON',
    importJson: '還原',
    clearAll: '全部清空',
    confirmClear: '確定清空？',
    editTitle: '編輯紀錄',
    shareStatus: '分享目前狀態',
    prefsTitle: '個人參數設定',
    prefHalfLife: '半衰期（小時）',
    hlFast: '代謝快 3.5h',
    hlAvg: '平均 5h',
    hlSlow: '代謝慢 7h',
    prefThreshold: '安心入睡門檻',
    prefLimit: '每日參考上限',
    resetPrefs: '恢復預設值',
    howTitle: '計算方式與說明',
    howFormula: '每杯飲品依一級代謝公式衰減：C(t) = 劑量 × 0.5^((t − t₀) / 半衰期)。預設 5 小時為健康成人平均值，一般飲用後約 30–60 分鐘達吸收高峰。',
    howPrivacy: '所有紀錄只保存在本機瀏覽器，免登入、零上傳，也支援離線單檔 HTML。建議定期按「備份 JSON」保存資料。',
    howBetaLang: 'Beta 版目前完整提供繁體中文與英文介面；其他語系僅說明框架切換當地語言，產品內容暫以英文顯示。',
    disclaimer: '本工具僅供日常參考與衛生教育，不構成醫療建議。實際代謝速度會因體質、睡眠債、藥物與孕期等因素大幅不同。',
    installNow: '安裝到主畫面',
    otherApps: '查看 TaiOne 的其他應用程式 ↗',
    undo: '復原',
    safeNow: '已低於 {mg} mg — 現在可安心入睡',
    safeAt: '{time} 降至 {mg} mg 以下（約 {dur} 後）',
    safeBeyond: '72 小時後仍高於 {mg} mg',
    halfLifeMeta: '半衰期：{h} 小時',
    peakMeta: '稍後預計：{mg} mg',
    peakNone: '今日峰值：{mg} mg',
    leftNow: '剩 {mg} mg',
    scheduledTag: '預定',
    ariaEdit: '編輯',
    ariaDelete: '刪除',
    defaultDrink: '自訂飲品',
    addedToast: '已記錄 {name}（{mg} mg）',
    removedToast: '已刪除 {name}（{mg} mg）',
    clearedToast: '已清空 {n} 筆紀錄',
    samplesCleared: '已清除範例資料',
    samplesLoaded: '已載入 3 筆範例飲品',
    updatedToast: '已更新紀錄',
    prefsResetToast: '已恢復預設參數',
    backupDone: '已下載 JSON 備份檔',
    importDone: '已還原 {n} 筆紀錄',
    importFail: '無法讀取備份檔，請選擇有效的 JSON 備份檔。',
    storageCorrupt: '偵測到本機資料異常，已安全重置。',
    storageFull: '無法寫入瀏覽器儲存空間。',
    shareCopied: '已複製今日摘要',
    shareSummary: '咖啡因半衰期代謝儀 · 目前約 {now} mg · {sleep}（今日 {today}/{limit} mg，半衰期 {hl}h）',
    errorMsg: '發生未預期錯誤。',
    reloadBtn: '嘗試恢復',
    curveAria: '咖啡因衰減曲線，目前約 {now} 毫克，安心入睡線 {mg} 毫克。',
    drinks: {
      americano: '美式咖啡',
      latte: '拿鐵',
      espresso: '濃縮咖啡',
      coldbrew: '冷萃咖啡',
      tea: '茶飲（綠/紅）',
      matcha: '抹茶',
      cola: '可樂',
      energy: '能量飲料'
    }
  }
});

let langChoice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { langChoice ||= matchLanguage(localStorage.getItem(LANG_KEY)); } catch {}

let state = {
  schemaVersion: SCHEMA_VERSION,
  prefs: { ...DEFAULT_PREFS },
  entries: [],
  isSample: false
};

let editingId = null;
let clearArmedTimer = 0;
let toastTimer = 0;
let undoAction = null;
let tickTimer = 0;
let scrubTs = null;
let lastChartBounds = null;
let lastCorruptWarning = false;

function currentLang() {
  return langChoice || detectLanguage(navigator.languages, navigator.language);
}

function uiLang() {
  return currentLang() === 'zh-TW' ? 'zh-TW' : 'en';
}

function tx(key, vars = null) {
  const dict = UI_TEXT[uiLang()];
  let out = dict[key] ?? UI_TEXT.en[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) out = out.replaceAll('{' + k + '}', String(v));
  }
  return out;
}

function drinkLabel(entry) {
  if (entry.preset && UI_TEXT[uiLang()].drinks[entry.preset]) {
    return UI_TEXT[uiLang()].drinks[entry.preset];
  }
  return entry.name || tx('defaultDrink');
}

function clamp(num, min, max, fallback) {
  const n = Number(num);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

function makeSampleEntries(baseTs = Date.now()) {
  const roundMin = t => Math.round(t / MIN_MS) * MIN_MS;
  return [
    { id: 's1', preset: 'americano', name: 'Americano', mg: 150, ts: roundMin(baseTs - 6 * HOUR_MS) },
    { id: 's2', preset: 'latte', name: 'Latte', mg: 75, ts: roundMin(baseTs - 3 * HOUR_MS) },
    { id: 's3', preset: 'tea', name: 'Tea', mg: 45, ts: roundMin(baseTs - 0.75 * HOUR_MS) }
  ];
}

function sanitizePrefs(raw) {
  const input = raw && typeof raw === 'object' ? raw : {};
  return {
    halfLifeHours: clamp(input.halfLifeHours, 3, 10, DEFAULT_PREFS.halfLifeHours),
    sleepThresholdMg: Math.round(clamp(input.sleepThresholdMg, 20, 150, DEFAULT_PREFS.sleepThresholdMg)),
    dailyLimitMg: Math.round(clamp(input.dailyLimitMg, 100, 600, DEFAULT_PREFS.dailyLimitMg))
  };
}

function sanitizeEntries(rawList) {
  if (!Array.isArray(rawList)) return [];
  const out = [];
  for (const item of rawList) {
    if (!item || typeof item !== 'object') continue;
    const mg = Math.round(clamp(item.mg, 1, 1000, NaN));
    const ts = Number(item.ts);
    if (!Number.isFinite(mg) || !Number.isFinite(ts) || ts < 946684800000 || ts > 4102444800000) continue;
    const id = typeof item.id === 'string' && item.id.trim() ? item.id.slice(0, 48) : uid();
    const preset = DRINK_PRESETS.some(p => p.id === item.preset) ? item.preset : null;
    const name = typeof item.name === 'string' ? item.name.trim().slice(0, 40) : '';
    out.push({ id, preset, name, mg, ts });
  }
  return out.slice(0, 500);
}

function uid() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID().slice(0, 12);
  }
  return 'e' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function loadState() {
  let raw = null;
  try {
    raw = localStorage.getItem(DATA_KEY);
  } catch {
    state.entries = makeSampleEntries();
    state.isSample = true;
    return;
  }
  if (raw === null) {
    state.entries = makeSampleEntries();
    state.isSample = true;
    return;
  }
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') throw Error('bad schema');
    state = {
      schemaVersion: SCHEMA_VERSION,
      prefs: sanitizePrefs(parsed.prefs),
      entries: sanitizeEntries(parsed.entries),
      isSample: Boolean(parsed.isSample)
    };
  } catch {
    lastCorruptWarning = true;
    state = {
      schemaVersion: SCHEMA_VERSION,
      prefs: { ...DEFAULT_PREFS },
      entries: makeSampleEntries(),
      isSample: true
    };
    saveState();
  }
}

function saveState() {
  try {
    localStorage.setItem(DATA_KEY, JSON.stringify({
      schemaVersion: SCHEMA_VERSION,
      prefs: state.prefs,
      entries: state.entries,
      isSample: state.isSample
    }));
  } catch {
    showToast(tx('storageFull'));
  }
}

function isEditing() {
  return Boolean(editingId && el('editDialog')?.open);
}

// Pharmacokinetics: C(t) = sum_{t_i <= t} mg_i * 0.5^((t - t_i)/halfLifeMs)
function caffeineAt(ts, entries = state.entries, halfLifeHours = state.prefs.halfLifeHours) {
  const halfMs = halfLifeHours * HOUR_MS;
  let total = 0;
  for (const d of entries) {
    if (d.ts <= ts) {
      total += d.mg * Math.pow(0.5, (ts - d.ts) / halfMs);
    }
  }
  return total;
}

function entryResidual(entry, ts, halfLifeHours = state.prefs.halfLifeHours) {
  if (entry.ts > ts) return 0;
  return entry.mg * Math.pow(0.5, (ts - entry.ts) / (halfLifeHours * HOUR_MS));
}

function findSafeSleepTime(nowTs) {
  const threshold = state.prefs.sleepThresholdMg;
  const activeOrFuture = state.entries.filter(d => d.ts > nowTs - 72 * HOUR_MS && d.ts <= nowTs + 48 * HOUR_MS);
  const current = caffeineAt(nowTs, activeOrFuture);
  const futureDrinks = activeOrFuture.filter(d => d.ts > nowTs).sort((a, b) => a.ts - b.ts);

  // Determine the latest peak point where level stays above threshold.
  let start = nowTs;
  if (current <= threshold && futureDrinks.every(d => caffeineAt(d.ts, activeOrFuture) <= threshold)) {
    return { status: 'now', ts: nowTs, mg: current };
  }
  for (const fd of futureDrinks) {
    if (caffeineAt(fd.ts, activeOrFuture) > threshold) {
      start = fd.ts;
    }
  }
  const horizon = start + 72 * HOUR_MS;
  if (caffeineAt(horizon, activeOrFuture) > threshold) {
    return { status: 'beyond', ts: null, mg: current };
  }
  let lo = start;
  let hi = horizon;
  for (let i = 0; i < 36; i++) {
    const mid = (lo + hi) / 2;
    if (caffeineAt(mid, activeOrFuture) > threshold) lo = mid;
    else hi = mid;
  }
  return { status: 'later', ts: hi, mg: current };
}

function startOfDay(ts) {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function fmtClock(ts) {
  const d = new Date(ts);
  return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
}

function fmtDayAndClock(ts, nowTs) {
  const dayStart = startOfDay(nowTs);
  const targetStart = startOfDay(ts);
  const diffDays = Math.round((targetStart - dayStart) / DAY_MS);
  const time = fmtClock(ts);
  if (diffDays === 0) return `${tx('today')} ${time}`;
  if (diffDays === -1) return `${tx('yesterday')} ${time}`;
  if (diffDays === 1) return `${tx('tomorrow')} ${time}`;
  const d = new Date(ts);
  return `${d.getMonth() + 1}/${d.getDate()} ${time}`;
}

function fmtDuration(ms) {
  const totalMin = Math.max(1, Math.round(ms / MIN_MS));
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  if (uiLang() === 'zh-TW') {
    if (h === 0) return `${m} 分`;
    if (m === 0) return `${h} 小時`;
    return `${h} 小時 ${m} 分`;
  }
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

function iconSvg(name) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true" class="ico">${ICONS[name] || ICONS.cup}</svg>`;
}

function showToast(message, undoFn = null, durationMs = undoFn ? 5000 : 2000) {
  const toast = el('toast');
  const txt = el('toastText');
  const btn = el('toastUndo');
  if (!toast || !txt || !btn) return;
  clearTimeout(toastTimer);
  undoAction = typeof undoFn === 'function' ? undoFn : null;
  txt.textContent = String(message ?? '');
  btn.hidden = !undoAction;
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
    undoAction = null;
    btn.hidden = true;
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

function hideToast() {
  const toast = el('toast');
  clearTimeout(toastTimer);
  undoAction = null;
  el('toastUndo').hidden = true;
  toast.classList.remove('show');
  if (typeof toast.hidePopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
  }
}

function buildPresets() {
  const grid = el('presetGrid');
  grid.replaceChildren();
  for (const p of DRINK_PRESETS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'preset-btn';
    btn.dataset.preset = p.id;
    const ico = document.createElement('span');
    ico.className = 'preset-ico';
    ico.innerHTML = iconSvg(p.icon);
    const meta = document.createElement('span');
    meta.className = 'preset-meta';
    const name = document.createElement('span');
    name.className = 'preset-name';
    name.textContent = UI_TEXT[uiLang()].drinks[p.id];
    const mg = document.createElement('span');
    mg.className = 'preset-mg';
    mg.dir = 'ltr';
    mg.textContent = `${p.mg} mg`;
    meta.append(name, mg);
    btn.append(ico, meta);
    btn.onclick = () => addEntry({
      preset: p.id,
      name: UI_TEXT.en.drinks[p.id],
      mg: p.mg,
      ts: Date.now()
    });
    grid.append(btn);
  }
}

function addEntry({ preset = null, name = '', mg, ts }) {
  const cleanMg = Math.round(clamp(mg, 1, 1000, 100));
  const entry = { id: uid(), preset, name: name.trim().slice(0, 40), mg: cleanMg, ts };
  const prevSample = state.isSample;
  if (state.isSample) {
    state.isSample = false;
  }
  state.entries.push(entry);
  saveState();
  render();
  showToast(tx('addedToast', { name: drinkLabel(entry), mg: entry.mg }), () => {
    state.entries = state.entries.filter(x => x.id !== entry.id);
    state.isSample = prevSample;
    saveState();
    render();
  });
}

function removeEntry(id) {
  const idx = state.entries.findIndex(x => x.id === id);
  if (idx === -1) return;
  const removed = state.entries[idx];
  const prevSample = state.isSample;
  state.entries.splice(idx, 1);
  saveState();
  render();
  showToast(tx('removedToast', { name: drinkLabel(removed), mg: removed.mg }), () => {
    state.entries.splice(Math.min(idx, state.entries.length), 0, removed);
    state.isSample = prevSample;
    saveState();
    render();
  });
}

function timestampFromDayAndTime(dayVal, timeStr, nowTs = Date.now()) {
  const [hStr, mStr] = String(timeStr || '').split(':');
  const h = Math.max(0, Math.min(23, Number(hStr) || 0));
  const m = Math.max(0, Math.min(59, Number(mStr) || 0));
  const d = new Date(startOfDay(nowTs));
  if (dayVal === 'yesterday') d.setDate(d.getDate() - 1);
  d.setHours(h, m, 0, 0);
  return d.getTime();
}

function setFormTimeInputs(dayId, timeId, ts, nowTs = Date.now()) {
  const diffDays = Math.round((startOfDay(ts) - startOfDay(nowTs)) / DAY_MS);
  el(dayId).value = diffDays < 0 ? 'yesterday' : 'today';
  el(timeId).value = fmtClock(ts);
}

function openEdit(entry) {
  editingId = entry.id;
  el('editName').value = drinkLabel(entry);
  el('editMg').value = String(entry.mg);
  setFormTimeInputs('editDay', 'editTime', entry.ts);
  el('editDialog').showModal();
  el('editMg').focus();
}

function svgEl(tag, attrs = {}) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
}

function renderCurve(nowTs, safeInfo) {
  const svg = el('curveSvg');
  const W = 640, H = 236;
  const padL = 46, padR = 18, padT = 20, padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const recentDrinks = state.entries.filter(d => d.ts >= nowTs - 12 * HOUR_MS && d.ts <= nowTs + 24 * HOUR_MS);
  const earliest = recentDrinks.length ? Math.min(...recentDrinks.map(d => d.ts)) : nowTs - 6 * HOUR_MS;
  const startTs = Math.min(nowTs - 6 * HOUR_MS, Math.max(nowTs - 12 * HOUR_MS, earliest - 30 * MIN_MS));
  let endTs = nowTs + 16 * HOUR_MS;
  if (safeInfo.status === 'later' && safeInfo.ts) {
    endTs = Math.max(endTs, Math.min(nowTs + 28 * HOUR_MS, safeInfo.ts + 2 * HOUR_MS));
  }
  const span = Math.max(HOUR_MS, endTs - startTs);

  const samples = 128;
  const pts = [];
  let maxVal = state.prefs.sleepThresholdMg;
  for (let i = 0; i <= samples; i++) {
    const t = startTs + (span * i) / samples;
    const v = caffeineAt(t);
    pts.push({ t, v });
    if (v > maxVal) maxVal = v;
  }
  // Ensure exact spikes at drink timestamps inside window appear crisp.
  for (const d of recentDrinks) {
    if (d.ts >= startTs && d.ts <= endTs) {
      const before = caffeineAt(d.ts - 1);
      const after = caffeineAt(d.ts);
      pts.push({ t: d.ts - 1, v: before });
      pts.push({ t: d.ts, v: after });
      if (after > maxVal) maxVal = after;
    }
  }
  pts.sort((a, b) => a.t - b.t);

  const rawMaxY = Math.max(state.prefs.sleepThresholdMg * 2, maxVal * 1.16, 150);
  const maxY = Math.ceil(rawMaxY / 50) * 50;

  const xOf = t => padL + ((t - startTs) / span) * plotW;
  const yOf = v => padT + plotH - (Math.min(v, maxY) / maxY) * plotH;

  lastChartBounds = { padL, plotW, startTs, endTs, span, maxY, yOf, xOf, padT, plotH, nowTs };

  svg.replaceChildren();
  const defs = svgEl('defs');
  const grad = svgEl('linearGradient', { id: 'cafGrad', x1: '0', y1: '0', x2: '0', y2: '1' });
  grad.append(
    svgEl('stop', { offset: '0%', 'stop-color': '#7a4424', 'stop-opacity': '0.28' }),
    svgEl('stop', { offset: '100%', 'stop-color': '#7a4424', 'stop-opacity': '0.02' })
  );
  defs.append(grad);
  svg.append(defs);

  // Calm sage sleep zone below threshold
  const threshY = yOf(state.prefs.sleepThresholdMg);
  svg.append(svgEl('rect', {
    x: padL, y: threshY, width: plotW, height: Math.max(0, padT + plotH - threshY),
    fill: '#256146', 'fill-opacity': '0.08'
  }));

  // Horizontal grid + Y labels
  const stepY = maxY <= 200 ? 50 : maxY <= 400 ? 100 : 150;
  for (let yVal = 0; yVal <= maxY; yVal += stepY) {
    const yy = yOf(yVal);
    svg.append(svgEl('line', {
      x1: padL, y1: yy, x2: padL + plotW, y2: yy,
      stroke: '#e6dfd4', 'stroke-width': yVal === 0 ? 1.2 : 1
    }));
    const lbl = svgEl('text', {
      x: padL - 7, y: yy + 4, 'text-anchor': 'end',
      fill: '#7b6d62', 'font-size': '11', 'font-variant-numeric': 'tabular-nums'
    });
    lbl.textContent = String(yVal);
    svg.append(lbl);
  }

  // X time ticks (clean 4h or 6h intervals)
  const stepH = span > 28 * HOUR_MS ? 6 : 4;
  const firstTick = Math.ceil(startTs / (stepH * HOUR_MS)) * (stepH * HOUR_MS);
  for (let t = firstTick; t <= endTs; t += stepH * HOUR_MS) {
    const xx = xOf(t);
    svg.append(svgEl('line', {
      x1: xx, y1: padT, x2: xx, y2: padT + plotH,
      stroke: '#efe9e0', 'stroke-width': 1
    }));
    const lbl = svgEl('text', {
      x: xx, y: H - 11, 'text-anchor': 'middle',
      fill: '#7b6d62', 'font-size': '11', 'font-variant-numeric': 'tabular-nums'
    });
    lbl.textContent = fmtClock(t);
    svg.append(lbl);
  }

  // Threshold dashed line
  svg.append(svgEl('line', {
    x1: padL, y1: threshY, x2: padL + plotW, y2: threshY,
    stroke: '#256146', 'stroke-width': 1.5, 'stroke-dasharray': '5 4'
  }));
  const tTag = svgEl('text', {
    x: padL + plotW - 4, y: Math.max(padT + 11, threshY - 5),
    'text-anchor': 'end', fill: '#256146', 'font-size': '11', 'font-weight': '600'
  });
  tTag.textContent = `${state.prefs.sleepThresholdMg} mg`;
  svg.append(tTag);

  // Curve area & line
  const pathPts = pts.map(p => `${xOf(p.t).toFixed(1)},${yOf(p.v).toFixed(1)}`);
  const lineD = 'M' + pathPts.join(' L');
  const areaD = `${lineD} L${xOf(endTs).toFixed(1)},${(padT + plotH).toFixed(1)} L${xOf(startTs).toFixed(1)},${(padT + plotH).toFixed(1)} Z`;
  svg.append(svgEl('path', { d: areaD, fill: 'url(#cafGrad)' }));
  svg.append(svgEl('path', {
    d: lineD, fill: 'none', stroke: '#7a4424', 'stroke-width': 2.5,
    'stroke-linejoin': 'round', 'stroke-linecap': 'round'
  }));

  // Intake dots along baseline
  for (const d of recentDrinks) {
    if (d.ts < startTs || d.ts > endTs) continue;
    const dx = xOf(d.ts);
    const dy = yOf(caffeineAt(d.ts));
    svg.append(svgEl('circle', {
      cx: dx, cy: padT + plotH, r: 4, fill: '#b57b52', stroke: '#fffdf9', 'stroke-width': 1.5
    }));
    svg.append(svgEl('circle', {
      cx: dx, cy: dy, r: 3, fill: '#7a4424', opacity: 0.55
    }));
  }

  // Safe sleep marker
  if (safeInfo.status === 'later' && safeInfo.ts && safeInfo.ts >= startTs && safeInfo.ts <= endTs) {
    const sx = xOf(safeInfo.ts);
    svg.append(svgEl('circle', {
      cx: sx, cy: threshY, r: 6.5, fill: '#fffdf9', stroke: '#256146', 'stroke-width': 2.5
    }));
    const anchor = sx > W - 90 ? 'end' : 'middle';
    const safeText = svgEl('text', {
      x: anchor === 'end' ? sx - 8 : sx,
      y: Math.max(padT + 14, threshY - 11),
      'text-anchor': anchor, fill: '#256146', 'font-size': '11.5', 'font-weight': '700'
    });
    safeText.textContent = fmtClock(safeInfo.ts);
    svg.append(safeText);
  }

  // Now vertical line + dot
  const nowX = xOf(nowTs);
  const nowMg = caffeineAt(nowTs);
  const nowY = yOf(nowMg);
  svg.append(svgEl('line', {
    x1: nowX, y1: padT, x2: nowX, y2: padT + plotH,
    stroke: '#7a4424', 'stroke-width': 1.25, 'stroke-dasharray': '3 3', opacity: 0.7
  }));
  svg.append(svgEl('circle', {
    cx: nowX, cy: nowY, r: 5.5, fill: '#7a4424', stroke: '#fffdf9', 'stroke-width': 2.2
  }));

  // Scrub crosshair group (hidden unless scrubbing)
  const cross = svgEl('g', { id: 'scrubCross', visibility: scrubTs !== null ? 'visible' : 'hidden' });
  cross.append(svgEl('line', {
    id: 'scrubLine', x1: nowX, y1: padT, x2: nowX, y2: padT + plotH,
    stroke: '#2d241e', 'stroke-width': 1, opacity: 0.45
  }));
  cross.append(svgEl('circle', {
    id: 'scrubDot', cx: nowX, cy: nowY, r: 5,
    fill: '#2d241e', stroke: '#fffdf9', 'stroke-width': 2
  }));
  svg.append(cross);

  const displayTs = scrubTs !== null ? scrubTs : nowTs;
  const displayMg = Math.round(caffeineAt(displayTs));
  updateScrubReadout(displayTs, displayMg, scrubTs === null);
  svg.setAttribute('aria-label', tx('curveAria', { now: Math.round(nowMg), mg: state.prefs.sleepThresholdMg }));
}

function updateScrubReadout(ts, mg, isNow) {
  const prefix = isNow ? tx('now') + ' · ' : '';
  el('scrubReadout').textContent = `${prefix}${fmtClock(ts)} · ${mg} mg`;
  const cross = el('scrubCross');
  if (!cross || !lastChartBounds) return;
  if (isNow) {
    cross.setAttribute('visibility', 'hidden');
    return;
  }
  const cx = lastChartBounds.xOf(ts);
  const cy = lastChartBounds.yOf(caffeineAt(ts));
  cross.setAttribute('visibility', 'visible');
  el('scrubLine').setAttribute('x1', cx);
  el('scrubLine').setAttribute('x2', cx);
  el('scrubDot').setAttribute('cx', cx);
  el('scrubDot').setAttribute('cy', cy);
}

function handleChartPointer(ev) {
  if (!lastChartBounds) return;
  const svg = el('curveSvg');
  const rect = svg.getBoundingClientRect();
  if (!rect.width) return;
  const vbX = ((ev.clientX - rect.left) / rect.width) * 640;
  const clampedX = Math.max(lastChartBounds.padL, Math.min(lastChartBounds.padL + lastChartBounds.plotW, vbX));
  const ratio = (clampedX - lastChartBounds.padL) / lastChartBounds.plotW;
  scrubTs = lastChartBounds.startTs + ratio * lastChartBounds.span;
  updateScrubReadout(scrubTs, Math.round(caffeineAt(scrubTs)), false);
}

function renderList(nowTs) {
  const list = el('drinkList');
  list.replaceChildren();
  const sorted = [...state.entries].sort((a, b) => b.ts - a.ts);
  el('logCount').textContent = String(sorted.length);
  el('emptyState').hidden = sorted.length > 0;
  el('clearAll').disabled = sorted.length === 0;

  for (const entry of sorted) {
    const isFuture = entry.ts > nowTs + MIN_MS;
    const rem = isFuture ? entry.mg : Math.round(entryResidual(entry, nowTs));
    const li = document.createElement('li');
    li.className = 'drink-item' + (isFuture ? ' future' : '');

    const presetObj = DRINK_PRESETS.find(p => p.id === entry.preset);
    const ico = document.createElement('span');
    ico.className = 'preset-ico';
    ico.innerHTML = iconSvg(presetObj ? presetObj.icon : 'cup');

    const main = document.createElement('div');
    main.className = 'drink-main';
    const title = document.createElement('span');
    title.className = 'drink-title';
    title.textContent = drinkLabel(entry);
    const sub = document.createElement('span');
    sub.className = 'drink-sub';
    const timeSpan = document.createElement('span');
    timeSpan.textContent = fmtDayAndClock(entry.ts, nowTs);
    sub.append(timeSpan);
    if (isFuture) {
      const fTag = document.createElement('span');
      fTag.textContent = tx('scheduledTag');
      sub.append(fTag);
    }
    main.append(title, sub);

    const mgCol = document.createElement('div');
    mgCol.className = 'drink-mg';
    mgCol.dir = 'ltr';
    const totalEl = document.createElement('strong');
    totalEl.textContent = `${entry.mg} mg`;
    const leftEl = document.createElement('span');
    leftEl.textContent = isFuture ? '—' : tx('leftNow', { mg: rem });
    mgCol.append(totalEl, leftEl);

    const actions = document.createElement('div');
    actions.className = 'row-actions';
    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'mini-btn';
    editBtn.setAttribute('aria-label', `${tx('ariaEdit')} ${drinkLabel(entry)}`);
    editBtn.innerHTML = iconSvg('edit');
    editBtn.onclick = () => openEdit(entry);

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'mini-btn del';
    delBtn.setAttribute('aria-label', `${tx('ariaDelete')} ${drinkLabel(entry)}`);
    delBtn.innerHTML = iconSvg('trash');
    delBtn.onclick = () => removeEntry(entry.id);
    actions.append(editBtn, delBtn);

    li.append(ico, main, mgCol, actions);
    list.append(li);
  }
}

function renderPrefs() {
  el('prefHalfLife').value = String(state.prefs.halfLifeHours);
  el('prefHalfLifeVal').textContent = `${state.prefs.halfLifeHours.toFixed(1)} h`;
  el('prefThreshold').value = String(state.prefs.sleepThresholdMg);
  el('prefThresholdVal').textContent = `${state.prefs.sleepThresholdMg} mg`;
  el('prefLimit').value = String(state.prefs.dailyLimitMg);
  el('prefLimitVal').textContent = `${state.prefs.dailyLimitMg} mg`;
}

function getSleepMessage(safeInfo) {
  const th = state.prefs.sleepThresholdMg;
  if (safeInfo.status === 'now') return tx('safeNow', { mg: th });
  if (safeInfo.status === 'beyond') return tx('safeBeyond', { mg: th });
  const dur = fmtDuration(safeInfo.ts - Date.now());
  return tx('safeAt', { mg: th, time: fmtClock(safeInfo.ts), dur });
}

function render() {
  const nowTs = Date.now();
  const nowMg = caffeineAt(nowTs);
  const roundedNow = Math.round(nowMg);
  const safeInfo = findSafeSleepTime(nowTs);

  el('currentMg').textContent = String(roundedNow);
  el('sampleBadge').hidden = !state.isSample;

  const pill = el('sleepPill');
  pill.className = 'sleep-pill ' + (safeInfo.status === 'now' ? 'safe' : (nowMg > state.prefs.dailyLimitMg * 0.75 || safeInfo.status === 'beyond' ? 'high' : 'wait'));
  el('sleepText').textContent = getSleepMessage(safeInfo);

  const dayStart = startOfDay(nowTs);
  const dayEnd = dayStart + DAY_MS;
  const todayDrinks = state.entries.filter(d => d.ts >= dayStart && d.ts < dayEnd);
  const todaySum = todayDrinks.reduce((s, d) => s + d.mg, 0);
  const futureSum = todayDrinks.filter(d => d.ts > nowTs).reduce((s, d) => s + d.mg, 0);
  const limit = state.prefs.dailyLimitMg;
  const pct = Math.min(100, Math.round((todaySum / limit) * 100));

  el('dailyNumbers').textContent = `${todaySum} / ${limit} mg`;
  const fill = el('dailyFill');
  fill.style.width = `${pct}%`;
  fill.className = 'meter-fill' + (todaySum > limit ? ' over' : todaySum >= limit * 0.8 ? ' warn' : '');
  const meter = el('dailyMeter');
  meter.setAttribute('aria-valuemax', String(limit));
  meter.setAttribute('aria-valuenow', String(todaySum));

  el('halfLifeNote').textContent = tx('halfLifeMeta', { h: state.prefs.halfLifeHours.toFixed(1) });
  if (futureSum > 0) {
    el('peakNote').textContent = tx('peakMeta', { mg: futureSum });
  } else {
    let peak = roundedNow;
    for (const d of todayDrinks) {
      const v = Math.round(caffeineAt(d.ts));
      if (v > peak) peak = v;
    }
    el('peakNote').textContent = tx('peakNone', { mg: peak });
  }

  el('legThreshLabel').textContent = tx('legThresh', { mg: state.prefs.sleepThresholdMg });
  renderCurve(nowTs, safeInfo);
  renderList(nowTs);
  renderPrefs();
}

function translate() {
  const code = currentLang();
  const t = messages[code] || messages.en;
  document.documentElement.lang = code;
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  document.title = tx('appTitle');
  const langSelect = el('language');
  langSelect.options[0].textContent = t.auto;
  langSelect.value = langChoice || 'auto';
  for (const id of ['language', 'help', 'close']) {
    if (el(id) && t[id]) el(id).setAttribute('aria-label', t[id]);
  }
  el('closeEdit').setAttribute('aria-label', t.close);
  for (const node of document.querySelectorAll('[data-text]')) {
    if (t[node.dataset.text]) node.textContent = t[node.dataset.text];
  }
  for (const node of document.querySelectorAll('[data-i18n]')) {
    node.textContent = tx(node.dataset.i18n);
  }
  el('errorText').textContent = tx('errorMsg');
  el('errorReload').textContent = tx('reloadBtn');
  el('customName').placeholder = tx('defaultDrink');
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'caffeine-half', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  buildPresets();
  render();
}

function exportBackup() {
  const payload = {
    app: 'caffeine-half',
    schemaVersion: SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    prefs: state.prefs,
    entries: state.entries
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const stamp = new Date().toISOString().slice(0, 10);
  a.setAttribute('href', url);
  a.download = `caffeine-half-backup-${stamp}.json`;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(tx('backupDone'));
}

async function importBackup(file) {
  if (!file) return;
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const list = Array.isArray(parsed) ? parsed : parsed?.entries;
    if (!Array.isArray(list)) throw Error('invalid');
    const clean = sanitizeEntries(list);
    state.entries = clean;
    if (parsed?.prefs) state.prefs = sanitizePrefs(parsed.prefs);
    state.isSample = false;
    saveState();
    render();
    showToast(tx('importDone', { n: clean.length }));
  } catch {
    showToast(tx('importFail'), null, 3200);
  }
}

async function shareSummary() {
  const nowTs = Date.now();
  const safeInfo = findSafeSleepTime(nowTs);
  const dayStart = startOfDay(nowTs);
  const todaySum = state.entries.filter(d => d.ts >= dayStart && d.ts < dayStart + DAY_MS).reduce((s, d) => s + d.mg, 0);
  const text = tx('shareSummary', {
    now: Math.round(caffeineAt(nowTs)),
    sleep: getSleepMessage(safeInfo),
    today: todaySum,
    limit: state.prefs.dailyLimitMg,
    hl: state.prefs.halfLifeHours.toFixed(1)
  });
  const shareUrl = location.origin === 'https://peterkuo.github.io'
    ? 'https://peterkuo.github.io/caffeine-half/'
    : undefined;
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share(shareUrl ? { title: tx('appTitle'), text, url: shareUrl } : { title: tx('appTitle'), text });
      return;
    } catch (err) {
      if (err?.name === 'AbortError') return;
    }
  }
  const full = shareUrl ? `${text}\n${shareUrl}` : text;
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(full);
      showToast(tx('shareCopied'));
      return;
    } catch {}
  }
  showToast(text, null, 3500);
}

function startTicker() {
  clearInterval(tickTimer);
  tickTimer = setInterval(() => {
    if (document.visibilityState === 'visible') render();
  }, 30_000);
}

function bindEvents() {
  const langSelect = el('language');
  langSelect.add(new Option('', 'auto'));
  for (const [code, text] of Object.entries(messages)) langSelect.add(new Option(text.name, code));
  langSelect.onchange = () => {
    langChoice = matchLanguage(langSelect.value);
    try {
      if (langChoice) localStorage.setItem(LANG_KEY, langChoice);
      else localStorage.removeItem(LANG_KEY);
    } catch {}
    if (location.protocol !== 'file:') {
      const url = new URL(location.href);
      url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
    translate();
  };
  window.addEventListener('languagechange', () => { if (!langChoice) translate(); });

  el('help').onclick = () => el('helpDialog').showModal();
  el('close').onclick = () => el('helpDialog').close();
  el('closeEdit').onclick = () => { editingId = null; el('editDialog').close(); };
  el('cancelEdit').onclick = () => { editingId = null; el('editDialog').close(); };
  el('editDialog').addEventListener('close', () => { editingId = null; });

  el('shareBtn').onclick = () => { shareSummary(); };
  el('toastUndo').onclick = () => {
    const fn = undoAction;
    hideToast();
    if (fn) fn();
  };

  el('clearSamples').onclick = () => {
    const prev = [...state.entries];
    state.entries = [];
    state.isSample = false;
    saveState();
    render();
    showToast(tx('samplesCleared'), () => {
      state.entries = prev;
      state.isSample = true;
      saveState();
      render();
    });
  };

  el('loadSampleBtn').onclick = () => {
    state.entries = makeSampleEntries();
    state.isSample = true;
    saveState();
    render();
    showToast(tx('samplesLoaded'));
  };

  const toggleCustom = el('toggleCustom');
  const customForm = el('customForm');
  const setCustomOpen = open => {
    customForm.hidden = !open;
    toggleCustom.setAttribute('aria-expanded', String(open));
    if (open) {
      setFormTimeInputs('customDay', 'customTime', Date.now());
      el('customMg').focus();
    }
  };
  toggleCustom.onclick = () => setCustomOpen(customForm.hidden);
  el('cancelCustom').onclick = () => setCustomOpen(false);

  el('chipNow').onclick = () => setFormTimeInputs('customDay', 'customTime', Date.now());
  el('chip30').onclick = () => setFormTimeInputs('customDay', 'customTime', Date.now() - 30 * MIN_MS);
  el('chip60').onclick = () => setFormTimeInputs('customDay', 'customTime', Date.now() - HOUR_MS);
  el('chip120').onclick = () => setFormTimeInputs('customDay', 'customTime', Date.now() - 2 * HOUR_MS);

  customForm.onsubmit = ev => {
    ev.preventDefault();
    const mg = Math.round(clamp(el('customMg').value, 1, 1000, NaN));
    if (!Number.isFinite(mg)) return;
    const name = el('customName').value.trim();
    const ts = timestampFromDayAndTime(el('customDay').value, el('customTime').value);
    addEntry({ preset: null, name, mg, ts });
    el('customName').value = '';
    setCustomOpen(false);
  };

  el('editForm').onsubmit = ev => {
    ev.preventDefault();
    const entry = state.entries.find(x => x.id === editingId);
    if (!entry) { el('editDialog').close(); return; }
    const mg = Math.round(clamp(el('editMg').value, 1, 1000, NaN));
    if (!Number.isFinite(mg)) return;
    const rawName = el('editName').value.trim().slice(0, 40);
    if (rawName && rawName !== drinkLabel(entry)) entry.preset = null;
    entry.name = rawName;
    entry.mg = mg;
    entry.ts = timestampFromDayAndTime(el('editDay').value, el('editTime').value);
    state.isSample = false;
    editingId = null;
    saveState();
    el('editDialog').close();
    render();
    showToast(tx('updatedToast'));
  };

  el('exportJson').onclick = exportBackup;
  el('importJson').onclick = () => el('importFile').click();
  el('importFile').onchange = ev => {
    const file = ev.target.files?.[0];
    ev.target.value = '';
    importBackup(file);
  };

  const clearBtn = el('clearAll');
  const disarmClear = () => {
    clearTimeout(clearArmedTimer);
    clearBtn.classList.remove('confirming');
    clearBtn.textContent = tx('clearAll');
  };
  clearBtn.onclick = () => {
    if (!state.entries.length) return;
    if (!clearBtn.classList.contains('confirming')) {
      clearBtn.classList.add('confirming');
      clearBtn.textContent = tx('confirmClear');
      clearArmedTimer = setTimeout(disarmClear, 4000);
      return;
    }
    disarmClear();
    const prevEntries = [...state.entries];
    const prevSample = state.isSample;
    const n = prevEntries.length;
    state.entries = [];
    state.isSample = false;
    saveState();
    render();
    showToast(tx('clearedToast', { n }), () => {
      state.entries = prevEntries;
      state.isSample = prevSample;
      saveState();
      render();
    });
  };

  const applyPref = () => {
    state.prefs = sanitizePrefs({
      halfLifeHours: el('prefHalfLife').value,
      sleepThresholdMg: el('prefThreshold').value,
      dailyLimitMg: el('prefLimit').value
    });
    saveState();
    render();
  };
  el('prefHalfLife').oninput = applyPref;
  el('prefThreshold').oninput = applyPref;
  el('prefLimit').oninput = applyPref;
  el('hlFast').onclick = () => { el('prefHalfLife').value = '3.5'; applyPref(); };
  el('hlAvg').onclick = () => { el('prefHalfLife').value = '5'; applyPref(); };
  el('hlSlow').onclick = () => { el('prefHalfLife').value = '7'; applyPref(); };
  el('resetPrefs').onclick = () => {
    state.prefs = { ...DEFAULT_PREFS };
    saveState();
    render();
    showToast(tx('prefsResetToast'));
  };

  const svg = el('curveSvg');
  svg.addEventListener('pointerdown', handleChartPointer);
  svg.addEventListener('pointermove', ev => {
    if (ev.pointerType === 'mouse' || ev.buttons > 0) handleChartPointer(ev);
  });
  svg.addEventListener('pointerleave', () => {
    scrubTs = null;
    render();
  });

  document.addEventListener('keydown', ev => {
    if (ev.defaultPrevented || ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (ev.key === '?' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) {
      ev.preventDefault();
      if (!el('helpDialog').open) el('helpDialog').showModal();
    }
  });

  el('errorReload').onclick = () => {
    try {
      for (const d of document.querySelectorAll('dialog[open]')) d.close();
      loadState();
      translate();
      el('errorBanner').hidden = true;
    } catch {
      try { localStorage.removeItem(DATA_KEY); } catch {}
      state = { schemaVersion: SCHEMA_VERSION, prefs: { ...DEFAULT_PREFS }, entries: makeSampleEntries(), isSample: true };
      translate();
      el('errorBanner').hidden = true;
    }
  };
  window.addEventListener('error', () => { el('errorBanner').hidden = false; });
  window.addEventListener('unhandledrejection', () => { el('errorBanner').hidden = false; });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      render();
      startTicker();
    } else {
      clearInterval(tickTimer);
    }
  });
  window.addEventListener('pagehide', () => clearInterval(tickTimer));
}

el('version').textContent = RELEASE;
loadState();
bindEvents();
translate();
startTicker();
if (lastCorruptWarning) showToast(tx('storageCorrupt'), null, 3200);
