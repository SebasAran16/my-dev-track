import Image from "next/image";
import { useTranslation } from "next-i18next";
import ExternalLink from "@/components/ui/ExternalLink";
import Reveal from "@/components/ui/Reveal";
import { cx } from "@/lib/cx";
import styles from "./Education.module.sass";

export default function CourseItem({ course, index, open, onToggle }) {
  const { t } = useTranslation("common");
  const copyKey = `portfolio.courses.${course.key}`;
  const panelId = `course-${course.key}`;
  const headerId = `${panelId}-header`;

  return (
    <Reveal
      as="li"
      delay={Math.min(index, 4) * 0.5}
      className={cx(styles.course, open && styles.open)}
    >
      <button
        type="button"
        id={headerId}
        className={styles.header}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
      >
        <span className={styles.number}>
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className={styles.title}>{t(`${copyKey}.title`)}</span>
        <span className={styles.logos}>
          {course.images.map((image) => (
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              width={32}
              height={32}
            />
          ))}
        </span>
        <span className={styles.toggle} aria-hidden="true" />
      </button>

      <div
        id={panelId}
        className={styles.panel}
        role="region"
        aria-labelledby={headerId}
      >
        <div className={styles.panelInner}>
          {t(`${copyKey}.description`, { returnObjects: true }).map(
            (paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ),
          )}
          <ExternalLink href={course.href} className={styles.link} arrow>
            {t("portfolio.courses.visit")}
          </ExternalLink>
        </div>
      </div>
    </Reveal>
  );
}
