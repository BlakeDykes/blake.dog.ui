/**
 * Rich token-authoring DSL — define DTCG tokens in TypeScript, emit JSON for the
 * Style Dictionary builds.
 *
 * The token files under each package's `tokens/src/*.ts` are the source of
 * truth. `build/tokens-codegen.ts` in each package imports them and writes the
 * `tokens/*.json` (DTCG) that the existing Style Dictionary configs consume —
 * so the build pipeline is unchanged; only the authoring surface moved to TS.
 *
 * What the TS surface buys over hand-written JSON:
 *   - `$type` / `$value` boilerplate is applied by the group helpers; you write
 *     plain values.
 *   - `refFrom(...trees)` returns a `ref()` whose argument is a union of the
 *     valid dotted leaf paths of the referenced trees, so `{color.blue.600}`
 *     is autocompleted and a typo is a compile error (see tsconfig.tokens.json).
 *   - scales can be generated (`scale`) instead of hand-listed.
 *
 * This module is intentionally free of Node imports so it can be type-checked as
 * pure DTCG authoring; the filesystem emitter lives in `build/emit-tokens.ts`.
 */

// --- DTCG shapes -------------------------------------------------------------

/** The DTCG `$type` values this design system uses. */
export type DTCGType =
  | "color"
  | "dimension"
  | "fontFamily"
  | "fontWeight"
  | "number"
  | "duration"
  | "cubicBezier"
  | "other";

/** A raw literal token value. */
export type Literal = string | number;

/** A DTCG alias string, e.g. `{color.blue.600}`. Produced by `ref`. */
export type Ref = `{${string}}`;

/** A fully-formed DTCG leaf token. */
export interface DTCGToken {
  $value: Literal | Ref;
  $type?: DTCGType;
  $description?: string;
}

// --- authoring input ---------------------------------------------------------

/** Anything you may write in place of a token: a literal, a `ref`, an explicit
 * leaf (from `token`), or a nested group of the same. */
export type Input = Literal | Ref | DTCGToken | InputRecord;
export interface InputRecord {
  [key: string]: Input;
}

const isLiteral = (v: unknown): v is Literal =>
  typeof v === "string" || typeof v === "number";

const isLeaf = (v: unknown): v is DTCGToken =>
  typeof v === "object" && v !== null && "$value" in v;

/** Keys carrying DTCG/meta info that must pass through raw (not be treated as a
 * child token): the standard `$…` keys plus a `_…` escape hatch for non-DTCG
 * annotations such as `_comment`. */
const isMetaKey = (key: string) => key.startsWith("$") || key.startsWith("_");

function normalizeValue(v: Input): DTCGToken | Record<string, unknown> {
  if (isLiteral(v)) return { $value: v };
  if (isLeaf(v)) return v;
  return normalizeRecord(v);
}

function normalizeRecord(rec: InputRecord): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(rec)) {
    out[key] = isMetaKey(key) ? value : normalizeValue(value);
  }
  return out;
}

// --- typed reference paths ---------------------------------------------------

type Key<T> = Extract<keyof T, string | number>;
type PublicKey<T> = Exclude<Key<T>, `$${string}` | `_${string}`>;

/** Dotted leaf paths of an authored token tree — e.g. `"color.blue.600"`.
 * Distributes over unions so `refFrom(a, b)` accepts paths from either tree. */
export type LeafPaths<T> = T extends Literal | Ref
  ? never
  : T extends DTCGToken
    ? never
    : T extends object
      ? {
          [K in PublicKey<T>]: T[K] extends Literal | Ref | DTCGToken
            ? `${K}`
            : `${K}.${LeafPaths<T[K]>}`;
        }[PublicKey<T>]
      : never;

/** A `ref()` bound to one or more source trees; its argument is constrained to
 * those trees' leaf paths. Runtime just wraps the path in `{…}`. */
export function refFrom<const T extends readonly unknown[]>(..._trees: T) {
  return <P extends LeafPaths<T[number]>>(path: P): Ref => `{${path}}` as Ref;
}

// --- group + leaf helpers ----------------------------------------------------

// The helpers return the *input* shape (phantom-typed) so `LeafPaths` reads
// clean paths, while at runtime they emit normalized DTCG.
type WithType<Y extends DTCGType, T> = { readonly $type: Y } & T;

function typedGroup<Y extends DTCGType>(type: Y) {
  return <const T extends InputRecord>(children: T): WithType<Y, T> =>
    ({ $type: type, ...normalizeRecord(children) }) as unknown as WithType<
      Y,
      T
    >;
}

/** `$type: "color"` group. Children may be literals, refs, or nested groups. */
export const color = typedGroup("color");
/** `$type: "dimension"` group (spacing, radii, sizes, widths). */
export const dimension = typedGroup("dimension");
/** `$type: "fontFamily"` group. */
export const fontFamily = typedGroup("fontFamily");
/** `$type: "fontWeight"` group. */
export const fontWeight = typedGroup("fontWeight");
/** `$type: "number"` group (unitless: line-heights, z-index). */
export const number = typedGroup("number");
/** `$type: "duration"` group. */
export const duration = typedGroup("duration");
/** `$type: "other"` group (gradients, shadow/scanline recipes). */
export const other = typedGroup("other");

/** Untyped container group — children keep their own/inherited `$type`. */
export function group<const T extends InputRecord>(children: T): T {
  return normalizeRecord(children) as unknown as T;
}

/** An explicit leaf, for a per-token `$type` override or a `$description`. */
export function token(
  value: Literal | Ref,
  type?: DTCGType,
  description?: string
): DTCGToken {
  const leaf: DTCGToken = { $value: value };
  if (type) leaf.$type = type;
  if (description) leaf.$description = description;
  return leaf;
}

/** Build a group from a list of stops, e.g.
 * `scale([50, 100, 200], (k) => `hsl(210 20% ${k / 10}%)`)`. */
export function scale<K extends string | number, V extends Input>(
  keys: readonly K[],
  make: (key: K) => V
): Record<K, V> {
  const out = {} as Record<K, V>;
  for (const key of keys) out[key] = make(key);
  return out;
}
