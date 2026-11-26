# 更新與維護指南

網站內容全部來自 `data/` 資料夾的 JSON。改資料、推到 GitHub `main`，Vercel 會自動重新部署，不用碰程式碼。

## 新增或修改一筆競賽（data/hackathons.json）
直接在 GitHub 網頁按鉛筆圖示編輯，複製一筆既有資料再改。欄位：

| 欄位 | 說明 |
|---|---|
| id | 唯一英文代號（kebab-case） |
| name / name_zh | 官方英文名／繁中說明（可 null） |
| organizer, url, type, region | 主辦、官方網址、類型、地區 |
| tags | 只能用 AI、Web3、Developer、Startup、Student、Open Source、Online、On-site |
| format | 線上／實體／混合 |
| registration_open, registration_deadline, event_start, event_end | `YYYY-MM-DD` 或 `null` |
| prize, eligibility, cost | 官方載明的內容；查不到寫「待查證」 |
| taiwan_eligible, individual_allowed, cross_border_team | 是／否／待查證 |
| tech_fields | 技術領域陣列 |
| source_url, verified_at | 查證來源與日期（每次更新都要改） |
| status | 已確認／尚未公布／報名中／即將截止／已結束／待查證 |
| note | 備註 |

有日期的資料，狀態會自動計算；`status` 只在沒有日期時使用。

## 新增資源（data/resources.json）
欄位：id、name、provider、category（對應 `resource-categories.json` 的 id）、url、description、cost（免費／免費額度／申請制／開源）、verified_at。

## 其他設定
- 最後更新日期：`lib/site.ts` 的 `updated`
- 介面文字：`lib/i18n.ts`（日後加英文版只要新增一組字串）
- 匯出 CSV：`npm run export:csv -- <資料夾>`

## 建議更新節奏
每月一次：把「已結束」的年度賽事查一次新屆日期；報名中的活動每兩週核對截止日。
