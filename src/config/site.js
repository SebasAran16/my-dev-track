export const SITE = {
  url: "https://sebastianarango.com",
  name: "Sebastian Arango",
  twitter: "@Sebas_aran16",
  ogImage: "/og-image.png",
  contactEndpoint: "https://formsubmit.co/sebastianarango201316@gmail.com",
};

// The CV builder is a local tool: it is not part of the deployed site.
export const CV_ENABLED = process.env.NODE_ENV !== "production";

// Keep in sync with `$bp-lg` in styles/_mixins.sass.
export const DESKTOP_QUERY = "(min-width: 992px)";
export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
