import assert from "node:assert/strict";
import type { Point2, Point3 } from "../../dist/index.js";

/**
 * Asserts that two points are equal, up to floating-point rounding.
 *
 * Compares every coordinate of `expected`, so it works for both 2D and 3D points.
 *
 * @param actual - The point under test.
 * @param expected - The point it should match.
 */
export function assertClose<T extends Point2 | Point3>(actual: T, expected: T) {
  for (const [k, v] of Object.entries(expected)) {
    const a = actual[k as keyof T] as number;
    assert.ok(Math.abs(a - v) < 1e-12, `${k}: ${a} != ${v}`);
  }
}
