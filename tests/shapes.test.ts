import { test } from "node:test";
import assert from "node:assert/strict";
import { SHAPES } from "../app/lib/shapes.ts";

const commands = (path: string) => path.replace(/[^A-Za-z]/g, "");
const numbers = (path: string) => path.match(/-?\d+(?:\.\d+)?/g) ?? [];

test("every morphing shape has the same command structure, so any pair can interpolate", () => {
  const entries = Object.entries(SHAPES);
  assert.ok(entries.length >= 2);
  const [, first] = entries[0];
  for (const [name, { path }] of entries) {
    assert.equal(commands(path), commands(first.path), `${name} command sequence`);
    assert.equal(
      (path.match(/C/g) ?? []).length,
      (first.path.match(/C/g) ?? []).length,
      `${name} cubic segment count`,
    );
    assert.equal(numbers(path).length, numbers(first.path).length, `${name} number count`);
    assert.ok(numbers(path).every((n) => Number.isFinite(Number(n))), `${name} numbers are finite`);
  }
});

test("the star keeps all ten of its points", () => {
  const points = new Set(
    [...SHAPES.Star.path.matchAll(/(-?\d+),(-?\d+)/g)].map((m) => `${m[1]},${m[2]}`),
  );
  for (const p of ["100,10", "120,75", "190,75", "135,115", "155,180", "100,145", "45,180", "65,115", "10,75", "80,75"]) {
    assert.ok(points.has(p), `star point ${p}`);
  }
});
