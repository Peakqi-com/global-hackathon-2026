import type { Metadata } from "next";
import { Noto_Sans_TC, Noto_Serif_TC } from "next/font/google";
import "./globals.css";
import { t } from "@/lib/i18n";

const sans = Noto_Sans_TC({ weight: ["400", "500", "700"], variable: "--font-noto-sans", display: "swap", preload: false });
const serif = Noto_Serif_TC({ weight: ["600", "700"], variable: "--font-noto-serif", display: "swap", preload: false });

export const metadata: Metadata = {
  title: `${t.siteName}｜${t.siteNameZh}`,
  description: t.description,
  openGraph: { title: t.siteName, description: t.description, type: "website", locale: "zh_TW" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant-TW" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
