import { existsSync, mkdirSync, readFileSync, statSync, copyFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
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

  return {
    targetDir: absoluteTarget,
    manifest,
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
