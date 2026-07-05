/**
 * Codegen: author tokens in `tokens/src/*.ts`, emit the DTCG `tokens/*.json`
 * the token build (build/tokens.mjs) consumes.
 * Runs via `node build/tokens-codegen.ts` (Node ≥ 22.18 strips the types).
 */
import path from "node:path";
import { pathToFileURL } from "node:url";
import { emitAll } from "../../../build/emit-tokens.ts";
import { primitives } from "../tokens/src/primitives.ts";
import { identity } from "../tokens/src/identity.ts";

const tokens = path.join(import.meta.dirname, "..", "tokens");
const out = (file: string) => path.join(tokens, file);

/** The `.ts` source files this codegen reads — watched in dev. */
export const tokenSrc = [
  path.join(tokens, "src/primitives.ts"),
  path.join(tokens, "src/identity.ts"),
];

/** Emit the DTCG `tokens/*.json` from the authored TS. */
export function generateTokens(): Promise<void> {
  return emitAll([
    { tree: primitives, out: out("primitives.json") },
    { tree: identity, out: out("identity.json") },
  ]);
}

// `node build/tokens-codegen.ts` runs it directly.
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  await generateTokens();
}
