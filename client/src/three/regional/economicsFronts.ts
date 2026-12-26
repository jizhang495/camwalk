import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { length } from '../streetPlan'
import { parapet, underside } from './economicsPlan'
import { along, cover, footing, front, type Point } from './sidgwickFronts'

// Parts of the Austin Robinson Building (Faculty of Economics), Casson, Conder and
// Partners, 1960 to 1961, listed Grade II. Dark steel oriels, pairs of white windows of
// unequal width and a set-back top storey stand on brown brick over a concrete band.
//
// Positions were measured in dated photographs, from their vanishing points, and
// scaled to the outline and to the 15.2 m eaves and 16 m ridge of the 2022 surface.
// South end and court side, 17 June 2000:
//   https://cambridge2000.com/cambridge2000/html/0006/P6171352.html
// The same, the north end with the west side beyond, the covered space and both
// entrances, 13 August 2024:
//   https://www.accessable.co.uk/university-of-cambridge/sidgwick-site/access-guides/faculty-of-economics-austin-robinson-building
// The side towards the court of the Raised Faculty Building, 14 April 2008:
//   https://www.geograph.org.uk/photo/783077
// Court side above the Lady Mitchell Hall, 15 September 2018:
//   https://commons.wikimedia.org/wiki/File:Cmglee_Cambridge_University_Lady_Mitchell_Hall.jpg
export const brick = 'stock:#c0b9aa',
  concrete = 'plaster:#aea491',
  shade = 'plaster:#77705f',
  steel = 'metal:#5b6366',
  black = 'metal:#24272a',
  white = 'enamel:#e6e8e4',
  aluminium = 'metal:#c3c7c6',
  glass = 'glass:#4d5d62',
  dim = 'glass:#2f3a3e',
  zinc = 'metal:#a0a8a9',
  seam = 'metal:#838b8e',
  lead = 'metal:#6d7374',
  blind = 'matte:#d3d0c4'

/** Heights of the elevations, in metres from the top of the brick. */
export const level = {
  /** Foot and head of the windows of the second and third floor. */
  third: [-2.8, -1.2],
  second: [-5.5, -3.95],
  /** Small and tall windows of the first floor. */
  first: [-8.25, -6.65],
  tall: [-9.1, -6.7],
  oriel: [-9.6, -6.35],
  band: -9.35,
  soffit: underside - parapet,
} satisfies Record<string, number | [number, number]>

/** Paint one wall from its left end, with zero at the top of the brick. */
export function wall(k: Kit, site: Feature, a: Vec2, b: Vec2, paint: (w: number, foot: number) => void) {
  const lift = parapet - foundationLevel(site),
    foot = footing(k, site, a, b) - lift
  front(k, a, b, (w) => k.at(0, lift, 0, 0, () => paint(w, foot)))
}

/** A box given by its left, foot and front. */
export function slab(k: Kit, x: number, y: number, z: number, w: number, h: number, d: number, tint: string) {
  k.box(x + w / 2, y + h / 2, z - d / 2, w, h, d, tint)
}

/**
 * A flat frame round a pane, with upright and level bars at the given places. The pane
 * lies 3 cm behind `z`, so on a solid box `z` has to be 0.04 or more.
 */
export function glazing(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  posts: number[] = [],
  rails: number[] = [],
  { bar = 0.06, tint = white, pane = glass }: { bar?: number; tint?: string; pane?: string } = {}
) {
  slab(k, x + 0.02, y + 0.02, z - 0.03, w - 0.04, h - 0.04, 0.05, pane)
  for (const u of [0, w - bar]) slab(k, x + u, y, z, bar, h, 0.08, tint)
  for (const v of [0, h - bar]) slab(k, x, y + v, z - 0.002, w, bar, 0.075, tint)
  for (const u of posts) slab(k, x + u - bar / 2, y, z - 0.004, bar, h, 0.07, tint)
  for (const v of rails) slab(k, x, y + v - bar / 2, z - 0.006, w, bar, 0.066, tint)
}

