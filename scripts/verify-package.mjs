/**
 * Verifies that the packed `ylui` tarball can be installed and consumed by a
 * real npm project, that SSR works from the published files, that the compiled
 * stylesheet is present, and that importing one component stays tree-shakeable.
 *
 * Usage: pnpm verify:package  (after `pnpm build:packages`)
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const uiDir = join(root, "packages/ui");
const workDir = join(root, ".tmp/package-verify");
const npm = "npm";

function log(step, message) {
  console.log(`\n[verify-package] ${step}: ${message}`);
}

function quoteShellArg(arg) {
  return /[\s"&|<>^()]/.test(arg) ? `"${arg.replace(/"/g, '\\"')}"` : arg;
}

function run(command, args, options = {}) {
  // npm is a .cmd shim on Windows and needs a shell. Passing one command
  // string (instead of args + shell: true) avoids Node's DEP0190 warning.
  const useShell = process.platform === "win32" && command === npm;
  const result = useShell
    ? spawnSync([command, ...args.map(quoteShellArg)].join(" "), {
        encoding: "utf8",
        shell: true,
        ...options,
      })
    : spawnSync(command, args, {
        encoding: "utf8",
        ...options,
      });
  if (result.status !== 0) {
    console.error(result.stdout ?? "");
    console.error(result.stderr ?? "");
    throw new Error(`${command} ${args.join(" ")} exited with code ${result.status}`);
  }
  return result.stdout ?? "";
}

function assert(condition, message) {
  if (!condition) throw new Error(`Verification failed: ${message}`);
}

// ---------------------------------------------------------------------------
// 0. Inputs
// ---------------------------------------------------------------------------
const pkg = JSON.parse(readFileSync(join(uiDir, "package.json"), "utf8"));
const cssPath = join(uiDir, "dist/styles.css");
const indexJsPath = join(uiDir, "dist/index.js");
const indexDtsPath = join(uiDir, "dist/index.d.ts");

assert(existsSync(indexJsPath) && existsSync(indexDtsPath), "packages/ui/dist is missing. Run `pnpm build:packages` first.");
assert(existsSync(cssPath), "packages/ui/dist/styles.css is missing. Run `pnpm build:packages` first.");
assert(pkg.name === "ylui", "packages/ui must be named ylui");
assert(pkg.peerDependencies?.react && pkg.peerDependencies?.["react-dom"], "react and react-dom must be peerDependencies");
assert(!pkg.dependencies?.react && !pkg.dependencies?.["react-dom"], "react must not be a runtime dependency");
assert(pkg.type === "module", "ylui must be ESM");
assert(pkg.exports?.["./styles.css"], "ylui/styles.css export is missing");

rmSync(workDir, { recursive: true, force: true });
mkdirSync(workDir, { recursive: true });

// ---------------------------------------------------------------------------
// 1. Pack and inspect tarball contents
// ---------------------------------------------------------------------------
log("1/6", "Packing ylui and inspecting tarball contents");
const dryRun = JSON.parse(run(npm, ["pack", "--dry-run", "--json"], { cwd: uiDir }));
const packedFiles = dryRun[0].files.map((file) => file.path);
const requiredFiles = [
  "dist/index.js",
  "dist/index.d.ts",
  "dist/styles.css",
  "package.json",
  "README.md",
  "LICENSE",
];
for (const file of requiredFiles) {
  assert(packedFiles.includes(file), `tarball is missing ${file}`);
}
assert(!packedFiles.some((file) => file.startsWith("src/")), "tarball must not contain source files");
assert(!packedFiles.some((file) => /\.test\./.test(file)), "tarball must not contain tests");
assert(!packedFiles.some((file) => file.includes("node_modules")), "tarball must not contain node_modules");
log("1/6", `${packedFiles.length} files packed; no source, tests or node_modules included`);

const packOutput = run(npm, ["pack", "--pack-destination", workDir, "--json"], { cwd: uiDir });
const tarballName = JSON.parse(packOutput)[0].filename;
const tarballPath = join(workDir, tarballName);
assert(existsSync(tarballPath), `tarball was not created at ${tarballPath}`);

// ---------------------------------------------------------------------------
// 2. Fresh consumer project + npm install from the tarball
// ---------------------------------------------------------------------------
const consumerDir = join(workDir, "consumer");
mkdirSync(consumerDir, { recursive: true });
const consumerPkg = {
  name: "ylui-package-verify-consumer",
  private: true,
  type: "module",
  dependencies: {
    react: "19.3.1",
    "react-dom": "19.3.1",
    ylui: `file:../${tarballName}`,
    esbuild: "0.28.2",
  },
};
writeFileSync(join(consumerDir, "package.json"), `${JSON.stringify(consumerPkg, null, 2)}\n`);
writeFileSync(
  join(consumerDir, ".npmrc"),
  "audit=false\nfund=false\nloglevel=error\n",
);

log("2/6", "Installing the packed tarball with npm in a fresh project");
run(npm, ["install", "--no-audit", "--no-fund"], {
  cwd: consumerDir,
  stdio: "inherit",
});
const installedPkg = JSON.parse(
  readFileSync(join(consumerDir, "node_modules/ylui/package.json"), "utf8"),
);
assert(installedPkg.version === pkg.version, "installed ylui version does not match");
log("2/6", `npm install succeeded (ylui@${installedPkg.version})`);

// ---------------------------------------------------------------------------
// 3. Stylesheet is resolvable and complete
// ---------------------------------------------------------------------------
log("3/6", "Checking the compiled stylesheet in node_modules");
const installedCssPath = join(consumerDir, "node_modules/ylui/dist/styles.css");
const css = readFileSync(installedCssPath, "utf8");
assert(css.length > 40_000, "styles.css looks unexpectedly small");
assert(css.includes("--yl-primary: #635bff"), "stylesheet is missing light primary token");
assert(css.includes("--yl-primary: #8b83ff"), "stylesheet is missing dark primary token");
assert(css.includes(".yl-button"), "stylesheet is missing Button styles");
assert(css.includes(".yl-dialog__content"), "stylesheet is missing Dialog styles");
assert(css.includes(".yl-data-table"), "stylesheet is missing DataTable styles");
assert(css.includes("@layer components"), "stylesheet rules must live in the components layer");
log("3/6", `styles.css present (${(css.length / 1024).toFixed(1)} kB) with tokens and all component layers`);

// ---------------------------------------------------------------------------
// 4. Server-side render smoke test from the installed package
// ---------------------------------------------------------------------------
log("4/6", "Rendering components through react-dom/server from the installed package");
const smokeFile = join(consumerDir, "smoke.mjs");
writeFileSync(
  smokeFile,
  `import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  Avatar, AvatarFallback, Badge, Button, Card, CardContent, CardDescription,
  CardHeader, CardTitle, Input, Skeleton, createThemeCSS, cn, accentNames,
} from "ylui";

const tree = React.createElement(
  Card,
  null,
  React.createElement(
    CardHeader,
    null,
    React.createElement(CardTitle, null, "YLUI"),
    React.createElement(CardDescription, null, "Packaged with compiled CSS"),
  ),
  React.createElement(
    CardContent,
    null,
    React.createElement(Input, { placeholder: "you@company.com", "aria-label": "Email" }),
    React.createElement(Button, { loading: true }, "Deploying"),
    React.createElement(Badge, { variant: "success" }, "Ready"),
    React.createElement(Avatar, null, React.createElement(AvatarFallback, null, "YL")),
    React.createElement(Skeleton, { className: "h-4 w-20" }),
  ),
);

const html = renderToStaticMarkup(tree);
if (!html.includes("yl-card")) throw new Error("Card did not render");
if (!html.includes("yl-button")) throw new Error("Button did not render");
if (!html.includes('aria-busy="true"')) throw new Error("Button loading state missing");
if (!html.includes('aria-hidden="true"')) throw new Error("Skeleton aria-hidden missing");

const css = createThemeCSS({ accent: "blue", radius: 5 });
if (!css.includes("--yl-primary: light-dark(#2563eb, #60a5fa)")) throw new Error("accent preset missing");
if (!css.includes("--yl-radius-unit: 5px")) throw new Error("radius override missing");
if (accentNames.length !== 6) throw new Error("accent presets missing");
if (cn("yl-button", "px-2", "px-4") !== "yl-button px-4") throw new Error("cn merge failed");

console.log("smoke ok: rendered " + html.length + " chars of HTML; theme CSS " + css.length + " chars");
`,
);
const smokeOutput = run(process.execPath, ["smoke.mjs"], { cwd: consumerDir });
process.stdout.write(`    ${smokeOutput.trim()}\n`);

// ---------------------------------------------------------------------------
// 5. Tree-shaking: importing Button must not pull DataTable, Command or cmdk
// ---------------------------------------------------------------------------
log("5/6", "Bundling a Button-only import to verify tree-shaking");
const bundleFile = join(consumerDir, "bundle-check.mjs");
writeFileSync(
  bundleFile,
  `import { build } from "esbuild";

const result = await build({
  stdin: {
    contents: 'import { Button } from "ylui"; export { Button };',
    resolveDir: process.cwd(),
    loader: "js",
  },
  bundle: true,
  format: "esm",
  platform: "browser",
  target: "es2022",
  treeShaking: true,
  write: false,
  minify: true,
  external: ["react", "react-dom", "react/jsx-runtime"],
  logLevel: "silent",
});

const code = result.outputFiles[0].text;
const forbidden = [
  ["DataTable", "Select all rows on this page"],
  ["Command / cmdk", "cmdk-root"],
  ["Calendar", "Previous month"],
  ["Dialog", "yl-dialog__content"],
  ["DatePicker", "Pick a date"],
];
for (const [name, marker] of forbidden) {
  if (code.includes(marker)) {
    throw new Error("Tree-shaking failed: Button bundle contains " + name + " (" + marker + ")");
  }
}
if (!code.includes("yl-button")) throw new Error("Button code missing from bundle");
if (code.includes("react.production") || code.includes("ReactCurrentDispatcher")) {
  throw new Error("React must stay external and never be bundled");
}
console.log("tree-shake ok: Button-only bundle is " + (Buffer.byteLength(code) / 1024).toFixed(1) + " kB (React external)");
`,
);
const bundleOutput = run(process.execPath, ["bundle-check.mjs"], { cwd: consumerDir });
process.stdout.write(`    ${bundleOutput.trim()}\n`);

// Also confirm CSS is not imported by the JS entry (so it cannot force global side effects).
const stripComments = (source) =>
  source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/.*$/gm, "$1");
const entrySource = stripComments(readFileSync(join(consumerDir, "node_modules/ylui/dist/index.js"), "utf8"));
assert(
  !/(?:^|[;\n])\s*import\s*["'][^"']+\.css["']/.test(entrySource) &&
    !/require\(\s*["'][^"']+\.css["']\s*\)/.test(entrySource),
  "JS entry must not import CSS",
);
assert(!/^\s*["']use client["']/.test(entrySource), "root entry must not force a client boundary");
const clientModule = readFileSync(join(consumerDir, "node_modules/ylui/dist/components/dialog/dialog.js"), "utf8");
const serverModule = readFileSync(join(consumerDir, "node_modules/ylui/dist/components/card/card.js"), "utf8");
assert(clientModule.startsWith('"use client";'), "Dialog module must declare a client boundary");
assert(!serverModule.includes("use client"), "Card module must remain Server Component compatible");
log("5/6", "RSC boundaries verified: entry is server-safe, static modules stay server-side, client modules declare themselves");

// ---------------------------------------------------------------------------
// 6. Final summary
// ---------------------------------------------------------------------------
log("6/6", "Package verification passed");
console.log(
  JSON.stringify(
    {
      package: `${installedPkg.name}@${installedPkg.version}`,
      tarball: tarballName,
      packedFiles: packedFiles.length,
      stylesCss: `${(css.length / 1024).toFixed(1)} kB`,
      clientModules: "use client preserved per interactive module",
    },
    null,
    2,
  ),
);
