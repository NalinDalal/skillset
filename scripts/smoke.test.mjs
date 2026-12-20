import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, existsSync, rmSync, mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const BIN = join(ROOT, "bin", "skillset.mjs");

function run(args, cwd = ROOT) {
  const r = spawnSync(process.execPath, [BIN, ...args], { cwd, encoding: "utf8" });
  return `${r.stdout || ""}${r.stderr || ""}`;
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

test("sync dry-run and apply work against a local git fixture without network", () => {
  const root = mkdtempSync(join(tmpdir(), "skillset-sync-"));
  try {
    const repo = join(root, "upstream.git");
    const work = join(root, "work");
    const ws = { stdio: "ignore" };
    execFileSync("git", ["init", "--bare", "-b", "main", repo], ws);
    execFileSync("git", ["clone", repo, work], ws);
    execFileSync("git", ["-C", work, "config", "user.email", "test@example.com"], ws);
    execFileSync("git", ["-C", work, "config", "user.name", "Test"], ws);
    mkdirSync(join(work, "skills", "demo-skill"), { recursive: true });
    writeFileSync(join(work, "skills", "demo-skill", "SKILL.md"), "---\nname: demo-skill\ndescription: Demo skill for sync tests.\n---\n\n# Demo\n");
    execFileSync("git", ["-C", work, "add", "."], ws);
    execFileSync("git", ["-C", work, "commit", "-m", "init"], ws);
    execFileSync("git", ["-C", work, "push", "origin", "main"], ws);
    const head = execFileSync("git", ["-C", work, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();

    mkdirSync(join(root, "skills", "quality"), { recursive: true });
    mkdirSync(join(root, "curations"), { recursive: true });
    writeFileSync(join(root, "vendor.json"), JSON.stringify({
      upstreams: [{ name: "demo", repo, commit: "0000000000000000000000000000000000000000", source: "skills", skills: [{ name: "demo-skill", dest: "quality/demo-skill", sha256: "TBD" }] }]
    }, null, 2));

    const out = execFileSync(process.execPath, [join(ROOT, "scripts", "sync.mjs"), "--dry-run"], {
      cwd: ROOT,
      env: { ...process.env, SKILLSET_ROOT: root },
      encoding: "utf8",
    });
    assert.match(out, /would update: demo-skill/);
    assert.equal(existsSync(join(root, "skills", "quality", "demo-skill", "SKILL.md")), false);

    const out2 = execFileSync(process.execPath, [join(ROOT, "scripts", "sync.mjs")], {
      cwd: ROOT,
      env: { ...process.env, SKILLSET_ROOT: root },
      encoding: "utf8",
    });
    assert.match(out2, /updated: demo-skill/);
    assert.equal(existsSync(join(root, "skills", "quality", "demo-skill", "SKILL.md")), true);
    const vendor = JSON.parse(readFileSync(join(root, "vendor.json"), "utf8"));
    assert.equal(vendor.upstreams[0].commit, head);
    const report = JSON.parse(readFileSync(join(root, ".sync-report.json"), "utf8"));
    assert.equal(report.changed, true);
    assert.equal(report.upstreams[0].name, "demo");
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test("install --undo dry-run reports removals", () => {
  const dir = mkdtempSync(join(tmpdir(), "skillset-undo-"));
  try {
    const target = join(dir, ".claude", "skills", "motion");
    mkdirSync(target, { recursive: true });
    writeFileSync(join(target, "SKILL.md"), "---\nname: motion\ndescription: test\n---\n");
    const out = run(["install", "--dry-run", "--undo", "--target", "claude", "--scope", "project", "--skill", "ui/motion"], dir);
    assert.match(out, /would remove motion/);
    assert.doesNotMatch(out, /would install/);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("install fails on unknown skill and target", () => {
  const r = spawnSync(process.execPath, [BIN, "install", "--dry-run", "--target", "nope", "--skill", "does/not-exist"], { cwd: ROOT, encoding: "utf8" });
  const out = `${r.stdout || ""}${r.stderr || ""}`;
  assert.notEqual(r.status, 0);
  assert.match(out, /unknown skill/);
  assert.match(out, /unknown target/);
});

test("validate-skills and stats-check pass", () => {
  const v = execFileSync(process.execPath, [join(ROOT, "scripts", "validate-skills.mjs")], { cwd: ROOT, encoding: "utf8" });
  assert.match(v, /Skills OK/);
  const s = execFileSync(process.execPath, [join(ROOT, "scripts", "update-readme-stats.mjs"), "--check"], { cwd: ROOT, encoding: "utf8" });
  assert.match(s, /Stats OK/);
});

test("install and undo work in project scope", () => {
  const dir = mkdtempSync(join(tmpdir(), "skillset-install-"));
  try {
    const out = run(["install", "--target", "claude", "--scope", "project", "--skill", "ui/motion"], dir);
    assert.match(out, /installed ui\/motion/);
    const dest = join(dir, ".claude", "skills", "motion", "SKILL.md");
    assert.equal(existsSync(dest), true);
    const out2 = run(["install", "--undo", "--target", "claude", "--scope", "project", "--skill", "ui/motion"], dir);
    assert.match(out2, /removed motion/);
    assert.equal(existsSync(join(dir, ".claude", "skills", "motion")), false);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
