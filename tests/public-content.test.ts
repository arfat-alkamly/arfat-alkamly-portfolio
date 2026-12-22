import assert from "node:assert/strict";
import test from "node:test";
import { fetchPublishedContent, mergePublishedProjects } from "../lib/dipep-public-content.ts";
import { projects } from "../data/projects.ts";

const record = {
  type: "project",
  slug: "cryptolab-pro",
  title: "CryptoLab-Pro Updated",
  summary: "Updated public summary",
  body: { label: "Updated label", status: "Updated status", contribution: "Updated contribution" },
  payload: { category: "software", stack: ["TypeScript", "Web Crypto API"], repository: "https://github.com/example/repo" },
  featured: true,
  sortOrder: 1,
  updatedAt: "2026-12-23T10:00:00.000Z",
  publishedAt: "2026-12-23T10:00:00.000Z"
};

test("does not call a remote endpoint when no public API URL is configured", async () => {
  let called = false;
  const result = await fetchPublishedContent("project", "ar", undefined, async () => {
    called = true;
    return new Response(JSON.stringify({ records: [record] }));
  });
  assert.deepEqual(result, []);
  assert.equal(called, false);
});

test("validates the public projection response and requests a single locale/type", async () => {
  let requested = "";
  const result = await fetchPublishedContent("project", "en", "https://dipep-admin-arfat-alkamly.vercel.app/api/public/content", async (input) => {
    requested = String(input);
    return new Response(JSON.stringify({ locale: "en", count: 1, records: [record, { ...record, accessToken: "ignored", type: "secret" }] }), {
      status: 200,
      headers: { "content-type": "application/json" }
    });
  });
  assert.equal(result.length, 1);
  assert.match(requested, /type=project/);
  assert.match(requested, /locale=en/);
});

test("invalid or protected endpoints fail closed without making a request", async () => {
  let called = false;
  const result = await fetchPublishedContent("project", "ar", "https://preview.example.com/protected", async () => {
    called = true;
    return new Response(JSON.stringify({ records: [record] }));
  });
  assert.deepEqual(result, []);
  assert.equal(called, false);
});

test("published records override matching static projects without removing static fallbacks", () => {
  const merged = mergePublishedProjects(projects, [record], "en");
  const updated = merged.find((project) => project.slug === "cryptolab-pro");
  const untouched = merged.find((project) => project.slug === "academic-os");
  assert.equal(updated?.name, "CryptoLab-Pro Updated");
  assert.equal(updated?.summary, "Updated public summary");
  assert.deepEqual(updated?.stack, ["TypeScript", "Web Crypto API"]);
  assert.equal(untouched?.name, "Academic OS");
  assert.equal(merged.length, projects.length);
});

test("new valid published projects are appended in provider sort order", () => {
  const newRecord = { ...record, slug: "new-project", title: "New Project", sortOrder: 0 };
  const merged = mergePublishedProjects(projects, [newRecord], "ar");
  assert.equal(merged.length, projects.length + 1);
  assert.equal(merged.at(-1)?.slug, "new-project");
});

test("malformed project records do not replace good static content", () => {
  const malformed = { ...record, payload: { category: "unknown" } };
  const merged = mergePublishedProjects(projects, [malformed], "ar");
  assert.equal(merged.find((project) => project.slug === "cryptolab-pro")?.name, "CryptoLab-Pro");
});
