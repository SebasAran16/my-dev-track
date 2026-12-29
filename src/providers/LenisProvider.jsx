import { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { REDUCED_MOTION_QUERY } from "@/config/site";

const LenisContext = createContext(null);

/** The smooth-scroll instance, or `null` when the visitor prefers no motion. */
export const useLenis = () => useContext(LenisContext);

export function useLenisScroll(callback) {
  const lenis = useLenis();
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  });

  useEffect(() => {
    if (!lenis) return undefined;
    const onScroll = (instance) => callbackRef.current(instance);
    lenis.on("scroll", onScroll);
    return () => lenis.off("scroll", onScroll);
  }, [lenis]);
}

const easeOutExpo = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

export default function LenisProvider({ children }) {
  const [lenis, setLenis] = useState(null);
  const reducedMotion = useMediaQuery(REDUCED_MOTION_QUERY);

  useEffect(() => {
    if (reducedMotion) return undefined;

    const instance = new Lenis({
      autoRaf: true,
      // Smooth-scrolls plain `<a href="#id">` links.
      anchors: { duration: 1.2 },
      duration: 1.1,
      easing: easeOutExpo,
      touchMultiplier: 1.5,
    });
    // The instance only exists on the client, after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLenis(instance);

    return () => {
      instance.destroy();
      setLenis(null);
    };
  }, [reducedMotion]);

  return (
    <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
  );
}
