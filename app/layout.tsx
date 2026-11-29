import type { Metadata } from "next";
import { Schibsted_Grotesk, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

// Başlıklar: gazete kökenli, sade bir grotesk (eski hali Fraunces serif'ti; geri dönmek için git'te önceki commit).
const display = Schibsted_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
});

const sans = Hanken_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.victorydgtl.com"),
  title: "Victory Digital — Growth systems for course creators and service businesses",
  description:
    "Meta Ads for online course creators, AI agents for small teams and Local SEO for local businesses. A small, hands-on growth studio.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Victory Digital",
    description:
      "Meta Ads for online course creators, AI agents for small teams and Local SEO for local businesses.",
    url: "https://www.victorydgtl.com",
    siteName: "Victory Digital",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Victory Digital — Growth systems for course creators and service businesses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Victory Digital — Growth systems for course creators and service businesses",
    description:
      "Meta Ads for online course creators, AI agents for small teams and Local SEO for local businesses. A small, hands-on growth studio.",
    images: ["/opengraph-image"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Victory Digital",
  url: "https://www.victorydgtl.com",
  email: "hello@victorydgtl.com",
  logo: "https://www.victorydgtl.com/brand/mark.svg",
  description:
    "Meta Ads for online course creators, AI agents for small teams and Local SEO for local businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
