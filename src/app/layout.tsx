import type { Metadata, Viewport } from "next";
import { DM_Sans } from "next/font/google";
import type { CSSProperties, ReactNode } from "react";
import { BackToTop } from "@/components/BackToTop";
import { CursorTag } from "@/components/CursorTag";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Inspector } from "@/components/Inspector";
import { InterruptDialog } from "@/components/Interrupt";
import { Notes } from "@/components/Notes";
import { Nudges } from "@/components/Nudges";
import { Providers } from "@/components/Providers";
import { ScrollThumb } from "@/components/ScrollThumb";
import { Toolbar } from "@/components/Toolbar";
import { site } from "@/content";
import { siteUrl } from "@/lib/links";
import "./globals.css";

const dmSans = DM_Sans({ subsets: ["latin", "latin-ext"], axes: ["opsz"], variable: "--font-dm-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name} · ${site.role}`, template: `%s · ${site.name}` },
  description: `${site.name} is a ${site.role.toLowerCase().replace(/, ([^,]*)$/, " and $1")} from ${site.city}. ${site.intro}`,
  authors: [{ name: site.name }],
  openGraph: { type: "website", siteName: site.name, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

// Plays the opening curtain once per visit, before the first paint
const introScript = `document.documentElement.classList.add("own-scroll");try{if(!sessionStorage.getItem("intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.intro="";sessionStorage.setItem("intro","1")}}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={dmSans.variable}
      style={{ "--accent": site.accent } as CSSProperties}
      suppressHydrationWarning
    >
      <body className="font-sans">
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <div className="intro" aria-hidden>
          <span className="intro-name">Listening…</span>
          <span className="intro-bars">
            <i /> <i /> <i /> <i /> <i />
          </span>
        </div>
        <noscript>
          <style>{`[data-reveal],[data-sticker]{opacity:1!important;transform:none!important}[data-curtain]{display:none}[data-el]{translate:none!important;rotate:none!important}.word{opacity:1!important;transform:none!important}.bubble .bubble-text,.chat-caption-wait{opacity:1!important;transform:none!important}.bubble-dots{display:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only rounded-full bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]"
        >
          Skip to content
        </a>
        <Providers>
          <Header />
          <main id="main" className="overflow-x-clip">{children}</main>
          <Footer />
          <BackToTop />
          <ScrollThumb />
          <CursorTag />
          <InterruptDialog />
          <Nudges />
          <Toolbar />
          <Inspector />
          <Notes />
        </Providers>
      </body>
    </html>
  );
}
