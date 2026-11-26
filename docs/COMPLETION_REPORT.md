# 完成度與未完成事項報告（2026-11-27）

## 已完成
- 競賽資料集 66 筆，18 個欄位齊全，每筆都有 source_url 與 verified_at。狀態分布：已結束 42、已確認 9、待查證 7、報名中 5、尚未公布 2、即將截止 1
- 資源清單 58 筆，分 11 類
- 單頁網站：搜尋、8 個標籤篩選、狀態篩選、隱藏已結束、空結果提示；資源依分類篩選；響應式
- GitHub：https://github.com/Peakqi-com/global-hackathon-2026（public）
- Vercel：https://global-hackathon-2026-three.vercel.app（正式環境回 200），已連 GitHub，推送到 main 會自動部署

## 未完成／限制
- 完整版國際級計劃書（35–50 頁 PDF）沒有完成。本次預算上限 $5，`PROJECT_PLAN.md` 只寫了精簡版
- 設計審查只做 1 輪截圖（桌機、手機），計畫是 2 輪
- 沒有跑 Lighthouse，也沒有正式做 20% 第二輪獨立查核
- 手機截圖用 Chrome headless 390 寬拍，右側被裁切。可能是 headless 最小視窗寬度造成的，需要用真機或 DevTools 確認
- 部分來源只有第三方網站：Hult Prize 2027 截止日、AIMO Progress Prize 3、Hack-Nation、TreeHacks 2027、Junction 2026、HackMIT 2026、ETHGlobal Mumbai／Tokyo、XPRIZE Build with Gemini、Meta Llama Band of Agents。各筆 note 已註明
- 「台灣可參賽」大多是「待查證」：官方沒有明確排除台灣，也沒有明確寫可以參加
- 連結檢查：抽測的連結中，Microsoft for Startups、Stack Overflow、Cloud Skills Boost、Emergent Ventures 回 403。研判是網站阻擋自動請求，人工開啟正常。GitHub Models 的舊網址回 404，已修正
- Anthropic、Meta、Vercel、Cloudflare、Intel 沒有查到 2026-12 之後的新活動
