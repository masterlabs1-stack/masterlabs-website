import { Inter, DM_Sans, Asap } from "next/font/google";
import { SITE, studioJsonLd } from "@/lib/seo";
import "./globals.css";

// Body fonts (under evaluation at /font-test).
// `Inter` = closest free match to DIN Next Light's body proportions.
// `DM Sans` = a more geometric, DIN-flavoured alternative.
const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-dm-sans",
});

// Brand display font for nav, headings, taglines.
// Asap has the rounded geometric character (round O, short E middle bar)
// the original Wix site uses. Combined with the scale tweaks in globals.css
// it reads as the squat / panoramic feel of DIN Next Light.
const asap = Asap({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-brand",
});

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Masterlabs — Mastering Services and Vinyl Cutting | Dublin",
    template: "%s | Masterlabs",
  },
  description:
    "Custom Analog & Digital Mastering Services. The first dedicated mastering suite in Ireland — Neumann VMS Special lathe, stem mastering, vinyl cutting, audio restoration.",
  keywords: [
    "Mastering",
    "Stem Mastering",
    "Online Mastering",
    "Vinyl Mastering",
    "Vinyl Cutting",
    "Audio Restoration",
    "Dolby Atmos",
    "Neumann VMS",
    "Neumann SX74",
    "Dublin",
    "Ireland",
  ],
  alternates: { canonical: SITE.url },
  openGraph: {
    type: "website",
    locale: "en_IE",
    url: SITE.url,
    siteName: SITE.name,
    title: "Masterlabs — Mastering Services and Vinyl Cutting | Dublin",
    description: SITE.shortDescription,
    images: [
      {
        url: "/brand/hero.png",
        width: 1200,
        height: 800,
        alt: "Masterlabs mastering console",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Masterlabs — Mastering Services and Vinyl Cutting",
    description: SITE.shortDescription,
    images: ["/brand/hero.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSans.variable} ${asap.variable}`}>
      <body className="font-sans bg-bg text-text antialiased">
        {/* JSON-LD structured data — Google reads this to know we're a
            real mastering studio in Boyle, Ireland. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(studioJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
