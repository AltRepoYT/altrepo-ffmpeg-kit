#!/usr/bin/env node
import { checkBundle, copyBundle } from "../src/actions.js";

const args = process.argv.slice(2);

function printHelp() {
  console.log(`altrepo-ffmpeg

Usage:
  altrepo-ffmpeg init <target-dir> [--bundle legacy-0.11] [--force]
  altrepo-ffmpeg doctor <target-dir> [--bundle legacy-0.11]

Examples:
  altrepo-ffmpeg init public/vendor/ffmpeg
  altrepo-ffmpeg doctor public/vendor/ffmpeg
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
  } else if (!target) {
    throw new Error(`Missing target directory for '${command}'.`);
  } else if (command === "init") {
    const result = copyBundle(target, { bundle, force: hasFlag("--force") });
    console.log(`Copied ${result.manifest.id} browser FFmpeg files to ${result.targetDir}`);
    console.log(`Wrapper: ${result.manifest.wrapperVersion}`);
    console.log(`Core: ${result.manifest.coreVersion}`);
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
