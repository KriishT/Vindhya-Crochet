import type { Metadata } from "next";
import { Dancing_Script, Cormorant_Garamond, Nunito } from "next/font/google";
import "./globals.css";

/* ── Whimsical signature — hero logo, footer, about sign-off ── */
const dancingScript = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

/* ── Elegant display serif — all headings & card titles ── */
const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

/* ── Clean, rounded sans — body text, labels, buttons ── */
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const BASE_URL = "https://www.vindhyacrochets.in";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Vindhya Crochets — Handmade Crochet Gifts & Keepsakes",
    template: "%s | Vindhya Crochets",
  },
  description:
    "Shop handmade crochet keychains, flowers, plushies & more — lovingly made-to-order by Sunita. Every stitch tells a story. Custom colours welcome.",
  keywords: [
    "handmade crochet",
    "crochet gifts India",
    "amigurumi",
    "crochet keychains",
    "crochet flowers",
    "crochet plushies",
    "crochet bags",
    "crochet scrunchies",
    "crochet hair accessories",
    "crochet dream catcher",
    "made to order crochet",
    "custom crochet",
    "handmade gifts",
    "vindhya crochets",
  ],
  authors: [{ name: "Sunita — Vindhya Crochets" }],
  creator: "Vindhya Crochets",
  openGraph: {
    type: "website",
    url: BASE_URL,
    siteName: "Vindhya Crochets",
    title: "Vindhya Crochets — Handmade Crochet Gifts & Keepsakes",
    description:
      "Shop handmade crochet keychains, flowers, plushies & more — lovingly made-to-order. Every stitch tells a story.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Vindhya Crochets — Handmade with Love",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vindhya Crochets — Handmade Crochet Gifts & Keepsakes",
    description:
      "Shop handmade crochet keychains, flowers, plushies & more — lovingly made-to-order. Every stitch tells a story.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: BASE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${dancingScript.variable} ${cormorantGaramond.variable} ${nunito.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Store",
              name: "Vindhya Crochets",
              description:
                "Handmade crochet keychains, flowers, plushies and gifts — lovingly made-to-order by Sunita.",
              url: "https://www.vindhyacrochets.in",
              image: "https://www.vindhyacrochets.in/og-image.jpg",
              telephone: "+919819442373",
              sameAs: ["https://www.instagram.com/vindhyacrochets/"],
              priceRange: "₹",
              currenciesAccepted: "INR",
              paymentAccepted: "UPI, Bank Transfer",
              hasMap: "https://www.instagram.com/vindhyacrochets/",
            }),
          }}
        />
      </head>
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla) inject body attributes */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
