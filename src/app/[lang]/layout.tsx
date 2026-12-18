import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { getLocale, type LocaleProps } from "@/locale";
import "../globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

// Social crawlers need a public URL even when a build uses local defaults.
const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const siteUrl = configuredUrl?.startsWith("https://")
  ? configuredUrl
  : "https://yahya-portfolio-mu.vercel.app";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "fr" }];
}

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const lang = await getLocale(params);
  const title = lang === "fr"
    ? "Yahya Zini — Développeur Salesforce et ingénieur logiciel full stack"
    : "Yahya Zini — Salesforce Developer & Full Stack Software Engineer";
  const description = lang === "fr"
    ? "Découvrez mes projets Salesforce et web, ma formation et mon expérience professionnelle."
    : "Explore my Salesforce and web projects, education and work experience.";
  const image = {
    url: new URL(`/images/yahya-zini-${lang}.jpg`, siteUrl).href,
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: title,
  };
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    openGraph: {
      type: "website",
      siteName: "Yahya Zini Portfolio",
      locale: lang === "fr" ? "fr_FR" : "en_US",
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default async function RootLayout({ children, params }: LocaleProps & { children: React.ReactNode }) {
  const lang = await getLocale(params);
  return (
    <html lang={lang} className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased selection:bg-[#6e1d2b] selection:text-white">
        {children}
      </body>
    </html>
  );
}
