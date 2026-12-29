import Head from "next/head";
import { useRouter } from "next/router";
import { SITE } from "@/config/site";

const OG_LOCALES = { en: "en_US", es: "es_ES" };

/** Per-page metadata. `path` is the page's route, without the locale. */
export default function Seo({
  title,
  description,
  imageAlt = SITE.name,
  path = "/",
  noindex = false,
}) {
  const { locale, locales, defaultLocale } = useRouter();
  const image = `${SITE.url}${SITE.ogImage}`;

  const urlFor = (target) => {
    const prefix = target === defaultLocale ? "" : `/${target}`;
    const suffix = path === "/" ? "" : path;
    return `${SITE.url}${prefix}${suffix}` || SITE.url;
  };

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />

      {noindex ? (
        <meta name="robots" content="noindex" />
      ) : (
        <>
          <link rel="canonical" href={urlFor(locale)} />
          {locales.map((item) => (
            <link
              key={item}
              rel="alternate"
              hrefLang={item}
              href={urlFor(item)}
            />
          ))}
          <link
            rel="alternate"
            hrefLang="x-default"
            href={urlFor(defaultLocale)}
          />
        </>
      )}

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:url" content={urlFor(locale)} />
      <meta property="og:locale" content={OG_LOCALES[locale]} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt} />

      {/* Twitter reuses the Open Graph title, description and image. */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={SITE.twitter} />
      <meta name="twitter:creator" content={SITE.twitter} />
    </Head>
  );
}
