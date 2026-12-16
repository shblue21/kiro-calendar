import { test } from "node:test";
import assert from "node:assert/strict";
import {
  mkdtemp,
  mkdir,
  readFile,
  readdir,
  rm,
  symlink,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { packageApp } from "./package.mjs";

async function fixture(t) {
  const root = await mkdtemp(path.join(tmpdir(), "crew-package-test-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const dir of [
    "docs",
    "native",
    "research",
    "ui/src",
    "ui/dist",
    "ui/assets",
    "backend/__pycache__",
    "tests",
  ])
    await mkdir(path.join(root, dir), { recursive: true });
  for (const name of ["build.sh", "Info.plist.in", "CrewCalendarBridge.swift"])
    await writeFile(
      path.join(root, "native", name),
      name === "Info.plist.in" ? "@VERSION@" : name,
    );
  await writeFile(path.join(root, "LICENSE"), "Test license\n");
  await writeFile(
    path.join(root, "THIRD_PARTY_NOTICES.txt"),
    "Test third-party notices\n",
  );
  await writeFile(
    path.join(root, "app.json"),
    JSON.stringify({
      name: "crew-calendar",
      version: "1.2.3",
      setup: { onInstall: "/bin/bash native/build.sh" },
      backend: { hooks: { routes: "backend.routes:register_routes" } },
      ui: { entry: "dist/index.mjs", pages: [{ iconUrl: "assets/icon.svg" }] },
    }),
  );
  await writeFile(
    path.join(root, "ui/dist/index.mjs"),
    "export default function App() {}",
  );
  await writeFile(
    path.join(root, "ui/assets/icon.svg"),
    '<svg xmlns="http://www.w3.org/2000/svg"/>',
  );
  await writeFile(path.join(root, "docs/private.md"), "PRIVATE");
  await writeFile(path.join(root, "research/private.md"), "PRIVATE");
  await writeFile(path.join(root, "ui/src/private.ts"), "PRIVATE");
  await writeFile(
    path.join(root, "backend/routes.py"),
    "def register_routes(ctx): return []",
  );
  await writeFile(path.join(root, "backend/__pycache__/routes.pyc"), "PRIVATE");
  await writeFile(path.join(root, "backend/notes.md"), "PRIVATE");
  await writeFile(path.join(root, "tests/test_x.py"), "PRIVATE");
  return root;
}

test("package includes only runtime files and native build inputs", async (t) => {
  const root = await fixture(t);
  const output = await packageApp(root, path.join(root, ".build"));
  assert.equal(await readFile(path.join(output, "LICENSE"), "utf8"), "Test license\n");
  assert.equal(
    await readFile(path.join(output, "THIRD_PARTY_NOTICES.txt"), "utf8"),
    "Test third-party notices\n",
  );
  assert.deepEqual((await readdir(output, { recursive: true })).sort(), [
    "LICENSE",
    "THIRD_PARTY_NOTICES.txt",
    "app.json",
    "backend",
    "backend/routes.py",
    "native",
    "native/CrewCalendarBridge.swift",
    "native/Info.plist",
    "native/build.sh",
    "ui",
    "ui/assets",
    "ui/assets/icon.svg",
    "ui/dist",
    "ui/dist/index.mjs",
  ]);
});

test("packaging rejects a runtime symlink without replacing the existing output", async (t) => {
  const root = await fixture(t);
  const output = await packageApp(root, path.join(root, ".build"));
  await symlink(
    path.join(root, "docs/private.md"),
    path.join(root, "ui/assets/private.svg"),
  );
  await assert.rejects(packageApp(root, path.join(root, ".build")), /symlink/);
  assert.match(
    await readFile(path.join(output, "ui/dist/index.mjs"), "utf8"),
    /export default/,
  );
});

test("package renders the release version and excludes locally built helpers", async (t) => {
  const root = await fixture(t);
  await mkdir(path.join(root, "native", "Crew Calendar Bridge.app"));
  const output = await packageApp(root, path.join(root, ".build"));
  assert.deepEqual((await readdir(path.join(output, "native"))).sort(), [
    "CrewCalendarBridge.swift",
    "Info.plist",
    "build.sh",
  ]);
  assert.equal(await readFile(path.join(output, "native/Info.plist"), "utf8"), "1.2.3");
  await rm(path.join(root, "native/build.sh"));
  await assert.rejects(packageApp(root, path.join(root, ".build")), /build.sh/);
  await symlink(path.join(root, "LICENSE"), path.join(root, "native/build.sh"));
  await assert.rejects(
    packageApp(root, path.join(root, ".build")),
    /Invalid native input/,
  );
});

test("rejects Mach-O files even under a runtime extension", async (t) => {
  const root = await fixture(t);
  await writeFile(
    path.join(root, "ui/assets/invalid.png"),
    Buffer.from("cffaedfe", "hex"),
  );
  await assert.rejects(
    packageApp(root, path.join(root, ".build")),
    /Native executable/,
  );
});
