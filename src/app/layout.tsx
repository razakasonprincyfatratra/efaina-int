import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Efaina — API unifiée Mobile Money Madagascar",
  description:
    "La seule API unifiée pour tous les opérateurs Mobile Money à Madagascar. Intégrez Airtel Money, MVola, Orange Money en un seul point d'accès rapide et sécurisé.",
  keywords: ["mobile money", "Madagascar", "API paiement", "Airtel Money", "MVola", "Orange Money", "fintech"],
  authors: [{ name: "Efaina" }],
  openGraph: {
    title: "Efaina — API unifiée Mobile Money Madagascar",
    description: "Intégrez tous les opérateurs Mobile Money de Madagascar via une seule API.",
    url: "https://efaina.com",
    siteName: "Efaina",
    locale: "fr_FR",
    type: "website",
    images: [{ url: "https://efaina.com/img/logo-removed.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Efaina — API unifiée Mobile Money Madagascar",
    description: "Intégrez Airtel Money, MVola, Orange Money via une seule API.",
    images: ["https://efaina.com/img/logo-removed.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
