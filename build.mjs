#!/usr/bin/env node
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.dirname(fileURLToPath(import.meta.url));
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");

const header = read("src/header.css").trimEnd();
const baseline = read("src/base/baseline.css").trimEnd();

const layersDir = path.join(root, "src/layers");
const layerFiles = fs
  .readdirSync(layersDir)
  .filter((f) => f.endsWith(".css"))
  .sort();

const sections = [
  header,
  [
    "/* ============================================================",
    " * SECTION 1 — Baseline theme.css (included verbatim)",
    " *",
    " * Copyright (c) 2025 aaaaalexis — MIT License",
    " * https://github.com/aaaaalexis/obsidian-baseline",
    " * Original license text: see LICENSE.baseline in this repository",
    " * ============================================================ */",
    "",
    baseline,
  ].join("\n"),
  [
    "/* ============================================================",
    " * SECTION 2 — Paper Serif layers (MIT, zhiyue)",
    " * ============================================================ */",
  ].join("\n"),
  ...layerFiles.map((f) => read(path.join("src/layers", f)).trimEnd()),
];

const output = sections.join("\n\n") + "\n";

// Basic sanity check: ensure our custom layers have balanced braces
for (const f of layerFiles) {
  const css = read(path.join("src/layers", f));
  const stripped = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const opens = (stripped.match(/\{/g) || []).length;
  const closes = (stripped.match(/\}/g) || []).length;
  if (opens !== closes) {
    console.error(`Unbalanced braces in src/layers/${f}: {=${opens}, }=${closes}`);
    process.exit(1);
  }
}

const outPath = path.join(root, "theme.css");
fs.writeFileSync(outPath, output, "utf8");
console.log(
  `Built theme.css (${(Buffer.byteLength(output) / 1024).toFixed(1)} KB) from Baseline + ${layerFiles.length} layers: ${layerFiles.join(", ")}`
);

const installIdx = process.argv.indexOf("--install");
if (installIdx !== -1) {
  const vault = process.argv[installIdx + 1];
  if (!vault) {
    console.error("Usage: node build.mjs --install <vault-path>");
    process.exit(2);
  }
  const manifest = JSON.parse(read("manifest.json"));
  const destDir = path.join(vault, ".obsidian", "themes", manifest.name);
  fs.mkdirSync(destDir, { recursive: true });
  fs.copyFileSync(path.join(root, "manifest.json"), path.join(destDir, "manifest.json"));
  fs.copyFileSync(outPath, path.join(destDir, "theme.css"));
  console.log(`Installed "${manifest.name}" v${manifest.version} -> ${destDir}`);
}
