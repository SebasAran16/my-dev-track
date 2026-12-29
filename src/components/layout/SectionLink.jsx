import Link from "next/link";
import { useRouter } from "next/router";

/**
 * Link to a home page section: a plain hash on the home page (smooth-scrolled
 * by Lenis), a route change from anywhere else.
 */
export default function SectionLink({ id, ...props }) {
  const isHome = useRouter().pathname === "/";

  if (isHome) return <a href={`#${id}`} {...props} />;
  return <Link href={id === "home" ? "/" : `/#${id}`} {...props} />;
}
