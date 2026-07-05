/**
 * Filesystem side of the token codegen: serialize authored token trees to the
 * DTCG `tokens/*.json` the Style Dictionary builds read. Kept separate from
 * `tokens-dsl.ts` so the DSL stays Node-free and purely type-checkable.
 */
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

/** One authored tree → one destination JSON file. */
export interface TokenFile {
  tree: unknown;
  out: string;
}

/** Write a single authored tree to `out` as pretty-printed DTCG JSON. */
export async function emitJson(tree: unknown, out: string): Promise<void> {
  await mkdir(path.dirname(out), { recursive: true });
  await writeFile(out, JSON.stringify(tree, null, 2) + "\n");
}

/** Write every `{ tree, out }` entry, logging what was generated. */
export async function emitAll(files: readonly TokenFile[]): Promise<void> {
  await Promise.all(files.map(({ tree, out }) => emitJson(tree, out)));
  const names = files.map((f) => path.basename(f.out)).join(", ");
  console.log(`Tokens codegen: wrote ${files.length} file(s) — ${names}`);
}
