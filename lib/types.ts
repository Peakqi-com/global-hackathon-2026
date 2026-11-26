export const TAGS = ["AI", "Web3", "Developer", "Startup", "Student", "Open Source", "Online", "On-site"] as const;
export type Tag = (typeof TAGS)[number];

export const STATUSES = ["即將截止", "報名中", "已確認", "尚未公布", "待查證", "已結束"] as const;
export type Status = (typeof STATUSES)[number];

export type YesNo = "是" | "否" | "待查證";

export interface Hackathon {
  id: string;
  name: string;
  name_zh: string | null;
  organizer: string;
  url: string;
  type: string;
  tags: Tag[];
  region: string;
  format: "線上" | "實體" | "混合";
  registration_open: string | null;
  registration_deadline: string | null;
  event_start: string | null;
  event_end: string | null;
  prize: string;
  eligibility: string;
  taiwan_eligible: YesNo;
  individual_allowed: YesNo;
  cross_border_team: YesNo;
  cost: string;
  tech_fields: string[];
  source_url: string;
  verified_at: string;
  status: Status;
  note: string;
}

export interface ResourceCategory {
  id: string;
  name: string;
  name_en: string;
}

export interface Resource {
  id: string;
  name: string;
  provider: string;
  category: string;
  url: string;
  description: string;
  cost: "免費" | "免費額度" | "申請制" | "開源";
  verified_at: string;
}
