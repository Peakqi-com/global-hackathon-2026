"use client";

import { useState } from "react";
import type { Resource, ResourceCategory } from "@/lib/types";
import { t } from "@/lib/i18n";

export default function ResourceDirectory({ items, categories }: { items: Resource[]; categories: ResourceCategory[] }) {
  const [cat, setCat] = useState("");
  const groups = categories
    .filter((c) => !cat || c.id === cat)
    .map((c) => ({ ...c, list: items.filter((r) => r.category === c.id) }))
    .filter((g) => g.list.length);

  return (
    <section id="resources" className="border-t border-line bg-surface">
      <div className="mx-auto max-w-[1200px] px-6 py-16 sm:py-24">
        <p className="text-sm font-medium text-orange-text">{t.res.subtitle}</p>
        <h2 className="mt-1 font-serif text-3xl font-bold sm:text-4xl">{t.res.title}</h2>
        <div className="mt-8 flex flex-wrap gap-2">
          {[{ id: "", name: t.res.all }, ...categories].map((c) => (
            <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}
              className={`h-8 rounded-full border px-3.5 text-[13px] transition-colors ${cat === c.id ? "border-ink bg-ink text-paper" : "border-line text-ink-2 hover:border-ink hover:text-ink"}`}>
              {c.name}
            </button>
          ))}
        </div>
        <div className="mt-12 space-y-14">
          {groups.map((g) => (
            <div key={g.id}>
              <div className="flex items-baseline gap-3 border-b border-ink pb-3">
                <h3 className="font-serif text-xl font-semibold">{g.name}</h3>
                <span className="text-xs uppercase tracking-wider text-ink-3">{g.name_en}</span>
                <span className="tabular ml-auto text-xs text-ink-3">{g.list.length}</span>
              </div>
              <ul className="grid sm:grid-cols-2 lg:grid-cols-3">
                {g.list.map((r) => (
                  <li key={r.id} className="border-b border-line">
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="group block h-full py-4 pr-6">
                      <p className="flex items-baseline gap-2">
                        <span className="font-medium group-hover:underline group-hover:underline-offset-4">{r.name}</span>
                        <span className="text-ink-3 group-hover:text-ink" aria-hidden>↗</span>
                      </p>
                      <p className="mt-1 text-xs text-ink-3">{r.provider}・{r.cost}</p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-2">{r.description}</p>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
