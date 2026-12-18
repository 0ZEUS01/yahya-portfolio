import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getCV } from "@/services/cv";
import { getProfile } from "@/services";
import Script from "next/script";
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

export const metadata = {
  icons: {
    icon: { url: "/images/portrait-icon.png", type: "image/png", sizes: "96x96" },
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "fr" }];
}

export default async function RootLayout({
  children,
  params,
}: LocaleProps & { children: React.ReactNode }) {
  const lang = await getLocale(params);
  const profile = getProfile();
  return (
    <html
      suppressHydrationWarning
      lang={lang}
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t;try{t=localStorage.getItem("theme")}catch{}document.documentElement.classList.toggle("dark",t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)})()`,
          }}
        />
      </head>
      <body
        id="top"
        className="font-sans antialiased selection:bg-[#6e1d2b] selection:text-white"
      >
        <a href="#main" className="sr-only focus:not-sr-only">
          {lang === "fr" ? "Aller au contenu" : "Skip to content"}
        </a>
        <Navbar lang={lang} name={profile.name} cv={getCV(lang)} />
        {children}
        <Footer profile={profile} fr={lang === "fr"} />
        {process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === "true" && (
          <Script
            src="/_vercel/insights/script.js"
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
