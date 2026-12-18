import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { neon } from "@neondatabase/serverless";

const apply = process.argv.includes("--apply");
const manifestPath = resolve(process.cwd(), ".generated/content-import-manifest.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));

if (!apply) {
  process.stdout.write(JSON.stringify({mode:"dry-run",totalRecords:manifest.totalRecords,counts:manifest.counts,sourceHash:manifest.sourceHash,dbWrites:0},null,2)+"\n");
  process.exit(0);
}
if (process.env.DIPEP_IMPORT_APPROVED !== "YES") {
  throw new Error("Set DIPEP_IMPORT_APPROVED=YES only after the owner has reviewed and approved the manifest.");
}
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required and must point to Neon development using the least-privilege runtime role.");
if (manifest.sourceBranch !== "portfolio" || manifest.reviewRequired !== true) throw new Error("Unexpected or unreviewed manifest.");

const sql = neon(process.env.DATABASE_URL);
const priorImportHashes = await sql`SELECT DISTINCT metadata->>'sourceHash' AS source_hash
  FROM audit_events WHERE action='content.import' AND entity_type='content' AND outcome='success'`;
const importedHashes = new Set(priorImportHashes.map(row => row.source_hash).filter(Boolean));
if (importedHashes.size > 1 || (importedHashes.size === 1 && !importedHashes.has(manifest.sourceHash))) {
  throw new Error("A different source manifest has already been partially or fully imported. Reconcile or restore the pre-import snapshot before applying a changed manifest.");
}
const existingRows = await sql`SELECT id,content_type,slug,source_reference FROM content_items`;
const manifestById = new Map(manifest.records.map(item => [item.id,item]));
const existingIds = new Set();
const existingSlugs = new Set();
for (const row of existingRows) {
  const source = manifestById.get(row.id);
  if (!source || source.sourceReference !== row.source_reference ||
      source.contentType !== row.content_type || source.slug !== row.slug) {
    throw new Error("Target contains unrelated or mismatched content. Reconcile before importing; this importer never overwrites owner-created records.");
  }
  existingIds.add(row.id);
  existingSlugs.add(row.content_type + ":" + row.slug);
}

let inserted = 0;
let skipped = 0;
for (const item of manifest.records) {
  if (existingIds.has(item.id)) { skipped++; continue; }
  const scopedSlug = item.contentType + ":" + item.slug;
  if (existingSlugs.has(scopedSlug)) throw new Error("Slug already belongs to a different record: "+scopedSlug);
  const snapshot = JSON.stringify({
    id:item.id,contentType:item.contentType,slug:item.slug,ownershipBasis:item.ownershipBasis,
    visibility:item.visibility,status:item.status,featured:item.featured,sortOrder:item.sortOrder,
    payload:item.payload,version:1,translations:item.translations,sourceReference:item.sourceReference
  });
  const queries = [
    sql`INSERT INTO content_items
      (id,content_type,slug,ownership_basis,visibility,status,featured,sort_order,payload,payload_version,source_reference,version)
      VALUES (${item.id},${item.contentType},${item.slug},${item.ownershipBasis},${item.visibility},${item.status},
      ${item.featured},${item.sortOrder},${JSON.stringify(item.payload)}::jsonb,${item.payloadVersion},
      ${item.sourceReference},1)`,
    ...item.translations.map(t=>sql`INSERT INTO content_translations
      (id,content_id,locale,title,summary,body,translation_status)
      VALUES (${crypto.randomUUID()},${item.id},${t.locale},${t.title},${t.summary??null},
      ${JSON.stringify(t.body)}::jsonb,${t.translationStatus})`),
    sql`INSERT INTO content_revisions (content_id,version,snapshot,change_summary)
      VALUES (${item.id},1,${snapshot}::jsonb,'Initial source import')`,
    sql`INSERT INTO audit_events (action,entity_type,entity_id,outcome,request_id,metadata)
      VALUES ('content.import','content',${item.id},'success',${manifest.importBatchId+":"+item.slug},
      ${JSON.stringify({sourceReference:item.sourceReference,sourceHash:manifest.sourceHash})}::jsonb)`
  ];
  await sql.transaction(queries);
  inserted++;
  existingIds.add(item.id);
  existingSlugs.add(scopedSlug);
}
const [finalCount] = await sql`SELECT count(*)::int AS total FROM content_items`;
if (finalCount.total !== manifest.totalRecords) throw new Error("Import completed with an unexpected record count.");
process.stdout.write(JSON.stringify({mode:"applied",importBatchId:manifest.importBatchId,inserted,skipped,total:finalCount.total},null,2)+"\n");
