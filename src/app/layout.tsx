import type { Metadata } from "next";
import { DM_Sans, Space_Mono, Syncopate } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  variable: "--font-space-mono",
  weight: ["400", "700"],
  display: "swap",
});

const syncopate = Syncopate({
  subsets: ["latin"],
  variable: "--font-syncopate",
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NeuroVault — Neural Memory Interface",
  description: "Your memories. Permanent. Playable. Yours. The first wearable neural memory capture device.",
  keywords: ["neural interface", "memory device", "wearable", "neurotechnology", "NeuroVault"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${dmSans.variable} ${spaceMono.variable} ${syncopate.variable} antialiased selection:bg-teal selection:text-black`}
      >
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
