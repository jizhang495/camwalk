import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { downpipe, plane, side, soldiers, type Item } from '../regional/catharineParts'
import { archedWall, ridged } from '../regional/clareCourtParts'
import { saintsBay, saintsPorch, saintsSteps } from '../regional/clareCourtPlan'
import { cased } from '../regional/clareWhiteHouses'
import { door } from '../regional/clareDoor'
import { lights, onFront, stack, verge, wall, type Bands, type Site } from '../regional/gwydirParts'
import { coat, type Point } from '../regional/homeFinish'
import type { BuildingDetail } from './types'

// 9 and 11 Chesterton Lane, St Giles and St Andrew's, a tall pair of villas of about 1890.
// They have been rooms of Clare College for many years.
// Seen: from the lane on 31 March 2000, http://www.cambridge2000.com/cambridge2000/html/0003/P3310389.html ,
// and again in the Cambridge Historic Core Appraisal 2016,
// https://www.greatercambridgeplanning.org/media/1488/historic-core-appraisal-2016-chesterton-lane.pdf , page 2.
// Measured: ridges and stacks in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the north-east half, drawn as the mirror image of the other one, and the back.
const brick = coat('brick:#8f5f49'),
  gauged = coat('brick:#a8705a'),
  tiles = coat('plain:#5f584f'),
  roughcast = coat('dash:#c3b796'),
  slatey = coat('render:#6b6655'),
  navy = '#1f2532',
  stone = '#b9ae99'
const bands: Bands = [[99, brick]]

/** White sashes in a dark casing under a head of bright gauged brick. */
const window = (at: number, w: number, low: number, top: number, panes = 3): Item => {
  const item = cased(at, w, low, top, { panes, rows: 2, casing: navy })
  return {
    ...item,
    paint: (k, o, own) => {
      item.paint(k, o, own)
      soldiers(k, o.x - o.w / 2 - 0.12, o.x + o.w / 2 + 0.12, o.top, gauged, { high: 0.27 })
      k.box(o.x, o.low - 0.1, 0.03, o.w + 0.24, 0.11, 0.2, stone)
    },
  }
}

function bay(k: Kit, s: Site, x: number, y: number) {
  const { w, d, cant } = saintsBay,
    ring: Vec2[] = [
      [x - w / 2, 0],
      [x - w / 2 + cant, d],
      [x + w / 2 - cant, d],
      [x + w / 2, 0],
    ]
  for (let i = 0; i < 3; i++) {
    const [a, b] = [ring[i], ring[i + 1]],
      n = Math.hypot(b[0] - a[0], b[1] - a[1]),
      wide = i === 1 ? 1.08 : 0.56
    side(k, s, a, b, {
      tops: y + 8.55,
      bands,
      items: [
        [y + 0.35, y + 1.6],
        [y + 2.95, y + 5.0],
        [y + 6.2, y + 7.95],
      ].map(([low, top]) => window(n / 2, wide, low, top, i === 1 ? 3 : 1)),
    }, () => {
      for (const v of [2.55, 5.5, 6.02]) k.box(n / 2, y + v, 0.03, n + 0.06, 0.1, 0.16, stone)
    }) // prettier-ignore
  }
}

/** Raised hexagons in the roughcast of the big gable. */
function honeycomb(k: Kit, half: number, low: number, high: number, clear: [number, number, number, number][]) {
  const [w, h] = [0.62, 0.7],
    tint = '#d6cba9'
  for (let r = 0; low + r * h * 0.75 < high; r++) {
    const y = low + 0.4 + r * h * 0.75
    const reach = (half * (high - y)) / (high - low) - 0.35
    for (let i = -10; i <= 10; i++) {
      const x = i * w + (r % 2 ? w / 2 : 0)
      if (Math.abs(x) > reach) continue
      if (clear.some(([l, rr, a, b]) => x > l && x < rr && y > a && y < b)) continue
      k.box(x - w / 2, y, 0.01, 0.05, h * 0.46, 0.04, tint)
      k.box(x - w / 4, y + h * 0.375, 0.01, 0.05, w * 0.58, 0.04, tint, 0, 0, -1.07)
      k.box(x + w / 4, y + h * 0.375, 0.01, 0.05, w * 0.58, 0.04, tint, 0, 0, 1.07)
    }
  }
}

