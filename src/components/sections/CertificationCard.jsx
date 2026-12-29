import Image from "next/image";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import ExternalLink from "@/components/ui/ExternalLink";
import Reveal from "@/components/ui/Reveal";
import { useNow } from "@/hooks/useNow";
import { certificationAnchorId, experienceAnchorId } from "@/lib/anchors";
import { formatMonth, parseDay } from "@/lib/date";
import styles from "./Certifications.module.sass";

export default function CertificationCard({ certification, delay }) {
  const { t } = useTranslation("common");
  const { locale, defaultLocale } = useRouter();
  const now = useNow();
  const { issuedOn, expiresOn, company } = certification;
  const label = (key, options) => t(`portfolio.certifications.${key}`, options);

  const issued =
    issuedOn && `${label("issued")} ${formatMonth(issuedOn, locale)}`;
  const expiry = expiresOn
    ? `${label(parseDay(expiresOn) < now ? "expired" : "expires")} ${formatMonth(
        expiresOn,
        locale,
      )}`
    : label("noExpiration");

  return (
    <Reveal delay={delay}>
      <article
        className={`${styles.card} flash-target`}
        id={certificationAnchorId(certification.id)}
      >
        <div className={styles.top}>
          <span className={styles.issuer}>{certification.issuer}</span>
          <ul className={styles.validity}>
            {issued && <li>{issued}</li>}
            <li>{expiry}</li>
          </ul>
        </div>

        <h3 className={styles.name}>
          <ExternalLink href={certification.file}>
            {certification.name}
          </ExternalLink>
        </h3>

        <p className={styles.description}>
          {certification.description[locale] ??
            certification.description[defaultLocale]}
        </p>

        <ul className={styles.skills}>
          {certification.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>

        <div className={styles.footer}>
          <div className={styles.links}>
            <ExternalLink
              className={styles.link}
              href={certification.file}
              arrow
            >
              {label("viewCertificate")}
            </ExternalLink>
            {certification.credentialUrl && (
              <ExternalLink
                className={styles.link}
                href={certification.credentialUrl}
                arrow
              >
                {label("verify")}
              </ExternalLink>
            )}
          </div>

          {company && (
            <a
              className={styles.company}
              href={`#${experienceAnchorId(company.id)}`}
            >
              <Image src={company.image.src} alt="" width={22} height={22} />
              {label("throughCompany", { company: company.name })}
              <span aria-hidden="true">↑</span>
            </a>
          )}
        </div>
      </article>
    </Reveal>
  );
}
