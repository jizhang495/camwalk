import { terrain, type Kit } from '../kit'
import {
  door,
  eavesBoard,
  lights,
  opening,
  pipe,
  ridge,
  sill,
  slope,
  wall,
  type Bands,
  type Opening,
  type Site,
} from './gwydirParts'
import { coat, soldiers, type Point } from './homeFinish'
import { voussoirs } from './homeFronts'
import { cut, soffit } from './places/plans/mertonNorth'

// Nos. 16 and 18 Merton Street. A blind arch above No. 16, a barrel
// dormer through the eaves and a smaller dormer set well back.
// https://www.geograph.org.uk/photo/6504484
// https://www.geograph.org.uk/photo/773763
export const cornerWidth = 11.62
const stock = coat('gault:#d9c398:#b79b78:.81'),
  red = coat('brick:#964735:#92573d:.51')
const redClay = '#8c432f',
  frame = '#492e25',
  iron = '#312926',
  lead = '#78838e'
const barrel = { x: 3.812, low: 5.913, spring: 7.036, radius: 1.079 }

function soldier(k: Kit, l: number, r: number, y: number) {
  const h = 0.218,
    z = 0.014
  soldiers(
    k,
    [
      [l, y, z],
      [r, y, z],
      [r, y + h, z],
      [l, y + h, z],
    ],
    red,
    h,
    l,
    r
  )
}

function casements(k: Kit, op: Opening, n: number) {
  lights(k, op, { parts: n, frame })
  sill(k, op, redClay, 0.063, 0.132, 0.04)
}

// Half-round timber infill, with the metal flashing carried back into
// the pitch. The second dormer has a flat top and lead cheeks.
function dormers(k: Kit, base: number) {
  const spring = base + barrel.spring,
    { x, radius } = barrel
  k.at(x, 0, 0.143, 0, () => {
    const lower = base + barrel.low
    const pane = opening(0, 2 * radius - 0.142, lower, spring, 0.226)
    casements(k, pane, 3)
    k.box(0, (spring + lower) / 2, -0.329, 2 * radius, spring - lower, 0.169, frame)
    for (const s of [-1, 1])
      k.box(s * (radius - 0.036), (spring + lower) / 2, -0.74, 0.077, spring - lower, 1.49, frame)
    const at = (i: number, z: number, r: number): Point => [
      r * Math.cos((Math.PI * i) / 12),
      spring + r * Math.sin((Math.PI * i) / 12),
      z,
    ]
    for (let i = 0; i < 12; i++) {
      const a = at(i, 0, radius),
        b = at(i + 1, 0, radius)
      const c = at(i + 1, -3.67, radius),
        d = at(i, -3.67, radius)
      k.tri([0, spring, -0.018], a, b, frame)
      k.tri(a, d, c, lead)
      k.tri(a, c, b, lead)
      const u = at(i, 0.022, radius + 0.064),
        v = at(i + 1, 0.022, radius + 0.064)
      k.tri(a, u, v, lead)
      k.tri(a, v, b, lead)
    }
  })
  k.at(8.245, 0, -0.49, 0, () => {
    const bottom = base + 7.223,
      top = base + 8.388
    k.box(0, (bottom + top) / 2, -1.46, 2.22, top - bottom, 2.61, lead)
    for (const s of [-1, 1]) k.box(s * 1.095, (bottom + top) / 2, -1.42, 0.06, top - bottom, 2.92, lead)
    k.box(0, top, -1.283, 2.332, 0.104, 2.96, '#96a0ac')
    lights(k, opening(0, 1.995, bottom + 0.048, top - 0.133, 0.12), { parts: 3, frame: '#414449' })
  })
}

function roof(k: Kit, s: Site, y: number, back: number) {
  const e = y + 7.09,
    peak = y + 9.678,
    w = cornerWidth
  const a: Point = [-0.14, e - 0.08, 0.14],
    b: Point = [w, e - 0.08, 0.14],
    c: Point = [w, e - 0.08, -back - 0.14],
    d: Point = [-0.14, e - 0.08, -back - 0.14]
  const p: Point = [4.486, peak, -4.426],
    q: Point = [w, peak, -4.426]
  const slate = coat('slate:#555359')
  for (const facet of [
    [a, b, q, p],
    [d, a, p],
    [c, d, p, q],
  ])
    slope(k, s, facet, slate, e)
  // Small rooflight on the otherwise blank Hardwick elevation.
  const angle = Math.atan2(peak - a[1], p[0] - a[0])
  const x = 1.821,
    h = a[1] + (x - a[0]) * Math.tan(angle)
  k.box(x, h + 0.055, -5.28, 1.043, 0.122, 0.901, lead, 0, 0, angle)
  k.box(x, h + 0.132, -5.28, 0.892, 0.046, 0.738, 'glass:#586777', 0, 0, angle)
  for (const end of [a, d, q]) ridge(k, p, end, '#554e49', 0.062)
  wall(k, s, [w, 0], [w, -back], {
    tops: [
      [0, e],
      [4.426, peak],
      [back, e],
    ],
    bands: [[12, stock]],
    base: y + 4.9,
  })
  const trim = { trim: '#503628', out: 0.14, drop: 0.08, gutter: iron }
  eavesBoard(k, [0, 0], [barrel.x - barrel.radius, 0], e, trim)
  eavesBoard(k, [barrel.x + barrel.radius, 0], [w, 0], e, trim)
  eavesBoard(k, [0, -back], [0, 0], e, trim)
  eavesBoard(k, [w, -back], [0, -back], e, trim)
  dormers(k, y)
}

