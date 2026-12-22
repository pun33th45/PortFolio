import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { profile } from "@/data/site";
import { activeTheme, themeCss } from "@/data/themes";
import "./globals.css";

const sans = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], variable: "--font-serif", weight: "400", style: "italic", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", weight: ["400", "500"], display: "swap" });

const title = `${profile.name}, ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description: `${profile.positioning} ${profile.availability}.`,
  openGraph: { type: "website", url: "/", title, description: profile.positioning, siteName: profile.name },
  twitter: { card: "summary_large_image", title, description: profile.positioning },
};

export const viewport: Viewport = { themeColor: activeTheme.paper };

// Dev-only theme preview (DevToggle) persists in localStorage; apply it before paint to avoid a flash.
const themeScript = `try{var t=localStorage.getItem("dev-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // data-theme / data-intro are set by inline scripts before hydration.
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss() }} />
        {process.env.NODE_ENV === "development" && <script dangerouslySetInnerHTML={{ __html: themeScript }} />}
      </head>
      <body>{children}</body>
    </html>
  );
}
