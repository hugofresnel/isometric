import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { matrix, path, project, translate, type Point2, type Point3 } from "../dist/index.js";

describe("translate", () => {
  test("moves to the projected point", () => {
    const point: Point3 = { x: 2, y: -3, z: 4 };
    const projected = project(point);
    assert.equal(translate(point), `translate(${projected.x} ${projected.y})`);
  });

  test("moves straight up along z", () => {
    assert.equal(translate({ x: 0, y: 0, z: 10 }), "translate(0 -10)");
  });
});

describe("matrix", () => {
  /**
   * Applies an SVG `matrix(a b c d e f)` transform to a point, as a browser would.
   *
   * @param transform - The transform, as returned by {@link matrix}.
   * @param point - The point in the element's own coordinates.
   * @returns The transformed point on the 2D plane.
   *
   * @example
   * apply("matrix(1 0 0 1 5 0)", { x: 1, y: 2 }); // { x: 6, y: 2 }
   */
  function apply(transform: string, point: Point2): Point2 {
    const values = transform.slice("matrix(".length, -")".length).split(" ");
    const [a, b, c, d, e, f] = values.map(Number);
    return {
      x: a * point.x + c * point.y + e,
      y: b * point.x + d * point.y + f,
    };
  }

  function assertClose(actual: Point2, expected: Point2) {
    assert.ok(Math.abs(actual.x - expected.x) < 1e-12, `x: ${actual.x} != ${expected.x}`);
    assert.ok(Math.abs(actual.y - expected.y) < 1e-12, `y: ${actual.y} != ${expected.y}`);
  }

  test("lays a shape on the top plane", () => {
    const point: Point2 = { x: 2, y: 3 };
    const actual = apply(matrix("top"), point);
    const expected = project({ x: point.x, y: point.y, z: 0 });
    assertClose(actual, expected);
  });

  test("lays a shape on the left wall", () => {
    const point: Point2 = { x: 2, y: 3 };
    const actual = apply(matrix("left"), point);
    const expected = project({ x: point.x, y: 0, z: -point.y });
    assertClose(actual, expected);
  });

  test("lays a shape on the right wall", () => {
    const point: Point2 = { x: 2, y: 3 };
    const actual = apply(matrix("right"), point);
    const expected = project({ x: 0, y: -point.x, z: -point.y });
    assertClose(actual, expected);
  });
});

describe("path", () => {
  test("builds a triangle", () => {
    const d = path([
      { x: 0, y: 0 },
      { x: 10, y: 0 },
      { x: 5, y: 10 },
    ]);
    assert.equal(d, "M0 0 L10 0 L5 10 Z");
  });

  test("builds a square", () => {
    const d = path([
      { x: 0, y: 0 },
      { x: 10, y: 0 },
      { x: 10, y: 10 },
      { x: 0, y: 10 },
    ]);
    assert.equal(d, "M0 0 L10 0 L10 10 L0 10 Z");
  });

  test("builds a pentagon", () => {
    const d = path([
      { x: 5, y: 0 },
      { x: 10, y: 4 },
      { x: 8, y: 10 },
      { x: 2, y: 10 },
      { x: 0, y: 4 },
    ]);
    assert.equal(d, "M5 0 L10 4 L8 10 L2 10 L0 4 Z");
  });

  test("builds a hexagon", () => {
    const d = path([
      { x: 5, y: 0 },
      { x: 10, y: 3 },
      { x: 10, y: 8 },
      { x: 5, y: 11 },
      { x: 0, y: 8 },
      { x: 0, y: 3 },
    ]);
    assert.equal(d, "M5 0 L10 3 L10 8 L5 11 L0 8 L0 3 Z");
  });

  test("builds an octagon", () => {
    const d = path([
      { x: 3, y: 0 },
      { x: 7, y: 0 },
      { x: 10, y: 3 },
      { x: 10, y: 7 },
      { x: 7, y: 10 },
      { x: 3, y: 10 },
      { x: 0, y: 7 },
      { x: 0, y: 3 },
    ]);
    assert.equal(d, "M3 0 L7 0 L10 3 L10 7 L7 10 L3 10 L0 7 L0 3 Z");
  });

  test("keeps negative and decimal coordinates", () => {
    assert.equal(path([{ x: -1.5, y: 2.25 }]), "M-1.5 2.25 Z");
  });
});
