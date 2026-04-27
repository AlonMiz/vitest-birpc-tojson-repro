# vitest-birpc-toJSON-repro

Minimal reproduction for [vitest-dev/vitest#10214](https://github.com/vitest-dev/vitest/issues/10214).

## Bug

In Vitest browser mode, the birpc RPC proxy intercepts all property accesses. It guards against `"then"` but not `"toJSON"`. When `JSON.stringify()` is called on an object referencing `globalThis.__vitest_worker__.rpc`, the proxy fires a `toJSON` RPC call that doesn't exist, producing:

```
Error: [birpc] function "toJSON" not found
```

## Steps to reproduce

```bash
npm install
npx playwright install chromium
npm test
```

## Expected

Test passes with no unhandled errors.

## Actual

Test passes but vitest reports 1 unhandled error:

```
⎯⎯⎯⎯ Unhandled Rejection ⎯⎯⎯⎯⎯
Error: [birpc] function "toJSON" not found
```

## Suggested fix

In the birpc proxy handler, add `"toJSON"` to the list of trapped methods that return `undefined`:

```js
// Current
if (method === 'then') return undefined;

// Suggested
if (method === 'then' || method === 'toJSON') return undefined;
```
