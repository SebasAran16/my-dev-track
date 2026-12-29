import companies from "@/data/companies.json";
import certificationsData from "@/data/certifications.json";

// Same shape a database would give us: companies are looked up by id, and a
// certification may or may not point at one.
const companiesById = new Map(
  companies.map((company) => [company.id, company]),
);

export const getCompany = (companyId) => companiesById.get(companyId) ?? null;

export const certifications = certificationsData.map((certification) => ({
  ...certification,
  company: getCompany(certification.companyId),
}));

export const getCompanyCertifications = (companyId) =>
  certifications.filter(
    (certification) => certification.companyId === companyId,
  );
