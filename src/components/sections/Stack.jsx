import Image from "next/image";
import { useTranslation } from "next-i18next";
import Reveal from "@/components/ui/Reveal";
import Section from "@/components/ui/Section";
import { experiences } from "@/data/experiences";
import { projects } from "@/data/projects";
import { EXTRA_TOOL_IDS, TOOLS } from "@/data/tools";
import styles from "./Stack.module.sass";

// Every tool used in a job or a project, each listed once.
const toolIds = [
  ...new Set([
    ...experiences.flatMap((experience) => experience.tools),
    ...projects.flatMap((project) => project.tools),
    ...EXTRA_TOOL_IDS,
  ]),
];

function ToolRow({ hidden }) {
  return (
    <ul className={styles.row} aria-hidden={hidden || undefined}>
      {toolIds.map((id) => (
        <li key={id} className={styles.item}>
          <Image src={TOOLS[id].icon} alt="" width={28} height={28} />
          <span>{TOOLS[id].name}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Stack() {
  const { t } = useTranslation("common");

  return (
    <Section
      id="stack"
      title={t("portfolio.languages")}
      light
      compact
      fullBleed={
        <Reveal className={styles.marquee}>
          {/* The second copy makes the loop seamless; screen readers skip it. */}
          <div className={styles.track}>
            <ToolRow />
            <ToolRow hidden />
          </div>
        </Reveal>
      }
    />
  );
}
