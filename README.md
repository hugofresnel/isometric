## About

Tiny toolkit for isometric projection, with SVG helpers built in.

## Installation

```sh
npm install @hugofresnel/isometric
```

## API

### Points

| Type | `x` | `y` | `z` |
| :--- | :--- | :--- | :--- |
| `Point3` (3D) | down-right | down-left | up |
| `Point2` (2D) | right | down | - |

### SVG

| Function | Description |
| :--- | :--- |
| `translate(point: Point3): string` | SVG `transform` that moves an element to a 3D point. |
| `matrix(plane: Plane): string` | SVG `transform` that lays an element flat on the `"top"`, `"left"` or `"right"` plane. |
| `path(points: Point2[]): string` | SVG `path` data for a polygon. |

### Projection

For custom needs beyond SVG, e.g. canvas or mouse picking.

| Function | Description |
| :--- | :--- |
| `project(point: Point3): Point2` | Projects a 3D point onto the 2D plane. |
| `unproject(point: Point2, z: number): Point3` | Finds the 3D point at height `z` behind a 2D point. |

## Examples

### Lay an element on a plane

```ts
import { matrix } from "@hugofresnel/isometric";

// A 10×10 square lying flat on the ground.
`<rect transform="${matrix("top")}" width="10" height="10" />`;
```

### Draw on a face

```ts
import { matrix } from "@hugofresnel/isometric";

// A square on the ground with "Hi" written on it.
`<g transform="${matrix("top")}">
  <rect width="10" height="10" />
  <text x="5" y="5" text-anchor="middle" dominant-baseline="central" font-size="6" fill="white">Hi</text>
</g>`;
```

### Move an element or a group

```ts
import { matrix, translate } from "@hugofresnel/isometric";

// A square raised 10 units.
`<rect transform="${translate({ x: 0, y: 0, z: 10 })} ${matrix("top")}" width="10" height="10" />`;

// A cube moved 20 units along x.
`<g transform="${translate({ x: 20, y: 0, z: 0 })}">
  <rect transform="${translate({ x: 0, y: 0, z: 10 })} ${matrix("top")}" width="10" height="10" />
  <rect transform="${translate({ x: 0, y: 10, z: 10 })} ${matrix("left")}" width="10" height="10" />
  <rect transform="${translate({ x: 10, y: 10, z: 10 })} ${matrix("right")}" width="10" height="10" />
</g>`;
```

### Project and unproject a point

```ts
import { project, unproject } from "@hugofresnel/isometric";

project({ x: 10, y: 0, z: 0 }); // { x: 8.66…, y: 5 }
unproject({ x: 8.66, y: 5 }, 0); // { x: 10, y: 0, z: 0 }
```

## Tips

`matrix` can skews strokes, so their width differs from one plane to another. To keep the same width everywhere, add this CSS:

```css
svg * {
  vector-effect: non-scaling-stroke;
}
```

## License

Licensed under the [MIT License](LICENSE).
