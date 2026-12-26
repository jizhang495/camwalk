import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { rigid, terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { yawOf } from '../roadPlan'
import { broadTree } from './castleEndTrees'
import { raisedFootway } from './footways'
import {
  adcAt,
  adcYaw,
  bin,
  bollards,
  eastLamp,
  eastWall,
  lampAt,
  meetingAt,
  meetingYaw,
  planters,
  roomAt,
  roomYaw,
  signals,
  signAt,
  stands,
  verge,
  yardGate,
} from './parkStreetPlan'
import { roadSection } from './roadSection'
import { lightBicycle } from './stEdmundsCycles'
import { wallFaces } from './laneMasonry'

// Pavement, furniture and boundary walls at the south end of Park Street,
// drawn with the building behind them. The mapped street leaves 7 to 9 m
// between its drawn pavement and these fronts, where the photographs show
// flags from wall to kerb. The slab courses follow the street.
type P = [number, number, number]
const flags = 'flags:#cfc8bb',
  york = 'pavement:#cbc5b9',
  blocks = 'pavers:#a59d92',
  iron = 'metal:#292829',
  black = 'enamel:#1b1d1f',
  steel = 'metal:#8f9698'
const way = region.roads.find((f) => f.id === 'w3992990')!
const last = way.points.length - 2
const axis = (() => {
  const [[x, z], [u, v]] = way.points.slice(-2)
  const d = Math.hypot(u - x, v - z)
  return [(u - x) / d, (v - z) / d]
})()

const gap = (p: Vec2, q: Vec2) => Math.hypot(p[0] - q[0], p[1] - q[1])
/** Back edge of the drawn pavement from north to south. Side 1 is the west of the street. */
export function pavementBack(side: 1 | -1): Vec2[] {
  const bands: [Vec2, Vec2][] = []
  for (let i = last - 1; i <= last; i++)
    raisedFootway(way, i, side, roadSection(way, i), undefined, (a, b, c) => {
      const back: [Vec2, Vec2] = [
        [b[0], b[2]],
        [c[0], c[2]],
      ]
      // At the corner the kerbstone and the flags come separately. Keep the flags.
      if (bands.length && gap(bands.at(-1)![0], [a[0], a[2]]) < 0.01) bands.pop()
      bands.push(back)
    })
  return bands.flat().filter((p, i, all) => !i || gap(p, all[i - 1]) > 0.02)
}

/** A level or gently sloping face over any outline, seen from above. Courses follow the street. */
export function level(k: Kit, outline: Vec2[], y: number | ((i: number) => number), finish: string) {
  const at = typeof y === 'number' ? () => y : y
  const uv = ([x, z]: Vec2): Vec2 => [
    (x - 170) * axis[0] + (z + 520) * axis[1],
    (x - 170) * axis[1] - (z + 520) * axis[0],
  ]
  for (const face of ShapeUtils.triangulateShape(
    outline.map((p) => new Vector2(...p)),
    []
  )) {
    const [a, b, c] = face.map((i) => outline[i])
    const down = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) > 0
    const order = down ? [face[0], face[2], face[1]] : face
    const [p, q, r] = order.map((i): P => [outline[i][0], at(i), outline[i][1]])
    k.tri(
      p,
      q,
      r,
      finish,
      order.map((i) => uv(outline[i]))
    )
  }
}
/** The same face draped over the ground. The height is above it. */
export function slabs(k: Kit, outline: Vec2[], y: number | ((i: number) => number), finish = flags) {
  terrain(k, () => level(k, outline, y, finish))
}

// A short fall from the back of the drawn pavement down to the forecourt.
const fall = 0.7,
  brow = 0.057,
  bed = -0.003
