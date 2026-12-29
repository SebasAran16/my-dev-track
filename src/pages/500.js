import ErrorPage from "@/components/ErrorPage";
import Layout from "@/components/layout/Layout";
import { withTranslations } from "@/lib/i18n";

export default function ServerError() {
  return <ErrorPage kind="serverError" icon="!" />;
}

ServerError.getLayout = (page) => <Layout withFooter={false}>{page}</Layout>;

export const getStaticProps = withTranslations(["header", "errors"]);
