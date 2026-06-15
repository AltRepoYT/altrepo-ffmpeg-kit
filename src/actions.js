import { existsSync, mkdirSync, readFileSync, statSync, copyFileSync } from "node:fs";
import { basename, join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { getAssetDir, getManifest } from "./index.js";

export function copyBundle(targetDir, options = {}) {
  const bundle = options.bundle || "legacy-0.11";
  const force = Boolean(options.force);
  const manifest = getManifest(bundle);
  const sourceDir = getAssetDir(bundle);
  const absoluteTarget = resolve(targetDir);

  mkdirSync(absoluteTarget, { recursive: true });

  for (const file of manifest.requiredFiles) {
    const source = join(sourceDir, file.name);
    const target = join(absoluteTarget, file.name);
    if (existsSync(target) && !force) {
      throw new Error(`${basename(target)} already exists. Re-run with --force to overwrite.`);
    }
    copyFileSync(source, target);
  }

  let typesCopied = false;
  if (options.types && bundle === "legacy-0.11") {
    const srcDir = dirname(fileURLToPath(import.meta.url));
    const typesSource = join(srcDir, "ffmpeg-legacy.d.ts");
    const typesTarget = join(absoluteTarget, "ffmpeg-legacy.d.ts");
    if (!existsSync(typesTarget) || force) {
      copyFileSync(typesSource, typesTarget);
      typesCopied = true;
    }
  }

  return {
    targetDir: absoluteTarget,
    manifest,
    typesCopied,
    files: manifest.requiredFiles.map((file) => file.name)
  };
}

export function checkBundle(targetDir, options = {}) {
  const bundle = options.bundle || "legacy-0.11";
  const manifest = getManifest(bundle);
  const absoluteTarget = resolve(targetDir);
  const failures = [];

  for (const file of manifest.requiredFiles) {
    const target = join(absoluteTarget, file.name);
    if (!existsSync(target)) {
      failures.push(`missing ${file.name}`);
      continue;
    }

    const size = statSync(target).size;
    if (size < file.minBytes) {
      failures.push(`${file.name} is too small (${size} bytes)`);
    }

    if (file.contains) {
      const text = readFileSync(target, "utf8");
      for (const token of file.contains) {
        if (!text.includes(token)) {
          failures.push(`${file.name} does not contain ${token}`);
        }
      }
    }
  }

  return {
    ok: failures.length === 0,
    failures,
    targetDir: absoluteTarget,
    manifest
  };
}
