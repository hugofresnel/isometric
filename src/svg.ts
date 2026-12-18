import type { Point2 } from "./iso.js";

/**
 * Builds the `d` attribute of an SVG `<path>` describing a closed polygon.
 *
 * @param points - The polygon vertices in SVG space, in drawing order.
 * @returns The path data, e.g. `"M0 0 L10 0 L10 10 Z"`.
 *
 * @example
 * const face: Point3[] = [
 *   { x: 0, y: 0, z: 0 },
 *   { x: 1, y: 0, z: 0 },
 *   { x: 1, y: 1, z: 0 },
 *   { x: 0, y: 1, z: 0 },
 * ];
 * `<path d="${path(face.map(project))}" />`;
 */
export function path(points: Point2[]): string {
  return points.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join(" ") + " Z";
}
