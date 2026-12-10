import type { Metadata, Viewport } from "next";
import dynamic from "next/dynamic";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";
import { ScrollProgress } from "@/components/navigation/ScrollProgress";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { MotionProvider } from "@/components/ui/MotionProvider";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

const CinematicCore = dynamic(
  () =>
    import("@/components/3d/CinematicCore").then((mod) => mod.CinematicCore),
  { ssr: false }
);

export const metadata: Metadata = {
  title: `${portfolioData.personal.fullName} — ${portfolioData.personal.role}`,
  description: `${portfolioData.personal.role}. ${portfolioData.personal.bioShort}`,
  keywords: [
    portfolioData.personal.fullName,
    portfolioData.personal.role,
    "Cybersecurity",
    "Ethical Hacking",
    "Software Development",
    "SLTC Research University",
    "Portfolio",
  ],
  authors: [{ name: portfolioData.personal.fullName }],
  creator: portfolioData.personal.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: `${portfolioData.personal.fullName} — ${portfolioData.personal.role}`,
    description: portfolioData.personal.bioShort,
    siteName: portfolioData.personal.fullName,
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
    <html
      lang="en"
      className={`dark ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans bg-[#08090b] text-[#f1f5f9] antialiased selection:bg-accent/25 selection:text-white relative min-h-screen">
        {/* Accessible Skip Navigation Link */}
        <a
          href="#main-content"
          className="visually-hidden focus:fixed focus:top-4 focus:left-4 focus:z-[10001] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-accent focus:text-[#08090b] focus:font-mono focus:text-xs focus:font-semibold focus:uppercase focus:tracking-wider focus:shadow-lg"
        >
          Skip to main content
        </a>

        {/* Subtle Ambient Film Grain */}
        <div className="ambient-noise" aria-hidden="true" />

        {/* Ambient Interactive Three.js Topology Field */}
        <CinematicCore />

        <MotionProvider>
          {/* GPU-Accelerated Scroll Progress Line */}
          <ScrollProgress />

          {/* Precision Optical Brackets Cursor (Fine Pointer Desktop) */}
          <CustomCursor />

          {/* Viewport Content Shell */}
          <div className="relative z-10 flex flex-col w-full">{children}</div>
        </MotionProvider>
      </body>
    </html>
  );
}
