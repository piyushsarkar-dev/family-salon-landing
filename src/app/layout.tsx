import { BRAND, FAQ_ITEMS, PRICE_COLUMNS, SERVICES } from "@/lib/constants";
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

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BarberShop",
      name: BRAND.name,
      description:
        "Classic barbershop serving precision haircuts, skin fades, beard sculpting, and hot-towel straight-razor shaves since 2004.",
      foundingDate: "2004",
      priceRange: "$$",
      image: new URL("/images/street-facade.webp", siteUrl).toString(),
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "09:00",
          closes: "20:00",
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Barbershop Services",
        itemListElement: PRICE_COLUMNS[0].lines.map((line) => ({
          "@type": "Offer",
          priceCurrency: "USD",
          price: line.amount,
          itemOffered: {
            "@type": "Service",
            name: line.label,
          },
        })),
      },
      knowsAbout: SERVICES.map((service) => service.title),
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.title,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.content,
        },
      })),
    },
  ],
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
      <body className="bg-[#0F141E] text-[#F1EEE8]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
};

export default RootLayout;
