#!/usr/bin/env node
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));
const SKILLS = join(ROOT, "skills");
const ALLOWED_CONTAINERS = new Set(["ui", "gtm/1st-customer"]);

function walkDirs(dir, prefix = "") {
  const out = [];
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const rel = prefix ? `${prefix}/${e.name}` : e.name;
    const full = join(dir, e.name);
    out.push({ rel, full });
    out.push(...walkDirs(full, rel));
  }
  return out;
}

function hasDescendantSkill(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const full = join(dir, e.name);
    if (existsSync(join(full, "SKILL.md"))) return true;
    if (hasDescendantSkill(full)) return true;
  }
  return false;
}

function parseFrontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return null;
  const fm = {};
  const lines = m[1].split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    if (!key || key.startsWith(" ") || key.startsWith("-")) continue;
    let value = line.slice(idx + 1).trim();
    if (!value) {
      const parts = [];
      while (i + 1 < lines.length && /^(  |\t)/.test(lines[i + 1]) && !/^\s*[A-Za-z0-9_-]+:/.test(lines[i + 1])) {
        parts.push(lines[++i].trim());
      }
      value = parts.join(" ").trim();
    }
    fm[key] = value.replace(/^["']|["']$/g, "");
  }
  return fm;
}

const dirs = walkDirs(SKILLS);
const skillDirs = dirs.filter((d) => existsSync(join(d.full, "SKILL.md")));
const errors = [];

const leaves = new Map();
for (const s of skillDirs) {
  const leaf = s.rel.split("/").pop();
  const list = leaves.get(leaf) || [];
  list.push(s.rel);
  leaves.set(leaf, list);
}
for (const [leaf, paths] of leaves) {
  if (paths.length > 1) errors.push(`duplicate leaf name "${leaf}": ${paths.join(", ")}`);
}

for (const s of skillDirs) {
  const text = readFileSync(join(s.full, "SKILL.md"), "utf8");
  const fm = parseFrontmatter(text);
  if (!fm) {
    errors.push(`${s.rel}: missing YAML frontmatter`);
    continue;
  }
  if (!fm.name) errors.push(`${s.rel}: missing frontmatter name`);
  if (!fm.description) errors.push(`${s.rel}: missing frontmatter description`);
  const container = hasDescendantSkill(s.full);
  if (container && !ALLOWED_CONTAINERS.has(s.rel)) {
    errors.push(`${s.rel}: container skill has descendant skills (not in allowlist)`);
  }
}

if (errors.length) {
  console.error(`Skill validation failed (${errors.length}):`);
  for (const e of errors) console.error(`- ${e}`);
  process.exit(1);
}

const installable = skillDirs.filter((s) => !hasDescendantSkill(s.full)).length;
console.log(`Skills OK (${skillDirs.length} SKILL.md files, ${installable} installable, ${skillDirs.length - installable} container entrypoints).`);
