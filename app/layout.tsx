import type { Metadata } from "next";
import { Space_Grotesk, Archivo_Black, Space_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/language-context";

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
    "Portafolio de Daniel Cordero, Semi Senior Full-Stack Developer especializado en soluciones escalables con React, Next.js, NestJS y AWS, bajo Clean Architecture, DDD y arquitecturas event-driven.",
  keywords: [
    "Daniel Cordero",
    "Semi Senior Full-Stack",
    "React",
    "Next.js",
    "NestJS",
    "Node.js",
    "TypeScript",
    "AWS",
    "GraphQL",
    "Microservicios",
    "Clean Architecture",
    "DDD",
    "IA",
    "Claude",
    "Anthropic",
    "MCP",
    "LLM",
  ],
  openGraph: {
    title: "Daniel Cordero — Semi Senior Full-Stack Developer",
    description:
      "Soluciones full-stack escalables y de alto tráfico con React, Next.js, NestJS y AWS.",
    type: "website",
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
