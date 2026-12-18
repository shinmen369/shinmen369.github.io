import Head from "next/head";
import { useEffect } from "react";
import { useRouter } from "next/router";
import { Fraunces, Inter } from "next/font/google";
import "@/styles/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";

// Self-hosted fonts (downloaded & optimised at build time by next/font).
// The variable classes are applied to the app wrapper so every element
// below can resolve var(--font-inter) / var(--font-fraunces).
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
});

export default function App({ Component, pageProps }) {
  const router = useRouter();

  // Scroll to top after each navigation
  useEffect(() => {
    const onRouteChange = () => window.scrollTo({ top: 0 });
    router.events.on("routeChangeComplete", onRouteChange);
    return () => router.events.off("routeChangeComplete", onRouteChange);
  }, [router.events]);

  return (
    <div className={`${inter.variable} ${fraunces.variable} font-sans`}>
      <Head>
        <meta name="theme-color" content="#17332a" />
      </Head>
      <ScrollProgress />
      <Navbar />
      <main id="main-content" className="min-h-screen">
        <Component {...pageProps} />
      </main>
      <Footer />
    </div>
  );
}