export function corner(k: Kit, s: Site) {
  const w = cornerWidth,
    back = -s.ring[11][1]
  const y = s.grade(5, 0.14),
    under = y + soffit,
    eaves = y + 7.09
  const lower: Bands = [
    [y + 0.384, red],
    [y + 2.453, stock],
    [12, red],
  ]
  const upper: Bands = [
    [y + 4.736, stock],
    [y + 4.958, red],
    [y + 6.74, stock],
    [y + 6.936, red],
    [12, stock],
  ]
  const spans = [
    [4.09, 2.016],
    [6.966, 0.804],
    [9.318, 2.064],
  ]
  const bottom = spans.map(([x, width], i) =>
    opening(x - cut, width, y + (i === 1 ? 0.171 : i === 0 ? 1.381 : 1.274), y + 2.453, 0.17)
  )
  wall(k, s, [cut, 0], [w, 0], { tops: under, bands: lower, ops: bottom, phase: cut }, () => {
    for (const [i, o] of bottom.entries()) {
      if (i === 1) door(k, o, { frame, paint: '#683e31', kind: 'glazed', glass: 'glass:#596365', over: 0.245 })
      else casements(k, o, i ? 3 : 4)
    }
    const last = bottom[2]
    k.box(last.x, y + 0.747, 0.019, last.w, 0.727, 0.044, '#67686b')
    for (let n = 1; n <= 5; n++) k.box(last.x, y + 0.384 + n * 0.124, 0.047, last.w, 0.022, 0.019, '#4a4542')
    soldier(k, 0, w - cut, y + 2.453)
    soldier(k, 0, bottom[1].x - 0.407, y + 0.072)
    soldier(k, bottom[1].x + 0.407, w - cut, y + 0.072)
  })
  const high = spans.map(([x, width], i) => opening(x, i === 0 ? 1.792 : width, y + 3.613, y + 4.736, 0.163))
  const attic = opening(barrel.x, 2 * barrel.radius, y + barrel.low, y + barrel.spring, 0.09)
  wall(k, s, [0, 0], [w, 0], { base: under, tops: eaves, bands: upper, ops: [...high, attic] }, () => {
    for (const [i, o] of high.entries()) casements(k, o, i === 1 ? 1 : 3)
    voussoirs(k, high[2].x, y + 4.952, 0.917, 0.006, red, stock)
    pipe(k, 5.874, y + 0.011, eaves - 0.122, 0.111, '#73372d', 0.058)
    for (const h of [0.27, 2.36, 4.47, 6.74]) k.box(5.874, y + h, 0.113, 0.148, 0.044, 0.149, iron)
    soldier(k, 0, w, y + 4.736)
    soldier(k, 0, cut, under)
  })

  // Leave the ground beneath the corner navigable. At first floor
  // height both red bands turn the corner over an almost black soffit.
  wall(k, s, [0, -back], [0, -cut], { bands: lower, tops: under })
  wall(k, s, [0, -back], [0, 0], { bands: upper, tops: eaves, base: under }, (d) =>
    soldier(k, d - cut, d, under)
  )
  const gate = opening(cut / Math.SQRT2, 1.136, y + 0.156, y + 2.453, 0.221)
  wall(k, s, [0, -cut], [cut, 0], { tops: under, bands: lower, ops: [gate] }, () => {
    door(k, gate, { paint: '#553729', frame, over: 0.266, kind: 'glazed', glass: 'glass:#475565' })
  })
  k.tri([0, under, 0], [0, under, -cut], [cut, under, 0], '#261f20')
  terrain(k, () =>
    k.convexGround(
      [
        [0, 0],
        [cut, 0],
        [0, -cut],
      ],
      0.017,
      'asphalt:#7a756c'
    )
  )
  const rear = [2.83, 7.6].map((x) => opening(x, 1.617, y + 3.7, y + 5.064))
  wall(k, s, [w, -back], [0, -back], { bands: [[12, stock]], tops: eaves, ops: rear }, () => {
    for (const o of rear) casements(k, o, 3)
  })
  roof(k, s, y, back)
}
