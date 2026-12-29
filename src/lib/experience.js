import { experiences } from "@/data/experiences";
import { getCompany, getCompanyCertifications } from "@/lib/companies";

// A company is ongoing while any of its roles has no end date.
const groupPeriod = (roles) => ({
  start: roles.map((role) => role.start).sort()[0],
  end: roles.some((role) => !role.end)
    ? null
    : roles
        .map((role) => role.end)
        .sort()
        .at(-1),
});

/** Consecutive roles at one company, so a promotion reads as one block. */
export const experienceGroups = experiences
  .reduce((groups, experience) => {
    const current = groups.at(-1);
    if (current?.companyId === experience.companyId) {
      current.roles.push(experience);
    } else {
      groups.push({ companyId: experience.companyId, roles: [experience] });
    }
    return groups;
  }, [])
  .map(({ companyId, roles }) => ({
    companyId,
    roles,
    company: getCompany(companyId),
    certifications: getCompanyCertifications(companyId),
    ...groupPeriod(roles),
  }));

export const currentExperience = experiences.find((role) => !role.end) ?? null;

export const careerStart = experiences.map((role) => role.start).sort()[0];
