import Image from "next/image";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import ExternalLink from "@/components/ui/ExternalLink";
import { TOOLS } from "@/data/tools";
import { useNow } from "@/hooks/useNow";
import { formatDuration, formatRange } from "@/lib/date";
import styles from "./Experience.module.sass";

export default function ExperienceRole({ role }) {
  const { t } = useTranslation("common");
  const { locale } = useRouter();
  const now = useNow();
  const copyKey = `experience.${role.key}`;

  return (
    <div className={styles.role}>
      <div className={styles.roleHeader}>
        {role.role && <h4 className={styles.roleTitle}>{role.role}</h4>}
        <span className={styles.roleTime}>
          {formatRange(role.start, role.end, locale, t)}
          <span className={styles.duration}>
            {formatDuration(role.start, role.end, now, t)}
          </span>
        </span>
      </div>

      <div className={styles.roleBody}>
        {t(`${copyKey}.description`, { returnObjects: true }).map(
          (paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ),
        )}
      </div>

      {role.projects.length > 0 && (
        <div className={styles.block}>
          <span className={styles.blockLabel}>
            {t("portfolio.experience.keyWork")}
          </span>
          <ul className={styles.keyWork}>
            {role.projects.map((project) => (
              <li key={project.key}>
                <ExternalLink href={project.href}>
                  <span className={styles.keyWorkName}>
                    {project.name}
                    <span className="arrow" aria-hidden="true">
                      ↗
                    </span>
                  </span>
                  <span className={styles.keyWorkDescription}>
                    {t(`${copyKey}.projects.${project.key}`)}
                  </span>
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      )}

      {role.tools.length > 0 && (
        <div className={styles.block}>
          <span className={styles.blockLabel}>
            {t("portfolio.experience.stack")}
          </span>
          <ul className={styles.chips}>
            {role.tools.map((id) => (
              <li key={id} className={styles.chip}>
                <Image src={TOOLS[id].icon} alt="" width={16} height={16} />
                {TOOLS[id].name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
