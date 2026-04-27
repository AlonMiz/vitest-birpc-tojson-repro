import { expect, test } from 'vitest';

test('birpc toJSON triggers unhandled error', () => {
  // Access the vitest worker's RPC proxy
  const worker = (globalThis as any).__vitest_worker__;
  
  // This will trigger the birpc proxy's get trap for "toJSON",
  // which sends an RPC call for a non-existent "toJSON" function,
  // producing: [birpc] function "toJSON" not found
  const str = JSON.stringify({ rpc: worker?.rpc });
  
  expect(str).toBeDefined();
});
