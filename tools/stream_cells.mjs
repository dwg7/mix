// Yield cells in manifest order while keeping at most width reads in flight.
export async function* streamCells(cells, getTile, width) {
  if (!Number.isSafeInteger(width) || width < 1) {
    throw new RangeError('Fetch concurrency must be a positive integer');
  }

  const pending = [];
  for await (const cell of cells) {
    // Capture failures immediately, including reads completed out of order.
    const result = Promise.resolve().then(() => getTile(cell)).then(
      bytes => ({cell, bytes}),
      error => ({error, failed: true}),
    );
    pending.push(result);
    if (pending.length === width) {
      const item = await pending.shift();
      if (item.failed) throw item.error;
      yield item;
    }
  }
  for (const result of pending) {
    const item = await result;
    if (item.failed) throw item.error;
    yield item;
  }
}
