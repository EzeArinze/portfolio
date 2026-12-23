import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

import "./globals.css";
import { MotionProvider } from "./_components/motion-provider";
import { SiteHeader } from "./_components/site-header";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Eze Arinze — Personal Archive",
  description:
    "An independent software engineer documenting work, ideas and experiments.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
      >
        <MotionProvider>
          <div className="px-6 sm:px-10 lg:px-16">
            <SiteHeader />
          </div>

          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
