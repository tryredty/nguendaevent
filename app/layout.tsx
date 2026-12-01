import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { ScrollReveal } from "@/components/scroll-reveal";
import { AppProviders } from "@/components/app-providers";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#080706",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://nguendaevent.vercel.app"),
  title: "Nguenda Event — L’excellence à chaque moment",
  description: "Décoration, location, traiteur et scénographie d’événements en Belgique et pays voisins.",
  icons: {
    icon: [{ url: "/images/logo2.jpg", type: "image/jpeg" }],
    shortcut: "/images/logo2.jpg",
    apple: "/images/logo2.jpg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fr">
      <head>
        <link crossOrigin="anonymous" href="https://fonts.googleapis.com" rel="preconnect" />
        <link crossOrigin="anonymous" href="https://fonts.gstatic.com" rel="preconnect" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AppProviders>
          {children}
          <ScrollReveal />
        </AppProviders>
      </body>
    </html>
  );
}
