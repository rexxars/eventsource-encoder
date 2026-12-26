# Contributing

Use the latest Node.js 24 release for development and the pnpm version in `package.json`. Keep the published code compatible with Node.js 22.12.0 and the browser targets in `browserslist`.

Run `pnpm install --frozen-lockfile`, then `pnpm test`, `pnpm lint`, `pnpm check:types`, `pnpm check:format`, and `pnpm build`. To run the same tests on Bun and Deno, use `pnpm test:bun` and `pnpm test:deno`.

## Releases

Run `pnpm changeset` for user-facing changes. Describe the impact on consumers and include migration instructions for breaking changes.

Review and merge the version PR that Changesets opens on `main`. To publish that version, run the **Release** workflow on `main` with **Publish the version on main to npm** selected.
