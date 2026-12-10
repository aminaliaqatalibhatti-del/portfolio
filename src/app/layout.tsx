import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, Source_Serif_4 } from "next/font/google";
import "./globals.css";

const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--sans", display: "swap" });
const serif = Source_Serif_4({ subsets: ["latin"], weight: ["400", "600"], variable: "--serif", display: "swap" });

export const metadata: Metadata = {
  title: "Amina Liaqat, Computer Science undergraduate",
  description: "Portfolio of Amina Liaqat: BS Computer Science student at LCWU building web and AI-assisted applications in Python, JavaScript and C++.",
  authors: [{ name: "Amina Liaqat" }],
};
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#16191d" }, { color: "#f6f7f8" }] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={`${sans.variable} ${serif.variable}`}>{children}</body></html>;
}
