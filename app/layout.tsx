import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://gsc-immo.bj"),
  title: {
    default: "GSC IMMO BENIN - N°1 de l'immobilier au Bénin",
    template: "%s | GSC IMMO BENIN",
  },
  description:
    "Plateforme immobilière premium du Bénin. Achetez, louez ou vendez villas, maisons, appartements, terrains à Cotonou, Porto-Novo, Calavi et partout au Bénin.",
  keywords: [
    "immobilier Bénin", "vente maison Cotonou", "location Cotonou",
    "terrain Bénin", "villa Fidjrossè", "appartement Porto-Novo",
    "agence immobilière Bénin", "achat maison Calavi",
  ],
  authors: [{ name: "GSC IMMO BENIN" }],
  creator: "GSC IMMO BENIN",
  publisher: "GSC IMMO BENIN",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.json",
  openGraph: {
    title: "GSC IMMO BENIN - Référence de l'immobilier au Bénin",
    description: "Trouvez votre bien immobilier idéal au Bénin parmi 15 400+ annonces vérifiées",
    type: "website",
    locale: "fr_BJ",
    url: "https://gsc-immo.bj",
    siteName: "GSC IMMO BENIN",
    images: [{ url: "/logo.png", width: 1024, height: 1024, alt: "GSC IMMO BENIN" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "GSC IMMO BENIN",
    description: "La référence immobilière du Bénin",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#0A2540",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className="min-h-screen bg-white text-primary antialiased">
        <Navbar />
        <main className="min-h-[calc(100vh-80px)]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
