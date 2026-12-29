# caffeine-half 接手紀錄

> **狀態：本機已驗收提交，待 GH 發布員單線建倉與 Pages 發布**

## 目標與使用情境

- 產品：**咖啡因半衰期代謝儀 Caffeine Half-Life**（9 人陪審團公投榜 #071｜健康健身與醫療照護）。
- 對標：HiCoffee / CaffeinApp 80/20 純淨核心 — 速記咖啡茶飲毫克數、即時繪製 5 小時半衰期體內殘留曲線與安全入睡時間。
- 核心定位：零後端、免登入、零廣告、3 秒即開、開箱即有預設範例可立刻互動體驗，支援 JSON 一鍵備份／還原與 PWA 加入主畫面。
- 類別：**（C）可泛化工具**（不加 `data-region`）；一般全裝置工具（行動優先單手速記＋桌機 `1280×800` 雙欄 Bento 排版）。

## 施工前查核與適用條件

- 查核日期：2026-12-26，開工前已讀取 `C:\projects\webApp\AGENTS.md`、`webapp-kit/AGENTS.md`、`START.md`、`publishing.md`、`design.md`、`languages.md`、`legal.md`、`docs/TASTE.md`。
- 規範快照：`docs/WEBAPP-RULES.md` 已自共用庫產生。
- R042 署名：頁首版號與署名同列純文字不可點擊（`v001 · Beta by TaiOne`），說明頁底部附 `https://peterkuo.github.io/webApps/` 與意見許願箱 `https://peterkuo.github.io/webApps/feedback/?app=caffeine-half&v=v001&lang=...`。
- R053 分享歸類：**純個人日常紀錄工具**，分享按鈕置於「？」說明頁頂端（含目前毫克數／安全入睡時間／今日攝取摘要，支援 `navigator.share` 與剪貼簿降級，絕不輸出裸網址）。
- R098 Toast：採用 Top Layer `popover="manual"` 搭配 Undo 按鈕（刪除／清空／清除範例均支援 5 秒可點擊復原）。
- R099 防誤觸：「全部清空」采中性色、遠離高頻速記區、雙擊確認（`確定清空？` 4 秒復歸）＋ 5 秒 Undo。
- R100 頂列減肥：主頁頂列僅留標題、`v001 · Beta by TaiOne` 與 `？` 鍵；語言選單（`#language`）、分享與個人參數收折於「？」說明頁頂端，保護 `390×844` 手機首屏。
- Beta 例外：產品內文 UI 完整提供繁體中文（`zh-TW`）與英文（`en`），其餘 16 語系僅說明框架切換當地語言、產品內容暫退回英文；待轉正前補齊 18 語系產品文案並通過 5 角色黑盒假人驗貨（Persona QA）。

## 檔案分工、資料保存、版本與快取機制

- `index.html` / `style.css` / `app.js`：主介面、無印暖紙咖啡色系 RWD 樣式、一級代謝運算、純 SVG 曲線、速記／編輯／刪除 Undo／JSON 備份還原／偏好設定。
- `locales.js`：沿用範本 18 語系說明框架與語系偵測邏輯。
- `site.js`：Service Worker 手動／瀏覽器分離更新、`beforeinstallprompt` 選用安裝按鈕、GoatCounter 正式站限定統計（`/caffeine-half/`）。
- `download.js` / `versions.js` / `sw.js` / `version.js` / `manifest.webmanifest`：離線單檔下載、歷史版本查詢、雙軌快取隔離、`v001` 版號與 PWA manifest。
- `icons/app-180.png`、`icons/app-192.png`、`icons/app-512.png`：由 `tools/icons.mjs` 自行繪製（烘焙咖啡底色與半衰期衰減曲線圖標）。
- `localStorage` 儲存鍵：
  - `caffeine-half.language`（語系偏好）
  - `caffeine-half.data.v1`（`schemaVersion: 1`、`prefs`、`entries`、`isSample`；含 `try/catch` 安全包裝與損毀自動降級修復）
- 預覽版號：`v001`（頁首顯示 `v001 · Beta by TaiOne`）；`offline.html` 已透過 `node tools/prepare-preview.mjs` 產生。

## 單檔離線版產生與驗收、授權和素材來源

- 建置指令：`node tools/prepare-preview.mjs`（重建 `offline.html`，內嵌 CSS/JS 與完整 MIT `LICENSE`）。
- 外部連結白名單：`tools/verify.mjs` 與 `tools/history.mjs` 僅放行 `#feedback`（`https://peterkuo.github.io/webApps/feedback/?...`）與 `#otherApps`（`https://peterkuo.github.io/webApps/`）。
- 權利紀錄：見 [docs/RIGHTS.md](RIGHTS.md)（全數自製、MIT 授權、`by TaiOne`）。

## 共用 webApps.html 與 GitHub 公開目錄狀態

