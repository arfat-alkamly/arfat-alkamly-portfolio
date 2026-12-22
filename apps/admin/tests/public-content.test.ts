import assert from "node:assert/strict";
import test from "node:test";
import { contentTypes } from "../src/domain/content.ts";
import { pickKeys, publicBodyKeys, publicPayloadKeys } from "../src/domain/public-content.ts";

test("every supported content type has an explicit public projection", () => {
  for (const type of contentTypes) {
    assert.ok(Array.isArray(publicPayloadKeys[type]), `missing payload allowlist for ${type}`);
    assert.ok(Array.isArray(publicBodyKeys[type]), `missing body allowlist for ${type}`);
  }
});

test("public projection returns only explicitly allowlisted keys", () => {
  const projected = pickKeys({
    title: "Public title",
    repository: "https://github.com/example/project",
    accessToken: "must-not-leak",
    ownerPrivateNote: "must-not-leak",
    passwordHash: "must-not-leak"
  }, publicPayloadKeys.project);
  assert.deepEqual(Object.keys(projected), ["repository"]);
  assert.equal(projected.repository, "https://github.com/example/project");
});

test("project case-study sections are included in the public body contract", () => {
  for (const key of ["problem","question","objectives","scope","method","validation","limitations","roadmap","evidence"]) {
    assert.ok(publicBodyKeys.project.includes(key), `missing project detail section: ${key}`);
  }
});

test("public allowlists contain no obvious credential or internal-only keys", () => {
  const allKeys = [...Object.values(publicPayloadKeys), ...Object.values(publicBodyKeys)].flat();
  for (const key of allKeys) {
    assert.doesNotMatch(key.toLowerCase(), /(password|token|cookie|secret|private|internal|session|audit)/);
  }
});

test("pickKeys safely handles non-object input", () => {
  assert.deepEqual(pickKeys(null, publicPayloadKeys.project), {});
  assert.deepEqual(pickKeys(["not","an","object"], publicPayloadKeys.project), {});
});
