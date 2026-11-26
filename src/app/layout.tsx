import type { Metadata } from "next";
import { Caveat, DM_Sans, Jost } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jost = Jost({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
});

const caveat = Caveat({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  title: "FUNK × VERDE AZZUL · Bacalar — Menú Digital",
  description:
    "Menú digital de FUNK Resto-Club, VerdeAzzul, Wood Fire Funky Oven y Carta de Vinos en Hotel BoaBoa, Bacalar. Disponible en ES, EN, FR, DE, PT e IT.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${dmSans.variable} ${jost.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#FAF9F6] text-neutral-900 font-sans">
        {children}
      </body>
    </html>
  );
}