/** One metal window with a vent over the main light. Some have a blind drawn. */
export function light(k: Kit, x: number, [foot, head]: number[], w: number, mark = 0) {
  const h = head - foot,
    tall = h > 2
  glazing(k, x, foot, 0.065, w, h, [], tall ? [0.62, h - 0.38] : [h - 0.38])
  slab(k, x - 0.02, foot - 0.045, 0.085, w + 0.04, 0.045, 0.1, black)
  if (mark % 4 === 1) slab(k, x + 0.06, head - 0.42 - h * 0.3, 0.042, w - 0.12, h * 0.3, 0.012, blind)
}

/** Windows along a wall: a wide light, a narrow one or two together, by the left edge of each. */
export type Windows = [x: number, kind: 'wide' | 'slim' | 'wide+slim' | 'slim+wide' | 'slim+slim' | 'twin'][]
export const wide = 1.5,
  slim = 0.7,
  gap = 0.28
export function windows(k: Kit, row: Windows, floor: number[], seed = 0) {
  row.forEach(([x, kind], i) => {
    const sizes = (kind === 'twin' ? 'wide+wide' : kind).split('+').map((s) => (s === 'wide' ? wide : slim))
    light(k, x, floor, sizes[0], i * 3 + seed)
    if (sizes.length === 1) return
    slab(k, x + sizes[0], floor[0] - 0.03, 0.03, gap, floor[1] - floor[0] + 0.03, 0.06, black)
    light(k, x + sizes[0] + gap, floor, sizes[1], i * 3 + seed + 2)
  })
}

/** Concrete beam between two levels, a little in front of the brick. */
export function beam(k: Kit, x: number, w: number, foot: number, head: number, out = 0.035) {
  slab(k, x, foot, out, w, head - foot, 0.3, concrete)
}

/**
 * A dark steel box in front of the wall. Each unit of its front has two lights, and
 * both ends have a narrow one.
 */
export function oriel(
  k: Kit,
  x: number,
  w: number,
  [foot, head]: number[],
  units: number,
  { out = 0.78, lights = 2, rail = false } = {}
) {
  slab(k, x, foot, out, w, head - foot, out, steel)
  // Weathered top and the shadow line under the box.
  slab(k, x - 0.03, head, out + 0.03, w + 0.06, 0.05, out + 0.03, black)
  slab(k, x + 0.12, foot - 0.03, out - 0.12, w - 0.24, 0.03, out - 0.14, black)
  const low = foot + 0.36,
    h = head - foot - 0.8,
    part = w / units
  for (let i = 0; i < units; i++) {
    const l = x + i * part + (i ? 0.06 : 0.1),
      r = x + (i + 1) * part - (i < units - 1 ? 0.06 : 0.1)
    const posts = Array.from({ length: lights - 1 }, (_, j) => ((r - l) * (j + 1)) / lights)
    glazing(k, l, low, out + 0.05, r - l, h, posts, [h - 0.36, h - 0.44], { bar: 0.07 })
    if (i % 2 === 0)
      slab(k, l + 0.08, low + h * 0.35, out + 0.032, (r - l) / lights - 0.12, h * 0.46, 0.012, blind)
    if (i) slab(k, x + i * part - 0.02, foot, out + 0.02, 0.04, head - foot, 0.06, black)
  }
  for (const s of [0, 1])
    k.at(x + s * w, 0, s ? out : 0, s ? Math.PI / 2 : -Math.PI / 2, () => {
      glazing(k, 0.13, low, 0.045, out - 0.24, h, [], [h - 0.36], { bar: 0.07, pane: dim })
      if (!rail) return
      for (let i = 1; i < 5; i++) slab(k, 0.13 + (i * (out - 0.24)) / 5, low, 0.05, 0.018, 0.95, 0.018, white)
    })
}

