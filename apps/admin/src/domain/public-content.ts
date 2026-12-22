import type { ContentType } from "./content.ts";

/** Explicit public projection allowlists; raw owner-managed JSON is never returned. */
export const publicPayloadKeys: Record<ContentType, readonly string[]> = {
  project: ["category","stack","statusAr","statusEn","contribution","contributionEn","labelAr","labelEn","repository","stage","lifecycleLabelAr","lifecycleLabelEn","updatedAt","imagePath","disclosureScope"],
  credential: ["kind","category","issuerAr","issuerEn","programAr","programEn","dateAr","dateEn","skills","competencies","badgeId","verifyUrl","documentUrl","imagePath"],
  skill: ["domainId","domainTitleAr","domainTitleEn","level","levelAr","levelEn","domainOrder","skillOrder","items"],
  lab: ["category","categoryEn","status","environment","tools","objectives","workflow","safety","outputs","icon"],
  research: ["category","categoryAr","categoryEn","status","statusAr","statusEn","tone","tags"],
  profile: ["roleAr","roleEn","locationAr","locationEn","programAr","programEn","academicLevel","programStartYear","programEndYear","orcid","tagline"],
  education: ["institutionAr","institutionEn","degreeAr","degreeEn","programAr","programEn","startYear","endYear","currentLevel","status"],
  experience: ["organizationAr","organizationEn","roleAr","roleEn","groupAr","groupEn","link"],
  product: ["category","platform","stack","repository","website","stage","status","imagePath"],
  contribution: ["kind","organizationAr","organizationEn","roleAr","roleEn","repository","date","descriptionAr","descriptionEn"],
  publication: ["kind","venue","publisher","publicationDate","doi","url","authors"],
  organization: ["kind","website","roleAr","roleEn","relationship","startDate","endDate","logoPath"],
  award: ["issuerAr","issuerEn","category","dateAr","dateEn","credentialUrl","descriptionAr","descriptionEn"],
  achievement: ["category","dateAr","dateEn","metric","evidenceUrl","relatedProject","descriptionAr","descriptionEn"]
};

export const publicBodyKeys: Record<ContentType, readonly string[]> = {
  project: ["label","status","contribution","overview","purpose","architecture","role","note","highlights","problem","question","objectives","scope","method","validation","limitations","roadmap","evidence"],
  credential: ["description","issuer","program","date","skills"],
  skill: ["level","domain","items"],
  lab: ["goal","environment","tools","objectives","workflow","safety","outputs","category"],
  research: ["category","question","method","outcome","tags"],
  profile: ["overview","journey","focusAreas","workHighlights","leadership","principles","longTermDirection"],
  education: ["description","foundation","current"],
  experience: ["description","additional"],
  product: ["overview","features","platform","role","limitations","roadmap"],
  contribution: ["description","scope","impact","role"],
  publication: ["abstract","citation","method","results","authors"],
  organization: ["overview","mission","products","partnerships","founders"],
  award: ["description","criteria","recognition"],
  achievement: ["description","context","impact","evidence"]
};

export function pickKeys(value: unknown, keys: readonly string[]): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const source = value as Record<string, unknown>;
  return Object.fromEntries(keys.filter((key) => Object.prototype.hasOwnProperty.call(source, key)).map((key) => [key, source[key]]));
}
