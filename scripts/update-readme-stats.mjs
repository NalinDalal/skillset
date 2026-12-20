#!/usr/bin/env node
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));
const check = process.argv.includes("--check");

function hasDescendantSkill(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const full = join(dir, e.name);
    if (existsSync(join(full, "SKILL.md"))) return true;
    if (hasDescendantSkill(full)) return true;
  }
  return false;
}

function walkSkills(dir, prefix = "") {
  const results = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const rel = prefix ? `${prefix}/${e.name}` : e.name;
    const full = join(dir, e.name);
    if (existsSync(join(full, "SKILL.md")) && !hasDescendantSkill(full)) results.push(rel);
    results.push(...walkSkills(full, rel));
  }
  return results;
}

const skills = walkSkills(join(ROOT, "skills"));
const total = skills.length;
const categories = {};
for (const s of skills) {
  const c = s.split("/")[0];
  categories[c] = (categories[c] || 0) + 1;
}
const categoryCount = Object.keys(categories).length;
const vendor = JSON.parse(readFileSync(join(ROOT, "vendor.json"), "utf8"));
const synced = vendor.upstreams.flatMap((u) => u.skills).length;
const owned = total - synced;
const upstreamCount = vendor.upstreams.length;
const categoryOrder = ["ui", "workflow", "business", "gtm", "engineering", "quality", "architecture", "backend", "devops", "nerdev", "ai-agent"];
const categoryList = categoryOrder.filter((c) => categories[c]).join(", ");

function replaceOnce(text, pattern, replacement, label) {
  if (!pattern.test(text)) throw new Error(`pattern not found: ${label}`);
  return text.replace(pattern, replacement);
}

let readme = readFileSync(join(ROOT, "README.md"), "utf8");
readme = replaceOnce(readme, /\*\*\d+ agent skills\*\* across \d+ categories \([^)]+\)/, `**${total} agent skills** across ${categoryCount} categories (${categoryList.replace("ui", "UI").replace("gtm", "GTM")})`, "readme headline");
readme = replaceOnce(readme, /\*\*\d+ skills in \d+ categories:\*\*/, `**${total} skills in ${categoryCount} categories:**`, "readme section");
readme = replaceOnce(readme, /\d+ skills sync from \d+ upstream repos nightly \(pinned in `vendor\.json`\)\. The remaining \d+ are owned here\./, `${synced} skills sync from ${upstreamCount} upstream repos nightly (pinned in \`vendor.json\`). The remaining ${owned} are owned here.`, "readme sync line");

for (const [cat, count] of Object.entries(categories)) {
  const pattern = new RegExp(`(- \\*\\*${cat}\\*\\* \\()\\d+(\\):)`);
  if (!pattern.test(readme)) throw new Error(`pattern not found: readme category bullet ${cat}`);
  readme = readme.replace(pattern, `$1${count}$2`);
}

let pkg = readFileSync(join(ROOT, "package.json"), "utf8");
pkg = replaceOnce(pkg, /"description": "A curated, auto-synced collection of \d+ agent skills with a CLI to install them into any harness: Claude Code, OpenCode, Cursor, Codex, Gemini\."/, `"description": "A curated, auto-synced collection of ${total} agent skills with a CLI to install them into any harness: Claude Code, OpenCode, Cursor, Codex, Gemini."`, "package description");

const readmePath = join(ROOT, "README.md");
const pkgPath = join(ROOT, "package.json");
const oldReadme = readFileSync(readmePath, "utf8");
const oldPkg = readFileSync(pkgPath, "utf8");
const changed = oldReadme !== readme || oldPkg !== pkg;

if (check) {
  if (changed) {
    console.error(`Stats drift detected. Run: npm run stats:update`);
    process.exit(1);
  }
  console.log(`Stats OK (${total} skills, ${categoryCount} categories, ${synced} synced, ${owned} owned).`);
  process.exit(0);
}

if (changed) {
  writeFileSync(readmePath, readme);
  writeFileSync(pkgPath, pkg);
  console.log(`Updated stats (${total} skills, ${categoryCount} categories, ${synced} synced, ${owned} owned).`);
} else {
  console.log(`Stats already up to date (${total} skills, ${categoryCount} categories, ${synced} synced, ${owned} owned).`);
}
