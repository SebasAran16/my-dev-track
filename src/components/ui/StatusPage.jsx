import Link from "next/link";
import styles from "./StatusPage.module.sass";

/** Full-screen message with a way back to the home page. */
export default function StatusPage({
  icon,
  title,
  subtitle,
  backText,
  anchor,
}) {
  return (
    <section className={styles.page}>
      <div className={styles.content}>
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.subtitle}>{subtitle}</p>
        <p className={styles.back}>
          {backText}
          <Link href="/">{anchor}</Link>
        </p>
      </div>
    </section>
  );
}