- Local `webApps.html`：已透過 `node tools/catalog.mjs --add caffeine-half "咖啡因半衰期代謝儀"` 與 `--refresh` 登記（詳見本輪收尾輸出）。
- GitHub 公開目錄（`webApps`）：**尚未投遞（待 GH 發布員單線建倉、推送與投遞 `directory-queue`）**。
- `tools/directory-names.json`：已填妥 18 語系名稱並通過驗證。

## 本機預覽、測試與發布目標

- 預覽：`node tools/preview.mjs` → `http://127.0.0.1:4173/`
- 單元／靜態驗證：`node --test tools/verify.mjs`
- 共用庫穩定性快篩：`node ../webapp-kit/tools/stability-lint.mjs caffeine-half`、`node ../webapp-kit/tools/stability-smoke.mjs caffeine-half`
- 預計 GitHub 儲存庫：`peterkuo/caffeine-half`（Public、分支 `main`、Pages 來源 `main` 根目錄）
- 預計正式網址：`https://peterkuo.github.io/caffeine-half/`
- 預計 GoatCounter 統計路徑：`https://taione.goatcounter.com/count` → `/caffeine-half/`

## 待 GH 發布員處理項目（Checklist）

- [ ] 確認本機 `main` 乾淨且已提交 `v001`（含 `offline.html`、`icons/*.png`、`tools/directory-names.json`）
- [ ] 單線排隊執行 `gh repo create` 建立 `peterkuo/caffeine-half`（Public），設定英文 About 與 Website 網址
- [ ] 推送 `main` 並啟用 GitHub Pages（`main` 根目錄），等待部署成功並核對線上版號 `v001`、`/caffeine-half/` 統計路徑、`offline.html`
- [ ] 投遞 `directory-queue`（建議公開清單加標低調 `Beta` 標籤，無 `data-region`），同步後刷新 Local `catalog.mjs`
- [ ] 公開清單總覽一句簡介草稿（待發布前與創作者最終確認）：
  - 繁中草稿 A：「速記咖啡與茶飲毫克數，即時看懂 5 小時半衰期曲線與安心入睡時間。」
  - 繁中草稿 B：「極簡咖啡因代謝追蹤，本機離線記錄、一鍵算清幾點能好好睡覺。」

## 已測項目與結果、實機待測項目

- 靜態語法與規範測試（2026-12-26）：
  - `node --check`（`app.js` / `site.js` / `locales.js` / `download.js` / `versions.js` / `sw.js` / `version.js`）：全部 0 語法錯誤。
  - `node --test tools/verify.mjs`：**19/19 PASS**（含 18 語說明完整性、`tools/directory-names.json` 18 語系名稱驗證、離線單檔與白名單、Service Worker 雙軌快取隔離、GoatCounter 路徑隔離、歷史封存器、孤兒互動控件檢查）。
  - `node ../webapp-kit/tools/stability-lint.mjs caffeine-half`：**PASS（0 error, 0 warn）**。
- 無頭瀏覽器（Microsoft Edge CDP）自動化驗收（2026-12-26）：
  - `node ../webapp-kit/tools/stability-smoke.mjs caffeine-half`：**PASS（5/5 gates）**（clean-load、corrupt-storage 自癒、桌面＋手機直橫向零水平溢位、offline-mode 操作、rapid-clicks）。
  - 精簡 E2E 腳本（測完已刪除）：0 `console.error` / `pageerror` / 失敗請求；桌面 `1280×800` 與手機 `390×844` 無水平溢位、全可見互動控件通過 `elementFromPoint` 中心點 Hit-Test；手機首屏狀態卡底 `334px`、曲線卡底 `585px`、一鍵速記頂 `599px`；初始 3 筆範例（`155 mg`、頁首 `v001 · Beta by TaiOne`）→ 速記 Espresso `+63 mg`（`218 mg`、4 筆、Top Layer Toast Undo 還原回 3 筆）→ 自訂飲品 `-1h` 跨重整持久化 → 半衰期 `5h→7h` 殘留量確實上升（`242→271 mg`）→ 清空雙擊確認＋Undo 還原 → 繁中標題切換、`de` 與 `ar` RTL 無溢位 → `file://offline.html` 實開正常繪圖且無錯誤。
- 實機待測：iPhone Safari 加入主畫面、Android Chrome 安裝與 `beforeinstallprompt`、獨立安裝版手動檢查更新、實機觸控拖曳曲線、系統淺/深色與大字體。

## 已知限制與下一步

- Beta 期間僅繁中與英文提供完整產品文案；轉正前需補齊 16 語系產品文案並執行 Persona QA。
- 採用即時吸收一級衰減公式 `C(t) = dose × 0.5^((t − t₀) / halfLife)`，已於說明頁明確註明實際吸收高峰約需 30–60 分鐘且僅供衛教估算，非醫療建議。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T13:54:44.279Z
- **GitHub 儲存庫**：https://github.com/peterkuo/caffeine-half（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/caffeine-half/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs caffeine-half --sync --queue` 投遞至 `webApps` 待合批收錄。

## v002 回歸檢查

保留精簡外觀，檢查中心與四向邊緣是否命中同一按鈕。網頁與離線版都須可操作。
