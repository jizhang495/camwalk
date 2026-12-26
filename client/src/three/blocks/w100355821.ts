import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import { terrain, type Kit } from '../kit'
import { hipped, spread } from '../regional/cromwellCourt'
import { reveal } from '../regional/bodleyMasonry'
import {
  canted,
  columns,
  corners,
  courtAt,
  courtId,
  southFront,
  terrace,
  type Column,
} from '../regional/epworthCourtPlan'
import { courtGround } from '../regional/epworthCourtGround'
import { plate, rect, wall } from '../regional/magdaleneRiver'
import { leaf } from '../regional/quaysideParts'
import { yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'

// Epworth Court, sheltered flats of 1995 for the Wesley site.
// https://housingcare.org/housing-care/facility-info-3055-epworth-court-cambridge-england
// Brick for two storeys, white render between green posts for the third, wide eaves on black rafters and
// hipped roofs of brown tile. South front with its bays and balconies: geograph.org.uk/photo/3491981
// (3 June 2013). North side: 8137470 (22 August 2025) and 6958133 (5 October 2020), both beside the
// church, 4816410 (21 June 2015) and 5630595 (30 June 2017) along King Street.
// Eaves and ridges come from the 2019 height survey. Windows of the walls that no photograph shows, the
// room under the terrace and the place of the entrance are estimates.
const brick = 'stock:#fdebcd',
  render = 'matte:#e4e0d4',
  tile = 'slate:#64493f',
  green = 'enamel:#9fb0a6',
  iron = 'enamel:#1f4a40',
  black = 'enamel:#23262a',
  cream = 'stone:#dccfae'
const both = [-1, 1]
const level = {
  brick: 6.15,
  eaves: 8.25,
  first: [3.3, 4.8],
  ground: [0.65, 2.1],
  top: [6.28, 7.7],
  balcony: 5.95,
} as const
const over = 0.62

type Win = { x: number; w: number; n: number; sill: number; top: number }
const hole = ({ x, w, sill, top }: Win) => rect(x - w / 2, sill, x + w / 2, top)
/** Pale green casements set a little back, over a stone sill. */
function casement(k: Kit, o: Win, tint: string, sill = true) {
  const { x, w, n, sill: low, top } = o,
    ring = hole(o),
    each = w / n
  reveal(k, ring, ring, 0, 0.1, tint, 0.72)
  for (let i = 0; i < n; i++)
    leaf(k, x + (i - (n - 1) / 2) * each, (low + top) / 2, -0.09, each, top - low, 1, 1, green, 0.075)
  if (sill) k.box(x, low - 0.03, 0.02, w + 0.12, 0.08, 0.14, cream)
}

const flush = (c: Column): Win[] => {
  const w = c.w ?? 1.5,
    n = c.n ?? 2
  return [
    { x: c.x, w, n, sill: level.ground[0], top: level.ground[1] },
    { x: c.x, w, n, sill: level.first[0], top: level.first[1] },
    { x: c.x, w: Math.min(w, 1.5), n: Math.min(n, 2), sill: level.top[0], top: level.top[1] },
  ]
}
/** Glazed doors to a balcony. */
const doorsAt = (x: number, w = 1.75, n = 4): Win => ({
  x,
  w,
  n,
  sill: level.balcony + 0.05,
  top: level.top[1],
})

function elevation(k: Kit, i: number, foot: number) {
  const list = columns[i] ?? []
  wall(k, corners[i], corners[(i + 1) % corners.length], (w) =>
    k.at(-w / 2, 0, 0, 0, () => {
      const lower: Win[] = [],
        upper: Win[] = []
      for (const c of list) {
        if (c.kind === 'flush') {
          const [g, f, t] = flush(c)
          lower.push(g, f)
          upper.push(t)
        } else if (c.kind === 'bay') upper.push(doorsAt(c.x))
        else if (c.kind === 'terrace') {
          for (const t of [-0.3, 0, 0.3]) {
            lower.push({ x: c.x + t * c.w!, w: 1.15, n: 2, sill: terrace.high + 0.05, top: 4.95 })
            upper.push({ x: c.x + t * c.w!, w: 1.15, n: 2, sill: level.top[0], top: level.top[1] })
          }
        } else if (c.kind === 'oriel') {
          lower.push({ x: c.x, w: 2.3, n: 4, sill: 0.12, top: 2.3 })
          upper.push({ x: c.x, w: 1.2, n: 2, sill: level.top[0], top: level.top[1] })
        } else {
          lower.push(
            { x: c.x, w: 2.2, n: 3, sill: 0.02, top: 2.25 },
            { x: c.x, w: 1.5, n: 2, sill: level.first[0], top: level.first[1] }
          )
          upper.push({ x: c.x, w: 1.5, n: 2, sill: level.top[0], top: level.top[1] })
        }
      }
      // French windows cut through the brick band under the render.
      const low = upper.map((o) => o.sill).filter((y) => y < level.brick)
      const notch = upper.filter((o) => o.sill < level.brick)
      const outline: Vec2[] = [
        [0, foot],
        [w, foot],
        [w, level.brick],
        ...notch
          .slice()
          .sort((a, b) => b.x - a.x)
          .flatMap((o): Vec2[] => [
            [o.x + o.w / 2, level.brick],
            [o.x + o.w / 2, o.sill],
            [o.x - o.w / 2, o.sill],
            [o.x - o.w / 2, level.brick],
          ]),
        [0, level.brick],
      ]
      plate(k, low.length ? outline : rect(0, foot, w, level.brick), lower.map(hole), brick)
      const cut = (o: Win) => hole({ ...o, sill: Math.max(o.sill, level.brick) })
      // The render stands a little behind the brick.
      const back = -0.03
      const top: Vec2[] = [
        [0, level.brick],
        ...notch
          .slice()
          .sort((a, b) => a.x - b.x)
          .flatMap((o): Vec2[] => [
            [o.x - o.w / 2, level.brick],
            [o.x - o.w / 2, o.top],
            [o.x + o.w / 2, o.top],
            [o.x + o.w / 2, level.brick],
          ]),
        [w, level.brick],
        [w, level.eaves],
        [0, level.eaves],
      ]
      plate(k, top, upper.filter((o) => !notch.includes(o)).map(cut), render, back)
      for (const o of lower) {
        casement(k, o, brick)
        // Bricks on end over the opening.
        k.box(o.x, o.top + 0.11, 0.004, o.w + 0.2, 0.2, 0.02, 'stock:#ecd6b0')
      }
      for (const o of upper) casement(k, o, notch.includes(o) ? brick : render, false)
      // Posts between the panels, and beside every window.
      const free = (x: number) => upper.every((o) => Math.abs(o.x - x) > o.w / 2 + 0.3)
      const h = level.eaves - level.brick,
        y = level.brick + h / 2
      const bare = !list.length || i === 5 ? 0.86 : 1.35,
        n = Math.max(1, Math.round(w / bare))
      for (let j = 0; j <= n; j++) {
        const x = Math.min(w - 0.07, Math.max(0.07, (j * w) / n))
        if (free(x)) k.box(x, y, 0, 0.11, h, 0.06, green)
      }
      for (const o of upper) {
        for (const s of both) k.box(o.x + s * (o.w / 2 + 0.05), y, 0.004, 0.1, h, 0.07, green)
        k.box(o.x, o.top + 0.05, 0.006, o.w, 0.1, 0.07, green)
      }
      const gaps = notch.slice().sort((a, b) => a.x - b.x)
      let from = 0
      for (const o of [...gaps, undefined]) {
        const to = o ? o.x - o.w / 2 : w
        if (to - from > 0.05) k.box((from + to) / 2, level.brick + 0.02, 0.012, to - from, 0.07, 0.1, green)
        if (o) from = o.x + o.w / 2
      }
      k.box(w / 2, foot + 0.02, 0.012, w, Math.max(0.2, 0.32 - foot), 0.03, 'stock:#dcc7a4')
      for (const c of list)
        k.at(c.x, 0, 0, 0, () => {
          if (c.kind === 'bay') bay(k, foot)
          else if (c.kind === 'oriel') oriel(k)
          else if (c.kind === 'terrace') lowRoom(k, c.w!, foot)
          else if (c.kind === 'door') entrance(k)
        })
      if (w > 6)
        for (const x of i === 4 ? [0.35, 14.7, w - 0.3] : [0.3, w - 0.3]) {
          k.cyl(x, (foot + level.eaves) / 2 - 0.1, 0.09, 0.045, 0.045, level.eaves - foot - 0.2, black, 8)
          for (const v of [1.2, 3.6, 5.8]) k.box(x, v, 0.05, 0.15, 0.06, 0.12, black)
        }
    })
  )
}

const plan = (grow = 0): Vec2[] => {
  const { half, front, out } = canted
  return [
    [-half - grow, 0],
    [-front - grow * 0.6, out + grow],
    [front + grow * 0.6, out + grow],
    [half + grow, 0],
  ]
}
/** Rails and posts of a small balcony round any open line. */
function balcony(k: Kit, line: Vec2[], base: number, high = 0.92) {
  line.slice(1).forEach((b, i) => {
    const a = line[i]
    for (const [f, r] of [
      [0.3, 0.017],
      [0.52, 0.017],
      [0.76, 0.017],
      [1, 0.03],
    ])
      k.rod(a[0], base + high * f, a[1], b[0], base + high * f, b[1], r, iron, 6)
    const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.8))
    for (let j = i ? 1 : 0; j <= n; j++) {
      const f = j / n
      k.box(a[0] + f * (b[0] - a[0]), base + high / 2, a[1] + f * (b[1] - a[1]), 0.04, high, 0.04, iron)
    }
  })
}
/** Level slab with a straight edge on every free side. */
function slab(k: Kit, ring: Vec2[], low: number, high: number, tint: string) {
  for (const y of [low, high])
    for (let i = 2; i < ring.length; i++)
      k.tri([ring[0][0], y, ring[0][1]], [ring[i - 1][0], y, ring[i - 1][1]], [ring[i][0], y, ring[i][1]], tint)
  ring
    .slice(1)
    .forEach((b, i) => wall(k, ring[i], b, (w) => plate(k, rect(-w / 2, low, w / 2, high), [], tint)))
}