/** Points on the pavement edge between two stations of its length, and the same line moved towards the wall. */
function margin(line: Vec2[], from: number, to: number, side: 1 | -1) {
  const lap: Vec2[] = [],
    foot: Vec2[] = []
  let run = 0
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]],
      d = Math.hypot(b[0] - a[0], b[1] - a[1])
    const nx = (-side * (b[1] - a[1])) / d,
      nz = (side * (b[0] - a[0])) / d
    for (const s of [Math.max(from, run), Math.min(to, run + d)]) {
      if (s < run - 1e-6 || s > run + d + 1e-6 || from > run + d || to < run) continue
      const t = (s - run) / d,
        p: Vec2 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
      lap.push([p[0] - nx * 0.09, p[1] - nz * 0.09])
      foot.push([p[0] + nx * fall, p[1] + nz * fall])
    }
    run += d
  }
  return { lap, foot }
}
function edge(k: Kit, { lap, foot }: ReturnType<typeof margin>, finish = flags) {
  for (let i = 1; i < lap.length; i++)
    slabs(k, [lap[i - 1], lap[i], foot[i], foot[i - 1]], (j) => (j < 2 ? brow : bed), finish)
}
const station = (line: Vec2[], [x, z]: Vec2) => {
  let run = 0,
    best = Infinity,
    found = 0
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]],
      d = Math.hypot(b[0] - a[0], b[1] - a[1])
    const t = Math.max(0, Math.min(d, ((x - a[0]) * (b[0] - a[0]) + (z - a[1]) * (b[1] - a[1])) / d))
    const off = gap([a[0] + ((b[0] - a[0]) * t) / d, a[1] + ((b[1] - a[1]) * t) / d], [x, z])
    if (off < best) {
      best = off
      found = run + t
    }
    run += d
  }
  return found
}
/** Both forecourts part at this line, square to the corner between the two fronts. */
const parting: [Vec2, Vec2] = [[178.44, -498.7], adcAt(-1.6, 12)]

/** Flags in front of the Meeting House, from the corner of Jesus Lane to the theatre. */
export function meetingForecourt(k: Kit) {
  const line = pavementBack(1),
    // The last stretch turns into Jesus Lane, whose own flags pass the corner.
    corner = line.at(-1)!
  const from = station(line, parting[1]),
    street = line.slice(0, -1),
    to = station(line, street.at(-1)!)
  const m = margin(street, from, to, 1)
  edge(k, m)
  const join = m.foot.at(-1)!,
    lane: Vec2[] = [
      [corner[0] + 0.08, corner[1] + 0.1],
      [189.07, -481.78],
      [186.55, -479.66],
    ]
  slabs(k, [m.lap.at(-1)!, lane[0], join], (i) => (i ? bed : brow))
  // Small blocks lie under the cycle stands, larger flags everywhere else.
  const strip = [
    [0, 0.06],
    [0, 2.75],
    [12.72, 2.75],
    [12.72, 0.06],
  ].map(([u, v]) => roomAt(u, v))
  slabs(k, strip, bed, blocks)
  slabs(
    k,
    [parting[0], ...m.foot, ...lane, [183.55, -484.12], ...strip].filter(
      (p, i, all) => !i || gap(p as Vec2, all[i - 1] as Vec2) > 1e-3
    ) as Vec2[],
    bed
  )
}

/** Flags in front of the theatre, up to the verge north of its yard gate. */
export function theatreForecourt(k: Kit) {
  const line = pavementBack(1)
  const from = station(line, [176.97, -517]),
    to = station(line, parting[1])
  const m = margin(line, from, to, 1)
  edge(k, m)
  slabs(
    k,
    [
      ...m.foot,
      parting[0],
      adcAt(0.05, -0.04),
      adcAt(10.95, -0.04),
      adcAt(15.18, -0.72),
      adcAt(yardGate.from, yardGate.out),
      adcAt(yardGate.to + yardGate.pier + 0.1, yardGate.out),
    ],
    bed
  )
}

function bicycle(k: Kit, seed: number) {
  k.at(0, 0, 0.09, 0, () => lightBicycle(k, seed))
}

