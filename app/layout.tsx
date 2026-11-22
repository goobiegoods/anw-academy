import type { Metadata, Viewport } from "next";
import { EB_Garamond, IBM_Plex_Mono, Pinyon_Script } from "next/font/google";
import "./globals.css";

const garamond = EB_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-garamond", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });
const pinyon = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--font-pinyon", display: "swap" });

export const metadata: Metadata = {
  title: "Academy of Natural Wellness",
  description:
    "A school of traditional medicine. Homeopathy, herbal medicine and the healing traditions, taught patiently and in full, with a mentor who reads your work.",
};

export const viewport: Viewport = {
  themeColor: "#0B1510",
};

/**
 * Sets <html data-tod> from the visitor's own clock before first paint, so the
 * garden is lit correctly with no flash and no hydration mismatch. A student's
 * pinned light (localStorage "anw-light") wins. Re-checked every minute.
 */
const TOD_SCRIPT = `(function(){function t(){var p=null;try{p=localStorage.getItem('anw-light')}catch(e){}if(p&&p!=='auto')return p;var d=new Date(),h=d.getHours()+d.getMinutes()/60;return h>=5&&h<7.5?'dawn':h>=7.5&&h<17?'day':h>=17&&h<20?'dusk':'night'}var r=document.documentElement;r.dataset.tod=t();setInterval(function(){var n=t();if(r.dataset.tod!==n){r.dataset.tod=n;document.dispatchEvent(new CustomEvent('anw:tod',{detail:n}))}},60000)})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`h-full ${garamond.variable} ${plexMono.variable} ${pinyon.variable}`} data-tod="dusk" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: TOD_SCRIPT }} />
      </head>
      <body className="min-h-full bg-[#faf8f4] text-[#1a1a1a] font-sans">{children}</body>
    </html>
  );
}
