import { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { Cormorant_Garamond } from "next/font/google";
import CVDocument from "@/components/cv/CVDocument";
import styles from "@/components/cv/CV.module.sass";
import { CV_ENABLED, SITE } from "@/config/site";
import { cvFullstackData, cvWeb3Data } from "@/data/cv";
import { cx } from "@/lib/cx";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const VARIANTS = {
  web3: { label: "Web3", data: cvWeb3Data },
  fullstack: { label: "Fullstack", data: cvFullstackData },
};

export default function CVPage() {
  const [variant, setVariant] = useState("web3");

  return (
    <>
      <Head>
        <title>{`${SITE.name} — CV`}</title>
        <meta name="description" content={`${SITE.name} — Curriculum Vitae`} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="noindex" />
      </Head>

      <div
        className={styles.pageBackground}
        style={{ "--font-display": displayFont.style.fontFamily }}
      >
        <div className={styles.controls}>
          <Link href="/" className={styles.controlBack}>
            ← Back to site
          </Link>

          <div
            className={styles.variantToggle}
            role="group"
            aria-label="CV variant"
          >
            {Object.entries(VARIANTS).map(([key, { label }]) => (
              <button
                key={key}
                type="button"
                aria-pressed={variant === key}
                onClick={() => setVariant(key)}
                className={cx(
                  styles.variantTab,
                  variant === key && styles.variantTabActive,
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className={styles.controlDownload}
          >
            Download as PDF
          </button>
        </div>

        <CVDocument data={VARIANTS[variant].data} />
      </div>
    </>
  );
}

CVPage.getLayout = (page) => page;

export async function getStaticProps() {
  return CV_ENABLED ? { props: {} } : { notFound: true };
}
