/** Opens in a new tab, optionally with the nudging arrow glyph. */
export default function ExternalLink({ arrow = false, children, ...props }) {
  return (
    <a target="_blank" rel="noreferrer" {...props}>
      {children}
      {arrow && (
        <span className="arrow" aria-hidden="true">
          ↗
        </span>
      )}
    </a>
  );
}
