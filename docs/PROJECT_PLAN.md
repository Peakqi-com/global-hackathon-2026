# 專案計劃書（精簡版）｜2026 Global Hackathon Intelligence Platform

> 精簡版：預算限制下先寫各章重點，完整 35–50 頁版待後續補寫。

1. **Executive Summary｜執行摘要**：用一個靜態網站整合 2026 年全球 Hackathon、大廠競賽、創業競賽與國際資源。首版收錄 66 筆競賽、58 項資源，每筆都有官方來源與查證日期。
2. **Project Background｜專案背景**：競賽資訊分散在 Devpost、ETHGlobal、Kaggle 和各大廠官網，日期與資格常常變動，台灣參賽者要逐一查證。
3. **Problem Statement｜問題定義**：找不到（分散）、不確定（缺查證日期）、不知道能不能參加（台灣資格不明）。
4. **Global Research｜全球研究**：涵蓋 14 家國際科技企業，以及 NASA Space Apps、ETHGlobal、MLH、Kaggle、Zindi、大學 hackathon、Hult Prize 等平台與競賽。資料與來源見 `data/hackathons.json`、`SOURCES.md`。
5. **Market Analysis｜市場分析**：使用者是學生、開發者與早期新創。2026 年 AI Agent 主題的競賽占比明顯上升（見資料集 tags）。
6. **Competitive Analysis｜競品分析**：Devpost、MLH、DoraHacks 都只收自家平台的活動；本站做跨平台彙整，並標出台灣能不能參加與查證日期。
7. **Target Audience｜目標使用者**：台灣與亞洲的學生、開發者、新創團隊。
8. **Value Proposition｜核心價值**：跨平台、附查證、可篩選、資料開源。
9. **Product Strategy｜產品策略**：Research deeply, build simply。先做單頁 MVP，之後再擴充資料量。
10. **MVP Definition｜最小可行產品**：Hero、競賽（搜尋與篩選）、資源（分類）、Footer。不做資料庫、登入、後端。
11. **UI/UX Design｜介面設計**：奇鋒 CIS，象牙白、墨色、中性灰，橘色只當強調色；標題用 Noto Serif TC，內文用 Noto Sans TC。
12. **Technical Architecture｜技術架構**：Next.js App Router、TypeScript、Tailwind v4，全站靜態預渲染。
13. **Data Architecture｜資料架構**：JSON 欄位定義見 `lib/types.ts`。狀態由 `lib/status.ts` 依日期自動計算。
14. **Implementation Plan｜實作計畫**：Phase 01–10，見 COMPLETION_REPORT。
15. **Deployment Strategy｜部署策略**：GitHub main 分支接 Vercel 自動部署。
16. **Risk Assessment｜風險評估**：資料過期（每月查一次）、第三方來源（標待查證）、商標（不用企業 Logo）。
17. **Testing & Validation｜測試與驗證**：建置通過、正式網址回 200、連結檢查、桌機與手機截圖。
18. **Maintenance Plan｜維護計畫**：見 `MAINTENANCE.md`。
19. **Future Roadmap｜未來發展**：英文版、行事曆匯出、自動連結檢查（GitHub Actions）、社群投稿（PR）。
20. **References｜參考資料**：各筆 `source_url`。
