import ErrorPage from "@/components/ErrorPage";
import Layout from "@/components/layout/Layout";
import { withTranslations } from "@/lib/i18n";

export default function NotFound() {
  return <ErrorPage kind="notFound" icon="?" />;
}

NotFound.getLayout = (page) => <Layout withFooter={false}>{page}</Layout>;

export const getStaticProps = withTranslations(["header", "errors"]);
