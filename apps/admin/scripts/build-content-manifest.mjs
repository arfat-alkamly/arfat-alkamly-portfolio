import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { projects, projectLifecycle } from "../../../data/projects.ts";
import { projectTranslations } from "../../../data/project-translations.ts";
import { allCredentials } from "../../../data/credentials.ts";
import { labs } from "../../../data/labs-directory.ts";
import { labTranslations } from "../../../data/lab-translations.ts";
import { skillDomains } from "../../../data/skills-catalog.ts";
import { researchCatalog } from "../../../data/research-catalog.ts";

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, "../../..");
const outputPath = resolve(here, "../.generated/content-import-manifest.json");
const sourceCommit = "1498ccb4a7bbfe13e59ef1becdbe2587064cca5a";

function stableUuid(value) {
  const bytes = createHash("sha256").update(value).digest().subarray(0, 16);
  bytes[6] = (bytes[6] & 0x0f) | 0x50;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = bytes.toString("hex");
  return `${hex.slice(0,8)}-${hex.slice(8,12)}-${hex.slice(12,16)}-${hex.slice(16,20)}-${hex.slice(20)}`;
}
function localAssetExists(publicPath) {
  if (!publicPath) return true;
  const relative = publicPath.replace(/^\//, "");
  return existsSync(resolve(repoRoot, "public", relative));
}
function slugPart(value) {
  return value.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function record({type,slug,sourceReference,ownershipBasis="owner_owned",visibility="public",sortOrder=0,featured=false,payload,translations}) {
  const id = stableUuid(sourceReference);
  return {
    id, contentType:type, slug, ownershipBasis, visibility, status:"draft",
    featured, sortOrder, payload, payloadVersion:1, sourceReference,
    translations:translations.map((t)=>({...t,translationStatus:t.translationStatus??"complete"}))
  };
}

const records = [];
const ownershipOverrides = { "network-security-projects":"owner_contribution" };

projects.forEach((project,index)=>{
  const en = projectTranslations[project.slug];
  if (!en) throw new Error("Missing English project translation: "+project.slug);
  const lifecycle = projectLifecycle[project.slug];
  const imagePath = project.slug === "aegis-titan" ? null : `/projects/photos/${project.slug}.jpg`;
  if (imagePath && !localAssetExists(imagePath)) throw new Error("Missing project photo: "+imagePath);
  const aegis = project.slug === "aegis-titan";
  records.push(record({
    type:"project",slug:project.slug,sourceReference:`data/projects.ts#${project.slug}`,
    ownershipBasis:ownershipOverrides[project.slug]??"owner_owned",sortOrder:index,featured:Boolean(project.featured),
    payload:{
      category:project.category,stack:project.stack,statusAr:project.status,statusEn:en.status,
      contribution:project.contribution,contributionEn:en.contribution,labelAr:project.label,labelEn:en.label,
      repository:project.repository??null,stage:project.stage??lifecycle?.stage??"starting",
      lifecycleLabelAr:lifecycle?.labelAr??null,lifecycleLabelEn:lifecycle?.labelEn??null,
      updatedAt:project.updatedAt??null,imagePath,disclosureScope:aegis?"public-summary-only":null
    },
    translations:[
      {locale:"ar",title:project.name,summary:project.summary,body:{label:project.label,status:project.status,contribution:project.contribution}},
      {locale:"en",title:project.name,summary:en.summary,body:{label:en.label,status:en.status,contribution:en.contribution}}
    ]
  }));
});

allCredentials.forEach((credential,index)=>{
  if (!localAssetExists(credential.image)) throw new Error("Missing credential image: "+credential.image);
  records.push(record({
    type:"credential",slug:credential.slug,sourceReference:`data/credentials.ts#${credential.slug}`,
    sortOrder:index,
    payload:{
      kind:credential.kind,category:credential.category,issuerAr:credential.issuerAr,issuerEn:credential.issuerEn,
      programAr:credential.programAr,programEn:credential.programEn,dateAr:credential.dateAr,dateEn:credential.dateEn,
      skills:credential.skills??[],competencies:credential.competencies??[],badgeId:credential.badgeId??null,
      verifyUrl:credential.verifyUrl??null,documentUrl:credential.documentUrl??null,
      credentialCode:credential.credentialCode??null,imagePath:credential.image,
      remoteDocumentVerification:credential.documentUrl?"pending":"not-provided"
    },
    translations:[
      {locale:"ar",title:credential.titleAr,summary:credential.summaryAr,body:{description:credential.descriptionAr,issuer:credential.issuerAr,program:credential.programAr,date:credential.dateAr}},
      {locale:"en",title:credential.titleEn,summary:credential.summaryEn,body:{description:credential.descriptionEn,issuer:credential.issuerEn,program:credential.programEn,date:credential.dateEn}}
    ]
  }));
});

skillDomains.forEach((domain,domainIndex)=>{
  domain.skills.forEach((skill,skillIndex)=>{
    const slugName=slugPart(skill.nameEn)||String(skillIndex+1).padStart(2,"0");
    const slug=`${domain.id}-${slugName}`;
    records.push(record({
      type:"skill",slug,sourceReference:`data/skills-catalog.ts#${domain.id}/${skillIndex+1}`,
      sortOrder:domainIndex*100+skillIndex,
      payload:{
        domainId:domain.id,domainTitleAr:domain.titleAr,domainTitleEn:domain.titleEn,
        level:skill.levelAr,levelAr:skill.levelAr,levelEn:skill.levelEn,domainOrder:domainIndex,skillOrder:skillIndex
      },
      translations:[
        {locale:"ar",title:skill.nameAr,summary:skill.noteAr,body:{level:skill.levelAr,domain:domain.titleAr}},
        {locale:"en",title:skill.nameEn,summary:skill.noteEn,body:{level:skill.levelEn,domain:domain.titleEn}}
      ]
    }));
  });
});

labs.forEach((lab,index)=>{
  const en=labTranslations[lab.id];
  if (!en) throw new Error("Missing English lab translation: "+lab.id);
  records.push(record({
    type:"lab",slug:lab.id,sourceReference:`data/labs-directory.ts#${lab.id}`,sortOrder:index,
    payload:{
      category:lab.category,status:lab.status,categoryEn:en.category,environment:lab.environment,
      tools:lab.tools,objectives:lab.objectives,workflow:lab.workflow,safety:lab.safety,
      outputs:lab.outputs,icon:lab.icon,englishDetailState:"summary-only"
    },
    translations:[
      {locale:"ar",title:lab.name,summary:lab.summary,body:{goal:lab.goal,environment:lab.environment,tools:lab.tools,objectives:lab.objectives,workflow:lab.workflow,safety:lab.safety,outputs:lab.outputs}},
      {locale:"en",title:en.title,summary:en.summary,body:{category:en.category},translationStatus:"draft"}
    ]
  }));
});

researchCatalog.forEach((research,index)=>{
  records.push(record({
    type:"research",slug:`research-${research.id}`,sourceReference:`data/research-catalog.ts#${research.id}`,sortOrder:index,
    payload:{
      categoryAr:research.categoryAr,categoryEn:research.categoryEn,tone:research.tone,
      status:research.statusAr,statusAr:research.statusAr,statusEn:research.statusEn,
      question:research.questionAr,method:research.methodAr,outcome:research.outcomeAr,tags:research.tags
    },
    translations:[
      {locale:"ar",title:research.titleAr,summary:research.summaryAr,body:{category:research.categoryAr,question:research.questionAr,method:research.methodAr,outcome:research.outcomeAr,tags:research.tags}},
      {locale:"en",title:research.titleEn,summary:research.summaryEn,body:{category:research.categoryEn,question:research.questionEn,method:research.methodEn,outcome:research.outcomeEn,tags:research.tags}}
    ]
  }));
});

const slugs = new Set();
for (const item of records) {
  const scopedSlug = item.contentType + ":" + item.slug;
  if (slugs.has(scopedSlug)) throw new Error("Duplicate slug within content type: "+scopedSlug);
  slugs.add(scopedSlug);
  const locales = item.translations.map((t)=>t.locale);
  if (new Set(locales).size !== locales.length) throw new Error("Duplicate locale in "+item.slug);
  if (!item.translations.some((t)=>t.locale==="ar")) throw new Error("Missing Arabic translation: "+item.slug);
}
const counts = records.reduce((acc,item)=>{acc[item.contentType]=(acc[item.contentType]??0)+1;return acc;},{});
const sourceHash = createHash("sha256").update(JSON.stringify(records)).digest("hex");
const manifest = {
  schemaVersion:1,
  sourceBranch:"portfolio",
  sourceCommit,
  sourceHash,
  importBatchId:"dipep-content-"+sourceHash.slice(0,12),
  generatedAt:new Date().toISOString(),
  counts,
  totalRecords:records.length,
  mediaChecks:{projectPhotos:8,credentialImages:17,credentialRemoteDocuments:"pending external verification"},
  reviewRequired:true,
  records
};
await mkdir(dirname(outputPath),{recursive:true});
await writeFile(outputPath,JSON.stringify(manifest,null,2)+"\n","utf8");
process.stdout.write(JSON.stringify({
  output:outputPath,totalRecords:manifest.totalRecords,counts:manifest.counts,
  sourceHash:manifest.sourceHash,reviewRequired:true,dbWrites:0
},null,2)+"\n");
