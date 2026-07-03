// Conventional Commits, aligned to qoomon's guide:
// https://gist.github.com/qoomon/5dfcdf8eec66a051ecd85625518cfd13
// Enforced on every commit via the Husky commit-msg hook.
export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    // The guide's exact type set: note `ops` (infra/CI/CD) instead of the
    // conventional `ci`+`build` split's `ci`, and no `revert`.
    "type-enum": [
      2,
      "always",
      [
        "feat", // new functionality (API or UI)
        "fix", // bug fix to an existing feature
        "refactor", // behaviour-preserving rewrite
        "perf", // performance-focused refactor
        "style", // formatting only, no behaviour change
        "test", // add or correct tests
        "docs", // documentation only
        "build", // build tools, dependencies, project version
        "ops", // infra, deploy pipelines, CI/CD, monitoring
        "chore", // misc maintenance (scaffolding, .gitignore, release)
      ],
    ],
    "subject-case": [
      2,
      "never",
      ["sentence-case", "start-case", "pascal-case", "upper-case"],
    ],
    "subject-full-stop": [2, "never", "."],
    "subject-empty": [2, "never"],
    "type-empty": [2, "never"],
  },
};
