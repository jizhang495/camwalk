import type { Feature, Vec2 } from '../../geo'
import { opening, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { flatArch, houseSash } from './jesusLaneHouses'
import { leanTo, porch, stair } from './jesusEastHousePlan'
import { brick, door, downpipe, gable, onFront, stack, strip, wall } from './parkerParts'
import { slope } from './wesleyCourt'

// East House of Jesus College beside the drive to its sports ground, late nineteenth
// century, a twin of North House. The south end is in these photographs:
//   https://www.geograph.org.uk/photo/5503395 (17 August 2017)
//   https://www.geograph.org.uk/photo/5382243 (14 January 2017)
// They show red brick, red-brown tiles, white sashes, a stack that climbs out of a
// raised brick gable, a low room under slates and an iron stair to a red door.
// The roof is a ring round a lower flat in the 2022 height survey, with stacks and
// gables where they are drawn. The openings of the other three sides are estimates.
const red = 'brick:#b5aba2',
  tiles = 'slate:#b58c7c',
  slates = 'slate:#85888c',
  rubbed = 'brick:#c6a695',
  white = '#e9e5da',
  iron = 'metal:#23272a',
  pot = '#b06a4c',
  buff = 'stone:#cdbd9f'
const long = 24.1,
  deep = 12.05,
  eaves = 5.7,
  pitch = 1.03,
  inset = 3.5,
  well = 4.9,
  low = 7.9,
  over = 0.3
const crest = eaves + inset * pitch
type Gable = { at: number; half: number; out: number }

/** Keep the part of an outline where the value is not negative. */
function clip(ring: Vec2[], value: (p: Vec2) => number) {
  return ring.flatMap((p, i) => {
    const q = ring[(i + 1) % ring.length],
      [a, b] = [value(p), value(q)],
      kept: Vec2[] = a >= -1e-9 ? [p] : []
    if (a * b < 0 && Math.min(Math.abs(a), Math.abs(b)) > 1e-9) {
      const t = a / (a - b)
      kept.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t])
    }
    return kept
  })
}

/** One side of the ring of tiles, from the left end of its wall, with gables in it. */
function side(k: Kit, a: Vec2, b: Vec2, gables: Gable[]) {
  wall(k, a, b, (w) => {
    const height = (d: number) => (d <= inset ? eaves + d * pitch : crest + ((low - crest) * (d - inset)) / (well - inset))
    const facet = (l: number, r: number, from: number, to: number) => {
      const inner = from >= inset
      let ring: Vec2[] = inner
        ? [
            [r, to],
            [l, to],
            [l, from],
            [r, from],
          ]
        : [
            [l, from],
            [r, from],
            [r, to],
            [l, to],
          ]
      ring = clip(clip(ring, ([x, d]) => x - d), ([x, d]) => w - x - d)
      const level = inner ? to : from,
        first = ring.findIndex((p, i) => {
          const q = ring[(i + 1) % ring.length]
          return Math.abs(p[1] - level) < 1e-6 && Math.abs(q[1] - level) < 1e-6
        })
      if (first < 0 || ring.length < 3) return
      const points = [...ring.slice(first), ...ring.slice(0, first)].map(([x, d]): Point => [x - w / 2, height(d), -d])
      slope(k, tiles, ...(points as [Point, Point, Point]))
    }
    let x = -over
    for (const g of [...gables, { at: w + over + 1, half: 1, out: 0 }]) {
      const l = g.at - g.half
      if (l > x + 0.05) {
        facet(x, l, -over, inset)
        const mid = (x + l) / 2 - w / 2
        k.box(mid, eaves - over * pitch - 0.05, over / 2 - 0.02, l - x, 0.05, over, white)
        k.box(mid, eaves - over * pitch - 0.01, over + 0.04, l - x, 0.1, 0.11, iron)
      }
      x = g.at + g.half
      if (g.at > w) break
      facet(l, x, 0, inset)
      const c = g.at - w / 2,
        peak = eaves + g.half * pitch,
        z = g.out + 0.14
      slope(k, tiles, [c + g.half, eaves, z], [c + g.half, eaves, 0], [c, peak, -g.half], [c, peak, z])
      slope(k, tiles, [c - g.half, eaves, 0], [c - g.half, eaves, z], [c, peak, z], [c, peak, -g.half])
      k.rod(c, peak + 0.02, z, c, peak + 0.02, -g.half, 0.07, rubbed, 6)
      for (const s of [-1, 1]) {
        k.rod(c + s * g.half, eaves - 0.05, z - 0.03, c, peak - 0.05, z - 0.03, 0.06, buff, 4)
        // Lead in the valley.
        k.rod(c + s * g.half, eaves + 0.005, 0, c, peak + 0.005, -g.half, 0.035, 'metal:#7d8184', 4)
      }
    }
    facet(0, w, inset, well)
    k.rod(inset - w / 2, crest + 0.02, -inset, w / 2 - inset, crest + 0.02, -inset, 0.08, rubbed, 6)
    k.rod(-w / 2 - over, eaves - over * pitch + 0.01, over, inset - w / 2, crest + 0.02, -inset, 0.07, rubbed, 6)
  })
}

