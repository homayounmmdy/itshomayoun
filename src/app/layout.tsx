import SiteFooter from "@/components/site/site-footer";
import SiteHeader from "@/components/site/site-header";
import ScrollFx from "@/components/site/scroll-fx";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "nextra-theme-blog/style.css";
import "@/styles/globals.css";
import "@/styles/site.css";
import { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "next-themes";
import { ViewTransitions } from "next-view-transitions";
import { Head } from "nextra/components";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} · روایت‌ها و تجربه‌ها`, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "./", languages: { fa: "/", en: "/en", "x-default": "/" }, types: { "application/rss+xml": "/rss.xml" } },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "fa_IR", images: ["/images/hero.webp"] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbfd" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

// Vazirmatn (variable, 100-900): Persian and Latin in one family, heavy weights for the big titles.
const font = localFont({
  src: "../../public/fonts/Vazirmatn-wght.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-sans",
});

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning className={font.variable}>
      <Head backgroundColor={{ dark: "#000000", light: "#fbfbfd" }} />
      <body>
        <ThemeProvider attribute="class">
          <ViewTransitions>
            <SiteHeader />
            <main className="site-main">{children}</main>
            <SiteFooter />
            <ScrollFx />
          </ViewTransitions>
        </ThemeProvider>
      </body>
    </html>
  );
}
