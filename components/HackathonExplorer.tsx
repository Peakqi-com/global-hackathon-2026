"use client";

import { useEffect, useMemo, useState } from "react";
import type { Hackathon, Status, Tag } from "@/lib/types";
import { STATUSES, TAGS } from "@/lib/types";
import { deriveStatus, sortKey, statusRank } from "@/lib/status";
import { t } from "@/lib/i18n";

const dot: Record<Status, string> = {
  即將截止: "bg-orange",
  報名中: "bg-green",
  已確認: "bg-ink",
  尚未公布: "bg-ink-3",
  待查證: "border border-ink-3 bg-transparent",
  已結束: "bg-line",
};

const fmtRange = (a: string | null, b: string | null) =>
  !a ? t.hack.tbd : !b || a === b ? a : `${a} – ${b.slice(a.slice(0, 4) === b.slice(0, 4) ? 5 : 0)}`;

export default function HackathonExplorer({ items, today: buildDay }: { items: Hackathon[]; today: string }) {
  const [today, setToday] = useState(buildDay);
  const [q, setQ] = useState("");
  const [tags, setTags] = useState<Tag[]>([]);
  const [status, setStatus] = useState<Status | "">("");
  const [hideEnded, setHideEnded] = useState(false);

  useEffect(() => setToday(new Date().toISOString().slice(0, 10)), []);

  const rows = useMemo(
    () =>
      items
        .map((h) => ({ ...h, live: deriveStatus(h, today) }))
        .sort((a, b) => statusRank(a.live) - statusRank(b.live) || sortKey(a).localeCompare(sortKey(b))),
    [items, today],
  );

  const shown = rows.filter((h) => {
    if (status && h.live !== status) return false;
    if (hideEnded && h.live === "已結束") return false;
    if (tags.some((tag) => !h.tags.includes(tag))) return false;
    if (!q.trim()) return true;
    const hay = [h.name, h.name_zh, h.organizer, h.type, h.region, ...h.tech_fields].join(" ").toLowerCase();
    return q.toLowerCase().split(/\s+/).every((w) => hay.includes(w));
  });

  const toggle = (tag: Tag) => setTags((s) => (s.includes(tag) ? s.filter((x) => x !== tag) : [...s, tag]));
  const dirty = q || tags.length || status || hideEnded;

  return (
    <section id="hackathons" className="border-t border-line">
      <div className="mx-auto max-w-[1200px] px-6 py-16 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-orange-text">{t.hack.subtitle}</p>
            <h2 className="mt-1 font-serif text-3xl font-bold sm:text-4xl">{t.hack.title}</h2>
          </div>
          <p className="tabular text-sm text-ink-2" aria-live="polite">{t.hack.results(shown.length, items.length)}</p>
        </div>

        <div className="mt-8 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor="q">{t.hack.search}</label>
            <input id="q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.hack.search}
              className="h-11 flex-1 rounded-lg border border-line bg-surface px-4 text-[15px] placeholder:text-ink-3 focus:border-ink focus:outline-none" />
            <label className="sr-only" htmlFor="status">{t.hack.allStatus}</label>
            <select id="status" value={status} onChange={(e) => setStatus(e.target.value as Status | "")}
              className="h-11 rounded-lg border border-line bg-surface px-3 text-[15px] focus:border-ink focus:outline-none">
              <option value="">{t.hack.allStatus}</option>
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {TAGS.map((tag) => {
              const on = tags.includes(tag);
              return (
                <button key={tag} type="button" aria-pressed={on} onClick={() => toggle(tag)}
                  className={`h-8 rounded-full border px-3.5 text-[13px] transition-colors ${on ? "border-ink bg-ink text-paper" : "border-line bg-surface text-ink-2 hover:border-ink hover:text-ink"}`}>
                  {tag}
                </button>
              );
            })}
            <label className="ml-1 flex h-8 cursor-pointer items-center gap-2 px-2 text-[13px] text-ink-2">
              <input type="checkbox" checked={hideEnded} onChange={(e) => setHideEnded(e.target.checked)} className="accent-ink" />
              {t.hack.hideEnded}
            </label>
            {dirty ? (
              <button type="button" onClick={() => { setQ(""); setTags([]); setStatus(""); setHideEnded(false); }}
                className="h-8 px-2 text-[13px] text-orange-text underline-offset-4 hover:underline">{t.hack.clear}</button>
            ) : null}
          </div>
        </div>

        {shown.length === 0 ? (
          <p className="mt-10 rounded-xl border border-dashed border-line p-10 text-center text-ink-2">{t.hack.empty}</p>
        ) : (
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((h) => (
              <li key={h.id}>
                <a href={h.url} target="_blank" rel="noopener noreferrer"
                  className={`group flex h-full flex-col rounded-xl border border-line bg-surface p-5 transition-colors hover:border-ink ${h.live === "已結束" ? "opacity-70 hover:opacity-100" : ""}`}>
                  <div className="flex items-center justify-between gap-3 text-xs text-ink-2">
                    <span className="flex items-center gap-1.5 font-medium text-ink">
                      <span className={`h-2 w-2 rounded-full ${dot[h.live]}`} aria-hidden />{h.live}
                    </span>
                    <span className="truncate">{h.type}</span>
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold leading-snug">
                    {h.name}<span className="ml-1 text-ink-3 transition-colors group-hover:text-ink" aria-hidden>↗</span>
                  </h3>
                  {h.name_zh ? <p className="mt-1 text-sm text-ink-2">{h.name_zh}</p> : null}
                  <p className="mt-2 text-sm text-ink-2">{h.organizer}・{h.region}</p>
                  <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-4 text-[13px]">
                    <div><dt className="text-ink-3">{t.hack.deadline}</dt><dd className="tabular mt-0.5">{h.registration_deadline ?? t.hack.tbd}</dd></div>
                    <div><dt className="text-ink-3">{t.hack.date}</dt><dd className="tabular mt-0.5">{fmtRange(h.event_start, h.event_end)}</dd></div>
                    <div className="col-span-2"><dt className="text-ink-3">{t.hack.prize}</dt><dd className="mt-0.5 line-clamp-2">{h.prize}</dd></div>
                    <div><dt className="text-ink-3">{t.hack.format}</dt><dd className="mt-0.5">{h.format}</dd></div>
                    <div><dt className="text-ink-3">{t.hack.taiwan}</dt><dd className="mt-0.5">{h.taiwan_eligible}</dd></div>
                  </dl>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                    {h.tags.map((tag) => <span key={tag} className="rounded bg-paper px-2 py-0.5 text-[11px] text-ink-2">{tag}</span>)}
                  </div>
                  <p className="tabular mt-3 text-[11px] text-ink-3">{t.hack.verified} {h.verified_at}</p>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
