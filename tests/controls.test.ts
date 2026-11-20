import { test } from "node:test";
import assert from "node:assert/strict";
import { countdownAt, moveItem } from "../app/lib/countdown.ts";
test("the selected duration controls elapsed countdown time rather than spring settling", () => {
  assert.deepEqual(countdownAt(5, 1000, 1000), {
    seconds: 5,
    fraction: 1,
    complete: false,
  });
  assert.equal(countdownAt(5, 1000, 5999).seconds, 1);
  assert.deepEqual(countdownAt(5, 1000, 6000), {
    seconds: 0,
    fraction: 0,
    complete: true,
  });
  assert.equal(countdownAt(30, 1000, 11000).seconds, 20);
  assert.equal(countdownAt(10, 1000, 6000).fraction, 0.5);
});
test("countdown catches up after throttled frames and clamps before start and beyond completion", () => {
  assert.equal(countdownAt(30, 1000, 40000).complete, true);
  assert.equal(countdownAt(5, 1000, 900).fraction, 1);
  assert.deepEqual(countdownAt(0, 1000, 1000), {
    seconds: 0,
    fraction: 0,
    complete: true,
  });
});
test("keyboard reorder moves the requested item and preserves bounds and original order data", () => {
  const initial = ["one", "two", "three"];
  assert.deepEqual(moveItem(initial, 1, -1), ["two", "one", "three"]);
  assert.deepEqual(moveItem(initial, 1, 1), ["one", "three", "two"]);
  assert.deepEqual(moveItem(initial, 0, -1), initial);
  assert.deepEqual(moveItem(initial, 2, 1), initial);
  assert.deepEqual(moveItem(initial, -1, 1), initial);
  assert.deepEqual(initial, ["one", "two", "three"]);
});