/** Three storeys of glass in dark steel, projecting over the way into the covered space. */
export function stack(k: Kit, x: number, w: number) {
  const out = 0.8,
    foot = -9.5
  slab(k, x, foot, out, w, 0.02 - foot, out, steel)
  slab(k, x - 0.03, 0.02, out + 0.03, w + 0.06, 0.05, out + 0.6, black)
  const floors = [
    [-3.35, -0.8],
    [-6.15, -3.7],
    [-9, -6.5],
  ]
  const half = w / 2
  floors.forEach(([low, high], n) => {
    const h = high - low
    for (const s of [0, 1]) {
      const l = x + s * half + (s ? 0.15 : 0.09),
        r = l + half - 0.24
      glazing(k, l, low, out + 0.05, r - l, h, [(r - l) / 2], [h - 0.4], { bar: 0.075 })
      // Blinds stand at different heights, as in April 2008.
      for (const t of [0, 1]) {
        const drop = [0.75, 0, 0.8, 0.4, 0.9, 0.3, 0.85][(n * 3 + s * 2 + t * 5) % 7]
        if (drop)
          slab(
            k,
            l + 0.09 + (t * (r - l)) / 2,
            high - 0.44 - (h - 0.5) * drop,
            out + 0.032,
            (r - l) / 2 - 0.15,
            (h - 0.5) * drop,
            0.012,
            blind
          )
      }
    }
    for (const s of [0, 1])
      k.at(x + s * w, 0, s ? out : 0, s ? Math.PI / 2 : -Math.PI / 2, () =>
        glazing(k, 0.1, low, 0.045, out - 0.2, h, [], [h - 0.4], { bar: 0.07, pane: dim })
      )
  })
  slab(k, x + half - 0.03, foot, out + 0.03, 0.06, -foot - 0.05, 0.06, black)
}

/** Tall dark stair window with a rail at each landing. */
export function slot(k: Kit, x: number, z: number, w: number, foot: number, head: number, depth = 0.3) {
  slab(k, x + 0.005, foot, z + 0.004, w - 0.01, head - foot, 0.05, dim)
  slab(k, x, foot, z + 0.03, 0.05, head - foot, 0.08, black)
  slab(k, x + w - 0.05, foot, z + 0.03, 0.05, head - foot, 0.08, black)
  const n = Math.round((head - foot) / 0.96)
  for (let i = 0; i <= n; i++) {
    const thick = i % 3 === 2 ? 0.3 : 0.07
    slab(k, x, Math.min(head - thick, foot + ((head - foot) * i) / n), z + 0.02, w, thick, depth * 0.2, black)
  }
}

/** One end of a stretch of roof: the west and east top of the brick, in map metres. */
export type Section = [west: Vec2, east: Vec2]
/** Move a free end along the building, away from the brick of its end wall. */
export function shifted([w, e]: Section, [u, v]: Section, by: number): Section {
  return [along(w, u, by / length(w, u)), along(e, v, by / length(e, v))]
}
const within = ([w, e]: Section, west: number, east: number): Section => {
  const d = length(w, e)
  return [along(w, e, west / d), along(w, e, 1 - east / d)]
}
const setBack = 0.6,
  eaves = 0.27,
  head = 1.2,
  edge = 1.62,
  ridge = 2.42

/**
 * The top storey and the roof over it, from the south to the north section. A free
 * end has windows as well, under a metal gable.
 */
