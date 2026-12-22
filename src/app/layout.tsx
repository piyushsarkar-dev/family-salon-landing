import { BRAND } from "@/lib/constants";
import { archivo, dmMono, instrumentSerif, inter } from "@/lib/fonts";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F141E",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${BRAND.name} — Classic Barbershop & Grooming`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    "Since 2004, Family Salon has been a home for classic barbering — precision haircuts, skin fades, beard trims, and hot-towel straight-razor shaves.",
  keywords: [
    "Family Salon",
    "classic barbershop",
    "men's haircut",
    "skin fade",
    "beard trim",
    "hot towel shave",
    "straight razor shave",
    "family grooming",
  ],
  authors: [{ name: BRAND.name }],
  creator: BRAND.name,
  applicationName: BRAND.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: `${BRAND.name} — Classic Barbershop & Grooming`,
    description:
      "Classic cuts, closer shaves, and calm attention to detail for every generation since 2004.",
    siteName: BRAND.name,
    images: [
      {
        url: "/images/street-facade.webp",
        width: 1344,
        height: 756,
        alt: `${BRAND.name} barbershop storefront facade at night`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — Classic Barbershop & Grooming`,
    description:
      "Classic cuts, closer shaves, and calm attention to detail for every generation since 2004.",
    images: ["/images/street-facade.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.ico",
  },
};


type RootLayoutProps = {
  children: ReactNode;
};

const RootLayout = ({ children }: Readonly<RootLayoutProps>) => {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${instrumentSerif.variable} ${inter.variable} ${dmMono.variable} antialiased`}
      suppressHydrationWarning>
      <body className="bg-[#0F141E] text-[#F1EEE8]">{children}</body>
    </html>
  );
};

export default RootLayout;
