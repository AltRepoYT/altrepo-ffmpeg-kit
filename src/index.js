import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { defaultManifest, manifests } from "./manifest.js";

const rootDir = dirname(dirname(fileURLToPath(import.meta.url)));

export function getAssetDir(bundle = defaultManifest.id) {
  if (!manifests[bundle]) {
    throw new Error(`Unknown ffmpeg bundle: ${bundle}`);
  }

  return join(rootDir, "assets", bundle);
}

export function getManifest(bundle = defaultManifest.id) {
  const manifest = manifests[bundle];
  if (!manifest) {
    throw new Error(`Unknown ffmpeg bundle: ${bundle}`);
  }

  return manifest;
}

export function getLegacyScriptTags(basePath = "/vendor/ffmpeg") {
  const base = basePath.replace(/\/+$/, "");
  return [
    `<script src="${base}/ffmpeg.min.js" defer></script>`,
    "<script src=\"/js/app.js\" defer></script>"
  ].join("\n");
}

export { defaultManifest, legacy011, manifests } from "./manifest.js";
export { checkBundle, copyBundle } from "./actions.js";
