import styles from "./LiveDot.module.sass";

/** Pulsing marker for something ongoing. */
export default function LiveDot() {
  return <span className={styles.dot} aria-hidden="true" />;
}
