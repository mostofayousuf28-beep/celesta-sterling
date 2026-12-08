import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { themeInitScript } from "@/components/ThemeToggle";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Celesta Advisory | Strategy, Fundraising & Transformation Advisory",
    template: "%s | Celesta Advisory",
  },
  description: site.description,
  openGraph: {
    title: "Celesta Advisory",
    description: site.description,
    siteName: "Celesta Advisory",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Celesta Advisory" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
  icons: { icon: "/icon.png", apple: "/icon.png" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f3f7" },
    { media: "(prefers-color-scheme: dark)", color: "#0b070c" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Golos+Text:wght@400;500;600&family=Inter:wght@400;500;600&display=swap"
        />
      </head>
      <body>
        <div className="ambient" aria-hidden="true">
          <div className="ambient__blob ambient__blob--a" />
          <div className="ambient__blob ambient__blob--b" />
          <div className="ambient__blob ambient__blob--c" />
        </div>
        <Navbar />
        <div className="relative z-10">
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
