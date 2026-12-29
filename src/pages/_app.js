import "lenis/dist/lenis.css";
import "@/styles/globals.sass";
import { Inter } from "next/font/google";
import { appWithTranslation } from "next-i18next";
import { SpeedInsights } from "@vercel/speed-insights/react";
import Layout from "@/components/layout/Layout";
import ScrollProgressBar from "@/components/layout/ScrollProgressBar";
import LenisProvider from "@/providers/LenisProvider";

// One variable font file covers every weight, self-hosted by next/font.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const defaultLayout = (page) => <Layout>{page}</Layout>;

function App({ Component, pageProps }) {
  const getLayout = Component.getLayout ?? defaultLayout;

  return (
    <>
      <style jsx global>{`
        :root {
          --font-sans: ${inter.style.fontFamily};
        }
      `}</style>
      <LenisProvider>
        <ScrollProgressBar />
        {getLayout(<Component {...pageProps} />)}
      </LenisProvider>
      <SpeedInsights />
    </>
  );
}

export default appWithTranslation(App);
