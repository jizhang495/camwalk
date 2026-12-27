import { Shape, ShapeUtils } from 'three'
import type { Kit } from '../kit'

type Point = [number, number, number]
const sides = [-1, 1]
const silver = '#c4c4c7'
const maple = '#ebbf85'
const tile = '#e1ddd9'
const edge = '#404245'
const opening = 2.74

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

// A black bezel and two coloured facets shared by phones, notebooks and wall screens.
function screen(k: Kit, w: number, h: number, colour: string, tilt = 0, sky = '!#92d6ff') {
  k.box(0, 0, 0, w, h, 0.012, '#191a21', tilt)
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

function table(k: Kit) {
  // A soft pool of shade on the pale shop floor.
  const rim = (a: number): Point => [0.72 * Math.cos(a), 0.016, -0.589 * Math.sin(a)]
  for (let i = 0; i < 12; i++)
    k.tri([0, 0.016, 0], rim((i * Math.PI) / 6), rim(((i + 1) * Math.PI) / 6), tile, undefined, [0.37, 1, 1])
  k.box(0, 0.774, 0, 0.92, 0.092, 0.88, maple)
  for (const s of sides) {
    for (const t of sides) k.box(s * 0.411, 0.37, t * 0.392, 0.091, 0.716, 0.089, '#cf9e68')
    k.at(s * 0.216, 0.82, 0.2, -s * 0.13, () => {
      k.box(0, 0.009, 0, 0.33, 0.018, 0.225, silver)
      for (let i = 0; i < 5; i++) {
        const z = -0.076 + 0.021 * i
        k.tri([-0.134, 0.02, z], [0.134, 0.02, z + 0.018], [0.134, 0.02, z], edge)
        k.tri([-0.134, 0.02, z], [-0.134, 0.02, z + 0.018], [0.134, 0.02, z + 0.018], edge)
      }
      k.box(0, 0.02, 0.064, 0.115, 0.003, 0.063, '#a6a5a4')
      k.at(0, 0.113, -0.124, 0, () => screen(k, 0.33, 0.201, s < 0 ? '!#fa8366' : '!#834ee4', -0.23))
    })
    k.at(s * 0.21, 0.962, -0.247, s * 0.57, () => {
      k.box(0, -0.104, 0, 0.108, 0.076, 0.092, '#fffdf7')
      screen(k, 0.23, 0.164, '!#286adf', -0.27)
    })
  }
}

// Angle the merchandising walls in to the rear counter. Shop depth is limited
// to 1.40 m by the car park, so the display arrangement is an estimate.
function sideWall(k: Kit, span: number, side: number) {
  panel(k, span, opening, '#e4e4e3', 0.67, 1.27)
  k.box(0, 0.979, 0.171, span - 0.16, 0.068, 0.35, maple)
  const cases = ['#d4a3a1', '#436984', '#f2ddb1']
  const rack = -side * 0.39 * span
  for (let i = 0; i < 4; i++) {
    const y = 1.258 + 0.296 * i
    k.box(rack, y, 0.078, 0.46, 0.018, 0.16, silver)
    cases.forEach((colour, j) => {
      const x = rack + (j - 1) * 0.143
      k.box(x, y + 0.116, 0.072, 0.124, 0.215, 0.076, '#fffdf9')
      k.at(x, y + 0.048, 0.113, 0, () => panel(k, 0.073, 0.136, colour, 0.88, 1.1))
    })
  }
  for (const s of sides) {
    const x = (s * 0.16 + 0.018) * side * span
    const tint = s < 0 ? '!#ffbf94' : side < 0 ? '!#82c5fe' : '!#8ae4c8'
    k.box(x, 0.484, 0.003, 0.008, 0.938, 0.009, '#aba8a5')
    k.at(x, 1.73, 0.014, 0, () => panel(k, 0.31 * span, 0.82, tint, 0.43, 1.56))
    // Enlarged, tilted handset reliefs in the two light boxes.
    k.box(x, 2.14, 0.043, 0.3, 0.606, 0.061, s > 0 ? '#48506c' : '#d2634b', 0, 0, -side * s * 0.27)
    for (const y of [2.29, 2.384])
      k.cyl(x - 0.069 + s * side * (y - 2.14) * 0.27, y, 0.079, 0.04, 0.04, 0.019, '#272530', 8, Math.PI / 2)
  }
  for (let i = 0; i < 6; i++) {
    k.at(((i - 2.5) * span) / 6.6, 1.112, 0.179, 0, () => {
      k.box(0, -0.08, 0, 0.091, 0.038, 0.105, '#fafafa')
      screen(k, 0.078, 0.153, i % 2 ? '!#4abba4' : '!#bd56ac', -0.31)
    })
  }
}

function counter(k: Kit) {
  k.box(0, 0.502, -1.243, 1.88, 0.98, 0.217, '#cda376')
  k.box(0, 1.025, -1.209, 1.96, 0.067, 0.29, maple)
  k.box(0, 0.969, -1.133, 1.88, 0.043, 0.009, '#9e7251')
  for (const s of sides)
    k.at(s * 0.535, 1.752, -1.338, 0, () => screen(k, 0.584, 0.328, '!#d79340', 0, '!#444c80'))
  // Three thin elliptical orbits between the two service screens.
  for (const angle of [-Math.PI / 3, 0, Math.PI / 3]) {
    function orbit(i: number, offset: number): Point {
      const x = (0.164 + offset) * Math.cos((i * Math.PI) / 8)
      const y = (0.056 + offset) * Math.sin((i * Math.PI) / 8)
      return [
        x * Math.cos(angle) - y * Math.sin(angle),
        1.752 + y * Math.cos(angle) + x * Math.sin(angle),
        -1.341,
      ]
    }
    for (let i = 0; i < 16; i++) {
      k.tri(orbit(i, 0), orbit(i, 0.011), orbit(i + 1, 0.011), '!#ffffff')
      k.tri(orbit(i, 0), orbit(i + 1, 0.011), orbit(i + 1, 0), '!#ffffff')
    }
  }
}

// Silver portal, frameless sliding leaves, twin runs of maple tables and
// striped ceiling from https://www.apple.com/uk/retail/grandarcade/
export function apple(k: Kit, w: number, night = false) {
  const half = 0.438 * w
  k.box(0, 3.49, -0.058, w, 1.5, 0.182, silver)
  k.at(0, opening, 0.041, 0, () => panel(k, w, 1.12, silver, 0.85, 1.05))
  k.at(0, 3.86, 0.041, 0, () => panel(k, w, 0.38, silver, 1.05, 0.76))
  k.box(0, opening, 0.033, w, 0.01, 0.023, edge)
  k.box(0, 1.37, 0, 2 * half, opening, 0.009, 'plateGlass:#d3edf4')
  k.box(0, 0.006, -0.67, 2 * half, 0.012, 1.39, tile)
  k.at(0, 0, -1.352, 0, () => panel(k, 2 * half, opening, '#c4c1bc', 0.61, 1.15))
  k.box(0, 2.782, -0.755, 2 * half, 0.084, 1.22, '#e6e5e3')
  k.box(0, 1.37, 0.012, 0.009, opening, 0.016, '#b1c0c1')
  counter(k)
  for (let i = 0; i < 7; i++) {
    const z = -0.234 - 0.17 * i
    k.box(0, 2.712 - i * 0.019, z, 4.22 - i * 0.277, 0.056 + i * 0.038, 0.16, '#c5c1bb')
    k.box(0, 2.679 - i * 0.038, z, 1.37 - i * 0.086, 0.013, 0.152, night ? '!#d9e4f1' : '!#fffdf8')
  }
  for (const s of sides) {
    k.box(s * w * 0.469, 1.37, -0.169, 0.062 * w, opening, 0.42, silver)
    for (const x of [half, w * 0.154]) k.box(s * x, 3.49, 0.043, 0.012, 1.5, 0.008, edge)
    for (const x of [w * 0.144, w * 0.292]) k.box(s * x, 1.37, 0.011, 0.01, opening, 0.016, '#a0b4b7')
    k.box(s * 0.072, 1.058, 0.037, 0.027, 0.378, 0.067, 'metal:#c5c7c9')
    k.box(s * w * 0.146, 0.029, 0.01, w * 0.291, 0.035, 0.04, edge)
    k.at(s * 0.96, 0, -0.602, 0, () => table(k))
    const run = half - 1.25
    k.at(s * (half - run / 2), 0, -0.856, -s * Math.atan2(1, run), () => sideWall(k, Math.hypot(run, 1), s))
  }
  badge(k)
}
