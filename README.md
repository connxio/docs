# Connxio Documentation

Connxio documentation built with [Astro](https://astro.build/) and [Starlight](https://starlight.astro.build/).

## Commands

| Command | Action |
| :--- | :--- |
| `bun install` | Install dependencies |
| `bun run dev` | Generate code-component ZIPs and start local dev server |
| `bun run build` | Generate code-component ZIPs and build static site to `./dist/` |
| `bun run preview` | Preview the production build locally |
| `bun re-gen` | Fetch and normalize API `v1`, `v2`, and `v3` OpenAPI specs into `public/openapi/` |
| `bun test` | Run CronTester unit tests |

## Versioning

Documentation versions are managed with [`starlight-versions`](https://starlight-versions.vercel.app/):

- **Current (`2.5.0`)**: `src/content/docs/` (sidebar in `astro.config.mjs`)
- **Archived (`2.1.1`)**: `src/content/docs/2.1.1/` (sidebar in `src/content/versions/2.1.1.json`)

To archive the current docs as a new version, add the version above `2.1.1` in `astro.config.mjs` (`starlightVersions({ versions: [...] })`), update `current.label`, and run `bun run dev`.
