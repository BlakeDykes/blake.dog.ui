/// <reference types="vite/client" />

// The workspace packages ship prebuilt stylesheets exposed through their
// `exports` maps (e.g. "@blakedykes/core/core.css"). These are side-effect-only
// imports with no type declarations. `vite/client`'s `*.css` wildcard doesn't
// cover subpaths that resolve through an `exports` map, so declare them
// explicitly — an exact-match ambient module wins over file resolution.
declare module "*.css";
declare module "@blakedykes/core/core.css";
declare module "@blakedykes/nes/styles.css";
declare module "@blakedykes/ps2/styles.css";
