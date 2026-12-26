import type { Kit } from '../kit'
import {
  archedDoor,
  coat,
  cream,
  door,
  dormer,
  endWall,
  flightOf,
  front,
  gutter,
  iron,
  parapet,
  placed,
  railings,
  range,
  redBrick,
  roof,
  sectionRoof,
  slates,
  sooty,
  sootyLook,
  type Look,
  type Sash,
  type Vec2,
  stack,
} from '../regional/causewayParts'
import { turret, villaAreas, villaFlights, villas, villaSide } from '../regional/causewayPlan'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// 20 to 26 Newmarket Road, east of Napier Street. No 26 is a double-fronted villa of about 1840, listed
// Grade II (1331866). Nos 22 and 24 are a taller pair, and No 20 is the red house at the corner.
//
// Read: the Kite Conservation Area Appraisal (draft of 26 November 2013): No 20 is red brick in three storeys and a basement
// with its door in Napier Street, two windows wide here and four there, a round corner bay with plain stone
// surrounds and an ogee copper roof, spear-headed rails and a dormer over the door. The list entry of No 26
// gives the central door with a fanlight, two large French windows, three sashes above and three dormers.
// Measured: parapets, ridges, the turret and the rear wings in the Environment Agency survey of 11 December 2019.
// Estimates: no dated photograph was found, so colours, glazing bars, the fronts of Nos 22 and 24
// and the exact place of every opening are estimates.
const red: Look = { brick: redBrick, red: coat('brick:#a85a44'), stone: '#d2c7b1', frame: cream },
  buff: Look = { ...sootyLook, brick: coat('gault:#b3a07a'), red: coat('brick:#a35a45') }
const W = 17.7,
  split = 11.8,
  D = 10.2,
  eaves = 9.4,
  ridge = 12.9
const floor = 1.08
const one = (x: number, low: number, top: number, w = 1.02, head: Sash['head'] = 'red'): Sash => ({ x, w, low, top, cols: 2, rows: 1, head }) // prettier-ignore

/** Nos 22 and 24, a mirrored pair with their doors together. */
function twins(k: Kit) {
  const ways = villaFlights.map((f) => archedDoor(f.x, 0.95, floor, 3.2))
  const bays = [2.35, 9.45]
  const sashes = [
    ...bays.flatMap((x) => [-0.98, 0, 0.98].flatMap((s) => [one(x + s, 1.78, 3.6, s ? 0.62 : 1.0, 'stone'), one(x + s, 4.7, 6.35, s ? 0.62 : 1.0, 'stone')])), // prettier-ignore
    ...bays.flatMap((x) => [-0.7, 0.7].map((s) => one(x + s, 7.35, 8.75, 0.92))),
    ...villaFlights.flatMap(({ x }) => [one(x, 4.7, 6.35, 0.85), one(x, 7.35, 8.75, 0.85)]),
    ...bays.map((x): Sash => ({ x, w: 1.3, low: 0.12, top: 0.78, cols: 3, rows: 1, head: 'none' })),
  ]
  front(k, [0, 0], [split, 0], eaves, buff, {
    sashes,
    doors: ways,
    more: (w) => {
      for (const y of [1.2, 4.15, 6.95]) k.box(w / 2, y, 0.02, w, 0.14, 0.08, buff.stone)
      for (let i = 0; i < 40; i++)
        k.box(((i + 0.5) / 40) * w, eaves - 0.16, 0.06, 0.12, 0.13, 0.13, buff.red.tint)
      k.box(w / 2, eaves - 0.27, 0.03, w, 0.08, 0.09, buff.red.tint)
      villaFlights.forEach((f, i) => {
        door(k, { x: f.x, w: 0.95, foot: floor, top: 3.2, paint: ['#2e4a3e', '#7a2c28'][i], fan: 0.45, style: 'four', bars: 1 }) // prettier-ignore
        flightOf(k, f)
      })
      const [l, r] = villaAreas
      railings(k, [[l[0], 0], [l[0], 1.05], [l[1], 1.05], [l[1], 0]], { curb: 'stone:#a39b8b' }) // prettier-ignore
      railings(k, [[r[0], 0], [r[0], 1.05], [r[1], 1.05], [r[1], 0]], { curb: 'stone:#a39b8b' }) // prettier-ignore
      for (const x of [0.12, 5.9, w - 0.1]) downpipe(k, x, eaves - 0.3, 0, iron)
    },
  })
}

