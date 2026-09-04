import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { AnalyticsEvents } from "@/components/AnalyticsEvents";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import "./globals.css";

const displayFont = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

const bodyFont = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hotelthesuncity.com"),
  title: {
    default: "Hotel The Suncity | Stay, Gather & Celebrate in Bhubaneswar",
    template: "%s | Hotel The Suncity",
  },
  description: "Hotel rooms, banquet halls, wedding venues, meeting spaces and dining in Patrapada, Bhubaneswar—at Hotel The Suncity.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Hotel The Suncity",
    title: "Hotel The Suncity | Stay. Gather. Celebrate.",
    description: "Thoughtful stays and memorable celebrations in Patrapada, Bhubaneswar.",
    images: [{ url: "/images/latest/hero-exterior.webp", width: 1672, height: 941, alt: "Hotel The Suncity exterior at dusk" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotel The Suncity | Stay. Gather. Celebrate.",
    description: "Thoughtful stays and memorable celebrations in Patrapada, Bhubaneswar.",
    images: ["/images/latest/hero-exterior.webp"],
  },
  icons: { icon: "/images/originals/branding/logo.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${displayFont.variable} ${bodyFont.variable}`}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <AnalyticsEvents />
      </body>
    </html>
  );
}
