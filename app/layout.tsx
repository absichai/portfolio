import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abdeldjalil Sichaib | Enterprise AI & Agents",
  description:
    "Technical lead in enterprise AI and agentic systems, based in Dubai. 16+ years across infrastructure, cloud, data and AI. Ask my AI anything about me.",
  openGraph: {
    title: "Abdeldjalil Sichaib | Enterprise AI & Agents",
    description: "Technical lead in enterprise AI and agentic systems. Ask my AI anything about me.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=JetBrains+Mono:wght@400;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
