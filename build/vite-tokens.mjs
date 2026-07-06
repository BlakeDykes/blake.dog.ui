import { execFile } from "node:child_process";
import { promisify } from "node:util";
import path from "node:path";

const execFileAsync = promisify(execFile);

/**
 * Vite plugin: regenerate a package's `_tokens.scss` from its token JSON as part
 * of the build graph.
 *
 * The token JSON files are not in the module graph (they're compiled to SCSS by
 * Style Dictionary, not imported), so nothing would otherwise rebuild dist when
 * a token is added or changed. This plugin runs the package's token build in
 * `buildStart` and registers each source JSON via `addWatchFile`, so under
 * `vite build --watch` a token edit regenerates the partial and rebuilds the
 * stylesheet — which is what Storybook hot-reloads from.
 *
 * `buildLayeredTokens` writes the partial only when its content changes, so the
 * regenerated file does not retrigger the watcher into a loop.
 *
 * @param {object}   opts
 * @param {() => Promise<unknown>} opts.buildTokens  regenerate this package's _tokens.scss
 * @param {string[]} opts.sources                    token files to watch for changes
 */
export function tokensPlugin({ buildTokens, sources }) {
  return {
    name: "blakedykes:tokens",
    async buildStart() {
      // throwOnError is set inside buildTokens so a bad reference surfaces as a
      // Vite build error and keeps the watcher alive rather than exiting.
      await buildTokens();
      for (const file of sources) this.addWatchFile(file);
    },
  };
}

/**
 * Storybook (Vite dev) plugin: regenerate every package's `_tokens.scss` from
 * its TS token sources — on server start and whenever a token source changes.
 *
 * `tokensPlugin` above only runs under each package's `vite build --watch`;
 * Storybook loads its own Vite config, so without this a token edit does nothing
 * until you separately rebuild. Here we run each package's `build/tokens.mjs`
 * (the same command as `pnpm tokens:build`) as a child process — core first,
 * since nes/ps2 assert against its generated contract — then let Vite HMR the
 * rewritten `_tokens.scss` (already in the SCSS module graph via `index.scss`).
 *
 * Running the build scripts out-of-process (rather than importing them) keeps
 * their native `.ts` type-stripping out of Storybook's config loader. We react
 * only to `.ts` changes, so the regenerated `tokens/generated/*.json` and
 * `_tokens.scss` writes don't retrigger us into a loop.
 *
 * @param {object}   opts
 * @param {string}   opts.packagesDir  absolute path to the workspace `packages/` dir
 * @param {string[]} [opts.order]      build order (dependency order; core first)
 */
export function storybookTokensPlugin({
  packagesDir,
  order = ["core", "nes", "ps2"],
}) {
  const pkgs = order.map((name) => ({
    name,
    script: path.join(packagesDir, name, "build", "tokens.mjs"),
    watchDir: path.join(packagesDir, name, "tokens"),
  }));

  const report = (logger, msg) =>
    logger?.error ? logger.error(msg) : console.error(msg);

  // Serialize builds so overlapping change events never race on the same files.
  let chain = Promise.resolve();
  const rebuild = (logger) =>
    (chain = chain.then(async () => {
      for (const { name, script } of pkgs) {
        try {
          await execFileAsync(process.execPath, [script]);
        } catch (err) {
          report(
            logger,
            `[tokens] ${name} build failed:\n${err.stderr || err.message}`
          );
        }
      }
    }));

  return {
    name: "blakedykes:storybook-tokens",
    // Runs for both `storybook dev` and `storybook build`: guarantees every
    // (git-ignored) `_tokens.scss` exists before SCSS first compiles.
    buildStart() {
      return rebuild();
    },
    // Dev only: regenerate on token-source edits; Vite HMRs the rewritten scss.
    configureServer(server) {
      const logger = server.config.logger;
      for (const { watchDir } of pkgs) server.watcher.add(watchDir);
      let timer;
      server.watcher.on("change", (file) => {
        if (!file.endsWith(".ts")) return; // json/scss writes must not loop us
        const abs = path.resolve(file);
        if (!pkgs.some((p) => abs.startsWith(path.resolve(p.watchDir)))) return;
        clearTimeout(timer);
        timer = setTimeout(() => rebuild(logger), 60); // coalesce rapid saves
      });
    },
  };
}