function cornerHouse(k: Kit) {
  const { u, v, r } = turret,
    edge = u - r * 0.72 - split
  front(k, [split, 0], [W - 1.2, 0], eaves, red, {
    sashes: [one(1.6, 1.78, 3.6, 1.05, 'stone'), one(1.6, 4.7, 6.35, 1.05, 'stone'), one(1.6, 7.35, 8.75, 1.05, 'stone'), { x: 1.6, w: 1.1, low: 0.12, top: 0.78, cols: 3, rows: 1, head: 'none' }], // prettier-ignore
    more: () => bands(k, edge),
  })
  // Napier Street side with the front door and its dormer over it.
  const step = villaSide.steps * villaSide.rise
  const way = archedDoor(villaSide.x, 1.05, step, 2.6)
  const bays = [3.85, 5.6, villaSide.x, 8.95]
  front(k, [W, 0], [W, D], eaves, red, {
    sashes: bays.flatMap((x) => [
      ...(x === villaSide.x ? [] : [one(x, 1.78, 3.6, 0.98, 'stone')]),
      one(x, 4.7, 6.35, 0.98, 'stone'),
      one(x, 7.35, 8.75, 0.98, 'stone'),
    ]),
    doors: [way],
    more: (w) => {
      k.at(2.7, 0, 0, 0, () => bands(k, w - 2.7))
      door(k, { x: way.x, w: 1.05, foot: step, top: 2.6, paint: '#2a3b55', fan: 0.5, style: 'four', bars: 1 })
      for (const s of [-1, 1]) k.box(way.x + s * 0.68, 1.5, 0.05, 0.22, 2.3, 0.14, red.stone)
      k.box(way.x, 3.4, 0.12, 1.85, 0.16, 0.34, red.stone)
      flightOf(k, villaSide)
      downpipe(k, w - 0.2, eaves - 0.3, 0, iron)
    },
  })
  const n = 8,
    foot = -0.6,
    top = 9.75
  const at = (i: number, by = r): Vec2 => {
    const t = ((i + 0.5) / n) * Math.PI * 2
    return [u + by * Math.cos(t), v + by * Math.sin(t)]
  }
  for (let i = 0; i < n; i++) {
    const [b, a] = [at(i), at(i + 1)],
      mid = [(a[0] + b[0]) / 2 - u, (a[1] + b[1]) / 2 - v]
    if (mid[0] < -0.4 && mid[1] > 0.4) continue
    const seen = mid[1] < 0.9 && mid[0] > -1.4,
      wide = Math.hypot(a[0] - b[0], a[1] - b[1])
    // The wall must run with its face outwards.
    front(k, b, a, top, red, {
      base: foot,
      sashes: seen ? [[1.78, 3.6], [4.7, 6.35], [7.35, 8.75]].map(([l, h]) => ({ ...one(wide / 2, l, h, 0.82, 'none') })) : [], // prettier-ignore
      more: (w) => {
        for (const [y, h, z] of [[1.2, 0.16, 0.05], [3.76, 0.26, 0.03], [4.5, 0.16, 0.06], [6.5, 0.26, 0.03], [7.15, 0.16, 0.06], [8.9, 0.26, 0.03]]) k.box(w / 2, y, 0.02, w + 0.04, h, z + 0.06, red.stone) // prettier-ignore
        k.box(w / 2, top - 0.12, 0.1, w + 0.12, 0.26, 0.26, red.stone)
        if (seen) for (const s of [-1, 1]) k.box(w / 2 + s * 0.5, 5.1, 0.012, 0.18, 7.3, 0.05, red.stone)
      },
    })
  }
  // Ogee of green copper with a ball on its point.
  const line: Vec2[] = [[1.9, top], [1.84, top + 0.25], [1.6, top + 0.75], [1.18, top + 1.2], [0.68, top + 1.55], [0.32, top + 1.95], [0.14, top + 2.45], [0.04, top + 2.9]] // prettier-ignore
  for (let j = 1; j < line.length; j++)
    for (let i = 0; i < n; i++) {
      const [[r0, y0], [r1, y1]] = [line[j - 1], line[j]].map(([out, y]): Vec2 => [(out * r) / 1.72, y])
      const [a, b, c, d] = [at(i, r0), at(i + 1, r0), at(i + 1, r1), at(i, r1)].map(([p, q], m): [number, number, number] => [p, m < 2 ? y0 : y1, -q]) // prettier-ignore
      const paint = ['#7fa594', '#789e8e', '#86ab9a'][(i + j) % 3]
      k.tri(a, c, b, paint)
      k.tri(a, d, c, paint)
    }
  k.ball(u, top + 2.95, -v, 0.1, 0.12, 0.1, '#7fa594')
}
function bands(k: Kit, w: number) {
  for (const y of [1.2, 4.5, 7.15]) k.box(w / 2, y, 0.02, w, 0.16, 0.09, red.stone)
  k.box(w / 2, eaves - 0.12, 0.08, w, 0.22, 0.2, red.stone)
}

