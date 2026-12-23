const siteUrl = 'https://arfat-phi.vercel.app';

const content = `# Arfat Alkamli

> Official professional website of Arfat Abdullah Hussein AlKamli, a Cybersecurity and Networks student and software developer based in Yemen.

The website presents academic background, technical skills, engineering projects, applied cybersecurity labs, research interests, professional credentials, and the EduNivora initiative.

## Main sections

- Home: ${siteUrl}/ar
- About: ${siteUrl}/ar/about
- Curriculum vitae: ${siteUrl}/ar/cv
- Skills: ${siteUrl}/ar/skills
- Projects: ${siteUrl}/ar/projects
- Applied labs: ${siteUrl}/ar/labs
- Research: ${siteUrl}/ar/research
- Credentials: ${siteUrl}/ar/credentials
- Organization profile: ${siteUrl}/ar/organizations/edunivora
- Contact: ${siteUrl}/ar/contact

## English pages

- ${siteUrl}/en
- ${siteUrl}/en/about
- ${siteUrl}/en/cv
- ${siteUrl}/en/skills
- ${siteUrl}/en/projects
- ${siteUrl}/en/labs
- ${siteUrl}/en/research
- ${siteUrl}/en/credentials
- ${siteUrl}/en/organizations/edunivora
- ${siteUrl}/en/contact

## Discovery

- XML sitemap: ${siteUrl}/sitemap.xml
- Robots policy: ${siteUrl}/robots.txt
- Source repositories: https://github.com/arfat-alkamly
- Professional profile: https://www.linkedin.com/in/arfat-alkamly-399676409
- Research identifier: https://orcid.org/0009-0008-1348-5146

Use the canonical page URLs above for citations. Treat project status and evidence according to each project's own page; do not infer production readiness or independent security validation where it is not stated.
`;

export function GET() {
  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
