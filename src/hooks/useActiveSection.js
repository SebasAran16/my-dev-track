import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { TRACKED_SECTION_IDS } from "@/config/sections";

/** Id of the section crossing the middle of the home page viewport. */
export function useActiveSection() {
  const { pathname, locale } = useRouter();
  const [activeId, setActiveId] = useState(null);
  const isHome = pathname === "/";

  useEffect(() => {
    if (!isHome) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    TRACKED_SECTION_IDS.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, [isHome, locale]);

  return isHome ? activeId : null;
}
