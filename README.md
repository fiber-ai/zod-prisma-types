# fiber-ai/zod-prisma-types

Fork of [`chrishoermann/zod-prisma-types`](https://github.com/chrishoermann/zod-prisma-types).

Upstream is unmaintained and breaks on Node 25+: `DirectoryHelper.removeDir` calls
`fs.rmdirSync(path, { recursive: true })`, an API Node removed (upstream issue
[#359](https://github.com/chrishoermann/zod-prisma-types/issues/359); the fix is upstream PR
[#371](https://github.com/chrishoermann/zod-prisma-types/pull/371), still unmerged). This
fork carries that one-line fix on top of official `3.3.10` — nothing else.

## Branches

- **`master`** — source of truth: official 3.3.10 + the fix; the built `dist` is committed.
- **`npm/3.3.10-fiber.1`** — the installable package: branch root is the package
  (`package.json` + `dist/`, no build step, same `zod-prisma-types` bin name as upstream).

## Consuming

```
"@fiberai/zod-prisma-types": "github:fiber-ai/zod-prisma-types#<full sha of the npm/* branch>"
```

Pin the full commit SHA; `npm/*` branch heads may move when we re-build.

## Updating

1. Branch from the desired upstream commit, apply/keep the fix.
2. `pnpm install && cd packages/generator && pnpm build`
3. Commit `packages/generator/dist` (force-added past .gitignore).
4. Cut a new `npm/<version>` branch (tree = `package.json` + `dist/` + LICENSE + README).