/** Canted bay of two storeys: brick between bands of pale stone, a balcony on top. */
function bay(k: Kit, foot: number) {
  const ring = plan()
  ring.slice(1).forEach((b, i) =>
    wall(k, ring[i], b, (w) => {
      const middle = i === 1,
        wide = w - (middle ? 0.24 : 0.36),
        n = middle ? 2 : 1
      const ground: Win = { x: 0, w: wide, n, sill: middle ? 0.05 : 0.6, top: 2.2 },
        first: Win = { x: 0, w: wide, n, sill: level.first[0] - 0.05, top: level.first[1] }
      plate(k, rect(-w / 2, foot, w / 2, level.balcony - 0.2), [hole(ground), hole(first)], brick)
      for (const o of [ground, first]) {
        casement(k, o, cream, false)
        // Stone round the lights.
        for (const s of both)
          k.box(
            s * (wide / 2 + (w - wide) / 4),
            (o.sill + o.top) / 2,
            0.012,
            (w - wide) / 2 + 0.01,
            o.top - o.sill,
            0.05,
            cream
          )
        k.box(0, o.top + 0.11, 0.014, w + 0.02, 0.22, 0.054, cream)
        k.box(0, o.sill - 0.05, 0.03, w + 0.03, 0.12, 0.09, cream)
      }
    })
  )
  slab(k, plan(0.07), level.balcony - 0.24, level.balcony - 0.1, cream)
  slab(k, plan(0.13), level.balcony - 0.1, level.balcony, cream)
  balcony(k, plan(0.02), level.balcony)
}