/** Tall sash between a pale lintel and a pale sill, or under a flat arch where it is low. */
const sash = (k: Kit) => (o: Opening) => {
  if (o.head > 5) k.box(o.x, o.head + 0.11, 0.01, o.w + 0.34, 0.22, 0.07, buff)
  else flatArch(k, o, 0.28, 0.1, rubbed, 0.008)
  houseSash(k, o, { columns: o.w > 1.3 ? 2 : 1, rows: 1, trim: white, sill: buff })
}

export function jesusEastHouse(k: Kit, site: Feature) {
  onFront(k, site, 2, (_, base) => {
    const lights = sash(k),
      upper = (x: number, w = 1.1) => opening(x, w, 3.7, 5.2, 0.11),
      lower = (x: number, w = 1.15) => opening(x, w, 0.95, 2.65, 0.11)
    // The long side to the drive.
    const c = (porch.l + porch.r) / 2,
      entry = opening(c, 1.15, 0.14, 2.45, 0.2)
    brick(
      k,
      [0, 0],
      [long, 0],
      base,
      eaves,
      red,
      [
        ...[1.7, 4.4, 7.3, 10.1, 13.2, 15.7, 22.5].map((x) => upper(x)),
        upper(c, 1.7),
        ...[2.1, 5.2, 8.4, 11.6, 14.8, 22.5].map((x) => lower(x)),
        entry,
      ],
      (o) => (o.sill === 0.14 ? door(k, o, 'enamel:#7c2622', { light: 0.35, bars: 2, frame: white }) : lights(o))
    )
    for (const x of [0.35, 12.3, long - 0.4]) downpipe(k, x, 0, base, eaves - 0.35, iron)
    k.box(long / 2, 3.15, 0.012, long, 0.16, 0.07, rubbed)
    // Pale porch with a lead top.
    const face = porch.out - 0.16
    k.box(c, 0.07, porch.out / 2, porch.r - porch.l, 0.16, porch.out, 'stone:#b9b0a0')
    for (const s of [-1, 1]) {
      k.box(c + s * 1.4, 1.45, face, 0.34, 2.75, 0.32, 'stone:#d8cdb8')
      k.box(c + s * 1.4, 1.45, 0.05, 0.3, 2.75, 0.12, 'stone:#d8cdb8')
    }
    k.box(c, porch.high - 0.32, porch.out / 2, porch.r - porch.l + 0.1, 0.34, porch.out + 0.06, 'stone:#d8cdb8')
    k.box(c, porch.high - 0.1, porch.out / 2 + 0.02, porch.r - porch.l + 0.24, 0.1, porch.out + 0.16, 'stone:#d8cdb8')
    k.box(c, porch.high - 0.03, porch.out / 2, porch.r - porch.l + 0.1, 0.04, porch.out, 'metal:#7d8184')

    // North end, with its step at the back.
    brick(k, [long, 0], [long, -5.67], base, eaves, red, [upper(1.5), upper(4.1), lower(1.5), lower(4.1)], lights)
    brick(k, [long, -5.67], [23.3, -5.67], base, eaves, red)
    brick(k, [23.3, -5.67], [23.3, -12.5], base, eaves, red, [upper(3.4), lower(3.4)], lights)
    k.box(23.75, eaves - 0.37, -8.9, 0.9, 0.05, 6.4, white)

    // West side to the sports ground: two gabled bays, then a low range.
    const bays: Gable[] = [
      { at: long - 21.04, half: 2.26, out: 12.5 - deep },
      { at: long - 15.93, half: 2.02, out: 13.11 - deep },
    ]
    const bay = (l: number, r: number, z: number, half: number) => {
      brick(k, [r, z], [l, z], base, eaves - 0.2, red, [upper(half, 1.7), lower(half, 1.7)], lights)
      gable(k, [r, z], [l, z], eaves - 0.2, [[0, eaves], [half, eaves + half * pitch - 0.03], [r - l, eaves]], red)
    }
    bay(18.78, 23.3, -12.5, 2.26)
    bay(13.91, 17.95, -13.11, 2.02)
    brick(k, [18.78, -12.5], [18.78, -11.1], base, eaves, red)
    brick(k, [18.78, -11.1], [17.95, -11.1], base, eaves, red)
    brick(k, [17.95, -11.1], [17.95, -13.11], base, eaves, red)
    k.box(18.36, eaves - 0.37, -11.6, 0.83, 0.05, 1.1, white)
    brick(k, [13.91, -13.11], [13.91, -deep], base, eaves, red)
    brick(k, [13.91, -deep], [0, -deep], base, eaves, red, [2.2, 5.4, 8.6, 11.9].map((x) => upper(x)), lights)
    brick(k, [5.01, -14.1], [5.01, -deep], base, 2.5, red)
    brick(k, [13.87, -deep], [13.87, -14.1], base, 2.5, red)
    k.tri([5.01, 2.5, -14.1], [5.01, 2.5, -deep], [5.01, 3.55, -deep], red)
    k.tri([13.87, 2.5, -deep], [13.87, 2.5, -14.1], [13.87, 3.55, -deep], red)
    brick(
      k,
      [13.87, -14.1],
      [5.01, -14.1],
      base,
      2.5,
      red,
      [opening(1.5, 1.1, 0.95, 2.15, 0.1), opening(4.3, 1.1, 0.95, 2.15, 0.1), opening(7.2, 0.95, 0.06, 2.12, 0.1)],
      (o) => (o.sill < 0.5 ? door(k, o, 'enamel:#7c2622', { light: 0, frame: white }) : lights(o))
    )
    slope(k, slates, [13.97, 2.42, -14.28], [4.91, 2.42, -14.28], [4.91, 3.56, -deep], [13.97, 3.56, -deep])
    k.box(9.44, 2.38, -14.33, 9.1, 0.1, 0.1, iron)
    brick(k, [5.01, -deep], [4.99, -deep], base, eaves, red)

    // South end: sashes under the eaves on the left, the gable with its stack on the right.
    const g = deep - 2.6,
      high = eaves + 2.5 * pitch
    const s0 = (z: number) => deep + z,
      way = 5.7,
      away = opening(way, 0.95, stair.level + 0.03, stair.level + 2.05, 0.12),
      ground = opening(way, 0.95, 0.06, 2.5, 0.12)
    brick(
      k,
      [0, -deep],
      [0, 0],
      base,
      eaves - 0.2,
      red,
      [
        opening(1.6, 0.95, 3.68, 4.98, 0.11),
        opening(3.35, 0.95, 3.68, 4.98, 0.11),
        away,
        ground,
        opening(g - 1.75, 0.72, 3.4, 5.15, 0.11),
        opening(g + 1.75, 0.72, 3.4, 5.15, 0.11),
      ],
      (o) =>
        o.x === away.x - deep / 2
          ? door(k, o, 'enamel:#b3261f', { light: 0.42, bars: 2, frame: '#b3261f' })
          : o.head < 5
            ? houseSash(k, o, { columns: 1, rows: 1, trim: white })
            : lights(o)
    )
    gable(k, [0, -5.1], [0, -0.1], eaves - 0.2, [[0, eaves], [2.5, high - 0.03], [5, eaves]], red)
    wall(k, [0, -deep], [0, 0], (w) => {
      const m = g - w / 2
      // Raised brick climbs to the stack between moulded bands.
      for (const u of [-0.62, 0.62]) strip(k, m + u, 0.2, 0.08, eaves, high - 0.75, rubbed)
      k.box(m, eaves - 0.02, 0.05, 4.7, 0.13, 0.13, rubbed)
      k.box(m, eaves + 0.62, 0.05, 3.3, 0.1, 0.12, rubbed)
      for (const s of [-1, 1]) k.box(m + s * 1.05, eaves + 1.02, 0.04, 0.9, 0.09, 0.1, buff, 0, 0, -s * 0.78)
      k.box(0, 3.02, 0.012, w, 0.14, 0.07, rubbed)
      // Low arch filled with brick beside the ground floor door.
      const x = 3.1 - w / 2,
        n = 8,
        p = (r: number, v: number): Point => [x + r * Math.sin(v), 0.95 + r * Math.cos(v), 0.02]
      for (let i = 0; i < n; i++) {
        const [t, u] = [i, i + 1].map((j) => (j / n - 0.5) * 1.3)
        k.tri(p(1.38, t), p(1.6, u), p(1.6, t), rubbed)
        k.tri(p(1.38, t), p(1.38, u), p(1.6, u), rubbed)
      }
      for (const s of [-1, 1]) k.box(x + s * 0.93, 1.02, 0.004, 0.2, 2.05, 0.03, rubbed)
      downpipe(k, 4.72 - w / 2, 0, base, eaves - 0.35, iron)
      // Iron landing over the ground floor door, and a stair down in front of it.
      const near = s0(stair.near) - w / 2,
        flat = near - 1.05,
        far = s0(stair.far) - w / 2,
        left = near - 2.3,
        edge = stair.out,
        outer = stair.out + stair.wide,
        steps = 16
      k.box((left + near) / 2, stair.level - 0.04, edge / 2, near - left, 0.08, edge, iron)
      k.box((flat + near) / 2, stair.level - 0.04, (edge + outer) / 2, near - flat, 0.08, outer - edge, iron)
      for (let i = 1; i < steps; i++) {
        const f = i / steps
        k.box(far + (flat - far) * f, stair.level * f, (edge + outer) / 2, 0.24, 0.035, stair.wide - 0.08, iron)
      }
      const guard = (a: number, b: number, z: number) => {
        const m = Math.round((b - a) / 0.14)
        for (let i = 0; i <= m; i++) k.box(a + ((b - a) * i) / m, stair.level + 0.48, z, 0.018, 0.96, 0.018, iron)
        k.box((a + b) / 2, stair.level + 0.97, z, b - a + 0.04, 0.04, 0.05, iron)
      }
      guard(left, flat, edge - 0.03)
      guard(flat, near, outer - 0.03)
      k.at(near - 0.02, 0, outer / 2, Math.PI / 2, () => guard(-outer / 2, outer / 2, 0))
      k.at(left + 0.02, 0, edge / 2, Math.PI / 2, () => guard(-edge / 2, edge / 2, 0))
      for (const z of [edge + 0.03, outer - 0.03]) {
        k.rod(far, 0, z, flat, stair.level - 0.05, z, 0.05, iron, 4)
        k.rod(far, 0.98, z, flat, stair.level + 0.95, z, 0.022, iron, 6)
        for (let i = 0; i <= 20; i++) {
          const f = i / 20
          k.box(far + (flat - far) * f, stair.level * f + 0.48, z, 0.018, 0.98, 0.018, iron)
        }
      }
      for (const [x, z] of [
        [left + 0.05, edge - 0.05],
        [near - 0.05, outer - 0.05],
      ])
        k.box(x, stair.level / 2 - 0.05, z, 0.07, stair.level, 0.07, iron)
    })
    // Low room under slates before the gable.
    const { near, far, out, low: foot, high: head } = leanTo
    brick(k, [-out, far], [-out, near], base, foot, red)
    brick(k, [0, far], [-out, far], base, foot, red)
    brick(k, [-out, near], [0, near], base, foot, red, [opening(0.95, 0.85, 0.06, 2.05, 0.1)], (o) =>
      door(k, o, 'enamel:#6d2a26', { light: 0, frame: '#6d2a26' })
    )
    k.tri([0, foot, far], [-out, foot, far], [0, head, far], red)
    k.tri([-out, foot, near], [0, foot, near], [0, head, near], red)
    slope(k, slates, [-out - 0.16, foot - 0.07, far - 0.1], [-out - 0.16, foot - 0.07, near + 0.1], [0, head, near + 0.1], [0, head, far - 0.1])
    k.box(-out - 0.2, foot - 0.1, (near + far) / 2, 0.1, 0.1, near - far + 0.2, iron)

    // Ring of tiles round a lead flat.
    side(k, [0, 0], [long, 0], [{ at: c, half: 2.05, out: 0 }])
    gable(k, [c - 2.05, 0], [c + 2.05, 0], eaves - 0.01, [[0, eaves], [2.05, eaves + 2.05 * pitch - 0.03], [4.1, eaves]], red)
    side(k, [long, 0], [long, -deep], [])
    side(k, [long, -deep], [0, -deep], bays)
    side(k, [0, -deep], [0, 0], [{ at: g, half: 2.5, out: 0 }])
    k.box(long / 2, low - 0.02, -deep / 2, long - 2 * well + 0.1, 0.06, deep - 2 * well + 0.1, 'metal:#8b9092')
    k.box(0.42, 11.42, -2.6, 1.06, 0.2, 1.76, buff)
    stack(k, [0.42, -2.6], [0.8, 1.5], 7, 11.6, red, [pot, pot, pot], 0.6)
    stack(k, [3.4, -8.9], [1.5, 0.75], 7.6, 11.3, red, [pot, pot, pot], 0.6)
    stack(k, [12, -3.5], [0.75, 1.6], 7.8, 11, red, [pot, pot, pot, pot], 0.6)
    stack(k, [19, -4.1], [0.75, 1.5], 7.8, 11, red, [pot, pot, pot], 0.6)
  })
  return true
}
