import type { StorybookConfig } from "@storybook/react-vite";
import type { Plugin } from "vite";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, resolve } from "node:path";

const workspacePackages = [
  "@blakedykes/core",
  "@blakedykes/nes",
  "@blakedykes/ps2",
];
const IDENTITY_RE = /[/\\]packages[/\\](core|nes|ps2)[/\\]src[/\\]/;

const config: StorybookConfig = {
  framework: { name: "@storybook/react-vite", options: {} },
  stories: ["../stories/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs"],
  typescript: {
    // Docgen can't introspect these components: they return `useRender(...)` (not
    // JSX, so babel `react-docgen` skips them), and `react-docgen-typescript`
    // can't be scoped to ../../packages via Storybook's public config. argTypes
    // are authored by hand instead (see stories/**/*.argtypes.ts), so skip docgen.
    reactDocgen: false,
  },
  async viteFinal(config) {
    const { mergeConfig } = await import("vite");
    // Regenerate every package's _tokens.scss from its TS token sources on start
    // and on edit, so `pnpm storybook` alone gives token HMR (no separate
    // `vite build --watch`). Dynamic import mirrors the mergeConfig import above.
    const { storybookTokensPlugin } =
      await import("../../../build/vite-tokens.mjs");
    // `import.meta.url` must be read here, not at module scope: esbuild-register
    // mishandles top-level `import.meta` and throws "require is not defined".
    const __dirname = dirname(fileURLToPath(import.meta.url));
    const appRoot = resolve(__dirname, ".."); // apps/storybook
    const packagesDir = resolve(__dirname, "../../../packages");

    // `@/` is authored package-relative in EVERY package (e.g. nes imports
    // `@/components/panel`) AND app-relative in apps/storybook. A single Vite
    // alias can't serve both, so this plugin is the *sole* `@/` resolver:
    // resolve against the importer's own package when it lives in a package's
    // src, otherwise against the app root. (A `{ find: "@" }` alias would race
    // this and misroute package `@/` imports to the app root.)
    const importerRelativeAtAlias = (): Plugin => ({
      name: "blakedykes:importer-relative-at",
      enforce: "pre",
      async resolveId(source, importer) {
        if (!source.startsWith("@/")) return null;
        const m = importer?.match(IDENTITY_RE);
        const base = m ? resolve(packagesDir, m[1], "src") : appRoot;
        const r = await this.resolve(resolve(base, source.slice(2)), importer, {
          skipSelf: true,
        });
        return r?.id ?? null;
      },
    });

    // Component SCSS uses non-relative `@use "styles/mixins"` etc., which each
    // package builds with `loadPaths: [<pkg>/src]`. A shared loadPaths list would
    // cross-wire (all three ship identically-named partials), so resolve
    // `styles/*` against the *containing file's* package instead.
    const scssPackageImporter = {
      findFileUrl(url: string, context: { containingUrl: URL | null }) {
        if (!context.containingUrl) return null;
        const m = fileURLToPath(context.containingUrl).match(IDENTITY_RE);
        if (!m) return null;
        return pathToFileURL(resolve(packagesDir, m[1], "src", url));
      },
    };

    return mergeConfig(config, {
      plugins: [
        importerRelativeAtAlias(),
        storybookTokensPlugin({ packagesDir }),
      ],
      // Resolve the packages from source (not dist) so react-docgen can read
      // their types; keeps HMR live off the real component/token sources.
      resolve: {
        alias: [
          {
            find: /^@blakedykes\/core\/core\.css$/,
            replacement: resolve(packagesDir, "core/src/styles/index.scss"),
          },
          {
            find: /^@blakedykes\/nes\/styles\.css$/,
            replacement: resolve(packagesDir, "nes/src/styles/index.scss"),
          },
          {
            find: /^@blakedykes\/ps2\/styles\.css$/,
            replacement: resolve(packagesDir, "ps2/src/styles/index.scss"),
          },
          {
            find: /^@blakedykes\/core$/,
            replacement: resolve(packagesDir, "core/src/index.ts"),
          },
          {
            find: /^@blakedykes\/nes$/,
            replacement: resolve(packagesDir, "nes/src/index.ts"),
          },
          {
            find: /^@blakedykes\/ps2$/,
            replacement: resolve(packagesDir, "ps2/src/index.ts"),
          },
        ],
      },
      css: {
        preprocessorOptions: {
          scss: { api: "modern-compiler", importers: [scssPackageImporter] },
        },
      },
      optimizeDeps: { exclude: workspacePackages },
    });
  },
};

export default config;
