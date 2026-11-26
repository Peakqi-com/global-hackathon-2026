/** 介面字串集中管理；日後加英文版只要新增 en 物件並切換。 */
export const zhTW = {
  siteName: "2026 Global Hackathon Intelligence Platform",
  siteNameZh: "全球黑客松與國際創新資源平台",
  description:
    "整理 2026 年全球 Hackathon、國際科技大廠競賽、創業競賽與開發者資源。每筆附官方連結與查證日期，資料公開在 GitHub，可直接修改更新。",
  nav: { hackathons: "競賽", resources: "資源", about: "資料說明" },
  hero: {
    eyebrow: "Research deeply · Build simply",
    stats: { hackathons: "筆競賽", resources: "項資源", open: "目前可報名", updated: "最後更新" },
    cta: "瀏覽競賽",
  },
  hack: {
    title: "Global Hackathons",
    subtitle: "全球競賽",
    search: "搜尋名稱、主辦單位、技術領域…",
    allStatus: "全部狀態",
    hideEnded: "隱藏已結束",
    clear: "清除篩選",
    results: (n: number, total: number) => `顯示 ${n} / ${total} 筆`,
    empty: "沒有符合條件的競賽。試著換個關鍵字或清除篩選。",
    deadline: "報名截止",
    date: "活動日期",
    prize: "獎勵",
    format: "形式",
    taiwan: "台灣可參賽",
    tbd: "尚未公布",
    verified: "查證",
    source: "來源",
  },
  res: {
    title: "Global Resources",
    subtitle: "國際科技與創業資源",
    all: "全部",
  },
  footer: {
    aboutTitle: "資料說明",
    about:
      "資料以主辦單位官方網站、官方公告與官方平台頁面為準，每筆標註來源與查證日期。日期、獎金與資格可能變動，報名前請以官方頁面為準。本站不宣稱收錄全球所有競賽。",
    sources: "資料來源與查證方法",
    maintain: "如何更新資料",
    repo: "GitHub Repository",
    updated: "最後更新",
    brand: "PeakQi 奇鋒國際",
    company: "奇鋒國際有限公司 PEAKQI Co., Ltd.",
    positioning: "企業 AI 導入與系統整合團隊｜台灣台北市",
  },
};
export type Dict = typeof zhTW;
export const t: Dict = zhTW;
