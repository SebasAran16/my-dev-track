import Image from "next/image";
import { useTranslation } from "next-i18next";
import ContactForm from "@/components/layout/ContactForm";
import SectionLink from "@/components/layout/SectionLink";
import ExternalLink from "@/components/ui/ExternalLink";
import Reveal from "@/components/ui/Reveal";
import { sectionNumber } from "@/config/sections";
import { SITE } from "@/config/site";
import { socials } from "@/data/socials";
import { useNow } from "@/hooks/useNow";
import styles from "./Footer.module.sass";

export default function Footer() {
  const { t } = useTranslation("footer");
  const { t: tCommon } = useTranslation("common");
  const year = useNow().getFullYear();

  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.inner}>
        <Reveal>
          <span className={styles.label}>
            <span className={styles.number}>{sectionNumber("contact")}</span>
            {tCommon("sections.contact")}
          </span>
          <h2 className={styles.title}>{t("form.title")}</h2>
          <p className={styles.explanation}>{t("form.explanation")}</p>

          <div className={styles.elsewhere}>
            <span className={styles.elsewhereLabel}>{t("elsewhere")}</span>
            <ul>
              {socials.map((social) => (
                <li key={social.href}>
                  <ExternalLink
                    href={social.href}
                    className={styles.social}
                    arrow
                  >
                    <Image src={social.icon} alt="" width={18} height={18} />
                    {social.name}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <ContactForm />
      </div>

      <div className={styles.bottom}>
        <span>
          © {year} {SITE.name}. {t("rights")}
        </span>
        <SectionLink id="home" className={styles.backToTop}>
          {t("backToTop")}
          <span aria-hidden="true">↑</span>
        </SectionLink>
      </div>
    </footer>
  );
}
