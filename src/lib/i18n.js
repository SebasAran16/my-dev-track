import { serverSideTranslations } from "next-i18next/serverSideTranslations";

/** Builds a `getStaticProps` that loads the given translation namespaces. */
export const withTranslations =
  (namespaces) =>
  async ({ locale, defaultLocale }) => ({
    props: await serverSideTranslations(locale ?? defaultLocale, namespaces),
  });