/** Stands, planters, posts, signals and the lamp in front of the Meeting House. */
export function meetingFurniture(k: Kit) {
  terrain(k, () => {
    for (let i = 0; i < stands.count; i++) {
      const [x, z] = roomAt(stands.from + i * stands.gap, stands.out)
      k.at(x, 0, z, roomYaw + stands.turn, () => {
        for (const s of [-1, 1]) k.rod(s * 0.36, -0.1, 0, s * 0.36, 0.7, 0, 0.025, iron, 6)
        k.rod(-0.36, 0.7, 0, -0.29, 0.77, 0, 0.025, iron, 6)
        k.rod(0.36, 0.7, 0, 0.29, 0.77, 0, 0.025, iron, 6)
        k.rod(-0.29, 0.77, 0, 0.29, 0.77, 0, 0.025, iron, 6)
        // The row was nearly full on 7 July 2026. One stand is left empty.
        if (i !== 5) bicycle(k, 3 * i + 1)
        if (i !== 2 && i !== 5) k.at(0.12, 0, -0.09, Math.PI, () => lightBicycle(k, i + 4))
      })
    }
    const { u, out, w, h } = planters
    const board = (y: number) => ['#77654e', '#84705a', '#6f5e49'][Math.round(y * 9) % 3]
    for (const v of out) {
      const [x, z] = meetingAt(u, v)
      k.at(x, 0, z, meetingYaw, () => {
        for (let j = 0; j < 4; j++)
          k.box(0, 0.09 + (j * (h - 0.06)) / 4, 0, w, (h - 0.06) / 4 - 0.012, w, 'matte:' + board(j + v))
        k.box(0, h / 2 - 0.02, 0, w - 0.03, h - 0.02, w - 0.03, '#2f2923')
        for (const s of [-1, 1]) {
          k.box(0, h, s * (w / 2 - 0.07), w + 0.04, 0.05, 0.16, 'matte:#8a765e')
          k.box(s * (w / 2 - 0.07), h, 0, 0.16, 0.05, w - 0.28, 'matte:#8a765e')
        }
      })
    }
    const [x, z] = meetingAt(u, (out[0] + out[1]) / 2)
    k.at(x, 0, z, meetingYaw, () => {
      for (const s of [-1, 0, 1]) k.box(s * 0.155, 0.43, 0, 0.14, 0.055, out[1] - out[0] - w, 'matte:#8f7b62')
      for (const s of [-1, 1]) k.box(0, 0.2, s * 0.55, 0.4, 0.42, 0.08, 'matte:#6f5e49')
    })
    for (const [x, z] of bollards) {
      k.cyl(x, 0.45, z, 0.066, 0.078, 1, black, 10)
      k.cyl(x, 0.97, z, 0.05, 0.075, 0.05, black, 10)
      k.cyl(x, 0.84, z, 0.079, 0.079, 0.04, 'metal:#a7a397', 10)
    }
    k.at(...([bin.at[0], 0, bin.at[1]] as P), bin.yaw, () => {
      k.box(0, 0.5, 0, 0.46, 1.02, 0.42, 'enamel:#222426')
      k.box(0, 1.04, 0, 0.5, 0.08, 0.46, 'enamel:#17191a')
      k.box(0, 0.83, 0.215, 0.32, 0.14, 0.01, '#0d0e0f')
    })
  })
  for (const [i, v] of planters.out.entries()) {
    const [x, z] = meetingAt(planters.u, v)
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, planters.h - 0.12, z], 1.3, 0.72 + 0.12 * i, foliage('#66843f'), { seed: i })
    )
  }
  lamp(k, lampAt, roomYaw)
  trafficSign(k)
  for (const { at, yaw } of signals)
    rigid(k, k.ground(...at), () => k.at(at[0], 0.04, at[1], yaw, () => signal(k)))
}

/** Tall grey column with a flat lantern over the pavement. The arm reaches along local +Z. */
export function lamp(k: Kit, [x, z]: Vec2, yaw: number) {
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      k.cyl(0, 0.7, 0, 0.085, 0.095, 1.7, steel, 12)
      k.cyl(0, 5, 0, 0.05, 0.075, 7, steel, 12)
      k.box(0, 8.52, 0.2, 0.07, 0.06, 0.5, steel, -0.1)
      k.box(0, 8.57, 0.62, 0.24, 0.08, 0.6, steel, -0.1)
      k.box(0, 8.52, 0.62, 0.18, 0.02, 0.48, '#e8e4d2', -0.1)
    })
  )
}

