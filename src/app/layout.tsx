import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import ScrollProgress from "@/components/ui/ScrollProgress";
import CustomCursor   from "@/components/ui/CustomCursor";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Amina Liaqat — AI & Software Developer",
  description:
    "Computer Science undergraduate at Lahore College for Women University focused on Artificial Intelligence, Backend Development, and Software Engineering.",
  keywords: [
    "AI & Software Developer", "Backend Developer", "Python", "FastAPI", "Flask",
    "React", "Machine Learning", "Hackathon", "Amina Liaqat",
  ],
  authors: [{ name: "Amina Liaqat" }],
  creator: "Amina Liaqat",
  metadataBase: new URL("https://aminaliaqat.dev"),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://aminaliaqat.dev",
    title: "Amina Liaqat — AI & Software Developer",
    description: "Computer Science undergraduate building practical software and AI-powered applications.",
    siteName: "Amina Liaqat Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Amina Liaqat — AI & Software Developer",
    description: "Backend development, software engineering, and AI-powered applications.",
    creator: "@aminaliaqat",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#09090E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Amina Liaqat",
    jobTitle: "AI & Software Developer",
    description: "Computer Science undergraduate focused on Artificial Intelligence, Backend Development, and Software Engineering.",
    url: "https://aminaliaqat.dev",
    sameAs: [
      "https://github.com/aminaliaqatalibhatti-del",
      "https://www.linkedin.com/in/amina-liaqat-6549473a2",
    ],
    knowsAbout: ["Backend Development", "Python", "FastAPI", "Machine Learning", "React", "Software Engineering"],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased overflow-x-hidden`}
        style={{ background: "#09090E", color: "#F0EEE9" }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ScrollProgress />
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
