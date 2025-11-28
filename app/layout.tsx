import type React from "react"
import type { Metadata, Viewport } from "next"
import { Cormorant_Garamond, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider } from "@/components/language-provider"
import "./globals.css"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://saffrajit.com"),
  title: {
    default: "SAFFRAJIT - Premium Kashmiri Saffron & Pure Himalayan Shilajit | The Power of Purity",
    template: "%s | SAFFRAJIT",
  },
  description:
    "Buy 100% authentic, lab-verified Kashmiri & Irani Saffron and Pure Himalayan Shilajit. Direct sourcing, zero adulteration, worldwide delivery. Experience the power of purity with SAFFRAJIT.",
  keywords: [
    "kashmiri saffron",
    "irani saffron",
    "pure saffron",
    "buy saffron online",
    "original saffron",
    "premium saffron",
    "shilajit",
    "pure shilajit",
    "himalayan shilajit",
    "authentic shilajit",
    "buy shilajit online",
    "ayurvedic products",
    "wellness products",
    "natural supplements",
    "saffrajit",
    "केसर",
    "शिलाजीत",
    "कश्मीरी केसर",
  ],
  authors: [{ name: "SAFFRAJIT" }],
  creator: "SAFFRAJIT",
  publisher: "SAFFRAJIT",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
    languages: {
      "en-IN": "/",
      "hi-IN": "/?lang=hi",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: "hi_IN",
    url: "https://saffrajit.com",
    siteName: "SAFFRAJIT",
    title: "SAFFRAJIT - Premium Kashmiri Saffron & Pure Himalayan Shilajit",
    description:
      "Buy 100% authentic, lab-verified Kashmiri & Irani Saffron and Pure Himalayan Shilajit. Direct sourcing, zero adulteration, worldwide delivery.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SAFFRAJIT - The Power of Purity",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SAFFRAJIT - Premium Kashmiri Saffron & Pure Himalayan Shilajit",
    description:
      "Buy 100% authentic, lab-verified Kashmiri & Irani Saffron and Pure Himalayan Shilajit. Experience the power of purity.",
    images: ["/og-image.jpg"],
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
  verification: {
    google: "your-google-verification-code",
  },
  category: "Health & Wellness",
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFF7ED" },
    { media: "(prefers-color-scheme: dark)", color: "#1C1917" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "SAFFRAJIT",
    url: "https://saffrajit.com",
    logo: "https://saffrajit.com/images/logo.png",
    description:
      "Premium Kashmiri & Irani Saffron and Pure Himalayan Shilajit. 100% Authentic, Lab Verified, Worldwide Delivery.",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9876543210",
      contactType: "sales",
      areaServed: "Worldwide",
      availableLanguage: ["English", "Hindi"],
    },
    sameAs: ["https://wa.me/919876543210"],
  }

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: [
      {
        "@type": "Product",
        position: 1,
        name: "Premium Kashmiri Saffron",
        description: "100% authentic Kashmiri saffron with rich aroma and deep natural color",
        brand: { "@type": "Brand", name: "SAFFRAJIT" },
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          priceCurrency: "INR",
        },
      },
      {
        "@type": "Product",
        position: 2,
        name: "Pure Himalayan Shilajit",
        description: "Lab-verified pure Himalayan shilajit rich in fulvic acid and minerals",
        brand: { "@type": "Brand", name: "SAFFRAJIT" },
        offers: {
          "@type": "Offer",
          availability: "https://schema.org/InStock",
          priceCurrency: "INR",
        },
      },
    ],
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="canonical" href="https://saffrajit.com" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      </head>
      <body className={`${cormorant.variable} ${inter.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange={false}>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
