import { Analytics } from "@/components/analytics";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";
import { foldMono, foldSans, foldSerif } from "./fonts";
import "./globals.css";

const SITE_TITLE = "zjy365 — Developer & Builder";

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),
  title: {
    default: SITE_TITLE,
    template: `%s | ${DATA.name}`,
  },
  description: DATA.description,
  openGraph: {
    title: SITE_TITLE,
    description: DATA.description,
    url: DATA.url,
    siteName: DATA.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "zjy365 — Small tools. Real problems.",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: DATA.description,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${foldSerif.variable} ${foldSans.variable} ${foldMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-white text-[#1b1b1b] antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
