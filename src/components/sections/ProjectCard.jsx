import Image from "next/image";
import { useTranslation } from "next-i18next";
import ExternalLink from "@/components/ui/ExternalLink";
import { TOOLS } from "@/data/tools";
import styles from "./Projects.module.sass";

export default function ProjectCard({ project, index }) {
  const { t } = useTranslation("common");
  const copyKey = `portfolio.projectsMade.${project.key}`;
  const title = t(`${copyKey}.title`);

  return (
    <article className={styles.card} style={{ "--i": index }}>
      {/* A second route to the site link below, so keyboards skip it. */}
      <ExternalLink
        className={styles.media}
        href={project.siteUrl}
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={project.image}
          alt={title}
          fill
          sizes="(min-width: 992px) 660px, 100vw"
        />
      </ExternalLink>

      <div className={styles.body}>
        <span className={styles.skill}>{t(`${copyKey}.skill`)}</span>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.description}>
          {t(`${copyKey}.description`, { returnObjects: true }).map(
            (paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ),
          )}
        </div>

        <div className={styles.footer}>
          <ul className={styles.tools}>
            {project.tools.map((id) => (
              <li key={id} title={TOOLS[id].name}>
                <Image
                  src={TOOLS[id].icon}
                  alt={TOOLS[id].name}
                  width={18}
                  height={18}
                />
              </li>
            ))}
          </ul>
          <div className={styles.links}>
            <ExternalLink className={styles.link} href={project.siteUrl} arrow>
              {t(`${copyKey}.siteButton`)}
            </ExternalLink>
            {project.codeUrl && (
              <ExternalLink
                className={styles.link}
                href={project.codeUrl}
                arrow
              >
                {t(`${copyKey}.codeButton`)}
              </ExternalLink>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
