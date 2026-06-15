#!/usr/bin/env node
import { checkBundle, copyBundle } from "../src/actions.js";
import { serveDirectory } from "../src/server.js";
import { bundlerConfigs } from "../src/config.js";

const args = process.argv.slice(2);

function printHelp() {
  console.log(`altrepo-ffmpeg

Usage:
  altrepo-ffmpeg init <target-dir> [--bundle legacy-0.11] [--force] [--types]
  altrepo-ffmpeg doctor <target-dir> [--bundle legacy-0.11]
  altrepo-ffmpeg serve <target-dir> [--port 8080]
  altrepo-ffmpeg config <bundler>

Examples:
  altrepo-ffmpeg init public/vendor/ffmpeg --bundle modern-0.12-mt
  altrepo-ffmpeg doctor public/vendor/ffmpeg
  altrepo-ffmpeg serve public/
  altrepo-ffmpeg config vite
`);
}

function readOption(name, fallback) {
  const index = args.indexOf(name);
  if (index === -1) return fallback;
  return args[index + 1] || fallback;
}

function hasFlag(name) {
  return args.includes(name);
}

try {
  const command = args[0];
  const target = args[1];
  const bundle = readOption("--bundle", "legacy-0.11");

  if (!command || command === "--help" || command === "-h") {
    printHelp();
  } else if (command === "config") {
    if (!target) {
      console.error("Available configs: " + Object.keys(bundlerConfigs).join(", "));
      process.exitCode = 1;
    } else if (bundlerConfigs[target.toLowerCase()]) {
      console.log(bundlerConfigs[target.toLowerCase()]);
    } else {
      console.error(`Unknown bundler config: ${target}`);
      process.exitCode = 1;
    }
  } else if (!target) {
    throw new Error(`Missing target directory for '${command}'.`);
  } else if (command === "serve") {
    const port = parseInt(readOption("--port", "8080"), 10);
    serveDirectory(target, port);
  } else if (command === "init") {
    const result = copyBundle(target, { bundle, force: hasFlag("--force"), types: hasFlag("--types") });
    console.log(`Copied ${result.manifest.id} browser FFmpeg files to ${result.targetDir}`);
    console.log(`Wrapper: ${result.manifest.wrapperVersion}`);
    console.log(`Core: ${result.manifest.coreVersion}`);
    if (result.typesCopied) console.log(`Types: ffmpeg-legacy.d.ts copied.`);
  } else if (command === "doctor") {
    const result = checkBundle(target, { bundle });
    if (!result.ok) {
      console.error(`FFmpeg bundle check failed for ${result.targetDir}:`);
      for (const failure of result.failures) console.error(`- ${failure}`);
      process.exitCode = 1;
    } else {
      console.log(`FFmpeg bundle OK: ${result.manifest.id}`);
      console.log(`Found ${result.manifest.requiredFiles.length} files in ${result.targetDir}`);
      console.log(`API: ${result.manifest.api}`);
    }
  } else {
    throw new Error(`Unknown command: ${command}`);
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