export function topStorey(k: Kit, site: Feature, s: Section, n: Section, free: { south?: true; north?: true }) {
  const lift = parapet - foundationLevel(site)
  const wallS = free.south ? shifted(s, n, setBack) : s,
    wallN = free.north ? shifted(n, s, setBack) : n
  const roofS = free.south ? shifted(s, n, eaves) : s,
    roofN = free.north ? shifted(n, s, eaves) : n
  const run = (a: Vec2, b: Vec2) =>
    front(k, a, b, (w) =>
      k.at(0, lift, 0, 0, () => {
        slab(k, 0, -0.02, 0, w, head + 0.04, 0.1, glass)
        const bays = Math.max(1, Math.round(w / 1.22)),
          bay = w / bays
        for (let i = 0; i <= bays; i++) k.box(i * bay, head / 2, 0.01, 0.27, head, 0.12, steel)
        slab(k, 0, 0, 0.05, w, 0.09, 0.12, steel)
        slab(k, 0, head - 0.08, 0.05, w, 0.08, 0.12, steel)
        for (let i = 0; i < bays; i++) {
          // Every other light opens. Pale panels and blinds stand behind the rest.
          if (i % 2) slab(k, i * bay + 0.135, head - 0.4, 0.03, bay - 0.27, 0.05, 0.05, steel)
          else if (i % 3 === 0) slab(k, i * bay + 0.15, 0.1, 0.012, bay - 0.3, head - 0.2, 0.014, blind)
        }
      })
    )
  const [sw, se] = within(wallS, setBack, setBack),
    [nw, ne] = within(wallN, setBack, setBack)
  run(se, ne)
  run(nw, sw)
  if (free.south) run(sw, se)
  if (free.north) run(ne, nw)

  const [a, b] = within(roofS, eaves, eaves),
    [d, c] = within(roofN, eaves, eaves)
  const p = along(a, b, 0.5),
    q = along(d, c, 0.5)
  const at = ([x, z]: Vec2, y: number): Point => [x, lift + y, z]
  for (const [l, r, top, far] of [
    [b, c, q, p],
    [d, a, p, q],
  ]) {
    k.tri(at(l, edge), at(r, edge), at(top, ridge), zinc)
    k.tri(at(l, edge), at(top, ridge), at(far, ridge), zinc)
    front(k, l, r, (w) =>
      k.at(0, lift, 0, 0, () => {
        slab(k, 0, head, 0, w, edge - head, 0.08, zinc)
        slab(k, 0, head - 0.03, 0.02, w, 0.04, 0.5, seam)
        slab(k, 0, edge - 0.03, 0.03, w, 0.05, 0.1, seam)
        const n = Math.round(w / 0.62),
          deepness = (length(l, far) + length(r, top)) / 2 - 0.03
        const slope = Math.atan2(ridge - edge, deepness),
          long = Math.hypot(ridge - edge, deepness)
        for (let i = 0; i <= n; i++) {
          const x = Math.min(w - 0.02, Math.max(0.02, (i * w) / n))
          slab(k, x - 0.014, head, 0.025, 0.028, edge - head, 0.03, seam)
          k.box(x, (edge + ridge) / 2 + 0.02, -deepness / 2, 0.028, 0.045, long, seam, slope)
        }
      })
    )
  }
  k.rod(...at(p, ridge + 0.02), ...at(q, ridge + 0.02), 0.05, seam, 6)
  const gable = (l: Vec2, r: Vec2, top: Vec2) => {
    k.tri(at(l, head), at(r, head), at(r, edge), zinc)
    k.tri(at(l, head), at(r, edge), at(l, edge), zinc)
    k.tri(at(l, edge), at(r, edge), at(top, ridge), zinc)
    front(k, l, r, (w) =>
      k.at(0, lift, 0, 0, () => {
        slab(k, 0, head - 0.03, 0.02, w, 0.04, 0.45, seam)
        for (let i = 1; i < 15; i++) {
          const x = (i * w) / 15,
            y = edge + (ridge - edge) * (1 - Math.abs((2 * i) / 15 - 1))
          slab(k, x - 0.014, head, 0.02, 0.028, y - head, 0.03, seam)
        }
      })
    )
  }
  if (free.south) gable(a, b, p)
  if (free.north) gable(c, d, q)
}

/** Flat top of the brick around the set-back storey. */
export function ledge(k: Kit, site: Feature, ring: Vec2[]) {
  cover(k, ring, parapet - foundationLevel(site) - 0.01, lead)
}
/** Thin dark coping along one wall. */
export const coping = (k: Kit, w: number) => slab(k, -0.02, -0.03, 0.03, w + 0.04, 0.07, 0.34, black)

/** Double doors in a metal frame, from their left foot. */
export function doors(k: Kit, x: number, y: number, z: number, w: number, h: number, leaves: number) {
  slab(k, x, y, z - 0.028, w, h, 0.012, 'plateGlass:#c4d3d2')
  slab(k, x - 0.05, y + h, z + 0.02, w + 0.1, 0.06, 0.1, aluminium)
  for (const s of [-0.05, w]) slab(k, x + s, y, z + 0.02, 0.05, h, 0.1, aluminium)
  const leaf = w / leaves
  for (let i = 0; i < leaves; i++) {
    const l = x + i * leaf + 0.012,
      d = leaf - 0.024
    for (const s of [0, d - 0.085]) slab(k, l + s, y + 0.02, z, 0.085, h - 0.03, 0.05, aluminium)
    slab(k, l, y + 0.02, z - 0.002, d, 0.11, 0.046, aluminium)
    slab(k, l, y + 0.88, z - 0.002, d, 0.17, 0.046, aluminium)
    slab(k, l, y + h - 0.11, z - 0.002, d, 0.1, 0.046, aluminium)
    const pull = i % 2 ? l + 0.1 : l + d - 0.1
    k.rod(pull, y + 0.82, z + 0.06, pull, y + 1.12, z + 0.06, 0.013, 'metal:#d5d8d8', 6)
  }
}
