import type { Metadata } from "next";
import { Sora, Mulish } from "next/font/google";
import "./globals.css";

// Modern geometric display — headings & logo
const display = Sora({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  display: "swap",
});

// Clean humanist sans — UI, nav, labels, data
const sans = Mulish({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ProLodges — L'espace pro qui vous ressemble",
  description:
    "La plateforme de location flexible d'espaces pour les professionnels du soin, du bien-être et du sport. Réservez à l'heure, à la journée ou au mois, sans engagement.",
  keywords: [
    "location espace professionnel",
    "salle bien-être",
    "cabinet à louer",
    "studio yoga",
    "espace coaching",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${display.variable} ${sans.variable}`}>
      <body className="min-h-screen bg-cream text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
