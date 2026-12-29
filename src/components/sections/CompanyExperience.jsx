import { Fragment } from "react";
import Image from "next/image";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import ExperienceRole from "@/components/sections/ExperienceRole";
import ExternalLink from "@/components/ui/ExternalLink";
import LiveDot from "@/components/ui/LiveDot";
import Reveal from "@/components/ui/Reveal";
import { certificationAnchorId, experienceAnchorId } from "@/lib/anchors";
import { formatRange } from "@/lib/date";
import styles from "./Experience.module.sass";

/** One company: its identity on the side and every role held there. */
export default function CompanyExperience({ group, delay }) {
  const { t } = useTranslation("common");
  const { locale } = useRouter();
  const { company, certifications, roles, start, end } = group;

  return (
    <Reveal
      as="li"
      delay={delay}
      id={experienceAnchorId(group.companyId)}
      className={`${styles.company} flash-target`}
    >
      <div className={styles.aside}>
        <div className={styles.identity}>
          <Image
            className={styles.logo}
            src={company.image.src}
            alt={company.image.alt}
            width={56}
            height={56}
          />
          <div>
            <h3 className={styles.companyName}>{company.name}</h3>
            <span className={styles.period}>
              {!end && <LiveDot />}
              {formatRange(start, end, locale, t)}
            </span>
          </div>
        </div>

        {company.url && (
          <ExternalLink className={styles.companyLink} href={company.url} arrow>
            {t("portfolio.experience.visit")}
          </ExternalLink>
        )}

        {certifications.length > 0 && (
          <div className={styles.certifications}>
            <span className={styles.blockLabel}>
              {t("portfolio.certifications.title")}
            </span>
            {certifications.map((certification) => (
              <a
                key={certification.id}
                href={`#${certificationAnchorId(certification.id)}`}
                className={styles.certification}
              >
                {certification.name}
                <span aria-hidden="true">↓</span>
              </a>
            ))}
          </div>
        )}
      </div>

      <div className={styles.roles}>
        {roles.map((role, index) => (
          <Fragment key={role.key}>
            {index > 0 && (
              <div className={styles.promotion}>
                <span>↑ {t("portfolio.experience.promoted")}</span>
              </div>
            )}
            <ExperienceRole role={role} />
          </Fragment>
        ))}
      </div>
    </Reveal>
  );
}
