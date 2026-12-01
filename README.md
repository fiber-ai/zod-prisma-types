# @fiberai/zod-prisma-types

Fork of [`zod-prisma-types`](https://github.com/chrishoermann/zod-prisma-types) carrying
one change: `DirectoryHelper.removeDir` uses `fs.rmSync(path, { recursive: true, force: true })`
instead of `fs.rmdirSync(path, { recursive: true })`, which Node 25+ removed (upstream
issue [#359](https://github.com/chrishoermann/zod-prisma-types/issues/359), fix proposed
in upstream PR [#371](https://github.com/chrishoermann/zod-prisma-types/pull/371)).

Based on official `3.3.10`; generated output is byte-identical to upstream 3.3.10 and
targets zod v3.

Source: the `master` branch of this repository. Install pinned to this branch's commit SHA.
