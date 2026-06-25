// File: app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import "./halon-v4.css";
import "./halon-pages.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import LanguageProvider from "@/components/i18n/LanguageProvider";
import LanguageToggle from "@/components/i18n/LanguageToggle";

export const metadata: Metadata = {
  metadataBase: new URL("https://halongroup.net"),
  title: "Halon Group | Advanced Fire Protection Solutions",
  description:
    "Halon Group provides certified fire extinguishers, foam concentrates, pumps, suppression systems, fire retardants, and industrial fire protection solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Kumbh+Sans:wght@400;500;600;700&family=DM+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <LanguageProvider>
          <SmoothScrollProvider>
            <Header />
            <LanguageToggle />
            {children}
            <Footer />
          </SmoothScrollProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
