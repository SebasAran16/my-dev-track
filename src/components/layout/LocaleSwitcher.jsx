import Link from "next/link";
import { useRouter } from "next/router";
import { cx } from "@/lib/cx";
import styles from "./LocaleSwitcher.module.sass";

export default function LocaleSwitcher() {
  const { asPath, locale, locales } = useRouter();

  return (
    <div className={styles.locales}>
      {locales.map((item) => (
        <Link
          key={item}
          href={asPath}
          locale={item}
          scroll={false}
          hrefLang={item}
          className={cx(styles.locale, item === locale && styles.active)}
          aria-current={item === locale ? "true" : undefined}
        >
          {item.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
