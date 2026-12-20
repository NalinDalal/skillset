#!/usr/bin/env node
/**
 * sync.mjs: pull latest skills from upstream repos and re-vendor them.
 *
 * Usage:  node scripts/sync.mjs            # check + apply updates
 *         node scripts/sync.mjs --dry-run  # report without writing
 *         node scripts/sync.mjs --repo taste-skill
 *
 * Reads vendor.json, shallow-clones each upstream into .sync-cache/,
 * copies the listed skill folders into skills/, and bumps the pinned
 * commit. Exits 0 with "UP_TO_DATE" when nothing changed (so CI can
 * skip opening a PR), 1 with "CHANGED" when updates were applied.
 *
 * Ownership model: upstream files are a BASE, not the final word.
 * Anything under curations/<skill>/overlay/ is copied back over the
 * freshly-vendored skill afterwards (force), so the skills you own keep
 * your voice no matter how much the upstream moves. curations/<skill>/WHY.md
 * records why you own it the way you do. It is never shipped into skills/.
 */

import { execSync } from "node:child_process";
import { existsSync, mkdirSync, rmSync, cpSync, readFileSync, writeFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const ROOT = resolve(process.env.SKILLSET_ROOT || resolve(dirname(fileURLToPath(import.meta.url)), ".."));
const CACHE_DIR = join(ROOT, ".sync-cache");
const SKILLS_DIR = join(ROOT, "skills");
const CURATIONS_DIR = join(ROOT, "curations");
const VENDOR_FILE = join(ROOT, "vendor.json");

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const onlyRepo = args.find((a) => a.startsWith("--repo="))?.split("=")[1] ?? null;

function sh(cmd, cwd) {
  return execSync(cmd, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
}

function repoUrl(repo) {
  if (/^(https?:\/\/|file:\/\/|\/)/.test(repo)) return repo;
  if (!/^[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+$/.test(repo)) {
    throw new Error(`invalid repo format: ${repo} (expected owner/repo)`);
  }
  return `https://github.com/${repo}.git`;
}

function latestCommit(repo) {
  try {
    return sh(`git ls-remote ${repoUrl(repo)} HEAD`).split(/\s+/)[0];
  } catch {
    return null;
  }
}

function computeSha256(dir) {
  const files = [];
  function walk(d) {
    for (const entry of readdirSync(d, { withFileTypes: true })) {
      const full = join(d, entry.name);
      if (entry.isDirectory()) walk(full);
      else files.push(full);
    }
  }
  walk(dir);
  files.sort();
  const hash = createHash("sha256");
  for (const f of files) {
    const rel = f.slice(dir.length + 1);
    hash.update(rel + "\0");
    hash.update(readFileSync(f));
  }
  return hash.digest("hex");
}

function fetchUpstream(name, repo, source) {
  const url = repoUrl(repo);
  const dir = join(CACHE_DIR, name);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  try {
    sh(`git clone --depth 1 --filter=blob:none --sparse ${url} .`, dir);
    sh(`git sparse-checkout set ${source}`, dir);
  } catch (err) {
    throw new Error(`clone failed for ${repo}: ${err.message}`);
  }
  return dir;
}

function applyCurations(skill, destPath) {
  const overlay = join(CURATIONS_DIR, skill, "overlay");
  if (!existsSync(overlay)) return false;
  cpSync(overlay, destPath, { recursive: true, force: true });
  const why = join(CURATIONS_DIR, skill, "WHY.md");
  if (existsSync(why)) console.log(`    notes: ${readFileSync(why, "utf8").trim().split("\n")[0]}`);
  return true;
}

function applySkill(srcDir, skillObj, dry) {
  const skill = skillObj.name;
  const from = join(srcDir, skill);
  const to = join(SKILLS_DIR, skillObj.dest);
  if (!existsSync(from)) {
    if (existsSync(to)) {
      console.error(`  ! upstream no longer ships "${skill}". Keeping your owned copy (remove curations/${skill} and skills/${skillObj.dest} to drop it)`);
    } else {
      console.error(`  ! missing in upstream: ${skill}`);
    }
    return;
  }
  if (dry) {
    console.log(`  ~ would update: ${skill} → ${skillObj.dest}`);
    return;
  }
  rmSync(to, { recursive: true, force: true });
  mkdirSync(join(SKILLS_DIR, dirname(skillObj.dest)), { recursive: true });
  cpSync(from, to, { recursive: true });
  const curated = applyCurations(skill, to);
  const sha256 = computeSha256(to);
  if (skillObj.sha256 && skillObj.sha256 !== "TBD" && skillObj.sha256 !== sha256) {
    console.warn(`  ⚠ SHA256 mismatch for ${skill}: expected ${skillObj.sha256.slice(0, 16)}..., got ${sha256.slice(0, 16)}...`);
  }
  skillObj.sha256 = sha256;
  console.log(`  ✓ updated: ${skill} → ${skillObj.dest}${curated ? " [+ curation overlay]" : ""} (sha256: ${sha256.slice(0, 16)}...)`);
}

const vendor = JSON.parse(readFileSync(VENDOR_FILE, "utf8"));
let changed = false;
const changedUpstreams = [];

for (const upstream of vendor.upstreams) {
  if (onlyRepo && upstream.name !== onlyRepo) continue;

  const head = latestCommit(upstream.repo);
  if (!head) {
    console.error(`✗ could not reach ${upstream.repo}. Skipping`);
    continue;
  }

  const missing = upstream.skills.filter((s) => !existsSync(join(SKILLS_DIR, s.dest)));
  if (head === upstream.commit && missing.length === 0) {
    console.log(`  * ${upstream.name}: up to date (${head.slice(0, 7)})`);
    continue;
  }

  const srcDir = fetchUpstream(upstream.name, upstream.repo, upstream.source);
  if (head === upstream.commit) {
    console.log(`↻ ${upstream.name}: restoring missing skill(s): ${missing.map(s => s.dest).join(", ")}`);
    changed = true;
    changedUpstreams.push({
      name: upstream.name,
      repo: upstream.repo,
      from: upstream.commit,
      to: head,
      skills: missing.map((s) => s.dest),
      restoredOnly: true,
    });
  } else {
    console.log(`↻ ${upstream.name}: ${upstream.commit.slice(0, 7)} → ${head.slice(0, 7)}`);
    changed = true;
    changedUpstreams.push({
      name: upstream.name,
      repo: upstream.repo,
      from: upstream.commit,
      to: head,
      skills: upstream.skills.map((s) => s.dest),
    });
  }
  for (const skillObj of upstream.skills) {
    applySkill(join(srcDir, upstream.source), skillObj, dryRun);
  }
  if (changed && !dryRun) upstream.commit = head;
}

const report = {
  changed,
  dryRun,
  upstreams: changedUpstreams,
};

if (changed && !dryRun) {
  writeFileSync(VENDOR_FILE, JSON.stringify(vendor, null, 2) + "\n");
  console.log("\nvendor.json bumped.");
} else if (changed && dryRun) {
  console.log("\n[dry-run] updates pending; nothing written.");
} else {
  console.log("\nAll upstreams up to date.");
}

function renderReportMarkdown(r) {
  if (!r.changed) return "No upstream skill changes detected.";
  const lines = ["Upstream skill updates detected by `scripts/sync.mjs`.", "", "## Changed upstreams", ""];
  for (const u of r.upstreams) {
    const range = u.from === u.to ? `${u.to.slice(0, 7)}` : `${u.from.slice(0, 7)} → ${u.to.slice(0, 7)}`;
    lines.push(`- ${u.repo} (${range})${u.restoredOnly ? " [restored missing files]" : ""}`);
    for (const s of u.skills) lines.push(`  - \`${s}\``);
  }
  lines.push("", "Review the diff against `vendor.json` and the synced skill folders, then merge.", "", "After merge, publish a new version:", "", "```", "npm version patch && npm publish", "```");
  return lines.join("\n") + "\n";
}

if (!dryRun) {
  const destLookup = Object.fromEntries(
    vendor.upstreams.flatMap((u) => u.skills.map((s) => [s.name, s.dest]))
  );
  if (existsSync(CURATIONS_DIR)) {
    for (const entry of readdirSync(CURATIONS_DIR, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const dest = destLookup[entry.name];
      if (!dest || !existsSync(join(SKILLS_DIR, dest))) continue;
      if (applyCurations(entry.name, join(SKILLS_DIR, dest))) console.log(`◈ ensured curation overlay: ${entry.name}`);
    }
  }
  writeFileSync(join(ROOT, ".sync-state"), changed ? "CHANGED" : "UP_TO_DATE");
  writeFileSync(join(ROOT, ".sync-report.json"), JSON.stringify(report, null, 2) + "\n");
  writeFileSync(join(ROOT, ".sync-report.md"), renderReportMarkdown(report));
}
process.exit(0);
