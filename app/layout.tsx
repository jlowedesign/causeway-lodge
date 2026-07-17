import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

import logoImage from "../assets/logo_no_bg.png";
import propertyImage from "../images/day.png";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

const leiko = localFont({
  src: "../fonts/Leiko-Regular.otf",
  display: "swap",
  variable: "--font-leiko"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Causeway Lodge | Accommodation on the Causeway Coast",
  description:
    "Stay at Causeway Lodge, a peaceful and highly rated guesthouse near Northern Ireland's Causeway Coast. Call 07735 961846 to make a booking.",
  openGraph: {
    title: "Causeway Lodge | Accommodation on the Causeway Coast",
    description:
      "Stay at Causeway Lodge, a peaceful and highly rated guesthouse near Northern Ireland's Causeway Coast. Call 07735 961846 to make a booking.",
    images: [
      {
        url: propertyImage.src,
        width: propertyImage.width,
        height: propertyImage.height,
        alt: "Causeway Lodge exterior"
      }
    ],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Causeway Lodge | Accommodation on the Causeway Coast",
    description:
      "Stay at Causeway Lodge, a peaceful and highly rated guesthouse near Northern Ireland's Causeway Coast. Call 07735 961846 to make a booking.",
    images: [propertyImage.src]
  },
  icons: {
    icon: logoImage.src,
    apple: logoImage.src
  }
};

export const viewport: Viewport = {
  themeColor: "#fefbf9"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={leiko.variable}>
      <body>{children}</body>
    </html>
  );
}
