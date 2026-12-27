import { Shape, ShapeUtils } from 'three'
import type { Kit } from '../kit'
import { mallHead, mallOpening } from './mallRetail'

type Point = [number, number, number]
const sides = [-1, 1]
const silver = '#c4c4c7'
const edge = '#404245'

// The two pieces of the lit fascia mark, drawn in centimetres.
function badge(k: Kit) {
  const fruit = new Shape()
  fruit.moveTo(0, 23)
  fruit.bezierCurveTo(-10, 23, -23, 36, -37, 17)
  fruit.bezierCurveTo(-52, -3, -31, -51, -16, -51)
  fruit.bezierCurveTo(-10, -51, -7, -47, 0, -47)
  fruit.bezierCurveTo(8, -47, 11, -51, 18, -51)
  fruit.bezierCurveTo(27, -51, 38, -34, 42, -23)
  fruit.bezierCurveTo(25, -15, 23, 6, 39, 17)
  fruit.bezierCurveTo(26, 36, 11, 23, 0, 23)
  const leaf = new Shape()
  leaf.moveTo(0, 28)
  leaf.bezierCurveTo(-1, 39, 10, 51, 21, 52)
  leaf.bezierCurveTo(23, 42, 12, 28, 0, 28)
  for (const shape of [fruit, leaf]) {
    const rim = shape.getPoints(7)
    const front = rim.map(({ x, y }): Point => [x / 100, 3.53 + y / 100, 0.082])
    for (const [a, b, c] of ShapeUtils.triangulateShape(rim, []))
      k.tri(front[a], front[b], front[c], '!#ffffff')
    for (let i = 1; i < front.length; i++) {
      const a = front[i - 1],
        b = front[i]
      k.tri(a, [a[0], a[1], 0.04], b, '!#d2dce2')
      k.tri(b, [a[0], a[1], 0.04], [b[0], b[1], 0.04], '!#d2dce2')
    }
  }
}

// The ceiling washes each panel from above.
function panel(k: Kit, w: number, h: number, tint: string, bottom: number, top: number) {
  const a: Point = [-w / 2, 0, 0]
  const b: Point = [w / 2, h, 0]
  k.tri(a, [w / 2, 0, 0], b, tint, undefined, [bottom, bottom, top])
  k.tri(a, b, [-w / 2, h, 0], tint, undefined, [bottom, top, top])
}

// Two coloured facets and the casing visible from the opposite aisle.
export function screen(
  k: Kit,
  w: number,
  h: number,
  colour: string,
  tilt = 0,
  sky = '!#92d6ff',
  casing = '#191a21'
) {
  k.box(0, 0, 0, w, h, 0.012, casing, tilt)
  const corner = (x: number, y: number): Point => [
    x * (w / 2 - 0.006),
    y * (h / 2 - 0.006) * Math.cos(tilt),
    y * (h / 2 - 0.006) * Math.sin(tilt) + 0.009,
  ]
  const a = corner(-1, -1),
    c = corner(1, 1)
  k.tri(a, corner(1, -1), c, colour, undefined, [0.29, 1.3, 0.68])
  k.tri(a, c, corner(-1, 1), sky, undefined, [1, 0.42, 0.08])
}

// Local zero is the surface of the maple sales table.
export function notebook(k: Kit, colour: string) {
  k.box(0, 0.009, 0, 0.33, 0.018, 0.225, silver)
  for (let i = 0; i < 5; i++) {
    const z = -0.076 + 0.021 * i
    k.tri([-0.134, 0.02, z], [0.134, 0.02, z + 0.018], [0.134, 0.02, z], edge)
    k.tri([-0.134, 0.02, z], [-0.134, 0.02, z + 0.018], [0.134, 0.02, z + 0.018], edge)
  }
  k.box(0, 0.02, 0.064, 0.115, 0.003, 0.063, '#a6a5a4')
  k.at(0, 0.113, -0.124, 0, () => screen(k, 0.33, 0.201, colour, -0.23, undefined, silver))
}

// Brush-finished silver portal. The opening runs between parked sliding
// leaves, with no mullion or raised sill interrupting the tiled threshold.
// https://www.apple.com/uk/retail/grandarcade/
export function apple(k: Kit, w: number, night = false) {
  const half = 0.438 * w
  const head = mallHead('apple')
  const door = mallOpening('apple', w) / 2
  k.box(0, 3.49, -0.058, w, 1.5, 0.182, silver)
  k.at(0, head, 0.041, 0, () => panel(k, w, 1.12, silver, 0.85, 1.05))
  k.at(0, 3.86, 0.041, 0, () => panel(k, w, 0.38, silver, 1.05, 0.76))
  k.box(0, head + 0.005, 0.033, w, 0.01, 0.023, edge)
  k.box(0, head + 0.054, -0.265, 2 * half, 0.108, 0.341, '#ecebea')
  k.box(0, head + 0.002, -0.381, 2 * half, 0.004, 0.06, night ? '!#d9e4f1' : '!#fffdf8')
  for (const s of sides) {
    k.box(s * w * 0.469, head / 2, -0.0455, 0.062 * w, head, 0.173, silver)
    for (const x of [half, w * 0.154]) k.box(s * x, 3.49, 0.043, 0.012, 1.5, 0.008, edge)
    k.box((s * (half + door)) / 2, head / 2, 0, half - door, head, 0.009, 'plateGlass:#d3edf4')
    for (const x of [door + 0.005, 2 * door]) k.box(s * x, head / 2, 0.011, 0.01, head, 0.016, '#a0b4b7')
    k.box((s * (half + door)) / 2, 0.016, 0.01, half - door, 0.022, 0.04, edge)
  }
  badge(k)
}
