import { useTranslation } from "next-i18next";
import SectionLink from "@/components/layout/SectionLink";
import ExternalLink from "@/components/ui/ExternalLink";
import { NAV_SECTION_IDS } from "@/config/sections";
import { socials } from "@/data/socials";
import { cx } from "@/lib/cx";
import styles from "./MobileMenu.module.sass";

// Closed, the menu is `visibility: hidden`, which already removes it from the
// tab order and the accessibility tree.
export default function MobileMenu({ id, open, onNavigate }) {
  const { t } = useTranslation("header");

  return (
    <div
      id={id}
      className={cx(styles.menu, open && styles.open)}
      data-lenis-prevent=""
    >
      <nav className={styles.nav} aria-label={t("mobileNav")}>
        {NAV_SECTION_IDS.map((sectionId, index) => (
          <SectionLink
            key={sectionId}
            id={sectionId}
            className={styles.link}
            style={{ "--i": index }}
            onClick={onNavigate}
          >
            <span className={styles.index}>
              {String(index + 1).padStart(2, "0")}
            </span>
            {t(`buttons.${sectionId}`)}
          </SectionLink>
        ))}
      </nav>
      <div className={styles.footer}>
        {socials.map((social) => (
          <ExternalLink
            key={social.href}
            href={social.href}
            className={styles.social}
          >
            {social.name}
          </ExternalLink>
        ))}
      </div>
    </div>
  );
}
