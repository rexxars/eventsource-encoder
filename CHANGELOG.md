<!-- markdownlint-disable --><!-- textlint-disable -->

# 📓 Changelog

## 2.0.0

### Major Changes

- 169873e: Ship a single ES module and require Node.js 22.12.0 or later. The separate CommonJS build has been removed. Use named imports such as `import {encode} from 'eventsource-encoder'`. The encoding API is unchanged.

## 1.0.2

[2026-04-27](https://github.com/rexxars/eventsource-encoder/compare/v1.0.1...v1.0.2)

### Bug Fixes

- disallow newlines in event/id fields ([0076767](https://github.com/rexxars/eventsource-encoder/commit/0076767ef6deaa204578cdae5af5496aa27a5b53))

## 1.0.1

[2025-02-12](https://github.com/rexxars/eventsource-encoder/compare/v1.0.0...v1.0.1)

### Bug Fixes

- include data chunk for empty strings ([d82fb31](https://github.com/rexxars/eventsource-encoder/commit/d82fb310bcac59a535ac2a828a08c473324c23df)), closes [#1](https://github.com/rexxars/eventsource-encoder/issues/1)

## 1.0.0

2024-10-09

### Features

- inital commit ([a668a9f](https://github.com/rexxars/eventsource-encoder/commit/a668a9f20b891bb0413fdbe83e5bbde53ae57473))
