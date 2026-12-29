import { useState } from "react";
import { useTranslation } from "next-i18next";
import ProjectCard from "@/components/sections/ProjectCard";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import { PROJECT_CATEGORIES, projects } from "@/data/projects";
import { cx } from "@/lib/cx";
import styles from "./Projects.module.sass";

const PANEL_ID = "project-panel";

const countIn = (category) =>
  projects.filter((project) => project.category === category).length;

export default function Projects() {
  const { t } = useTranslation("common");
  const [category, setCategory] = useState(PROJECT_CATEGORIES[0]);
  const title = t("portfolio.projectsMade.title");

  return (
    <Section id="projects" title={title}>
      <Reveal className={styles.filters} role="group" aria-label={title}>
        {PROJECT_CATEGORIES.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={item === category}
            aria-controls={PANEL_ID}
            onClick={() => setCategory(item)}
            className={cx(styles.filter, item === category && styles.active)}
          >
            {t(`portfolio.projectsMade.tabs.${item}`)}
            <span className={styles.count}>{countIn(item)}</span>
          </button>
        ))}
      </Reveal>

      <Reveal delay={1}>
        {/* Keyed by category so the cards replay their entrance animation. */}
        <div key={category} id={PANEL_ID} className={styles.grid}>
          {projects
            .filter((project) => project.category === category)
            .map((project, index) => (
              <ProjectCard key={project.key} project={project} index={index} />
            ))}
        </div>
      </Reveal>

      <p className={styles.more}>{t("portfolio.projectsMade.moreProjects")}</p>
    </Section>
  );
}
