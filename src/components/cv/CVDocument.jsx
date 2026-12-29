import Image from "next/image";
import { SITE } from "@/config/site";
import styles from "./CV.module.sass";

function SidebarSection({ title, children }) {
  return (
    <section className={styles.sidebarSection}>
      <h2 className={styles.sidebarTitle}>{title}</h2>
      {children}
    </section>
  );
}

function MainSection({ title, children }) {
  return (
    <section className={styles.mainSection}>
      <h2 className={styles.mainTitle}>{title}</h2>
      {children}
    </section>
  );
}

/** A labelled line in the sidebar; `href` turns the value into a link. */
function Detail({ label, value, href }) {
  const isWebLink = href?.startsWith("http");

  return (
    <p className={styles.contactItem}>
      <span className={styles.contactLabel}>
        {label}
        {value ? ":" : ""}
      </span>
      {href ? (
        <a
          href={href}
          target={isWebLink ? "_blank" : undefined}
          rel={isWebLink ? "noreferrer" : undefined}
        >
          {value}
        </a>
      ) : (
        value && <span>{value}</span>
      )}
    </p>
  );
}

function Job({ job }) {
  return (
    <article className={styles.job}>
      <h3 className={styles.jobHeader}>
        {job.period}: {job.role}
      </h3>
      <p className={styles.jobCompany}>
        {job.location}. {job.company}
      </p>
      {job.accomplishments.length > 0 && (
        <ol className={styles.accomplishments}>
          {job.accomplishments.map(({ name, url, description }) => (
            <li key={name}>
              <strong>
                {url ? (
                  <a href={url} target="_blank" rel="noreferrer">
                    {name}
                  </a>
                ) : (
                  name
                )}
                :
              </strong>{" "}
              {description}
            </li>
          ))}
        </ol>
      )}
    </article>
  );
}

/** An entry with a bold heading and a muted line under it. */
function Entry({ title, detail }) {
  return (
    <div className={styles.entry}>
      <p className={styles.entryTitle}>{title}</p>
      <p className={styles.entryDetail}>{detail}</p>
    </div>
  );
}

export default function CVDocument({ data }) {
  const { name, contact } = data;

  return (
    <div className={styles.cvPage}>
      <aside className={styles.sidebar}>
        <div className={styles.photoWrap}>
          <Image
            src={data.photo}
            alt={`Portrait of ${SITE.name}`}
            width={220}
            height={220}
            className={styles.photo}
            loading="eager"
          />
        </div>

        <SidebarSection title="Contact Information:">
          <Detail
            label="E-Mail"
            value={contact.email}
            href={`mailto:${contact.email}`}
          />
          <Detail label="Location" value={contact.location} />
          <Detail
            label="Webpage"
            value={contact.webpage}
            href={contact.webpage}
          />
          <Detail label="Github" value={contact.github} href={contact.github} />
        </SidebarSection>

        <SidebarSection title="Profile:">
          {data.profile.map((paragraph) => (
            <p key={paragraph} className={styles.text}>
              {paragraph}
            </p>
          ))}
        </SidebarSection>

        <SidebarSection title="Languages:">
          <ul className={styles.languages}>
            {data.languages.map((language) => (
              <li key={language.name}>
                -<strong>{language.name}</strong> ({language.level})
              </li>
            ))}
          </ul>
        </SidebarSection>

        <SidebarSection title="Soft Skills:">
          <ul className={styles.softSkills}>
            {data.softSkills.map((skill) => (
              <li key={skill}>-{skill}</li>
            ))}
          </ul>
        </SidebarSection>

        <SidebarSection title="Technological Skills">
          <p className={styles.text}>{data.technologicalSkills}</p>
        </SidebarSection>

        <SidebarSection title="Additional Information">
          {data.additionalInformation.map((item) => (
            <Detail key={item.label} label={item.label} value={item.value} />
          ))}
        </SidebarSection>
      </aside>

      <main className={styles.main}>
        <header className={styles.nameHeader}>
          <h1 className={styles.name}>
            <span>{name.first}</span> <span>{name.second}</span>{" "}
            <span>{name.third}</span>
          </h1>
          <p className={styles.roleTitle}>- {data.title} -</p>
        </header>

        <MainSection title="Experience:">
          {data.experience.map((job) => (
            <Job key={job.period} job={job} />
          ))}
        </MainSection>

        {data.education.length > 0 && (
          <MainSection title="Education:">
            {data.education.map((education) => (
              <Entry
                key={education.institution}
                title={education.institution}
                detail={education.description}
              />
            ))}
          </MainSection>
        )}

        {data.additionalCourses.length > 0 && (
          <MainSection title="Additional Courses:">
            <div className={styles.courseGrid}>
              {data.additionalCourses.map((course) => (
                <Entry
                  key={course.title}
                  title={course.title}
                  detail={course.provider}
                />
              ))}
            </div>
          </MainSection>
        )}
      </main>
    </div>
  );
}
