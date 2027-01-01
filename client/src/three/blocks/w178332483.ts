import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, panel, sheet, type Point } from '../regional/homeFinish'
import { onFacet, paintWall, type Hole } from '../regional/homeFronts'
import { luardForm } from './luardRoad'
import type { BuildingDetail } from './types'

// No. 30, NRAP, 2008–09. The completed house has the asymmetrical
// copper roof shown in the earlier application. The street photograph
// locates the glazed corner, stepped cedar and narrow recessed entrance.
// https://www.cambridge2000.com/cambridge2000/html/2009/P62134736e.html
// https://democracy.cambridge.gov.uk/Data/South%20Area%20Committee/20070802/Agenda/Agenda.pdf#page=152
const form = { eaves: 5.56, roofRise: 1.65, wall: 'gault:#bb9067', roof: 'zinc:#74574d' }
const brick = coat(form.wall)
const reveal = '#41372f'
const frame = 'metal:#b2b3ae'
const flashing = 'metal:#725349'

function pane(x: number, low: number, w: number, top: number): Hole {
  return { kind: 'window', x, low, w, top, lights: 1, deep: 0.098 }
}

function windowFrame(k: Kit, { x, w, low, top }: Hole) {
  const h = top - low,
    mid = (top + low) / 2
  k.box(x, mid, -0.107, w + 0.014, h + 0.023, 0.046, 'glass:#3e494b')
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.039), mid, -0.044, 0.075, h, 0.131, frame)
    k.box(x, mid + s * (h / 2 - 0.037), -0.044, w, 0.068, 0.131, frame)
  }
  if (h > 1.4) k.box(x, top - 0.348, -0.03, w - 0.09, 0.063, 0.087, frame)
  k.box(x, low - 0.017, 0.014, w + 0.106, 0.054, 0.193, frame)
}

// Fit the horizontal boards to the window reveals. A dark line
// under each lap leaves the joints legible right around the corner.
function timber(k: Kit, left: number, right: number, base: number, top: number, holes: Hole[]) {
  const boards = ['#a0836b', '#a38970', '#b19478', '#a88b72', '#ad9278']
  const rows = Math.round((top - base) / 0.147)
  const pitch = (top - base) / rows
  for (let i = 0; i < rows; i++) {
    const y = base + i * pitch
    let from = left
    const lay = (to: number) => {
      if (to < from + 0.013) return
      sheet(k, from, to, y, y + 0.014, 0.024, reveal)
      sheet(k, from, to, y + 0.014, y + pitch, 0.024, boards[i % boards.length])
    }
    for (const h of holes) {
      if (h.low >= y + pitch || h.top <= y || h.x + h.w / 2 <= left || h.x - h.w / 2 >= right) continue
      lay(h.x - h.w / 2)
      from = Math.max(from, h.x + h.w / 2)
    }
    lay(right)
  }
}

function wall(k: Kit, w: number, tops: Vec2[], holes: Hole[], clad?: [number, number]) {
  paintWall(k, { w, base: -0.48, tops, holes, paint: () => brick, sills: 'street' })
  for (const h of holes) if (h.kind === 'window') windowFrame(k, h)
  if (clad) timber(k, 0, w, clad[0], clad[1], holes)
}

function recess(k: Kit) {
  panel(k, 0.39, 3.52, 0.04, 2.55, -0.84, brick)
  k.box(1.96, 0.045, -0.391, 3.15, 0.107, 0.92, 'stone:#9a907d')
  k.box(1.84, 1.173, -0.811, 1.07, 2.13, 0.065, '#d2ccba')
  k.box(2.59, 1.165, -0.807, 0.361, 2.08, 0.063, 'glass:#41443b')
  for (const x of [1.29, 2.38, 2.804]) k.box(x, 1.197, -0.763, 0.066, 2.18, 0.082, '#aeab9d')
  k.box(2.05, 2.255, -0.763, 1.572, 0.063, 0.086, '#aeab9d')
  k.box(1.84, 0.896, -0.752, 0.297, 0.055, 0.057, 'metal:#958975')
  k.rod(2.246, 1.08, -0.711, 2.246, 1.31, -0.711, 0.019, frame, 6)
  k.box(0.827, 3.471, 0.074, 0.171, 0.279, 0.127, '#e4cfac')
}

// The roof folds over the west end. Alternate the standing seams
// slightly in colour. The apron rises where the timber starts.
function copper(k: Kit, w: number) {
  const top = (x: number) =>
    x < 3.49 ? 4.15 + (3.06 * (x - 0.39)) / 3.1 : 7.21 - (1.65 * (x - 3.49)) / (w - 3.49)
  const breaks = [0.39, 1.1, 1.83, 2.61, 3.49, 3.94, 4.53, 5.21, 5.86, 6.47, 7.07, 7.64, w]
  const shades = ['metal:#805f53', 'metal:#8e6a55', 'metal:#896958', 'metal:#92715f']
  for (const [i, b] of breaks.slice(1).entries()) {
    const a = breaks[i],
      base = a < 3.94 ? 4.116 : 5.515
    const h = top(a),
      t = top(b)
    const shade = shades[i % shades.length]
    k.tri([a, base, 0.023], [b, base, 0.023], [b, t, 0.023], shade)
    k.tri([a, base, 0.023], [b, t, 0.023], [a, h, 0.023], shade)
    k.box(b, (base + t) / 2, 0.043, 0.026, t - base, 0.049, 'metal:#493c36')
    k.box((a + b) / 2, base, 0.038, b - a, 0.043, 0.078, flashing)
  }
  for (const [a, b] of [
    [0.39, 3.49],
    [3.49, w],
  ]) {
    const h = top(a),
      t = top(b)
    k.box(
      (a + b) / 2,
      (h + t) / 2,
      0.065,
      Math.hypot(b - a, t - h) + 0.062,
      0.134,
      0.142,
      flashing,
      0,
      0,
      Math.atan2(t - h, b - a)
    )
  }
}

