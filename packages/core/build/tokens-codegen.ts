/**
 * Codegen: author tokens in `tokens/src/*.ts`, emit the DTCG `tokens/*.json`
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
const out = (file: string) => path.join(tokens, file);

/** The `.ts` source files this codegen reads — watched in dev. */
export const tokenSrc = [
  path.join(tokens, "src/structural.ts"),
  path.join(tokens, "src/contract.ts"),
];

/** Emit the DTCG `tokens/*.json` from the authored TS. */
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
