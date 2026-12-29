/** Joins the truthy class names. */
export const cx = (...classNames) => classNames.filter(Boolean).join(" ");
