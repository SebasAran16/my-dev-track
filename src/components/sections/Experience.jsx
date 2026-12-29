import { useTranslation } from "next-i18next";
import CompanyExperience from "@/components/sections/CompanyExperience";
import Section from "@/components/ui/Section";
import { experienceGroups } from "@/lib/experience";
import styles from "./Experience.module.sass";

export default function Experience() {
  const { t } = useTranslation("common");

  return (
    <Section id="experience" title={t("portfolio.experience.title")} light>
      <ol className={styles.list}>
        {experienceGroups.map((group, index) => (
          <CompanyExperience
            key={group.companyId}
            group={group}
            delay={Math.min(index, 2)}
          />
        ))}
      </ol>
    </Section>
  );
}
