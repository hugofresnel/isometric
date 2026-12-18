export const COS30 = Math.cos(Math.PI / 6);
export const SIN30 = Math.sin(Math.PI / 6);

/**
 * A point in isometric world space.
 *
 * Once projected, the axes appear on screen as:
 * - `x`: down-right.
 * - `y`: down-left.
 * - `z`: straight up (the height).
 *
 * `x` and `y` are both 30° below the horizontal.
 */
export type Point3 = { x: number; y: number; z: number };

/**
 * A point on the 2D drawing plane.
 *
 * Follows the usual screen convention:
 * - `x`: to the right.
 * - `y`: downward.
 */
export type Point2 = { x: number; y: number };

/**
 * Projects a world point onto the 2D plane using true isometric projection.
 *
 * See {@link Point3} for how the axes are oriented. The world origin is projected to the 2D origin `(0, 0)`.
 *
 * @param p - The point in world space.
 * @returns The projected point on the 2D plane.
 *
 * @example
 * project({ x: 1, y: 0, z: 0 }); // { x: 0.866…, y: 0.5 }
 */
export function project(p: Point3): Point2 {
  return {
    x: (p.x - p.y) * COS30,
    y: (p.x + p.y) * SIN30 - p.z,
  };
}

/**
 * Finds the world point at height `z` that projects onto a given 2D point.
 *
 * This is the inverse of {@link project} once the height is fixed, e.g. to find the ground tile under the mouse.
 *
 * @param p - The point on the 2D plane.
 * @param z - The height of the world point.
 * @returns The world point.
 *
 * @example
 * unproject({ x: 0.866…, y: 0.5 }, 0); // { x: 1, y: 0, z: 0 }
 */
export function unproject(p: Point2, z: number): Point3 {
  const a = p.x / COS30;
  const b = (p.y + z) / SIN30;
  return { x: (b + a) / 2, y: (b - a) / 2, z };
}
