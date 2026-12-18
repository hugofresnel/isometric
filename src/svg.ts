import { COS30, SIN30, project, type Point2, type Point3 } from "./iso.js";

/**
 * Builds an SVG `translate` transform that moves an element to a world point.
 *
 * @param point - The point in world space.
 * @returns The transform, e.g. `"translate(0 -10)"`.
 *
 * @example
 * `<g transform="${translate({ x: 0, y: 0, z: 10 })} ${matrix("top")}">
 *   <rect width="10" height="10" />
 * </g>`;
 */
export function translate(point: Point3): string {
  const { x, y } = project(point);
  return `translate(${x} ${y})`;
}

/**
 * A world plane on which a flat SVG shape can be laid:
 * - `"top"`: the plane `z = 0`. SVG `x` follows world `x`, SVG `y` follows world `y`.
 * - `"left"`: the wall `y = 0`. SVG `x` follows world `x`, SVG `y` points down.
 * - `"right"`: the wall `x = 0`. SVG `x` follows world `-y`, SVG `y` points down.
 *
 * Walls are oriented so that shapes and text are never mirrored.
 */
export type Plane = "top" | "left" | "right";

/**
 * Builds an SVG `matrix` transform that lays any SVG element flat on an isometric plane.
 *
 * To place the plane elsewhere, put a {@link translate} before it.
 *
 * @param plane - The plane to lay the element on. See {@link Plane}.
 * @returns The transform, e.g. `"matrix(0.866… 0.5 -0.866… 0.5 0 0)"`.
 *
 * @example
 * `<g transform="${translate({ x: 0, y: 0, z: 10 })} ${matrix("top")}">
 *   <rect width="10" height="10" />
 *   <circle cx="5" cy="5" r="2" />
 * </g>`;
 */
export function matrix(plane: Plane): string {
  const values = {
    top: [COS30, SIN30, -COS30, SIN30, 0, 0],
    left: [COS30, SIN30, 0, 1, 0, 0],
    right: [COS30, -SIN30, 0, 1, 0, 0],
  }[plane];
  return `matrix(${values.join(" ")})`;
}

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
  return points.map((point, index) => `${index ? "L" : "M"}${point.x} ${point.y}`).join(" ") + " Z";
}
