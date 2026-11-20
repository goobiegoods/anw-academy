import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Academy of Natural Wellness",
  description:
    "A school of traditional medicine. Homeopathy, herbal medicine and the healing traditions, taught patiently and in full, with a mentor who reads your work.",
};

export const viewport: Viewport = {
  themeColor: "#0B1510",
};

/*
 * Fonts load from a stylesheet link rather than next/font/google so that
 * builds work without network access to Google Fonts. The same families are
 * @imported in globals.css as a fallback for older routes.
 */
const FONT_HREF =
  "https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=IBM+Plex+Mono:ital,wght@0,400;0,500;1,400&family=Pinyon+Script&family=Space+Grotesk:wght@400;500;600&display=swap";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href={FONT_HREF} rel="stylesheet" />
      </head>
      <body className="min-h-full bg-[#faf8f4] text-[#1a1a1a] font-sans">
        {children}
      </body>
    </html>
  );
}
