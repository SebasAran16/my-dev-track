import { useEffect, useRef } from "react";
import { useLenisScroll } from "@/providers/LenisProvider";
import { useMediaQuery } from "@/hooks/useMediaQuery";

/**
 * Shifts an element against the scroll, based on how far its parent is from the
 * middle of the viewport. The parent is measured because it never moves.
 */
export function useParallax({ speed, query }) {
  const ref = useRef(null);
  const enabled = useMediaQuery(query);

  useLenisScroll(() => {
    const element = ref.current;
    if (!element || !enabled) return;

    const { top, height } = element.parentElement.getBoundingClientRect();
    const distance = top + height / 2 - window.innerHeight / 2;
    element.style.transform = `translate3d(0, ${-distance * speed}px, 0)`;
  });

  useEffect(() => {
    if (!enabled && ref.current) ref.current.style.transform = "";
  }, [enabled]);

  return ref;
}
