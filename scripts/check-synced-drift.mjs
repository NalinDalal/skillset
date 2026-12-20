#!/usr/bin/env node
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";

const base = process.argv.includes("--base") ? process.argv[process.argv.indexOf("--base") + 1] : "HEAD";
const vendor = JSON.parse(readFileSync("vendor.json", "utf8"));
const syncedDests = vendor.upstreams.flatMap((u) => u.skills.map((s) => `skills/${s.dest}/`));

function changedFiles() {
  try {
    const out = execSync(`git diff --name-only ${base} --`, { encoding: "utf8" }).trim();
    if (!out) return [];
    return out.split("\n").filter(Boolean);
  } catch {
    return [];
  }
}

const files = changedFiles();
if (files.length === 0) {
  console.log("Synced-skill guard: no changed files.");
  process.exit(0);
}

const vendorChanged = files.includes("vendor.json");
const offending = files.filter((f) => syncedDests.some((d) => f.startsWith(d)));
if (offending.length && !vendorChanged) {
  console.error("Synced skill files changed without vendor.json update:");
  for (const f of offending) console.error(`- ${f}`);
  console.error("Edit curations/<skill>/overlay/ instead, or run the sync flow that updates vendor.json.");
  process.exit(1);
}

console.log(`Synced-skill guard OK (${offending.length} synced-path change(s), vendor.json ${vendorChanged ? "changed" : "unchanged"}).`);
