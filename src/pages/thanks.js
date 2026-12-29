import { useTranslation } from "next-i18next";
import Layout from "@/components/layout/Layout";
import Seo from "@/components/Seo";
import StatusPage from "@/components/ui/StatusPage";
import { withTranslations } from "@/lib/i18n";

export default function Thanks() {
  const { t } = useTranslation("thanks");

  return (
    <>
      <Seo
        title={t("metaTitle")}
        description={t("metaDescription")}
        path="/thanks"
        noindex
      />
      <StatusPage
        icon="✓"
        title={t("title")}
        subtitle={t("subtitle")}
        backText={t("backText")}
        anchor={t("anchor")}
      />
    </>
  );
}

Thanks.getLayout = (page) => <Layout withFooter={false}>{page}</Layout>;

export const getStaticProps = withTranslations(["header", "thanks"]);
