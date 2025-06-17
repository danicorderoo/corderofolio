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
      className={`${geistSans.className} ${geistMono.className} bg-[#000] scroll-smooth flex flex-col items-center font-[family-name:var(--font-geist-sans)]`}
    >
      <Headers />
      <main className="flex flex-col items-center w-full bg-[#000]">
        <Home />
        <About />
        <Project />
        <Contact />
      </main>
      <Footers />
    </div>
  );
}
