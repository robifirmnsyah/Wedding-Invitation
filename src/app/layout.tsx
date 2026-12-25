import type { Metadata, Viewport } from "next";
import {
  Amiri,
  Great_Vibes,
  Lora,
  Playfair_Display,
  Poppins,
} from "next/font/google";
import config, { isTasyakur } from "@/lib/config";
import "./globals.css";
import "./mahogany.css";
import "./mahogany-reference.css";

const display = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const serifNum = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-serif-num",
  display: "swap",
});

const body = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const arabic = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-arabic",
  display: "swap",
});

const accent = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-accent",
  display: "swap",
});

const groom = config.couple.groom.shortName;
const bride = config.couple.bride.shortName;
const person1 = isTasyakur ? groom : bride;
const person2 = isTasyakur ? bride : groom;
const fullName1 = isTasyakur
  ? config.couple.groom.name
  : config.couple.bride.name;
const fullName2 = isTasyakur
  ? config.couple.bride.name
  : config.couple.groom.name;

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");
const siteUrl = rawSiteUrl.startsWith("http")
  ? rawSiteUrl
  : `https://${rawSiteUrl}`;
const normalizedSiteUrl = siteUrl.replace(/\/$/, "");

const shareTitle = isTasyakur
  ? `Tasyakur Menjelang Pernikahan ${person1} & ${person2}`
  : `The Wedding of ${person1} & ${person2}`;
const shareDescription = isTasyakur
  ? `Tasyakur Menjelang Pernikahan ${fullName1} & ${fullName2}`
  : "Selasa, 05 Januari 2027";
const ogImagePath = "/assets/couple/og-cover.jpg?v=3";

export const metadata: Metadata = {
  metadataBase: new URL(normalizedSiteUrl),
  title: shareTitle,
  description: shareDescription,
  icons: {
    icon: "/monogram.svg",
    apple: "/monogram.svg",
  },
  openGraph: {
    title: shareTitle,
    description: shareDescription,
    url: "/",
    siteName: shareTitle,
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: ogImagePath,
        secureUrl: `${normalizedSiteUrl}${ogImagePath}`,
        width: 1200,
        height: 900,
        type: "image/jpeg",
        alt: `${person1} & ${person2}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description: shareDescription,
    images: [ogImagePath],
  },
};

export const viewport: Viewport = {
  themeColor: "#4A2420",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="id"
      className={`${display.variable} ${body.variable} ${arabic.variable} ${accent.variable} ${serifNum.variable}`}
    >
      <body className="bg-ivory-50 font-body text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
