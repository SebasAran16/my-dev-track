import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import Reveal from "@/components/ui/Reveal";
import { SITE } from "@/config/site";
import styles from "./ContactForm.module.sass";

/** Posts to FormSubmit, which emails the message and redirects to /thanks. */
export default function ContactForm() {
  const { t } = useTranslation("footer");
  const { locale, defaultLocale } = useRouter();
  const prefix = locale === defaultLocale ? "" : `/${locale}`;

  return (
    <Reveal
      as="form"
      delay={1}
      className={styles.form}
      action={SITE.contactEndpoint}
      method="POST"
    >
      <div className={styles.row}>
        <label className={styles.field}>
          <span>{t("form.name")}</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            placeholder={t("form.name")}
            required
          />
        </label>
        <label className={styles.field}>
          <span>{t("form.mail")}</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@company.com"
            required
          />
        </label>
      </div>
      <label className={styles.field}>
        <span>{t("form.message")}</span>
        <textarea
          name="message"
          rows={5}
          placeholder={t("form.message")}
          required
        />
      </label>

      <input type="hidden" name="_next" value={`${SITE.url}${prefix}/thanks`} />
      <input type="hidden" name="_subject" value="SelfPage Mail Submit!" />
      {/* Honeypot: people never see it, form bots fill it in. */}
      <input
        type="text"
        name="_honey"
        className={styles.honeypot}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <button type="submit" className={styles.submit}>
        {t("form.send")}
        <span className="arrow" aria-hidden="true">
          →
        </span>
      </button>
    </Reveal>
  );
}