/** Glazed oriel with a pointed lead roof, on two brackets. */
function oriel(k: Kit) {
  const ring = plan(-0.12),
    low = 2.75,
    high = 5.15
  slab(k, plan(-0.04), low - 0.16, low, cream)
  ring.slice(1).forEach((b, i) =>
    wall(k, ring[i], b, (w) => {
      const o: Win = { x: 0, w: w - 0.16, n: i === 1 ? 2 : 1, sill: low + 0.55, top: high - 0.12 }
      plate(k, rect(-w / 2, low, w / 2, high), [hole(o)], cream)
      casement(k, o, cream, false)
    })
  )
  const eave = plan(0.02),
    lead = 'metal:#8d979c'
  slab(k, eave, high, high + 0.07, lead)
  const peak: [number, number, number] = [0, high + 0.85, 0.02]
  eave.slice(1).forEach((b, i) => {
    const a = eave[i]
    k.tri([a[0], high + 0.07, a[1]], [b[0], high + 0.07, b[1]], peak, lead)
    k.rod(a[0], high + 0.08, a[1], ...peak, 0.03, lead, 6)
  })
  for (const s of both) k.rod(s * 0.8, 1.9, 0.02, s * 0.7, low - 0.14, 0.55, 0.045, green, 6)
}

/** Room with a terrace on its roof. */
function lowRoom(k: Kit, w: number, foot: number) {
  const { deep, high } = terrace,
    ring: Vec2[] = [
      [-w / 2, 0],
      [-w / 2, deep],
      [w / 2, deep],
      [w / 2, 0],
    ]
  ring.slice(1).forEach((b, i) =>
    wall(k, ring[i], b, (wide) => {
      const list: Win[] =
        i === 1
          ? [-0.36, -0.12, 0.12, 0.36].map((t) => ({ x: t * wide, w: 1.5, n: 2, sill: 0.1, top: 2.25 }))
          : []
      plate(k, rect(-wide / 2, foot, wide / 2, high), list.map(hole), brick)
      for (const o of list) casement(k, o, brick, false)
      k.box(0, high - 0.1, 0.02, wide + 0.04, 0.18, 0.1, cream)
    })
  )
  slab(k, ring, high - 0.02, high, 'concrete:#a49f94')
  balcony(
    k,
    ring.map(([x, z]): Vec2 => [x * 0.985, z * 0.95]),
    high,
    1
  )
}

