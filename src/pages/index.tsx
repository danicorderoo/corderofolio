import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import { Home, About, Contact, Headers, Project, Footers } from "@/components";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function App() {
  return (
    <div
      className={`${geistSans.className} ${geistMono.className} scroll-smooth flex flex-col items-center justify-items-start min-h-screen font-[family-name:var(--font-geist-sans)] bg-[#111111]`}
    >
      <Headers />
      <main className="flex flex-col bg-[#111111] w-full">
        <Home />
        <About />
        <Project />
        <Contact />
      </main>
      <Footers />
    </div>
  );
}