function roofs(k: Kit) {
  roof(k, { u: [0, W], v: [0, D], along: 'u', eaves, ridge, at: 5.1, ends: ['gable', 'hip'], hip: 4.2, over: 0.12, cover: slates, board: cream, gutter }) // prettier-ignore
  endWall(k, 0, -1, [[0, eaves], [5.1, ridge], [D, eaves]], buff, -0.6, [one(3.2, 7.35, 8.7), one(7, 7.35, 8.7)]) // prettier-ignore
  front(k, [split, D], [0, D], eaves, buff, {
    sashes: [1.5, 4.4, 7.4, 10.3].flatMap((x) => [one(x, 7.2, 8.6), one(x, 4.2, 5.8), one(x, 1.4, 3.1)]),
  })
  // Dormers with small gables on the front, and one over the door in Napier Street.
  for (const u of [2.35, 9.45]) dormer(k, u, 0.85, 9.95, { w: 1.5, h: 1.3, deep: 2, cols: 2, rows: 1 })
  k.at(W, 0, -villaSide.x, Math.PI / 2, () =>
    dormer(k, 0, 0.35, 9.55, { w: 1.4, h: 1.3, deep: 2, cols: 2, rows: 1 })
  )
  range(k, { u: [10, W - 0.05], v: [D, 12.5], look: red, along: 'u', eaves: [9.2, 6.4], ridge: 9.25, at: D + 0.15, ends: ['plain', 'plain'], over: [0, 0.2], skip: ['front'], sashes: { right: [one(1.2, 4.7, 6.1, 0.9)], back: [one(2, 4.4, 5.8), one(5.6, 4.4, 5.8), one(2, 1.4, 3), one(5.6, 1.4, 3)] } }) // prettier-ignore
  range(k, { u: [11, 17.6], v: [12.5, 14.9], look: red, along: 'u', eaves: [5.6, 3.6], ridge: 5.65, at: 12.6, ends: ['plain', 'plain'], over: [0, 0.18], skip: ['front'], sashes: { back: [one(2, 1.2, 2.6)] } }) // prettier-ignore
  range(k, { u: [4.7, 10.02], v: [D, 13.15], look: buff, along: 'u', eaves: [6.6, 5], ridge: 6.65, at: D + 0.1, ends: ['plain', 'plain'], over: [0, 0.18], skip: ['front'], sashes: { back: [one(1.5, 3.4, 4.7), one(3.9, 3.4, 4.7), one(1.5, 1, 2.6), one(3.9, 1, 2.6)] } }) // prettier-ignore
  range(k, { u: [0.02, 4.7], v: [D, 11.4], look: buff, along: 'u', eaves: [3.6, 2.8], ridge: 3.65, at: D + 0.1, ends: ['plain', 'plain'], over: [0, 0.16], skip: ['front', 'right'], sashes: { back: [one(2.6, 1, 2.3)] } }) // prettier-ignore
  const pots = { brick: sooty, flare: 0.1, pots: 4, high: 0.5 }
  stack(k, { ...pots, u: [0.05, 0.75], v: [4.2, 6], foot: 11.6, top: 14.2 })
  stack(k, { ...pots, u: [5.5, 6.3], v: [4.2, 6], foot: 11.6, top: 14.2 })
  stack(k, { ...pots, brick: redBrick, u: [11.45, 12.15], v: [4.3, 5.9], foot: 11.6, top: 14.1 })
}

