import { describe, test } from "node:test";
import { project, unproject, type Point3 } from "../dist/index.js";
import { assertClose } from "./helpers/assert.ts";

const COS30 = Math.sqrt(3) / 2;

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

describe("unproject", () => {
  test("maps the 2D origin to the world origin at height 0", () => {
    assertClose(unproject({ x: 0, y: 0 }, 0), { x: 0, y: 0, z: 0 });
  });

  test("maps a point down-right to the x axis", () => {
    assertClose(unproject({ x: COS30, y: 0.5 }, 0), { x: 1, y: 0, z: 0 });
  });

  test("maps a point down-left to the y axis", () => {
    assertClose(unproject({ x: -COS30, y: 0.5 }, 0), { x: 0, y: 1, z: 0 });
  });

  test("keeps the given height", () => {
    assertClose(unproject({ x: 0, y: -1 }, 1), { x: 0, y: 0, z: 1 });
  });

  test("inverts project", () => {
    const expected: Point3 = { x: 2, y: -3, z: 4 };
    const actual = unproject(project(expected), expected.z);
    assertClose(actual, expected);
  });
});
