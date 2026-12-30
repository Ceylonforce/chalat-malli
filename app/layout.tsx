import type { Metadata } from "next";
import { Noto_Sans_Sinhala, Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const notoSinhala = Noto_Sans_Sinhala({
  subsets: ["sinhala", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-noto-sinhala",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://chalatmalli.example.com"),
  title: "Chalat Malli (චාලට් මල්ලි) — Official Creator Portfolio",
  icons: {
    icon: "/images/chalat-malli-logo.jpg",
    apple: "/images/chalat-malli-logo.jpg",
  },
  description:
    "ගමේ කතා, හිනා කතා... Village stories, relatable Sri Lankan comedy skits, and unforgettable laughs from Chalat Malli on YouTube.",
  keywords: [
    "Chalat Malli",
    "චාලට් මල්ලි",
    "Sinhala comedy",
    "Sri Lankan YouTube",
    "village comedy",
    "Bokka",
    "ගමේ කතා",
  ],
  openGraph: {
    title: "Chalat Malli (චාලට් මල්ලි) — ගමේ කතා, හිනා කතා!",
    description:
      "Village stories. Unforgettable laughs. Welcome to the official world of Chalat Malli on YouTube.",
    type: "website",
    locale: "si_LK",
    siteName: "Chalat Malli",
    images: [
      {
        url: "/images/hero-village.jpg",
        width: 1200,
        height: 675,
        alt: "Chalat Malli — Sri Lankan village morning landscape",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chalat Malli (චාලට් මල්ලි) — Official Creator Portfolio",
    description:
      "ගමේ කතා, හිනා කතා... Welcome to the world of Chalat Malli on YouTube.",
    images: ["/images/hero-village.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="si"
      className={`${notoSinhala.variable} ${fraunces.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream text-charcoal font-sans overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
