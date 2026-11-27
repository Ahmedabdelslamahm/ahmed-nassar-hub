import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import Script from "next/script";
import { getSiteUrl, isExternalUrl, siteConfig } from "@/data/site";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

const siteUrl = getSiteUrl();
const metadataBaseUrl = siteUrl || "http://localhost:3000";

export const viewport: Viewport = {
  themeColor: "#080D17",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(metadataBaseUrl),
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  applicationName: "Ahmed Abdelsalam Nassar — Digital Hub",
  authors: [
    { name: "Ahmed Abdelsalam Nassar", ...(siteUrl ? { url: siteUrl } : {}) },
  ],
  creator: "Ahmed Abdelsalam Nassar",
  keywords: [
    "Ahmed Abdelsalam Nassar",
    "Ahmed Nassar",
    "Communication Engineer",
    "Software Developer",
    "Portfolio",
    "Engineering",
    "Web Development",
    "Egypt",
  ],
  alternates: siteUrl ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["ar_EG"],
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    siteName: "Ahmed Abdelsalam Nassar",
    ...(siteUrl ? { url: siteUrl } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  appleWebApp: {
    capable: true,
    title: "Ahmed Abdelsalam Nassar",
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
};

const localeInitScript = `(function(){try{var q=new URLSearchParams(window.location.search).get("lang");var l=q==="ar"||q==="en"?q:window.localStorage.getItem("an-locale");if(l==="ar"){var r=document.documentElement;r.lang="ar";r.dir="rtl";r.dataset.locale="ar";}}catch(e){}})();`;

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ahmed Abdelsalam Nassar",
  alternateName: "AHMED ABDELSALAM NASSAR",
  jobTitle: "Communication Engineer | Software Developer",
  description: siteConfig.seo.description,
  ...(siteUrl
    ? { url: siteUrl, image: `${siteUrl}${siteConfig.profileImage}` }
    : {}),
  address: {
    "@type": "PostalAddress",
    addressCountry: "EG",
  },
  sameAs: siteConfig.socials
    .map((social) => social.url)
    .filter((url) => isExternalUrl(url)),
  knowsAbout: siteConfig.about.skills,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${inter.variable} ${jetbrainsMono.variable} ${arabic.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-bg-primary font-sans text-text-main antialiased">
        <Script
          id="locale-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: localeInitScript }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
