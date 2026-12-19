/**
 * EdgeOne Makers' OpenNext plugin scans `apps/docs/node_modules` when
 * packaging the server output. npm workspaces hoist dependencies to the
 * repository root and do not create a per-workspace node_modules directory,
 * so link it to the root directory when it is missing. pnpm already creates
 * a per-workspace node_modules, making this a no-op there.
 */
import { existsSync, lstatSync, symlinkSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const docsDir = join(root, "apps/docs");
const docsNodeModules = join(docsDir, "node_modules");
const rootNodeModules = join(root, "node_modules");

function pathExists(path) {
  try {
    lstatSync(path);
    return true;
  } catch {
    return false;
  }
}

if (!pathExists(docsNodeModules) && existsSync(rootNodeModules)) {
  symlinkSync(rootNodeModules, docsNodeModules, process.platform === "win32" ? "junction" : "dir");
  console.log(
    `[ensure-workspace-node-modules] Linked ${docsNodeModules} -> ${rootNodeModules}`,
  );
}
