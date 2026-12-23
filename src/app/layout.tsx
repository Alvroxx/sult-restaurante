import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  IBM_Plex_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sult Restaurante | Cozinha Italiana · Rio de Janeiro & Cascais",
  description:
    "Sult Restaurante — Guia Michelin Bib Gourmand & Melhor Italiano pela VEJA Rio. Massas artesanais, vinhos de baixa intervenção e hospitalidade de toalha branca em Botafogo (Rio de Janeiro) e Cascais (Portugal).",
  icons: {
    icon: "./favicon.png",
  },
  openGraph: {
    title: "Sult Restaurante · Rio de Janeiro & Cascais",
    description:
      "Cozinha italiana de alma carioca — Guia Michelin Bib Gourmand em Botafogo e Guia Michelin Portugal em Cascais.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${jakarta.variable} ${mono.variable} scroll-smooth`}
    >
      <body className="bg-[#13100E] text-[#F6F1E7] font-sans antialiased selection:bg-[#9A3420] selection:text-[#FAF7F1]">
        {children}
      </body>
    </html>
  );
}
