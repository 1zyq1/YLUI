import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const pkgRoot = resolve(here, "..");
const themesDist = resolve(pkgRoot, "../themes/dist");
const generatedDir = resolve(pkgRoot, "src/generated");

const header = "// Generated from packages/themes/src — do not edit directly.\n";

const [js, dts] = await Promise.all([
  readFile(resolve(themesDist, "index.js"), "utf8"),
  readFile(resolve(themesDist, "index.d.ts"), "utf8"),
]);

await mkdir(generatedDir, { recursive: true });
await Promise.all([
  writeFile(resolve(generatedDir, "themes.js"), header + js, "utf8"),
  writeFile(resolve(generatedDir, "themes.d.ts"), header + dts, "utf8"),
]);

console.log("Synced @ylui/themes into packages/ui/src/generated.");
