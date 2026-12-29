import { useTranslation } from "next-i18next";
import Reveal from "@/components/ui/Reveal";
import { sectionNumber } from "@/config/sections";
import { cx } from "@/lib/cx";
import styles from "./Section.module.sass";

/** A numbered home page section. `fullBleed` renders outside the container. */
export default function Section({
  id,
  title,
  light = false,
  compact = false,
  divided = false,
  fullBleed,
  children,
}) {
  const { t } = useTranslation("common");

  return (
    <section
      id={id}
      className={cx(
        styles.section,
        light && "theme-light",
        compact && styles.compact,
        divided && styles.divided,
      )}
    >
      <div className={styles.container}>
        <header className={styles.heading}>
          <Reveal as="span" className={styles.label}>
            <span className={styles.number}>{sectionNumber(id)}</span>
            {t(`sections.${id}`)}
          </Reveal>
          <Reveal as="h2" delay={1} className={styles.title}>
            {title}
          </Reveal>
        </header>
        {children}
      </div>
      {fullBleed}
    </section>
  );
}
