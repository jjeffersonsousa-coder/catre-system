import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  title: "CATRE Penedo — Centro Adventista de Treinamento",
  description: "O CATRE Penedo é um espaço destinado à realização de retiros espirituais, treinamentos, encontros, convenções e eventos religiosos da Associação Rio Sul.",
  keywords: ["CATRE", "Penedo", "retiro", "eventos", "adventista", "hospedagem"],
  openGraph: {
    title: "CATRE Penedo — Centro Adventista de Treinamento",
    description: "Retiros, treinamentos e eventos em meio à natureza de Itatiaia, RJ.",
    images: ["/fotos/%C3%81rea%20Externa%20-%201.jpg"],
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`h-full antialiased ${display.variable} ${sans.variable}`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