// Blue no through road sign on two black posts, as it stood in 2017 and 2018.
// The notes below it are left blank. In 2026 only its back was photographed.
// https://www.geograph.org.uk/photo/5315428 (17 March 2017)
// https://www.geograph.org.uk/photo/6011826 (9 December 2018)
function trafficSign(k: Kit) {
  const { at, yaw, w } = signAt
  rigid(k, k.ground(...at), () =>
    k.at(at[0], 0, at[1], yaw, () => {
      for (const s of [-1, 1]) k.cyl(s * (w / 2 - 0.08), 1.5, 0, 0.038, 0.038, 3.1, black, 10)
      k.box(0, 2.42, 0.05, w, 1.24, 0.03, 'enamel:#25282b')
      k.box(0, 2.42, 0.068, w - 0.03, 1.21, 0.008, '#e6e6df')
      k.box(-0.13, 2.69, 0.075, 0.5, 0.56, 0.008, '#1f55a0')
      k.box(-0.13, 2.62, 0.082, 0.1, 0.4, 0.008, '#f1f1ec')
      k.box(-0.13, 2.84, 0.083, 0.34, 0.12, 0.008, '#c5242b')
      for (const [y, l] of [
        [2.24, 0.62],
        [2.12, 0.5],
        [1.96, 0.56],
      ])
        k.box(0.02, y, 0.075, l, 0.05, 0.004, '#55585b')
    })
  )
}

/** Three lights in a black case with a hood over each, showing red along local +Z. */
export function signal(k: Kit, post = iron) {
  const casing = '#191d1d'
  k.cyl(0, 1.7, 0, 0.057, 0.057, 3.4, post, 10)
  k.cyl(0, 0.08, 0, 0.083, 0.083, 0.24, post, 10)
  k.box(0, 2.75, 0.076, 0.46, 1.16, 0.05, casing)
  k.box(0, 2.75, 0.145, 0.36, 1.06, 0.13, casing)
  for (const [i, tint] of ['#ee5447', '#54422a', '#21403a'].entries()) {
    const y = 3.085 - i * 0.335
    k.cyl(0, y, 0.222, 0.12, 0.12, 0.04, casing, 12, Math.PI / 2)
    k.cyl(0, y, 0.245, 0.1, 0.1, 0.012, tint, 12, Math.PI / 2)
    k.box(0, y + 0.12, 0.3, 0.26, 0.018, 0.19, casing, 0.12)
    for (const s of [-1, 1]) k.box(s * 0.124, y + 0.05, 0.295, 0.014, 0.135, 0.17, casing, 0.12)
  }
  k.box(0, 1.15, 0.09, 0.16, 0.34, 0.12, '#d8a333')
  k.box(0, 1.15, 0.152, 0.12, 0.29, 0.012, casing)
}

/** Boarded yard gate, its brick pier and the tree on the verge beyond. */
export function theatreYard(k: Kit) {
  const { from, to, out, h, pier, high } = yardGate,
    w = to - from
  const [x, z] = adcAt((from + to) / 2, out)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, adcYaw, () => {
      k.box(0, h / 2 + 0.03, 0, w, h - 0.12, 0.05, 'matte:#1f2122')
      const n = Math.round(w / 0.13)
      for (let i = 1; i < n; i++)
        for (const s of [-1, 1]) k.box((i / n - 0.5) * w, h / 2, s * 0.028, 0.016, h - 0.16, 0.008, '#0f1011')
      for (const s of [-1, 1]) k.box(s * (w / 2 - 0.03), h / 2, 0, 0.09, h + 0.35, 0.1, black)
      k.box(0, h + 0.02, 0, w, 0.07, 0.09, black)
      k.box(0, h + 0.15, 0.03, w - 0.06, 0.22, 0.03, '#b9bdbb')
      k.sign(0, h + 0.15, 0.048, w - 0.1, 0.19, 'ADC THEATRE   NO PARKING', '#cfd2cd', '#23282b', 0, {
        font: 'Arial,sans-serif',
        weight: 600,
        height: 0.62,
        border: false,
      })
      const u = w / 2 + pier / 2 + 0.03
      k.box(u, high / 2 - 0.15, 0, pier, high + 0.3, pier, 'stock:#dcc6a4')
      k.box(u, high + 0.03, 0, pier + 0.06, 0.08, pier + 0.06, 'stock:#c4b08f')
    })
  )
  for (const [i, [u, v, s]] of [
    [19.1, -0.9, 0.95],
    [20.2, -1.6, 1.15],
    [21.1, -0.4, 0.8],
    [22.4, -1.2, 1],
  ].entries()) {
    const [x, z] = adcAt(u, v)
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, -0.03, z], 1.7 * s, 0.8 * s, foliage('#4f6f3c'), { seed: i + 2 })
    )
  }
  broadTree(k, {
    ...verge,
    h: 13,
    clear: 3.3,
    r: 5.4,
    tints: ['#7f9c5c', '#6f8c4f', '#90ab68', '#5f7c46'],
    bark: '#6b5f51',
    limbs: 18,
    sprays: 78,
    size: 0.98,
    lean: [0.5, 0.3],
    stems: 3,
  })
}