/** Shared door under a flat roof. */
function entrance(k: Kit) {
  k.box(0, 2.5, 0.65, 3, 0.14, 1.3, black)
  k.box(0, 2.42, 0.65, 2.9, 0.03, 1.24, render)
  for (const s of both) k.rod(s * 1.35, 3.25, 0.03, s * 1.35, 2.56, 1.15, 0.022, black, 6)
  k.box(1.35, 1.45, 0.05, 0.16, 0.26, 0.05, 'metal:#b9bcbb')
}

/** Ranges under one eaves line. A few millimetres apart, so that shared planes do not flicker. */
const ranges: Vec2[][] = (
  [
    [-11.72, 11.72, 0, 8.8],
    [-11.72, 11.72, 7.9, 17.62],
    [-11.72, -2.9, 0, 17.62],
    [2.9, 11.72, 0, 17.62],
    [-25.94, -5, 8.04, 16.8],
    [-27.88, -12, 15.05, 24.34],
    [-24.3, -15.6, 8.04, 24.34],
    [-19.28, -7.9, 17, 26.3],
    [-16.4, -7.6, 8.04, 24.8],
  ] as const
).map(([l, r, near, far]): Vec2[] => [
  [l, -near],
  [r, -near],
  [r, -far],
  [l, -far],
])

function roofs(k: Kit) {
  const slope = 0.6,
    y = level.eaves - over * slope + 0.12
  ranges.forEach((ring, i) => hipped(k, spread(ring, over), { y: y - i * 0.012, slope }, { paint: tile }))
  // The north wing has a flatter roof.
  hipped(
    k,
    spread(
      [
        [-12.99, -17],
        [-4.9, -17],
        [-4.9, -27.89],
        [-12.99, -27.89],
      ],
      over
    ),
    { y: y - 0.12, slope: 0.27 },
    { paint: tile }
  )
  const edge = spread(corners, over)
  corners.forEach((a, i) => {
    const j = (i + 1) % corners.length,
      b = corners[j],
      [p, q] = [edge[i], edge[j]]
    const flat = y - 0.13
    k.tri([a[0], flat, a[1]], [b[0], flat, b[1]], [q[0], flat, q[1]], '#4b4f4d')
    k.tri([a[0], flat, a[1]], [q[0], flat, q[1]], [p[0], flat, p[1]], '#4b4f4d')
    wall(k, p, q, (w) => {
      k.box(0, y - 0.06, -0.02, w, 0.17, 0.05, black)
      k.box(0, y + 0.01, 0.05, w + 0.1, 0.1, 0.11, black)
    })
    wall(k, a, b, (w) => {
      const n = Math.max(1, Math.round(w / 0.75))
      for (let s = 0; s <= n; s++) {
        const x = (s / n - 0.5) * (w - 0.1)
        k.box(x, flat - 0.07, over / 2, 0.06, 0.14, over - 0.03, black)
      }
    })
  })
}

export default {
  id: courtId,
  name: 'Epworth Court',
  view: [606.5, -341.8, 605.8, -346.5, 4],
  mass(k: Kit, site: Feature) {
    const [a, b] = southFront,
      district = k.scope === 'district',
      floor = foundationLevel(site)
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
      corners.forEach((p, i) => {
        const q = corners[(i + 1) % corners.length]
        elevation(k, i, district ? wallProfile(courtAt(...p), courtAt(...q), floor, -0.12).base : -0.12)
      })
      roofs(k)
    })
    if (district) terrain(k, () => courtGround(k))
    return true
  },
} satisfies BuildingDetail
