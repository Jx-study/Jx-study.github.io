# Jx-study.github.io

鄭錦鑫（Julian）的個人作品集網站，收錄專案、運動紀錄與戶外活動。

網站：https://jx-study.github.io/

## 技術棧

- React 19 + Vite + TypeScript
- SCSS Modules，顏色走 CSS 變數，執行期切換深色模式
- hash 路由（`#/build/codepulse`），GitHub Pages 沒有 SPA fallback
- 介面支援中文與英文

## 開發

```bash
npm install
npm run dev      # 本機開發伺服器
npm run build    # 型別檢查並輸出到 dist/
npm run lint     # ESLint
npm run routes   # 從 gpx/ 產生 MOVE 頁首的路線資料
```

`npm run routes` 讀取 repo 根目錄的 `gpx/`，這個資料夾含精確座標，不進版控。

## 內容

- 專案、運動數據、戶外紀錄、筆記放在 `src/data/<locale>/*.json`，`zh` 與 `en` 各一份
- 介面文字放在 `src/i18n/ui.<locale>.ts`
- 圖片放在 `public/`，路徑寫在 JSON；路徑為 `null` 時顯示佔位圖
