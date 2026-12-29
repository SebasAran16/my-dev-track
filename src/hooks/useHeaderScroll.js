import { useEffect, useRef, useState } from "react";

const SOLID_AFTER = 12;
const HIDE_AFTER = 240;
const DIRECTION_THRESHOLD = 6;

/**
 * `scrolled` once the page has moved; `hidden` while scrolling down, until the
 * visitor scrolls back up.
 */
export function useHeaderScroll() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    let frame = null;

    const update = () => {
      frame = null;
      const y = window.scrollY;
      setScrolled(y > SOLID_AFTER);
      if (Math.abs(y - lastY.current) > DIRECTION_THRESHOLD) {
        setHidden(y > lastY.current && y > HIDE_AFTER);
        lastY.current = y;
      }
    };
    const onScroll = () => {
      frame ??= requestAnimationFrame(update);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame != null) cancelAnimationFrame(frame);
    };
  }, []);

  return { scrolled, hidden };
}
