import type { Metadata } from "next";
import { Space_Grotesk, Archivo_Black, Space_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/language-context";
import { ogImage } from "@/lib/content";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

// Archivo Black y Space Mono no son fuentes variables: weight obligatorio
const archivoBlack = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Daniel Cordero — Semi Senior Full-Stack Developer",
  description:
    "Portafolio de Daniel Cordero, Full-Stack Developer en Buenos Aires: productos web y móviles con React, Next.js, React Native, Node.js y NestJS, MVPs para startups y desarrollo asistido por IA. Creador de Clubi.",
  keywords: [
    "Daniel Cordero",
    "Semi Senior Full-Stack",
    "React",
    "Next.js",
    "NestJS",
    "Node.js",
    "TypeScript",
    "React Native",
    "Mercado Pago",
    "MVP",
    "Startups",
    "Buenos Aires",
    "IA",
    "Claude",
    "Anthropic",
    "MCP",
    "LLM",
  ],
  // Fija a propósito: las direcciones que genera Vercel también apuntan a la principal.
  alternates: {
    canonical: "https://corderofolio.vercel.app/",
  },
  openGraph: {
    url: "https://corderofolio.vercel.app/",
    title: "Daniel Cordero — Semi Senior Full-Stack Developer",
    description:
      "Productos web y móviles de punta a punta con React, Next.js, React Native, Node.js y NestJS. MVPs para startups y desarrollo asistido por IA.",
    type: "website",
    images: [ogImage],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${spaceGrotesk.variable} ${archivoBlack.variable} ${spaceMono.variable}`}
    >
      <body className="bg-bg text-cream antialiased">
        <div aria-hidden className="noise-overlay" />
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
