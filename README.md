# 2026 Global Hackathon Intelligence Platform｜全球黑客松與國際創新資源平台

整理 2026 年全球 Hackathon、國際科技大廠競賽、創業競賽與開發者資源的極簡網站。每筆資料附官方連結與查證日期。

- 技術：Next.js（App Router）＋ TypeScript ＋ Tailwind CSS，靜態資料，沒有資料庫、登入或後端 API
- 資料：`data/hackathons.json`（競賽，18 個欄位）、`data/resources.json`（資源）、`data/resource-categories.json`
- 部署：Vercel（推到 `main` 後自動重新部署）

## 本機開發
```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run export:csv -- .   # 匯出 CSV
```

## 文件
- [docs/PROJECT_PLAN.md](docs/PROJECT_PLAN.md)：專案計劃書
- [docs/SOURCES.md](docs/SOURCES.md)：資料來源與查證方法
- [docs/MAINTENANCE.md](docs/MAINTENANCE.md)：更新與維護指南
- [docs/COMPLETION_REPORT.md](docs/COMPLETION_REPORT.md)：完成度與未完成事項

© 2026 PeakQi 奇鋒國際（奇鋒國際有限公司 PEAKQI Co., Ltd.）
