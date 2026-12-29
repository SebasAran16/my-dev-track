import Image from "next/image";
import { useTranslation } from "next-i18next";
import SectionLink from "@/components/layout/SectionLink";
import ExternalLink from "@/components/ui/ExternalLink";
import LiveDot from "@/components/ui/LiveDot";
import { DESKTOP_QUERY, SITE } from "@/config/site";
import { socials } from "@/data/socials";
import { useParallax } from "@/hooks/useParallax";
import { getCompany } from "@/lib/companies";
import { currentExperience } from "@/lib/experience";
import styles from "./Hero.module.sass";

const [firstName, lastName] = SITE.name.split(" ");

export default function Hero() {
  const { t } = useTranslation("common");
  const portraitRef = useParallax({ speed: 0.06, query: DESKTOP_QUERY });

  return (
    <section className={styles.hero} id="home">
      <div className={styles.inner}>
        <div>
          {currentExperience && (
            <p className={styles.eyebrow}>
              <LiveDot />
              {t("home.currently", {
                role: currentExperience.role,
                company: getCompany(currentExperience.companyId)?.name,
              })}
            </p>
          )}
          <h1 className={styles.title}>
            <span className={styles.line}>
              <span>{firstName}</span>
            </span>{" "}
            <span className={styles.line}>
              <span>{lastName}</span>
            </span>
          </h1>
          <p className={styles.subtitle}>{t("home.subtitle")}</p>
          <div className={styles.actions}>
            <SectionLink id="about" className={styles.primary}>
              {t("home.firstButton")}
              <span aria-hidden="true">↓</span>
            </SectionLink>
            <SectionLink id="contact" className={styles.ghost}>
              {t("home.secondButton")}
            </SectionLink>
          </div>
        </div>

        <div className={styles.portrait}>
          <div ref={portraitRef} className={styles.parallax}>
            <Image
              src="/my-pic.png"
              alt={t("home.portraitAlt", { name: SITE.name })}
              fill
              priority
              sizes="(min-width: 480px) 440px, 90vw"
            />
          </div>
        </div>
      </div>

      <div className={styles.meta}>
        <ul className={styles.socials}>
          {socials.map((social) => (
            <li key={social.href}>
              <ExternalLink href={social.href}>{social.name}</ExternalLink>
            </li>
          ))}
        </ul>
        <span className={styles.scrollCue} aria-hidden="true">
          {t("home.scroll")}
          <span className={styles.scrollCueLine} />
        </span>
      </div>
    </section>
  );
}
