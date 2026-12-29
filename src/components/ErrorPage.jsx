import { useTranslation } from "next-i18next";
import Seo from "@/components/Seo";
import StatusPage from "@/components/ui/StatusPage";

/** Body of the error pages. `kind` is a key in the `errors` namespace. */
export default function ErrorPage({ kind, icon }) {
  const { t } = useTranslation("errors");

  return (
    <>
      <Seo
        title={t(`${kind}.metaTitle`)}
        description={t(`${kind}.subtitle`)}
        noindex
      />
      <StatusPage
        icon={icon}
        title={t(`${kind}.title`)}
        subtitle={t(`${kind}.subtitle`)}
        backText={t("backText")}
        anchor={t("anchor")}
      />
    </>
  );
}
