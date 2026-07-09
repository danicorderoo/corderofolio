import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Marquee } from "@/components/memphis/Marquee";
import { MarqueeCta } from "@/components/memphis/MarqueeCta";
import { marqueeStack } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee items={marqueeStack} bgClass="bg-accent-pink" />
        <Skills />
        <div
          className="divider-zig"
          style={{ "--zig-color": "#3DDAD7" } as React.CSSProperties}
        />
        <Projects />
        <Marquee items={marqueeStack} bgClass="bg-accent-yellow" reverse rotate="rotate-1" />
        <Services />
        <div
          className="divider-zig"
          style={{ "--zig-color": "#FF8552" } as React.CSSProperties}
        />
        <Contact />
        <MarqueeCta />
      </main>
      <Footer />
    </>
  );
}
