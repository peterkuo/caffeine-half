# caffeine-half 專案規則

此為獨立的 GitHub Pages 靜態 Web App（**咖啡因半衰期代謝儀 Caffeine Half-Life**，公投榜 #071）。先讀相鄰的 `../webapp-kit/AGENTS.md` 及其共用章節。無法存取時，讀 [完整規則快照](docs/WEBAPP-RULES.md)。用繁體中文（台灣）溝通。

- 每次施工先依共用開工流程檢查規範更新（`node tools/audit.mjs changes caffeine-half`），再按順序查本專案的 `README.md`、`docs/HANDOFF.md`、`docs/KNOWLEDGE.md`（必先完整讀完第一、二層且絕不擅改真人原話與憲法）、`docs/RIGHTS.md` 和 Git 工作區；預設嚴格隔離不讀其他專案。
- 討論定案、隱性技術取捨、解坑或換題時依共用庫 `docs/KNOWLEDGE.md` 自動追加重點；使用者說「`收尾`」時執行標準收尾 SOP。
- 交付內容修改後，先跑 `node tools/prepare-preview.mjs` 準備版號並重建離線單檔，再跑 `node --test tools/verify.mjs` 與共用庫 `stability-lint.mjs` / `stability-smoke.mjs` 驗證。
- 版號用小寫 `v` 加至少三位數（首版 `v001`，試作期頁首低調顯示 `v001 · Beta by TaiOne`）；`version.js` 嚴格保持 `const RELEASE = 'v001';` 不含 `Beta` 或署名。
- 新 App 首發遵守 GH 單線解耦：本對話完成本機驗收與 `main` 提交並釋放鎖，建倉、推送、Pages 啟用與投遞 `directory-queue` 統一由常駐「GH 發布員」處理。

## 本專案特有需求與分類

- 地區分類：**（C）可泛化工具**，不加 `data-region` 硬地區標記。
- 裝置優先順序：**一般全裝置工具**（行動優先單手速記，桌面 `1280×800` 雙欄對稱排版）。
- R053 分享歸類：**純個人日常紀錄工具**，分享按鈕（含可讀狀態摘要）置於「？」說明頁頂端，維持主頁 80/20 極簡。
- 隱私與醫學免責：100% 純前端、零後端、零上傳、離線單檔完整可用；清楚標示僅供衛教估算，非醫療建議。
- Beta 語系範圍：產品主 UI（`app.js` 的 `UI_TEXT`）完整提供繁體中文（`zh-TW`）與英文（`en`）；`locales.js` 保留完整 18 語系說明框架，`tools/directory-names.json` 已填妥 18 語系名稱；轉正前再補齊其餘 16 語系產品文案並通過 5 角色黑盒假人驗貨（Persona QA）。
