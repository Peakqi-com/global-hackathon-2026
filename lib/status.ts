import type { Hackathon, Status } from "./types";
import { STATUSES } from "./types";

const DAY = 86_400_000;
const toTime = (d: string | null) => (d ? new Date(d + "T23:59:59Z").getTime() : null);

/** 有確定日期就依今天自動判斷；沒有就沿用資料檔標記的狀態。 */
export function deriveStatus(h: Hackathon, today: string): Status {
  const now = new Date(today + "T00:00:00Z").getTime();
  const end = toTime(h.event_end) ?? toTime(h.event_start);
  const deadline = toTime(h.registration_deadline);
  const open = toTime(h.registration_open);

  if (end !== null && end < now) return "已結束";
  if (deadline !== null) {
    if (deadline < now) return end !== null ? "已確認" : h.status === "已結束" ? "已結束" : "已確認";
    if (deadline - now <= 14 * DAY) return "即將截止";
    if (open !== null) return open <= now + DAY ? "報名中" : "已確認";
    return h.status === "報名中" ? "報名中" : h.status;
  }
  return h.status;
}

export const statusRank = (s: Status) => STATUSES.indexOf(s);

export function sortKey(h: Hackathon) {
  return h.registration_deadline ?? h.event_start ?? "9999-12-31";
}
