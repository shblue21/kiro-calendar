// Run the registry hook on a disposable copy, keeping the release tree clean.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { cp, mkdtemp, readFile, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { verifySourcePackage } from "./package.mjs";

const source = path.resolve(".build/crew-calendar");
const manifest = JSON.parse(await readFile(path.join(source, "app.json"), "utf8"));
const hook = manifest.setup.onInstall;
assert.deepEqual(manifest.platform.os, ["macos", "linux"]);
assert.equal(hook, "/bin/bash native/build.sh");
await verifySourcePackage(source);

const dir = await mkdtemp(path.join(tmpdir(), "crew install "));
const run = (env = process.env) =>
  execFileSync("/bin/bash", ["-euo", "pipefail", "-c", hook], {
    cwd: dir,
    env,
    timeout: 240000,
    stdio: "pipe",
  });

try {
  await cp(source, dir, { recursive: true });
  const noTools = { ...process.env, DEVELOPER_DIR: path.join(dir, "absent") };
  run(noTools);
  await verifySourcePackage(dir);

  if (process.platform === "darwin") {
    const bundle = path.join(dir, "native/Crew Calendar Bridge.app");
    const executable = path.join(bundle, "Contents/MacOS/CrewCalendarBridge");
    const swift = path.join(dir, "native/CrewCalendarBridge.swift");
    run();
    const built = await stat(executable);
    assert.ok(built.mode & 0o111);
    const plist = path.join(bundle, "Contents/Info.plist");
    const version = execFileSync(
      "/usr/bin/plutil",
      ["-extract", "CFBundleShortVersionString", "raw", plist],
      { encoding: "utf8" },
    );
    assert.equal(version.trim(), manifest.version);

    // Missing tools and compiler errors must leave the old bundle intact.
    run(noTools);
    const original = await readFile(swift);
    await writeFile(swift, '#error("expected test failure")');
    assert.throws(() => run(), /expected test failure/);
    assert.equal((await stat(executable)).ino, built.ino);

    await writeFile(swift, original);
    run();
    assert.notEqual((await stat(executable)).ino, built.ino);
    execFileSync("/usr/bin/codesign", ["--verify", "--strict", bundle]);
  }
} finally {
  await rm(dir, { recursive: true, force: true });
}
