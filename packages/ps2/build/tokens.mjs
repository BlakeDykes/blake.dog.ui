/**
 * @blakedykes/ps2 token build — emits src/styles/_tokens.scss:
 *   @layer structural   the PS2 chrome/neon pool + glow/scanline recipes (--ps2-*)
 *   @layer identity     [data-identity="ps2"] populates the core contract
 *
 * Glow and scanline are PS2-only capability primitives — they live here, NOT in
 * the universal contract, so NES never carries them (no zeroed tokens).
 */
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import { buildLayeredTokens } from "../../../build/tokens.mjs";
import { generateTokens, tokenSrc } from "./tokens-codegen.ts";

const pkg = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const corePkg = path.resolve(pkg, "../core");
const token = (file) => path.join(pkg, "tokens", "generated", file);

// TS token sources whose edits should regenerate the JSON + _tokens.scss
// (watched in dev). The core contract JSON is included because the identity
// build asserts against it (core regenerates it from its own TS source).
export const tokenSources = [
  ...tokenSrc,
  path.join(corePkg, "tokens/generated/contract.json"),
];

export async function buildTokens({ throwOnError = false } = {}) {
  await generateTokens();
  return buildLayeredTokens({
    throwOnError,
    outFile: path.join(pkg, "src/styles/_tokens.scss"),
    blocks: [
      { layer: "structural", sources: [token("primitives.json")] },
      {
        layer: "identity",
        selector: '[data-identity="ps2"]',
        sources: [token("primitives.json"), token("identity.json")],
        filter: (t) => t.filePath.endsWith("identity.json"),
        outputReferences: true,
      },
    ],
    assert: {
      identityKeepsRefs: true,
      contractFrom: path.join(corePkg, "tokens/generated/contract.json"),
    },
  });
}

// `node build/tokens.mjs` (the tokens:build script / prebuild).
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  await buildTokens();
}
