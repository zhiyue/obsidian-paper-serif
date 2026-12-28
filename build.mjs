#!/usr/bin/env node
import crypto from "crypto";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.dirname(fileURLToPath(import.meta.url));
const read = (rel) => fs.readFileSync(path.join(root, rel), "utf8");

function sha256(buf) {
  return crypto.createHash("sha256").update(buf).digest("hex");
}

async function loadBaseline() {
  const lock = JSON.parse(read("src/base/baseline.lock.json"));
  const cacheDir = path.join(root, ".cache");
  const cachePath = path.join(cacheDir, `baseline-${lock.version}.css`);

  if (fs.existsSync(cachePath)) {
    const cached = fs.readFileSync(cachePath);
    const got = sha256(cached);
    if (got === lock.sha256) {
      return { lock, css: cached.toString("utf8").trimEnd(), source: "cache" };
    }
    console.warn(`Cache hash mismatch for ${cachePath}, re-downloading...`);
  }

  const res = await fetch(lock.url, { redirect: "follow" });
  if (!res.ok) {
    throw new Error(`Failed to fetch Baseline ${lock.version} (${res.status}): ${lock.url}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  const got = sha256(buf);
  if (got !== lock.sha256) {
    throw new Error(`SHA-256 mismatch for Baseline ${lock.version}: expected ${lock.sha256}, got ${got}`);
  }

  fs.mkdirSync(cacheDir, { recursive: true });
  fs.writeFileSync(cachePath, buf);
  return { lock, css: buf.toString("utf8").trimEnd(), source: "downloaded" };
}

async function main() {
  const header = read("src/header.css").trimEnd();
  const { lock, css: baseline, source } = await loadBaseline();

  const layersDir = path.join(root, "src/layers");
  const layerFiles = fs
    .readdirSync(layersDir)
    .filter((f) => f.endsWith(".css"))
    .sort();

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

  const sections = [
    header,
    [
      "/* ============================================================",
      ` * SECTION 1 — Baseline ${lock.version} theme.css (included verbatim)`,
      " *",
      " * Copyright (c) 2025 aaaaalexis / svnaxis — MIT License",
      " * https://github.com/svnaxis/obsidian-baseline",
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
  const outPath = path.join(root, "theme.css");
  fs.writeFileSync(outPath, output, "utf8");
  console.log(
    `Built theme.css (${(Buffer.byteLength(output) / 1024).toFixed(1)} KB) from Baseline ${lock.version} (${source}) + ${layerFiles.length} layers: ${layerFiles.join(", ")}`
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
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
