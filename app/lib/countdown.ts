/** Monotonic elapsed time, independent of animation frames or timer throttling. */
export function countdownAt(
  durationSeconds: number,
  startedAt: number,
  now: number,
) {
  const total = Math.max(0, durationSeconds * 1000);
  const remaining = Math.max(
    0,
    Math.min(total, total - Math.max(0, now - startedAt)),
  );
  return {
    seconds: Math.ceil(remaining / 1000),
    fraction: total ? remaining / total : 0,
    complete: remaining === 0,
  };
}
export function moveItem<T>(items: T[], index: number, direction: -1 | 1): T[] {
  const target = index + direction;
  if (
    index < 0 ||
    index >= items.length ||
    target < 0 ||
    target >= items.length
  )
    return items;
  const next = [...items];
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}
