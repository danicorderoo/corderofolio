import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Article } from "@/components/Article";
import { Footer } from "@/components/Footer";
import { article, ogImage } from "@/lib/content";

const url = `https://corderofolio.vercel.app${article.path}`;
const title = `${article.title.es} — Daniel Cordero`;
const description = article.summary.es;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { url, title, description, type: "article", images: [ogImage] },
};

export default function BrokkArticle() {
  return (
    <>
      <Navbar />
      <main>
        <Article />
      </main>
      <Footer />
    </>
  );
}
