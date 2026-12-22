import assert from "node:assert/strict";
import test from "node:test";
import { contentTypes } from "../src/domain/content.ts";
import { workspaces, workspaceGroups } from "../src/domain/workspaces.ts";

test("workspace navigation contains every workspace exactly once", () => {
  const ids = workspaceGroups.flatMap((group) => [...group.items]);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual([...ids].sort(), Object.keys(workspaces).sort());
});

test("domain workspaces cover every supported content type exactly once", () => {
  const domainIds = ["profile", "engineering", "research"] as const;
  const assigned = domainIds.flatMap((id) => [...(workspaces[id].contentTypes ?? [])]);
  assert.equal(new Set(assigned).size, assigned.length);
  assert.deepEqual([...assigned].sort(), [...contentTypes].sort());
  assert.deepEqual([...workspaces.content.contentTypes ?? []].sort(), [...contentTypes].sort());
});

test("publishing workspace is restricted to review records", () => {
  assert.equal(workspaces.publishing.statusFilter, "review");
  assert.deepEqual(workspaces.publishing.contentTypes, workspaces.content.contentTypes);
});

test("system operations remain explicitly unavailable until their protected APIs exist", () => {
  assert.equal(workspaces.system.availability, "planned");
  assert.equal(workspaces.system.contentTypes, undefined);
});