const gault = 'stock:#b4b8ae',
  capping = 'stock:#8f938c'
/** Tall garden wall, railed gate and yard on the east side of the street. */
export function eastBoundary(k: Kit) {
  const { north, south, hinge, end, house, back, h, d, gate, pier } = eastWall
  let run = 0
  const wall = (a: Vec2, b: Vec2) => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]),
      n = Math.max(1, Math.round(l / 3))
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n
      terrain(k, () =>
        k.at(a[0] + (b[0] - a[0]) * t, 0, a[1] + (b[1] - a[1]) * t, yawOf(a, b), () => {
          k.box(0, h / 2 - 0.16, 0, l / n, h + 0.24, d - 0.012, gault)
          wallFaces(k, l / n, -0.3, h - 0.04, d, gault, run)
          k.box(0, h - 0.02, 0, l / n + 0.01, 0.11, d + 0.02, capping)
        })
      )
      run += l / n
    }
  }
  // Seen from the street the bricks run from left to right, north to south.
  wall(south, north)
  wall(end, hinge)
  wall(house, end)
  wall(north, back)
  const yaw = yawOf(hinge, south)
  for (const [x, z] of [south, hinge])
    terrain(k, () =>
      k.at(x, 0, z, yaw, () => {
        k.box(0, h / 2 - 0.1, 0, pier, h + 0.4, pier, gault)
        k.box(0, h + 0.13, 0, pier + 0.05, 0.08, pier + 0.05, capping)
      })
    )
  const wide = Math.hypot(hinge[0] - south[0], hinge[1] - south[1]) - pier
  const [gx, gz] = [(south[0] + hinge[0]) / 2, (south[1] + hinge[1]) / 2]
  rigid(k, k.ground(gx, gz), () =>
    k.at(gx, 0, gz, yaw, () => {
      for (const s of [-1, 1])
        k.at((s * wide) / 4, 0, 0, 0, () => {
          const w = wide / 2 - 0.03
          for (const y of [0.18, gate - 0.14]) k.box(0, y, 0, w, 0.06, 0.045, iron)
          for (const x of [-1, 1]) k.box((x * (w - 0.06)) / 2, gate / 2 + 0.04, 0, 0.06, gate, 0.06, iron)
          const n = Math.round(w / 0.125)
          for (let i = 1; i < n; i++)
            k.box((i / n - 0.5) * w, gate / 2 + 0.02, 0, 0.022, gate - 0.1, 0.022, iron)
        })
    })
  )
  // Flags between the drawn pavement and the foot of the wall, then the yard.
  const line = pavementBack(-1)
  const m = margin(line, station(line, north), station(line, house), -1)
  edge(k, m, york)
  slabs(k, [...m.foot, house, end, hinge, south, north], bed, york)
  lamp(k, eastLamp.at, eastLamp.yaw)
  slabs(
    k,
    [south, hinge, [185.9, -526.6], [205.1, -535.75], [203.95, -538.15], [186.6, -532.05], [183.9, -537.7]],
    -0.02,
    'asphalt:#a8a49d'
  )
}
