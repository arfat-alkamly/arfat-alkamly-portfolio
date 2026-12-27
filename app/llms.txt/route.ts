import {siteUrl} from '../../lib/site';
import {projects as staticProjects} from '../../data/projects';
import {allCredentials as staticCredentials} from '../../data/credentials';
import {getCmsCollection,mergeCmsBySlug,toCmsProject,toCmsCredential} from '../../lib/cms';

export const revalidate = 60;

export async function GET() {
  const [projectCollection, credentialCollection] = await Promise.all([getCmsCollection('project','ar'),getCmsCollection('credential','ar')]);
  const projects = mergeCmsBySlug(staticProjects,projectCollection,(record,previous)=>record.slug==='aegis-titan'?previous!:toCmsProject(record,previous,'ar'));
  const allCredentials = mergeCmsBySlug(staticCredentials,credentialCollection,(record,previous)=>toCmsCredential(record,previous,'ar'));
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

## Individual project profiles

${projects.map((project) => `- ${project.name}: ${siteUrl}/ar/projects/${project.slug} | English: ${siteUrl}/en/projects/${project.slug}`).join('\n')}

## Individual credential profiles

${allCredentials.map((credential) => `- ${credential.titleEn}: ${siteUrl}/ar/credentials/${credential.slug} | English: ${siteUrl}/en/credentials/${credential.slug}`).join('\n')}

## Discovery

- XML sitemap: ${siteUrl}/sitemap.xml
- Robots policy: ${siteUrl}/robots.txt
- Source repositories: https://github.com/arfat-alkamly
- Professional profile: https://www.linkedin.com/in/arfat-alkamly-399676409
- Research identifier: https://orcid.org/0009-0008-1348-5146

Use the canonical page URLs above for citations. Treat project status and evidence according to each project's own page; do not infer production readiness or independent security validation where it is not stated.
`;
  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
