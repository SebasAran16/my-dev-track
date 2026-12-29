import { useEffect } from "react";
import { useLenis } from "@/providers/LenisProvider";

/** While `open`, locks page scroll and closes on Escape. */
export function useOverlay(open, onClose) {
  const lenis = useLenis();

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    lenis?.stop();

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [open, onClose, lenis]);
}
