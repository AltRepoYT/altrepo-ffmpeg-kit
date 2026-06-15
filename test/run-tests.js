import assert from "node:assert/strict";
import { mkdtempSync, rmSync, statSync, unlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { checkBundle, copyBundle } from "../src/actions.js";
import { defaultManifest } from "../src/manifest.js";

const tests = [];

function test(name, fn) {
  tests.push({ name, fn });
}

test("init copies the legacy ffmpeg browser bundle", () => {
  const temp = mkdtempSync(join(tmpdir(), "altrepo-ffmpeg-kit-"));
  const target = join(temp, "vendor", "ffmpeg");

  try {
    const result = copyBundle(target);
    assert.equal(result.manifest.id, "legacy-0.11");

    for (const file of defaultManifest.requiredFiles) {
      const copied = join(target, file.name);
      assert.ok(statSync(copied).size >= file.minBytes, `${file.name} should be copied`);
    }
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});

test("doctor succeeds for a complete copied bundle", () => {
  const temp = mkdtempSync(join(tmpdir(), "altrepo-ffmpeg-kit-"));
  const target = join(temp, "vendor", "ffmpeg");

  try {
    copyBundle(target);
    const result = checkBundle(target);
    assert.equal(result.ok, true, result.failures.join("\n"));
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});

test("doctor fails when a required file is missing", () => {
  const temp = mkdtempSync(join(tmpdir(), "altrepo-ffmpeg-kit-"));
  const target = join(temp, "vendor", "ffmpeg");

  try {
    copyBundle(target);
    unlinkSync(join(target, "ffmpeg-core.wasm"));

    const result = checkBundle(target);
    assert.equal(result.ok, false);
    assert.deepEqual(result.failures, ["missing ffmpeg-core.wasm"]);
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
});

let failed = 0;

for (const item of tests) {
  try {
    item.fn();
    console.log(`ok - ${item.name}`);
  } catch (error) {
    failed += 1;
    console.error(`not ok - ${item.name}`);
    console.error(error.stack || error.message);
  }
}

if (failed) {
  process.exitCode = 1;
} else {
  console.log(`${tests.length} tests passed`);
}
