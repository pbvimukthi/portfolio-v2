
import type { Metadata, Viewport } from "next";
// @ts-expect-error: Global CSS import are handled by Next.js.
import "./globals.css";
import { portfolioData } from "@/data/portfolio";
import { ScrollProgress } from "@/components/navigation/ScrollProgress";
import { CinematicCore } from "@/components/3d/CinematicCore";
import { CustomCursor } from "@/components/ui/CustomCursor";

export const metadata: Metadata = {
  title: `${portfolioData.personal.fullName}`,
  description: `${portfolioData.personal.role}. ${portfolioData.personal.bioShort}`,
  keywords: [
    "Portfolio",
    "Creative Developer",
    "Three.js",
    "WebGL",
    "Next.js",
    "TypeScript",
    "Interactive 3D",
    portfolioData.personal.fullName,
  ],
  authors: [{ name: portfolioData.personal.fullName }],
  creator: portfolioData.personal.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://portfolio.example.com",
    title: `${portfolioData.personal.fullName}`,
    description: portfolioData.personal.bioShort,
    siteName: `${portfolioData.personal.fullName} `,
  },
};

export const viewport: Viewport = {
  themeColor: "#08090b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#08090b] text-[#f1f5f9] antialiased selection:bg-accent/20 selection:text-white relative min-h-screen overflow-x-hidden">
        {/* Ambient Film Grain Texture */}
        <div className="ambient-noise" aria-hidden="true" />

        {/* Scroll Progress Indicator */}
        <ScrollProgress />

        {/* Global Recurring 3D Visual Centerpiece */}
        <CinematicCore />

        {/* Fluid Precision Cursor (Desktop) */}
        <CustomCursor />

        {/* Main Viewport Content */}
        <main className="relative z-10 flex flex-col w-full">
          {children}
        </main>
      </body>
    </html>
  );
}
