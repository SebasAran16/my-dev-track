import { useTranslation } from "next-i18next";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import { courses } from "@/data/courses";
import { projects } from "@/data/projects";
import { useNow } from "@/hooks/useNow";
import { certifications } from "@/lib/companies";
import { fullYearsSince } from "@/lib/date";
import { careerStart } from "@/lib/experience";
import styles from "./About.module.sass";

export default function About() {
  const { t } = useTranslation("common");
  const now = useNow();

  const stats = [
    {
      key: "years",
      value: `${Math.max(1, fullYearsSince(careerStart, now))}+`,
    },
    { key: "projects", value: projects.length },
    { key: "certifications", value: certifications.length },
    { key: "courses", value: courses.length },
  ];

  return (
    <Section id="about" title={t("about.whoAmI")}>
      <div className={styles.grid}>
        <div className={styles.text}>
          {t("about.whoIAm", { returnObjects: true }).map((paragraph, i) => (
            <Reveal
              as="p"
              key={paragraph}
              className={i === 0 ? styles.lead : undefined}
            >
              {paragraph}
            </Reveal>
          ))}
        </div>
        <dl className={styles.stats}>
          {stats.map((stat, i) => (
            <Reveal key={stat.key} delay={i} className={styles.stat}>
              <dt>{t(`stats.${stat.key}`)}</dt>
              <dd>{stat.value}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </Section>
  );
}
