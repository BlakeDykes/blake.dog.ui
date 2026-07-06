/**
 * Codegen: author tokens in `tokens/*.ts`, emit the DTCG `tokens/generated/*.json`
 * the token build (build/tokens.mjs) consumes. `contract.json` is also read by
 * the nes/ps2 identity builds as the contract manifest, so core must build
 * first (guaranteed by the workspace dependency order).
 * Runs via `node build/tokens-codegen.ts` (Node ≥ 22.18 strips the types).
 */
import path from "node:path";
import { pathToFileURL } from "node:url";
import { emitAll } from "../../../build/emit-tokens.ts";
import { structural } from "../tokens/structural.ts";
import { contract } from "../tokens/contract.ts";

const tokens = path.join(import.meta.dirname, "..", "tokens");
// Generated DTCG JSON goes in tokens/generated/ — kept apart from the authored
// .ts sources and git-ignored; build/tokens.mjs reads from the same folder.
const out = (file: string) => path.join(tokens, "generated", file);

/** The `.ts` source files this codegen reads — watched in dev. */
export const tokenSrc = [
  path.join(tokens, "structural.ts"),
  path.join(tokens, "contract.ts"),
];

/** Emit the DTCG `tokens/generated/*.json` from the authored TS. */
export function generateTokens(): Promise<void> {
  return emitAll([
    { tree: structural, out: out("structural.json") },
    { tree: contract, out: out("contract.json") },
  ]);
}

// `node build/tokens-codegen.ts` runs it directly.
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  await generateTokens();
}
