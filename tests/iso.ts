import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { project, type Point2, type Point3 } from "../dist/index.js";

const COS30 = Math.sqrt(3) / 2;

function assertClose(actual: Point2, expected: Point2) {
  assert.ok(Math.abs(actual.x - expected.x) < 1e-12, `x: ${actual.x} != ${expected.x}`);
  assert.ok(Math.abs(actual.y - expected.y) < 1e-12, `y: ${actual.y} != ${expected.y}`);
}

describe("project", () => {
  test("maps the origin to the 2D origin", () => {
    assertClose(project({ x: 0, y: 0, z: 0 }), { x: 0, y: 0 });
  });

  test("maps the x axis down-right", () => {
    assertClose(project({ x: 1, y: 0, z: 0 }), { x: COS30, y: 0.5 });
  });

  test("maps the y axis down-left", () => {
    assertClose(project({ x: 0, y: 1, z: 0 }), { x: -COS30, y: 0.5 });
  });

  test("maps the z axis straight up", () => {
    assertClose(project({ x: 0, y: 0, z: 1 }), { x: 0, y: -1 });
  });

  test("combines the three axes", () => {
    const p: Point3 = { x: 2, y: -3, z: 4 };
    assertClose(project(p), { x: 5 * COS30, y: -0.5 - 4 });
  });
});
