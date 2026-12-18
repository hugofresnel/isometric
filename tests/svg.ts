import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { path } from "../dist/index.js";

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