function paint(k: Kit, s: Site) {
  const { ring: p, width: w } = s
  const y = s.grade(w / 2, 1) + 0.05,
    eaves = y + 11.1,
    crest = y + 15.1,
    rear = -12.4,
    mid = -7.3,
    left = p[13][0] + 0.35,
    right = p[5][0] - 0.05
  const floors = [y + 3.0, y + 6.2, y + 9.15],
    column = (x: number, wide = 1.05): Item[] =>
      floors.map((v, i) => window(x, wide, v, v + [2.0, 1.75, 1.45][i]))
  // The long range behind, three storeys high.
  const [near, nearR] = [-2.15, -2.74]
  side(k, s, [p[0][0], near], [2.6, near], { tops: eaves, bands, items: [...column(0.85), ...floors.slice(1).map((v, i) => window(2.75, 1.05, v, v + [1.75, 1.45][i]))] }) // prettier-ignore
  side(k, s, [w - 2.6, nearR], p[5], { tops: eaves, bands, items: [...column(5.65), ...floors.slice(1).map((v, i) => window(3.75, 1.05, v, v + [1.75, 1.45][i]))] }) // prettier-ignore
  const gable = (a: Vec2, b: Vec2, front: number, back: number, flip: boolean, rise = 0) => {
    const n = Math.hypot(b[0] - a[0], b[1] - a[1]),
      at = (d: number) => (flip ? d : n - d)
    side(k, s, a, b, {
      tops: eaves,
      bands,
      items: [...column(at(1.35), 0.95), ...column(at(3.9), 0.95), ...column(at(7.3), 0.95), window(at(3.9), 0.95, y + 0.3, y + 1.5)],
    }) // prettier-ignore
    const line: Vec2[] = [
      [0, eaves],
      [Math.abs((flip ? front : back) - mid), crest],
      [n, eaves + rise],
    ]
    // The gable hangs over a dark moulding.
    const out = 0.18,
      sign = flip ? 1 : -1
    side(k, s, [a[0] + sign * out, a[1]], [b[0] + sign * out, b[1]], {
      tops: line,
      bands: [[99, slatey]],
      base: eaves - 0.02,
      items: [cased(line[1][0], 0.8, y + 12.2, y + 13.7, { panes: 1, rows: 1, casing: '#e4e1d8' })],
    }, () => verge(k, [[-0.4, eaves - 0.12], [line[1][0], crest + 0.16], [n + 0.4 * (rise ? 0 : 1), eaves + rise - 0.12]], 0.16, navy, 0.34, 0.14)) // prettier-ignore
    k.at(a[0], 0, a[1], (sign * Math.PI) / 2, () => {
      k.box(n / 2, eaves - 0.05, 0.12, n + 0.3, 0.26, 0.26, navy)
      k.box(n / 2, eaves - 0.24, 0.06, n + 0.2, 0.14, 0.14, navy)
    })
  }
  gable([left - 0.3, rear], p[0], near, rear, false)
  // A path cuts off the north corner, so the roof ends higher up there.
  const cut = p[6][1],
    nick = p[10][0],
    rise = ((crest - eaves) * (cut - rear)) / (mid - rear)
  gable(p[5], [right, cut], nearR, cut, true, rise)
  side(k, s, [right, cut], [nick, cut], { tops: eaves + rise, bands, items: column(1.5) })
  side(k, s, [nick, cut], [nick, rear], { tops: [[0, eaves + rise], [cut - rear, eaves]], bands }) // prettier-ignore
  side(k, s, [nick, rear], [left - 0.3, rear], {
    tops: eaves,
    bands,
    items: [1.4, 4.4, 7.6, 10.8, 13.4].flatMap((x) => column(x)),
  })
  const roof = { paint: tiles, trim: navy, gutter: navy, cap: '#5c4a42' }
  ridged(k, s, { ...roof, from: left - 0.3, to: nick, near: near - 0.1, far: rear, at: mid, eaves, ridge: crest, over: [0.36, 0], out: 0.42 }) // prettier-ignore
  ridged(k, s, { ...roof, from: nick, to: right, near: near - 0.1, far: cut, at: mid, eaves: [eaves, eaves + rise], ridge: crest, over: [0, 0.36], out: 0.42 }) // prettier-ignore

  // The front block under one wide gable.
  const top = y + 8.6,
    out = 0.78,
    half = w / 2 + 0.35,
    c = w / 2,
    peak = y + 15.3
  side(k, s, p[2], p[3], { tops: top, bands })
  side(k, s, [0, near], [0, 0], { tops: top, bands, items: [window(1.1, 0.7, y + 6.3, y + 7.9, 2)] })
  side(k, s, [w, 0], [w, nearR], { tops: top, bands, items: [window(1.5, 0.7, y + 6.3, y + 7.9, 2)] })
  for (const x of saintsBay.at) bay(k, s, x, y)
  k.box(c, top + 0.0, out / 2 - 0.1, 2 * half, 0.12, out + 0.3, '#3a3d45')
  k.box(c, top + 0.14, out, 2 * half + 0.2, 0.34, 0.24, navy)
  k.box(c, top - 0.02, out - 0.08, 2 * half, 0.16, 0.2, navy)
  for (const x of [-0.2, w + 0.2]) k.box(x, top, (near + out) / 2, 0.42, 0.14, out - near, navy)
  const big: [number, number][] = [
    [c - 1.15, 1.12],
    [c + 1.15, 1.12],
  ]
  side(k, s, [c - half, out], [c + half, out], {
    tops: [
      [0, top + 0.2],
      [half, peak],
      [2 * half, top + 0.2],
    ],
    bands: [[99, roughcast]],
    base: top + 0.18,
    items: [
      ...big.map(([x, wide]) => cased(x - c + half, wide, y + 9.75, y + 11.55, { panes: 3, rows: 2, casing: navy })),
      ...[-0.36, 0.36].map((d) => cased(half + d, 0.62, y + 12.5, y + 13.5, { panes: 2, rows: 2, casing: navy })),
    ],
  }) // prettier-ignore
  k.at(c, 0, out, 0, () => {
    honeycomb(k, half, top + 0.2, peak, [
      [-2.05, 2.05, y + 9.3, y + 12.0],
      [-0.95, 0.95, y + 12.1, y + 14.0],
    ])
    verge(k, [[-half - 0.32, top + 0.0], [0, peak + 0.22], [half + 0.32, top + 0.0]], 0.14, navy, 0.36, 0.16) // prettier-ignore
    verge(k, [[-half + 0.1, top + 0.02], [0, peak - 0.16], [half - 0.1, top + 0.02]], 0.05, '#e4e1d8', 0.12, 0.08) // prettier-ignore
  })
  ridged(k, s, { ...roof, turn: true, from: mid, to: out, near: c + half, far: c - half, eaves: top + 0.2, ridge: peak, over: [0, 0.2], out: 0.32 }) // prettier-ignore

  // Porches in the corners, with a round arch and a brick cornice, over a flight of steps.
  for (const [i, { l, r, back, front }] of saintsPorch.entries()) {
    const floor = y + 1.55,
      high = y + 5.35,
      m = (l + r) / 2
    archedWall(k, s, [l, front], [r, front], { from: 0.62, to: r - l - 0.62, low: floor, spring: y + 3.75, crown: y + 4.42, deep: 0.36, tops: high, bands, ring: '#93604b' }) // prettier-ignore
    const [a, b]: [Vec2, Vec2] = i ? [[r, front], [r, back]] : [[l, back], [l, front]] // prettier-ignore
    wall(k, s, a, b, { tops: high, bands })
    for (const [v, o] of [
      [high - 0.32, 0.06],
      [high - 0.14, 0.13],
      [high + 0.05, 0.2],
    ])
      k.box(m, v, (front + back) / 2 + o / 2, r - l + 2 * o, 0.17, front - back + o, gauged.tint)
    k.box(m, high + 0.15, (front + back) / 2, r - l + 0.2, 0.06, front - back + 0.1, '#8d949a')
    k.box(m, floor - 0.1, (front + back) / 2, r - l - 0.1, 0.2, front - back - 0.05, '#a79f8f')
    const o = { x: m + (i ? -0.1 : 0.1), w: 1.05, low: floor, top: floor + 2.6, deep: -0.06, round: false }
    k.at(0, 0, back, 0, () => door(k, o, { paint: '#26304a', frame: '#e4e1d8', over: 0.42, step: false }))
    const g = s.grade(m, front + saintsSteps.out),
      n = Math.max(5, Math.round((floor - g) / 0.17))
    for (let j = 0; j < n; j++) {
      const v = g + ((j + 1) * (floor - g)) / n,
        z = front + saintsSteps.out - (j * saintsSteps.out) / n
      k.box(m, (v + g - 0.3) / 2, (z + front) / 2, saintsSteps.w, v - g + 0.3, z - front, '#aaa395')
    }
    for (const t of [-1, 1]) {
      const x = m + t * (saintsSteps.w / 2 - 0.05)
      k.rod(x, g + 0.95, front + saintsSteps.out - 0.1, x, floor + 0.9, front + 0.05, 0.022, '#1d2022', 6)
      k.box(x, g + 0.45, front + saintsSteps.out - 0.1, 0.035, 1.0, 0.035, '#1d2022')
    }
  }
  // Dormer with a flat top beside the big gable, on both halves.
  for (const x of [-1.1, w + 1.1])
    k.at(x, 0, near - 1.1, 0, () => {
      k.box(0, y + 12.35, -1.4, 2.7, 1.25, 2.8, '#2a3140')
      lights(k, { x: 0, w: 2.4, low: y + 11.85, top: y + 12.8, deep: -0.02 }, { parts: 3, frame: '#dfe2e4' })
      k.box(0, y + 13.02, -1.35, 2.95, 0.12, 3.1, '#555c66')
    })
  // The great stack with an arcaded panel, and two smaller ones.
  stack(k, { x: 5.0, z: -9.4, wide: 1.9, long: 1.1, low: y + 12.6, top: y + 18.2, pots: 0, brick })
  for (const v of [16.1, 17.5]) k.box(5.0, y + v, -9.4, 2.06, 0.16, 1.26, gauged.tint)
  for (const t of [-0.55, 0, 0.55]) k.box(5.0 + t, y + 16.8, -9.4, 0.34, 0.95, 1.16, '#7a4636')
  for (const [a, b] of [[-0.65, -0.3], [0, -0.3], [0.65, -0.3], [-0.65, 0.3], [0, 0.3], [0.65, 0.3]]) // prettier-ignore
    k.cyl(5.0 + a, y + 18.45, -9.4 + b, 0.13, 0.16, 0.5, '#a5553c', 8)
  for (const x of [-2.4, w + 2.2])
    stack(k, { x, z: -8.6, wide: 0.6, long: 1.2, low: y + 13, top: y + 16.1, pots: 3, brick })
  downpipe(k, p[0][0] + 2.55, y + 1, eaves - 0.3, near + 0.09, navy, 0.05)

  // Low outhouses behind both ends.
  for (const [a, b, c1, d] of [
    [[p[13][0], rear], p[13], p[12], [p[12][0], rear]],
    [[p[9][0], rear], p[9], p[8], [p[8][0], rear + 1.5]],
  ] as Vec2[][]) {
    const g = s.grade(b[0] + 1, b[1] - 0.6),
      h = g + 2.3
    wall(k, s, b, a, { tops: h, bands })
    wall(k, s, c1, b, { tops: h, bands })
    wall(k, s, d, c1, { tops: h, bands })
    const lid = [a, b, c1, d].map(([x, z]): Point => [x, h, z])
    plane(k, s, coat('felt:#565a5c'), h, ...lid)
    k.box((b[0] + c1[0]) / 2, h + 0.03, b[1], Math.abs(c1[0] - b[0]) + 0.16, 0.1, 0.16, '#d9d6cc')
  }
  wall(k, s, p[6], p[7], { tops: y + 2.4, bands })
}

export default {
  id: 'w137995630',
  name: "St Giles and St Andrew's",
  partOf: 'w137995633',
  aliases: ['9 Chesterton Lane', '11 Chesterton Lane'],
  view: [-97.5, -842.2, -90.8, -856.4, 5.6],
  wall: brick.tint,
  roof: tiles.tint,
  mass: (k: Kit, b: Feature) => {
    if (b.points.length !== 14) return false
    onFront(k, b, 2, (s) => paint(k, s))
    return true
  },
} satisfies BuildingDetail
