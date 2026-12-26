import type { Metadata } from "next";
import { Bodoni_Moda, DM_Sans } from "next/font/google";
import { AnalyticsEvents } from "@/components/AnalyticsEvents";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { GalleryProvider } from "@/components/GalleryProvider";
import { MotionCoordinator } from "@/components/MotionCoordinator";
import "./globals.css";
import "./cinematic.css";
import "./overhaul.css";
import "./suncity.css";
import "./hospitality.css";

const displayFont = Bodoni_Moda({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
});

const bodyFont = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hotelthesuncity.com"),
  title: {
    default: "Hotel The Suncity | The Art of Arriving in Bhubaneswar",
    template: "%s | Hotel The Suncity",
  },
  description:
    "Hotel rooms, banquet halls, wedding venues, meeting spaces and dining in Patrapada, Bhubaneswar—at Hotel The Suncity.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Hotel The Suncity",
    title: "Hotel The Suncity | The Art of Arriving",
    description:
      "Thoughtful stays and memorable celebrations in Patrapada, Bhubaneswar.",
    images: [
      {
        url: "/images/property/reception-arrival.jpg",
        width: 2560,
        height: 1707,
        alt: "Reception at Hotel The Suncity",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotel The Suncity | The Art of Arriving",
    description:
      "Thoughtful stays and memorable celebrations in Patrapada, Bhubaneswar.",
    images: ["/images/property/reception-arrival.jpg"],
  },
  icons: { icon: "/images/originals/branding/logo.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${displayFont.variable} ${bodyFont.variable}`}>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <GalleryProvider>
          <SiteHeader />
          {children}
          <SiteFooter />
          <MotionCoordinator />
        </GalleryProvider>
        <AnalyticsEvents />
      </body>
    </html>
  );
}
