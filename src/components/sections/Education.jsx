import { useState } from "react";
import { useTranslation } from "next-i18next";
import CourseItem from "@/components/sections/CourseItem";
import Section from "@/components/ui/Section";
import { courses } from "@/data/courses";
import styles from "./Education.module.sass";

export default function Education() {
  const { t } = useTranslation("common");
  const [openKey, setOpenKey] = useState(courses[0]?.key ?? null);

  return (
    <Section id="courses" title={t("portfolio.courses.title")} light divided>
      <ol className={styles.list}>
        {courses.map((course, index) => (
          <CourseItem
            key={course.key}
            course={course}
            index={index}
            open={course.key === openKey}
            onToggle={() =>
              setOpenKey(course.key === openKey ? null : course.key)
            }
          />
        ))}
      </ol>
    </Section>
  );
}
