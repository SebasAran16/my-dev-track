import { useCallback, useState } from "react";
import Link from "next/link";
import { useTranslation } from "next-i18next";
import LocaleSwitcher from "@/components/layout/LocaleSwitcher";
import MobileMenu from "@/components/layout/MobileMenu";
import SectionLink from "@/components/layout/SectionLink";
import { NAV_SECTION_IDS } from "@/config/sections";
import { CV_ENABLED, DESKTOP_QUERY, SITE } from "@/config/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useHeaderScroll } from "@/hooks/useHeaderScroll";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useOverlay } from "@/hooks/useOverlay";
import { cx } from "@/lib/cx";
import styles from "./Header.module.sass";

const MENU_ID = "mobile-menu";

export default function Header() {
  const { t } = useTranslation("header");
  const [menuRequested, setMenuRequested] = useState(false);
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const menuOpen = menuRequested && !isDesktop;
  const closeMenu = useCallback(() => setMenuRequested(false), []);
  const { scrolled, hidden } = useHeaderScroll();
  const activeId = useActiveSection();

  useOverlay(menuOpen, closeMenu);

  return (
    <header
      className={cx(
        styles.header,
        scrolled && styles.scrolled,
        hidden && !menuOpen && styles.hidden,
      )}
    >
      <div className={styles.bar}>
        <SectionLink id="home" className={styles.logo} onClick={closeMenu}>
          <span className={styles.monogram} aria-hidden="true">
            SA
          </span>
          <span className={styles.logoText}>{SITE.name}</span>
        </SectionLink>

        <nav className={styles.desktopNav} aria-label={t("primaryNav")}>
          {NAV_SECTION_IDS.map((id) => (
            <SectionLink
              key={id}
              id={id}
              className={cx(styles.navLink, id === activeId && styles.active)}
              aria-current={id === activeId ? "location" : undefined}
            >
              {t(`buttons.${id}`)}
            </SectionLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <LocaleSwitcher />
          {CV_ENABLED && (
            <Link className={styles.cvButton} href="/cv">
              {t("buttons.cv")}
            </Link>
          )}
          <button
            type="button"
            className={cx(styles.menuButton, menuOpen && styles.open)}
            aria-label={menuOpen ? t("buttons.close") : t("buttons.menu")}
            aria-expanded={menuOpen}
            aria-controls={MENU_ID}
            onClick={() => setMenuRequested((open) => !open)}
          >
            <span className={styles.menuLines} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </div>

      <MobileMenu id={MENU_ID} open={menuOpen} onNavigate={closeMenu} />
    </header>
  );
}
