import { useEffect, useRef } from "react";

// One observer shared by every revealed element on the page.
let sharedObserver;

const getObserver = () =>
  (sharedObserver ??= new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        // A data attribute survives re-renders, unlike an added class.
        target.dataset.revealed = "";
        observer.unobserve(target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  ));

/**
 * Fades in the first time it enters the viewport. `delay` staggers siblings.
 * The animation itself is in styles/globals.sass.
 */
export default function Reveal({
  as: Tag = "div",
  delay = 0,
  style,
  ...props
}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    const observer = getObserver();
    observer.observe(node);
    return () => observer.unobserve(node);
  }, []);

  return (
    <Tag
      ref={ref}
      data-reveal=""
      style={{ "--d": delay, ...style }}
      {...props}
    />
  );
}
