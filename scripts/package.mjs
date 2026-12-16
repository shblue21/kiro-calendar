import {
  copyFile,
  lstat,
  mkdir,
  mkdtemp,
  readFile,
  readdir,
  rename,
  rm,
  writeFile,
} from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const nativeFiles = ["CrewCalendarBridge.swift", "Info.plist", "build.sh"];

// Each Mach-O header is listed in both byte orders.
const machOMagicNumbers = new Set([
  // 32-bit and 64-bit
  0xfeedface, 0xcefaedfe, 0xfeedfacf, 0xcffaedfe,
  // Universal with 32-bit and 64-bit offsets
  0xcafebabe, 0xbebafeca, 0xcafebabf, 0xbfbafeca,
]);

const runtimeExtensions = new Set([
  ".mjs",
  ".js",
  ".css",
  ".svg",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".woff",
  ".woff2",
]);

async function copyRuntimeTree(source, destination) {
  const stat = await lstat(source);
  if (stat.isSymbolicLink())
    throw new Error(`Runtime symlinks are not packaged: ${source}`);
  if (stat.isDirectory()) {
    await mkdir(destination, { recursive: true });
    for (const name of (await readdir(source)).sort()) {
      await copyRuntimeTree(path.join(source, name), path.join(destination, name));
    }
  } else if (stat.isFile()) {
    if (!runtimeExtensions.has(path.extname(source)))
      throw new Error(`Unexpected runtime file: ${source}`);
    await copyFile(source, destination);
  } else {
    throw new Error(`Not a regular runtime file: ${source}`);
  }
}

// Backend: top-level Python modules only (no __pycache__, tests or subpackages).
async function copyBackend(source, destination) {
  await mkdir(destination, { recursive: true });
  for (const name of (await readdir(source)).sort()) {
    const file = path.join(source, name);
    const stat = await lstat(file);
    if (stat.isSymbolicLink())
      throw new Error(`Runtime symlinks are not packaged: ${file}`);
    if (stat.isFile() && path.extname(name) === ".py")
      await copyFile(file, path.join(destination, name));
  }
}

async function requireAsset(staging, relativePath) {
  if (
    typeof relativePath !== "string" ||
    !relativePath ||
    path.isAbsolute(relativePath)
  ) {
    throw new Error("Manifest UI paths must be relative to ui/");
  }
  const uiRoot = path.join(staging, "ui");
  const resolved = path.resolve(uiRoot, relativePath);
  if (!resolved.startsWith(uiRoot + path.sep) || !(await lstat(resolved)).isFile()) {
    throw new Error(`Missing or invalid manifest asset: ${relativePath}`);
  }
}

async function packageNative(root, staging, manifest) {
  if (
    !/^\d+\.\d+\.\d+$/.test(manifest.version) ||
    manifest.setup?.onInstall !== "/bin/bash native/build.sh"
  )
    throw new Error("Invalid native install configuration");
  const source = path.join(root, "native");
  if (!(await lstat(source)).isDirectory()) throw new Error("Invalid native directory");
  const dest = path.join(staging, "native");
  await mkdir(dest);
  for (const name of nativeFiles) {
    const file = path.join(source, name === "Info.plist" ? "Info.plist.in" : name);
    if (!(await lstat(file)).isFile()) throw new Error(`Invalid native input: ${name}`);
    if (name === "Info.plist") {
      const template = await readFile(file, "utf8");
      await writeFile(
        path.join(dest, name),
        template.replace("@VERSION@", manifest.version),
      );
    } else await copyFile(file, path.join(dest, name));
  }
}

// Check again immediately before tagging, even if a local build ran after packaging.
export async function verifySourcePackage(directory) {
  const nativeDir = path.join(directory, "native");
  const files = await readdir(nativeDir);
  if (
    files.length !== nativeFiles.length ||
    files.some((file) => !nativeFiles.includes(file))
  )
    throw new Error("Expected only the three native build inputs");

  async function inspect(dir) {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory() && dir !== nativeDir && !entry.name.endsWith(".app")) {
        await inspect(file);
        continue;
      }
      if (!entry.isFile()) throw new Error(`Unexpected package entry: ${file}`);
      const data = await readFile(file);
      if (data.length >= 4 && machOMagicNumbers.has(data.readUInt32BE()))
        throw new Error(`Native executable in package: ${file}`);
    }
  }
  await inspect(directory);
}

// Runtime allowlist; never copy the project root or consult .gitignore as a package filter.
export async function packageApp(sourceRoot, buildRoot) {
  const manifestPath = path.join(sourceRoot, "app.json");
  if ((await lstat(manifestPath)).isSymbolicLink())
    throw new Error("Manifest must not be a symlink");
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
  if (manifest.name !== "crew-calendar") throw new Error("Unexpected app identity");
  await mkdir(buildRoot, { recursive: true });
  if ((await lstat(buildRoot)).isSymbolicLink())
    throw new Error("Build directory must not be a symlink");
  const staging = await mkdtemp(path.join(buildRoot, ".crew-calendar-"));
  try {
    await copyFile(manifestPath, path.join(staging, "app.json"));
    for (const file of ["LICENSE", "THIRD_PARTY_NOTICES.txt"])
      await copyFile(path.join(sourceRoot, file), path.join(staging, file));
    for (const directory of ["dist", "assets"]) {
      await copyRuntimeTree(
        path.join(sourceRoot, "ui", directory),
        path.join(staging, "ui", directory),
      );
    }
    if (manifest.backend || manifest.mcpServers)
      await copyBackend(
        path.join(sourceRoot, "backend"),
        path.join(staging, "backend"),
      );
    await packageNative(sourceRoot, staging, manifest);
    await verifySourcePackage(staging);
    await requireAsset(staging, manifest.ui?.entry);
    for (const page of manifest.ui?.pages ?? []) {
      for (const field of ["entryPoint", "iconUrl", "iconInactiveUrl"]) {
        if (page[field]) await requireAsset(staging, page[field]);
      }
    }
    const output = path.join(buildRoot, "crew-calendar");
    await rm(output, { recursive: true, force: true });
    await rename(staging, output);
    return output;
  } catch (error) {
    await rm(staging, { recursive: true, force: true });
    throw error;
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
) {
  console.log(await packageApp(root, path.join(root, ".build")));
}
