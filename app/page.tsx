import Image from "next/image";
import hackathons from "@/data/hackathons.json";
import resources from "@/data/resources.json";
import categories from "@/data/resource-categories.json";
import type { Hackathon, Resource, ResourceCategory } from "@/lib/types";
import { deriveStatus } from "@/lib/status";
import { t } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import HackathonExplorer from "@/components/HackathonExplorer";
import ResourceDirectory from "@/components/ResourceDirectory";

const H = hackathons as Hackathon[];
const R = resources as Resource[];
const C = categories as ResourceCategory[];

export default function Page() {
  const openNow = H.filter((h) => ["報名中", "即將截止"].includes(deriveStatus(h, SITE.updated))).length;
  const stats = [
    { n: H.length, label: t.hero.stats.hackathons },
    { n: R.length, label: t.hero.stats.resources },
    { n: openNow, label: t.hero.stats.open },
  ];
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
          <a href="#top" className="flex items-center gap-3" aria-label="PeakQi 奇鋒國際">
            <Image src="/peakqi-logo.png" alt="PeakQi" width={52} height={52} priority />
            <span className="hidden text-sm font-medium text-ink-2 sm:inline">Global Hackathon 2026</span>
          </a>
          <nav className="flex gap-6 text-sm text-ink-2">
            <a className="hover:text-ink" href="#hackathons">{t.nav.hackathons}</a>
            <a className="hover:text-ink" href="#resources">{t.nav.resources}</a>
            <a className="hover:text-ink" href="#about">{t.nav.about}</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="mx-auto max-w-[1200px] px-6 pb-16 pt-20 sm:pt-28">
          <p className="mb-6 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-ink-2">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden />
            {t.hero.eyebrow}
          </p>
          <h1 className="max-w-4xl font-serif text-[clamp(2.25rem,5.5vw,4rem)] font-bold leading-[1.15] tracking-tight">
            {t.siteNameZh}
          </h1>
          <p className="mt-3 font-serif text-lg font-semibold text-ink-2 sm:text-xl">{t.siteName}</p>
          <p className="mt-6 max-w-2xl leading-relaxed text-ink-2">{t.description}</p>
          <dl className="mt-12 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.label} className="bg-paper p-5">
                <dt className="text-xs text-ink-2">{s.label}</dt>
                <dd className={`tabular mt-1 font-serif text-3xl font-bold ${i === 2 ? "text-orange-text" : ""}`}>{s.n}</dd>
              </div>
            ))}
            <div className="bg-paper p-5">
              <dt className="text-xs text-ink-2">{t.hero.stats.updated}</dt>
              <dd className="tabular mt-2 text-lg font-medium">{SITE.updated}</dd>
            </div>
          </dl>
        </section>

        <HackathonExplorer items={H} today={SITE.updated} />
        <ResourceDirectory items={R} categories={C} />
      </main>

      <footer id="about" className="bg-ink text-paper">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <h2 className="font-serif text-xl font-semibold">{t.footer.aboutTitle}</h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-paper/75">{t.footer.about}</p>
          </div>
          <ul className="space-y-3 text-sm">
            <li><a className="underline-offset-4 hover:underline" href={SITE.repo} target="_blank" rel="noopener noreferrer">{t.footer.repo} ↗</a></li>
            <li><a className="underline-offset-4 hover:underline" href={`${SITE.repo}/blob/main/docs/SOURCES.md`} target="_blank" rel="noopener noreferrer">{t.footer.sources} ↗</a></li>
            <li><a className="underline-offset-4 hover:underline" href={`${SITE.repo}/blob/main/docs/MAINTENANCE.md`} target="_blank" rel="noopener noreferrer">{t.footer.maintain} ↗</a></li>
            <li className="tabular text-paper/75">{t.footer.updated}：{SITE.updated}</li>
          </ul>
          <div className="flex items-start gap-4">
            <Image src="/peakqi-logo.png" alt="PeakQi" width={72} height={72} />
            <div className="text-sm leading-relaxed">
              <p className="font-medium">{t.footer.brand}</p>
              <p className="text-paper/75">{t.footer.company}</p>
              <p className="text-paper/75">{t.footer.positioning}</p>
              <p className="mt-2"><a className="underline-offset-4 hover:underline" href={SITE.brandUrl} target="_blank" rel="noopener noreferrer">peakqi.com ↗</a></p>
            </div>
          </div>
        </div>
        <div className="border-t border-paper/15">
          <p className="mx-auto max-w-[1200px] px-6 py-5 text-xs text-paper/70">© 2026 PeakQi 奇鋒國際。競賽與資源名稱屬各主辦單位所有，本站僅整理公開資訊並連回官方頁面。</p>
        </div>
      </footer>
    </>
  );
}
