import { useTranslation } from "next-i18next";
import CertificationCard from "@/components/sections/CertificationCard";
import Section from "@/components/ui/Section";
import { certifications } from "@/lib/companies";
import styles from "./Certifications.module.sass";

export default function Certifications() {
  const { t } = useTranslation("common");

  return (
    <Section
      id="certifications"
      title={t("portfolio.certifications.title")}
      light
      divided
    >
      <div className={styles.grid}>
        {certifications.map((certification, index) => (
          <CertificationCard
            key={certification.id}
            certification={certification}
            delay={index}
          />
        ))}
      </div>
    </Section>
  );
}