/** No 26: door in the middle, two French windows, three sashes and a mansard of slates with dormers. */
function villa(k: Kit) {
  const l = -12.15,
    r = -0.1,
    near = 2.4,
    far = 9,
    w = r - l,
    mid = w / 2 + 0.05,
    top = 6.75,
    look: Look = { ...sootyLook, brick: coat('gault:#a18e69') }
  const lights = [2.2, w - 2.2]
  const way = archedDoor(mid, 1.1, 0.42, 2.6)
  const tall = lights.map((x) => ({ x, w: 1.9, foot: 0.45, top: 3.05, deep: 0.14 }))
  front(k, [l, near], [r, near], top, look, {
    sashes: [lights[0], mid, lights[1]].map((x) => ({ x, w: 1.12, low: 3.95, top: 5.5, cols: 3, rows: 2 })),
    doors: [way, ...tall],
    more: () => {
      parapet(k, w, 5.7, top, look.brick, 'stone:#b8ac94')
      for (const y of [3.55, 5.98]) k.box(w / 2, y, 0.02, w, 0.12, 0.07, 'stone:#c5baa2')
      door(k, { x: mid, w: 1.1, foot: 0.42, top: 2.6, paint: '#26332f', fan: 0.53, bars: 7 })
      for (const s of [-1, 1]) k.box(mid + s * 0.68, 1.52, 0.04, 0.18, 2.2, 0.12, cream)
      for (const i of [0, 1])
        k.box(mid, 0.28 - i * 0.2, 0.25 + i * 0.3, 1.7 + i * 0.3, 0.2, 0.5, 'stone:#aba394')
      for (const { x, w: wide, foot, top: head } of tall) {
        const h = head - foot,
          y = foot + h / 2
        k.box(x, y, -0.12, wide, h, 0.02, 'glass:#354153')
        for (const t of [-0.5, -0.27, 0, 0.27, 0.5])
          k.box(x + t * (wide - 0.06), y, -0.09, t ? 0.06 : 0.1, h, 0.07, cream)
        for (const t of [0.02, 0.09, 0.32, 0.55, 0.76, 0.985]) k.box(x, foot + h * t, -0.088, wide - 0.04, t > 0.7 && t < 0.8 ? 0.07 : 0.035, 0.06, cream) // prettier-ignore
        k.box(x, head + 0.13, 0.008, wide + 0.18, 0.26, 0.03, look.red.tint)
        k.box(x, foot - 0.06, 0.08, wide + 0.2, 0.12, 0.3, 'stone:#aba394')
      }
      downpipe(k, 0.14, 5.7, 0, iron)
    },
  })
  const line: Vec2[] = [[near + 0.28, 6.45], [near + 1.75, 9.6], [near + 3.3, 10.25], [far - 1.6, 9.6], [far, 6.3]] // prettier-ignore
  sectionRoof(k, [l, r], line, slates)
  const side: Vec2[] = [[near, 6.45], ...line.map(([v, y]): Vec2 => [v, y + 0.05])]
  endWall(k, l, -1, side, look, -0.6, [{ x: 3.2, w: 1, low: 3.95, top: 5.4, cols: 3, rows: 2 }])
  endWall(k, r, 1, side, look)
  front(k, [r, far], [l, far], 6.3, look, {
    sashes: [2.2, 6, 9.8].flatMap((x) => [
      { x, w: 1.05, low: 3.9, top: 5.4, cols: 3, rows: 2 },
      { x, w: 1.1, low: 1, top: 2.8, cols: 3, rows: 2 },
    ]),
  })
  for (const x of [lights[0], mid, lights[1]])
    dormer(k, l + x, near + 0.62, 6.95, { w: 1.2, h: 1.45, deep: 1.6, cols: 3, rows: 2 })
  for (const u of [l + 0.05, r - 0.75]) stack(k, { u: [u, u + 0.7], v: [5, 6.6], foot: 9, top: 11.5, brick: sooty, flare: 0.1, pots: 4, high: 0.5 }) // prettier-ignore
}

export default {
  id: villas.id,
  name: '20 to 26 Newmarket Road',
  view: [1116.5, -475.2, 1121.6, -460.2, 5],
  eaves,
  roofRise: ridge - eaves,
  mass: (k) => {
    placed(k, villas, () => {
      twins(k)
      cornerHouse(k)
      roofs(k)
      villa(k)
    })
    return true
  },
} satisfies BuildingDetail
