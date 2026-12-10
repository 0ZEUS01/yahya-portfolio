import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

const title = "Yahya Zini — Salesforce Developer & Full Stack Software Engineer";
const description =
  "30-second scannable portfolio: profile, education, top 3 demo-video projects, and experience with colleague endorsements.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Yahya Zini Portfolio",
    title,
    description,
    images: [
      {
        url: "/images/photo.png",
        width: 1200,
        height: 630,
        alt: "Yahya Zini — Salesforce Developer & Full Stack Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/photo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased selection:bg-[#6e1d2b] selection:text-white">
        {children}
      </body>
    </html>
  );
}