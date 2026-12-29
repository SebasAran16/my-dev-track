import { useTranslation } from "next-i18next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function Layout({ withFooter = true, children }) {
  const { t } = useTranslation("header");

  return (
    <>
      <a className="skip-link" href="#content">
        {t("skipToContent")}
      </a>
      <Header />
      <main id="content">{children}</main>
      {withFooter && <Footer />}
    </>
  );
}
