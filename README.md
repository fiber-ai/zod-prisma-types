# fiber-ai/zod-prisma-types

Fork of [`zod-prisma-types`](https://github.com/chrishoermann/zod-prisma-types) carrying
one change: `DirectoryHelper.removeDir` uses `fs.rmSync(path, { recursive: true, force: true })`
instead of `fs.rmdirSync(path, { recursive: true })`, which Node 25+ removed (upstream
issue [#359](https://github.com/chrishoermann/zod-prisma-types/issues/359), fix proposed
in upstream PR [#371](https://github.com/chrishoermann/zod-prisma-types/pull/371)).

Based on official `3.3.10`; generated output is byte-identical to upstream 3.3.10 and
targets zod v3.

## Branches

- `master` — source of truth; the built `dist` is committed.
- `npm/3.3.10-fiber.2` — the installable package (branch root is the package; pin its
  commit SHA when installing).

## Rebuilding

`pnpm install && cd packages/generator && pnpm build`, then commit `packages/generator/dist`
(force-added past .gitignore) and cut a new `npm/<version>` branch from the result.