function front(k: Kit, w: number) {
  const holes: Hole[] = [
    { kind: 'recess', x: 1.955, w: 3.13, top: 2.55, low: 0.061, deep: 0.841, lights: 0 },
    pane(4.467, 3.52, 1.036, 4.628),
    pane(5.45, 0.94, 1.082, 2.05),
    pane(w - 0.555, 0.98, 0.982, 2.56),
    pane(w - 0.555, 3.519, 0.982, 5.386),
  ]
  wall(
    k,
    w,
    [
      [0, 4.15],
      [0.39, 4.15],
      [3.49, 7.21],
      [w, 5.56],
    ],
    holes
  )
  recess(k)
  copper(k, w)
  timber(k, 4.923, w, 2.592, 3.52, holes)
  timber(k, 3.94, w, 3.52, 5.513, holes)
}

const leftHeight = 4.15
const rightHeight = 5.56
const rearHeight = 3.03

export default {
  id: 'w178332483',
  name: 'Copper gable on Sedley Taylor Road',
  view: [1129.92, 2557.21, 1138.2, 2550.9, 3.56],
  ...luardForm(form),
  mass(k, b) {
    const [right, farRight, farLeft, left] = b.points
    const at = (a: Vec2, c: Vec2, t: number): Vec2 => [a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t]
    const point = ([x, z]: Vec2, y: number): Point => [x, y, z]
    const backLeft = at(left, farLeft, 0.758)
    const backRight = at(right, farRight, 0.758)
    onFacet(k, left, right, (w) => front(k, w))
    onFacet(k, right, backRight, (w) => {
      wall(
        k,
        w,
        [
          [0, rightHeight],
          [w, rightHeight],
        ],
        [
          pane(0.57, 0.98, 1.016, 2.56),
          pane(0.57, 3.519, 1.016, 5.386),
          pane(3.72, 3.26, 0.85, 4.97),
          pane(5.99, 2.91, 1.89, 5.02),
          pane(9.18, 0.91, 2.17, 2.26),
          pane(9.18, 3.54, 1.15, 4.99),
          pane(11.28, 3.54, 0.82, 4.99),
        ],
        [2.59, 5.45]
      )
      k.box(w / 2, 5.486, 0.062, w, 0.13, 0.175, flashing)
      k.cyl(2.43, 2.68, 0.107, 0.054, 0.054, 5.57, 'metal:#353435', 7)
      k.box(0.026, 2.932, 0.047, 0.074, 5.01, 0.09, 'metal:#615853')
    })
    // Keep the north wall blank towards No. 31, as drawn for the council.
    onFacet(k, backLeft, left, (w) =>
      wall(
        k,
        w,
        [
          [0, leftHeight],
          [w, leftHeight],
        ],
        []
      )
    )

    // The surveyed ridge ends before the rear wall. Estimate the
    // glazing here and step the last four metres down to a flat roof.
    onFacet(k, backRight, backLeft, (w) =>
      wall(
        k,
        w,
        [
          [0, rightHeight],
          [w * (1 - 3.49 / 8.21), 7.21],
          [w * (1 - 0.39 / 8.21), leftHeight],
          [w, leftHeight],
        ],
        [pane(2.15, 3.49, 2.55, 5.04), pane(5.23, 3.52, 1.31, 4.83)]
      )
    )
    onFacet(k, backRight, farRight, (w) =>
      wall(
        k,
        w,
        [
          [0, rearHeight],
          [w, rearHeight],
        ],
        [pane(1.94, 0.87, 2.1, 2.39)]
      )
    )
    onFacet(k, farRight, farLeft, (w) =>
      wall(
        k,
        w,
        [
          [0, rearHeight],
          [w, rearHeight],
        ],
        [pane(2.12, 0.18, 2.92, 2.46), pane(6.16, 0.88, 2.59, 2.32)]
      )
    )
    onFacet(k, farLeft, backLeft, (w) =>
      wall(
        k,
        w,
        [
          [0, rearHeight],
          [w, rearHeight],
        ],
        []
      )
    )
    function roof(a: Point, c: Point, d: Point, e: Point) {
      k.tri(a, c, d, flashing)
      k.tri(a, d, e, flashing)
    }
    roof(
      point(backLeft, rearHeight),
      point(backRight, rearHeight),
      point(farRight, rearHeight),
      point(farLeft, rearHeight)
    )
    const crest = [
      [0, leftHeight],
      [0.39 / 8.21, leftHeight],
      [3.49 / 8.21, 7.21],
      [1, rightHeight],
    ]
    for (const [i, [v, y]] of crest.slice(1).entries()) {
      const [u, h] = crest[i]
      roof(
        point(at(left, right, u), h),
        point(at(left, right, v), y),
        point(at(backLeft, backRight, v), y),
        point(at(backLeft, backRight, u), h)
      )
    }
    return true
  },
} satisfies BuildingDetail
