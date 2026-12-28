import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Great_Vibes, Plus_Jakarta_Sans } from "next/font/google";
import { loveStoryConfig } from "@/config/loveStoryConfig";
import "./globals.css";

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-handwritten",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: loveStoryConfig.siteTitle,
  description: loveStoryConfig.siteDescription,
  openGraph: {
    title: loveStoryConfig.siteTitle,
    description: loveStoryConfig.siteDescription,
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: loveStoryConfig.theme.blush,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${greatVibes.variable} ${cormorant.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full overflow-x-hidden bg-[#FFF7F1] font-sans text-[#4A2735] selection:bg-[#f8bbd0]/60 selection:text-[#4A2735]">
        {children}
      </body>
    </html>
  );
}
