import type { Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { plate } from '../regional/bodleyMasonry'
import { vicarageFront, vicarageHedge } from '../regional/jesusLanePlan'
import { hedge } from '../regional/placeParts'
import { frameOf } from '../regional/solidSpans'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { masonry, mix, opening, panel, type Opening, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// The Round Church Vicarage closes the north end of All Saints Flats and
// repeats their brick, tiles and boarded windows. The street front carries on
// the band of upper windows between brick strips and the last two of nine
// rooflights.
// https://www.greatercambridgeplanning.org/media/j3gpyk2g/manor-street.pdf (street front, dated to the 1980s)
// https://www.geograph.org.uk/photo/5945363 (28 May 2018, upper windows beyond the party wall)
// The front eaves and the street slope continue those of the flats. Ridge
// 10.3 m, garden eaves 5.6 m, and the hip that runs on down to 3.1 m over the
// northern wing are from the public laser survey. The hedge hides the ground
// floor in both views. Its door and windows, and all openings on the north and
// west, are estimates.
const brick = 'stock:#cb9c86',
  course = 'stock:#b98a75',
  tile = 'slate:#b08370',
  timber = '#5b4033',
  board = 'matte:#6d4a36',
  iron = 'metal:#242322',
  lead = '#83888a',
  lining = '#7a5347'
/** Heights count from the foundation of the flats, so that eaves, gutters and
 * the band of windows meet at the party wall. */
const datum = 2.063
const eaves = 6,
  pitch = 5.8 / 5.9,
  sill = 4.42,
  head = 5.64
/** Mapped corner of the street front, and the depth of house and wing. */
const north = 11.06,
  back = 11.27,
  end = 14.03,
  stub = 7.2,
  west = 15.76
const crown = 4.42,
  ridge = eaves + crown * pitch,
  garden = 5.6,
  fall = (ridge - garden) / (back - crown),
  low = eaves - (end - north) * pitch,
  gableTop = 4.7
type Bay = { from: number; to: number; window: [number, number]; lights: number }
export const upper: Bay[] = [
  { from: 0.95, to: 4.7, window: [1.4, 4.35], lights: 4 },
  { from: 5.7, to: 10.3, window: [6.05, 9.2], lights: 4 },
]
/** Distance from the party wall, and width. */
export const rooflights: Vec2[] = [
  [1.05, 0.94],
  [4.75, 0.78],
]

function joinery(k: Kit, o: Opening, lights: number, tint = 0) {
  const h = o.head - o.sill,
    y = (o.sill + o.head) / 2,
    z = -o.depth,
    pitch = o.w / lights
  panel(k, o.x, y, z, o.w, h, 'glass:#4b545a', 0.95, 0.72)
  for (let i = 0; i < lights; i++) {
    const x = o.x + (i + 0.5 - lights / 2) * pitch
    if ((i + tint) % 3 === 1)
      panel(k, x + pitch * 0.12, y, z + 0.006, pitch * 0.62, h - 0.1, 'glass:#a9aca8', 0.95, 0.72)
    for (const s of [-1, 1]) {
      k.box(x + s * (pitch / 2 - 0.045), y, z + 0.035, 0.07, h, 0.075, timber)
      k.box(x, y + s * (h / 2 - 0.045), z + 0.035, pitch - 0.1, 0.07, 0.075, timber)
    }
  }
}
function boarding(k: Kit, a: number, b: number) {
  const n = Math.max(1, Math.round((b - a) / 0.16)),
    w = (b - a) / n
  for (let i = 0; i < n; i++)
    k.box(a + (i + 0.5) * w, (sill + head) / 2, -0.075, w - 0.012, head - sill, 0.05, board)
}
/** Casement with a timber sill below a course of upright bricks. */
function plain(k: Kit, o: Opening, lights: number, tint = 0, arch = true) {
  joinery(k, o, lights, tint)
  k.box(o.x, o.sill - 0.03, 0.01, o.w + 0.02, 0.075, 0.13, timber)
  if (arch) k.box(o.x, o.head + 0.11, -0.02, o.w + 0.24, 0.215, 0.066, course)
}
function gutter(k: Kit, w: number, y: number, pipes: number[], base: number) {
  k.box(0, y - 0.08, 0.33, w + 0.1, 0.1, 0.12, iron)
  k.box(0, y, 0.14, w, 0.06, 0.32, timber)
  for (const x of pipes) {
    k.cyl(x, (y - 0.2 + base) / 2, 0.13, 0.042, 0.042, y - 0.2 - base, iron, 7)
    k.rod(x, y - 0.22, 0.13, x, y - 0.12, 0.32, 0.042, iron, 7)
  }
}

/** One slope as [distance along the eaves, distance up the slope]. Restart
 * the tiles every 26 courses, as on the roof of the flats. */
function tiles(k: Kit, ring: Vec2[], at: (a: number, up: number) => Point) {
  const high = Math.max(...ring.map((p) => p[1]))
  const cut = (line: Vec2[], y: number, keep: 1 | -1) =>
    line.flatMap((p, i): Vec2[] => {
      const q = line[(i + 1) % line.length],
        [d, e] = [keep * (p[1] - y), keep * (q[1] - y)]
      const kept: Vec2[] = d >= 0 ? [p] : []
      if (d * e < 0) kept.push([p[0] + ((q[0] - p[0]) * d) / (d - e), y])
      return kept
    })
  for (let y = Math.min(...ring.map((p) => p[1])), i = 0; y < high - 1e-6; y += 2.701, i++) {
    const strip = cut(cut(ring, y, 1), y + 2.701, -1)
    const uv = strip.map(([a, up]): Vec2 => [a + i * 1.13, up - y])
    for (let j = 2; j < strip.length; j++)
      k.tri(at(...strip[0]), at(...strip[j - 1]), at(...strip[j]), tile, [uv[0], uv[j - 1], uv[j]])
  }
}

function roof(k: Kit) {
  // u runs along the street from the party wall, v away from the street.
  const slant = Math.hypot(1, pitch),
    slantW = Math.hypot(1, fall)
  const lip = 0.34
  const street = (u: number, up: number): Point => [u, eaves + (up / slant) * pitch, -up / slant]
  const over = -lip * slant
  tiles(
    k,
    [
      [0, over],
      [north + lip, over],
      [north - crown, crown * slant],
      [0, crown * slant],
    ],
    street
  )
  // The hip and the wing lie in one plane. Its lower part starts behind the front.
  const hip = (v: number, up: number): Point => [north - up / slant, eaves + (up / slant) * pitch, -v]
  const edge = (h: number) => back - (h - garden) / fall
  tiles(
    k,
    [
      [-lip, over],
      [3.27, over],
      [3.27, 0],
      [edge(eaves), 0],
      [crown, crown * slant],
    ],
    hip
  )
  const foot = -(end + 0.3 - north) * slant
  const meet = -((eaves - garden) / pitch) * slant
  tiles(
    k,
    [
      [3.05, foot],
      [back, foot],
      [back, meet],
      [edge(eaves), 0],
      [3.05, 0],
    ],
    hip
  )
  const rear = (u: number, up: number): Point => [u, garden + (up / slantW) * fall, up / slantW - back]
  const top = (back - crown) * slantW
  tiles(
    k,
    [
      [0, 0],
      [north + (eaves - garden) / pitch, 0],
      [north - crown, top],
      [0, top],
    ],
    rear
  )
  tiles(
    k,
    [
      [0, -0.3 * slantW],
      [stub - 0.1, -0.3 * slantW],
      [stub - 0.1, 0],
      [0, 0],
    ],
    rear
  )
  // Low gable over the western end of the wing.
  const mid = (stub + end) / 2,
    half = (end - stub) / 2,
    lean = (gableTop - low) / half,
    slantS = Math.hypot(1, lean)
  for (const s of [-1, 1])
    tiles(
      k,
      [
        [back, -0.3 * slantS],
        [west + 0.12, -0.3 * slantS],
        [west + 0.12, half * slantS],
        [back, half * slantS],
      ],
      (v, up) => [mid + s * (half - up / slantS), low + (up / slantS) * lean, -v]
    )
  k.rod(mid, gableTop + 0.02, -back, mid, gableTop + 0.02, -west - 0.12, 0.09, 'slate:#a87a66', 6)
  const peak: Point = [north - crown, ridge + 0.02, -crown]
  k.rod(0, ridge + 0.02, -crown, ...peak, 0.1, 'slate:#a87a66', 6)
  k.rod(...peak, north + lip, eaves - lip * pitch + 0.03, lip, 0.085, 'slate:#a87a66', 6)
  k.rod(...peak, north + (eaves - garden) / pitch, garden + 0.03, -back, 0.085, 'slate:#a87a66', 6)
  for (let i = 0; i < 4; i++) k.box(0.9 + i * 1.7, ridge + 0.12, -crown, 0.46, 0.12, 0.24, 'matte:#5d4238')
  // Brick between the garden slope and the low roof of the wing.
  k.at(0, 0, -back, Math.PI, () =>
    plate(
      k,
      [
        [-stub, low - 0.2],
        [-end, low - 0.2],
        [-end, low],
        [-north - (eaves - garden) / pitch, garden],
        [-stub, garden],
      ],
      [],
      0,
      brick
    )
  )
}
const rake = Math.atan(pitch)
function rooflight(k: Kit, x: number, w: number) {
  const depth = 1.92,
    y = eaves + depth * pitch,
    l = 1.36
  const lift = (n: number): Vec2 => [y + n * Math.cos(rake), -depth + n * Math.sin(rake)]
  const [a, b] = lift(0.045),
    [c, d] = lift(0.096),
    down = l / 2 + 0.09
  k.box(x, a, b, w, 0.12, l, 'metal:#4a4c4d', rake)
  k.box(x, c, d, w - 0.17, 0.03, l - 0.18, 'glass:#8fa0ab', rake)
  k.box(x, a - down * Math.sin(rake) - 0.02, b + down * Math.cos(rake), w + 0.12, 0.03, 0.2, lead, rake)
}

export default {
  id: 'w100328263',
  name: 'Round Church Vicarage',
  view: [424, -449, 414.2, -445, 4.2],
  wall: brick,
  roof: tile,
  mass(k, site) {
    const p = site.points as Vec2[]
    const level = foundationLevel(site),
      lift = datum - level,
      inside = k.scope === 'building'
    const wall = (a: Vec2, b: Vec2, paint: (w: number, base: number, step: (x: number) => number) => void) => {
      const [x, z] = mix(a, b, 0.5),
        w = length(a, b),
        yaw = yawOf(a, b)
      const base = (inside ? -0.12 : wallProfile(a, b, level, -0.12).base) - lift
      const step = (u: number) => {
        if (inside) return 0.09 - lift
        const [q, r] = mix(a, b, 0.5 + u / w)
        return walkHeight(q + 0.4 * Math.sin(yaw), r + 0.4 * Math.cos(yaw)) - datum + 0.09
      }
      k.at(x, lift, z, yaw, () => paint(w, base, step))
    }
    // Street front.
    wall(p[2], p[3], (w, base, step) => {
      const at = (u: number) => u - w / 2
      const bays = upper.map((b) => opening(at((b.from + b.to) / 2), b.to - b.from, sill, head, 0.12))
      const lower = [opening(at(2.6), 1.62, 1.32, 2.82, 0.11), opening(at(8.2), 1.62, 1.32, 2.82, 0.11)]
      const foot = step(at(5.2)),
        door = opening(at(5.2), 0.96, foot, foot + 2.14, 0.24)
      masonry(k, w, base, eaves, brick, [...bays, ...lower, door], lining)
      upper.forEach((b, i) => {
        const [l, r] = b.window
        panel(k, bays[i].x, (sill + head) / 2, -0.12, bays[i].w, head - sill, timber, 0.7, 0.5)
        joinery(k, opening(at((l + r) / 2), r - l, sill, head, 0.1), b.lights, i)
        boarding(k, at(b.from), at(l))
        boarding(k, at(r), at(b.to))
        k.box(bays[i].x, sill - 0.03, 0.005, bays[i].w, 0.07, 0.11, timber)
      })
      lower.forEach((o, i) => plain(k, o, 2, i))
      for (const u of [0.45, 10.68])
        k.box(at(u), (eaves + base) / 2 - 0.13, -0.02, 0.43, eaves - 0.28 - base, 0.15, brick)
      k.box(at(5.2), 4.3, -0.02, 0.43, 2.84, 0.15, brick)
      k.box(door.x, foot + 1.06, -0.2, 0.98, 2.12, 0.05, '#3f2f28')
      k.box(door.x, foot + 1.42, -0.165, 0.5, 0.95, 0.02, 'glass:#4b545a')
      k.box(door.x + 0.36, foot + 1.02, -0.15, 0.04, 0.2, 0.05, 'metal:#a3a6a7')
      k.box(door.x, foot - 0.05, 0.02, 1.15, 0.1, 0.6, 'flags:#b9b0a2')
      k.box(door.x, foot + 2.27, -0.02, 1.22, 0.215, 0.066, course)
      gutter(k, w, eaves - 0.3, [at(0.12), at(10.94)], base)
      for (const [u, l] of rooflights) rooflight(k, at(u), l)
      k.at(-w / 2, 0, 0, 0, () => roof(k))
    })
    // Northern wing, garden side and western stub.
    const lights = (w: number, base: number, top: number, list: [Opening, number][]) => {
      masonry(
        k,
        w,
        base,
        top,
        brick,
        list.map(([o]) => o),
        lining
      )
      list.forEach(([o, n], i) => plain(k, o, n, i, o.head + 0.23 < top))
    }
    wall(p[3], p[4], (w, base) => lights(w, base, eaves, [[opening(0, 1.1, 4.42, 5.64, 0.11), 2]]))
    wall(p[4], p[5], (w, base) => {
      lights(w, base, low, [[opening(0, 1.3, 1.25, 2.55, 0.11), 2]])
      plate(
        k,
        [
          [-w / 2, low],
          [w / 2, low],
          [-w / 2, eaves],
        ],
        [],
        0,
        brick
      )
    })
    wall(p[5], p[6], (w, base) => {
      lights(w, base, low, [
        [opening(-3.6, 1.6, 1.25, 2.55, 0.11), 2],
        [opening(0.4, 1.6, 1.25, 2.55, 0.11), 2],
        [opening(4.2, 0.9, 1.25, 2.55, 0.11), 1],
      ])
      gutter(k, w, low - 0.26, [w / 2 - 0.2], base)
    })
    wall(p[6], p[7], (w, base) => {
      lights(w, base, low, [[opening(0, 1.6, 1.05, 2.55, 0.11), 2]])
      plate(
        k,
        [
          [-w / 2, low],
          [w / 2, low],
          [0, gableTop],
        ],
        [],
        0,
        brick
      )
    })
    wall(p[7], p[0], (w, base) => {
      lights(w, base, low, [[opening(0.2, 1.8, 0.5, 2.55, 0.11), 2]])
      gutter(k, w, low - 0.16, [], base)
    })
    wall(p[0], p[1], (w, base) => {
      lights(
        w,
        base,
        garden,
        [-1.7, 1.7].flatMap((x): [Opening, number][] => [
          [opening(x, 1.6, 1.25, 2.55, 0.11), 2],
          [opening(x, 1.6, 3.85, 5.05, 0.11), 2],
        ])
      )
      gutter(k, w, garden - 0.2, [w / 2 - 0.2], base)
    })
    // The hedge of the front garden hides the ground floor from the street.
    if (!inside) {
      const at = frameOf(...vicarageFront(p)),
        { from, to, out, deep, high } = vicarageHedge
      hedge(k, [at(from, out), at(to, out)], high, deep, '#86a05a')
    }
    return true
  },
} satisfies BuildingDetail
