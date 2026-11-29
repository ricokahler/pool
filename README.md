# @ricokahler/pool

[![npm](https://img.shields.io/npm/v/@ricokahler/pool)](https://www.npmjs.com/package/@ricokahler/pool)
[![Tests](https://github.com/ricokahler/pool/actions/workflows/test.yml/badge.svg)](https://github.com/ricokahler/pool/actions/workflows/test.yml)

Run a task for each item in a collection, with a limit on how many tasks run at once. Results follow the order of the input. Pool has zero runtime dependencies.

## Quickstart

```sh
npm install @ricokahler/pool
```

```js
import pool from '@ricokahler/pool';

const texts = await pool({
  collection: ['https://example.com/', 'https://example.org/'],
  maxConcurrency: 2,
  task: async (url) => {
    const response = await fetch(url);
    return response.text();
  },
});
```

Omit `maxConcurrency` to run the tasks together using `Promise.all`.
