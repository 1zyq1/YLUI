import { build } from "esbuild";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const pkgRoot = resolve(here, "..");
const tokensCssPath = resolve(pkgRoot, "../tokens/dist/tokens.css");
const entry = resolve(pkgRoot, "src/styles/index.css");
const output = resolve(pkgRoot, "dist/styles.css");

const [tokensCss, result] = await Promise.all([
  readFile(tokensCssPath, "utf8"),
  build({
    entryPoints: [entry],
    bundle: true,
    write: false,
    minify: true,
    legalComments: "none",
    target: ["chrome123", "firefox120", "safari17.5", "edge123"],
    logLevel: "warning",
  }),
]);

const componentCss = result.outputFiles[0]?.text.trim() ?? "";

if (!componentCss) {
  throw new Error("Component CSS bundle is empty.");
}

const finalCss = `${tokensCss.trim()}\n\n@layer components {\n${componentCss}\n}\n`;

await mkdir(dirname(output), { recursive: true });
await writeFile(output, finalCss, "utf8");

// TypeScript emits a declaration file for the generated themes.js using inferred
// (widened) types. Restore the richer declaration copied from @ylui/themes so
// consumers keep literal union types for accent presets.
const themeTypesSource = await readFile(resolve(pkgRoot, "src/generated/themes.d.ts"), "utf8");
await writeFile(resolve(pkgRoot, "dist/generated/themes.d.ts"), themeTypesSource, "utf8");

const bytes = Buffer.byteLength(finalCss, "utf8");
console.log(`Built dist/styles.css (${(bytes / 1024).toFixed(1)} kB)`);
