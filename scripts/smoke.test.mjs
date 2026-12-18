import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const BIN = join(ROOT, "bin", "skillset.mjs");

function run(args, cwd = ROOT) {
  return execFileSync(process.execPath, [BIN, ...args], {
    cwd,
    encoding: "utf8",
  });
}

test("list excludes container dirs that also contain child skills", () => {
  const out = run(["list"]);
  assert.match(out, /skillset: \d+ skills/);
  assert.doesNotMatch(out, /^  ui\s/m);
  assert.doesNotMatch(out, /^  gtm\/1st-customer\s/m);
  assert.match(out, /^  ui\/ui-core\s/m);
  assert.match(out, /^  gtm\/1st-customer\/first-customer-finder\s/m);
});

test("install --dry-run installs leaf skill names without collisions", () => {
  const out = run(["install", "--dry-run", "--target", "claude", "--scope", "project"]);
  const destinations = [...out.matchAll(/→ (.+)$/gm)].map((m) => m[1]);
  assert.ok(destinations.length > 100);
  const leaves = destinations.map((d) => d.split("/").pop());
  assert.equal(new Set(leaves).size, leaves.length);
  assert.ok(leaves.includes("ui-core"));
  assert.ok(!leaves.includes("ui"));
});

test("install --dry-run honors explicit skill path", () => {
  const dir = mkdtempSync(join(tmpdir(), "skillset-smoke-"));
  try {
    const out = run(["install", "--dry-run", "--target", "codex", "--scope", "project", "--skill", "ui/motion"], dir);
    assert.match(out, /would install ui\/motion/);
    assert.match(out, /[\\/]\.agents[\\/]skills[\\/]motion/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("sync and lint scripts are present", () => {
  assert.equal(existsSync(join(ROOT, "scripts", "sync.mjs")), true);
  assert.equal(existsSync(join(ROOT, "scripts", "ste-gate.mjs")), true);
  assert.equal(existsSync(join(ROOT, "scripts", "fix-em-dashes.mjs")), true);
});
