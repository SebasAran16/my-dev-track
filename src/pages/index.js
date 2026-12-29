import { useTranslation } from "next-i18next";
import Seo from "@/components/Seo";
import About from "@/components/sections/About";
import Certifications from "@/components/sections/Certifications";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Stack from "@/components/sections/Stack";
import { withTranslations } from "@/lib/i18n";

export default function Home() {
  const { t } = useTranslation("common");

  return (
    <>
      <Seo
        title={t("meta.title")}
        description={t("meta.description")}
        imageAlt={t("meta.imageAlt")}
      />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Stack />
      <Certifications />
      <Education />
    </>
  );
}

export const getStaticProps = withTranslations(["common", "footer", "header"]);
