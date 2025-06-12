import "@/styles/globals.css";
import type { AppProps } from "next/app";
import 'aos/dist/aos.css'
import AOS from 'aos'
import { useEffect } from 'react'
import { LanguageProvider } from "@/context/LanguageContext";

export default function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    })
  }, [])

  return <div className="bg-[#111111]">
    <LanguageProvider>
      <Component {...pageProps} />
    </LanguageProvider>
  </div>
}
