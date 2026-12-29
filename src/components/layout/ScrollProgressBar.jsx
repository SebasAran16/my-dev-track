import { useRef } from "react";
import { useLenis, useLenisScroll } from "@/providers/LenisProvider";
import styles from "./ScrollProgressBar.module.sass";

export default function ScrollProgressBar() {
  const fillRef = useRef(null);
  const lenis = useLenis();

  useLenisScroll(({ progress }) => {
    if (!fillRef.current) return;
    const clamped = Math.max(0, Math.min(1, progress || 0));
    fillRef.current.style.transform = `scaleX(${clamped})`;
  });

  // No smooth scroll (reduced motion) means no animated indicator either.
  if (!lenis) return null;

  return (
    <div className={styles.track} aria-hidden="true">
      <div ref={fillRef} className={styles.fill} />
    </div>
  );
}
