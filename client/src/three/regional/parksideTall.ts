import type { Feature, Vec2 } from '../../geo'
import { opening, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { areaRail } from './clarendonParts'
import { flagged } from './earlStreetParts'
import { shutterGhosts } from './emmanuelRoadParts'
import { flatArch, houseSash } from './jesusLaneHouses'
import { ivy } from './maltingLaneParts'
import {
  archedDoor,
  both,
  brick,
  door,
  downpipe,
  floor,
  gable,
  gault,
  lead,
  onFront,
  sill,
  sixes,
  sooty,
  stack,
  yellow,
  type Grade,
} from './parkerParts'
import { cap } from './parksideFronts'
import {
  area,
  bushes,
  climber,
  doors,
  forward,
  passage,
  range,
  tall,
  tallAt,
  tallRails,
} from './parksideRowPlan'
import { bins, bikes } from './parkerFurniture'
import { slope } from './wesleyCourt'

// 23, 24 and 25 Parkside: three tall houses with their round-arched doors, and the lower
// wing beside the college drive. Front: https://www.geograph.org.uk/photo/3811179
// (26 October 2013), /5781320 and /5781321 (10 February 2018). Heights and depths follow the
// 2022 survey. The rear windows are estimated.
const slates = 'slate:#8b8c90',
  glass = 'glass:#354153',
  brown = 'stock:#a5a196',
  navy = 'enamel:#25315c',
  white = 'enamel:#efeee9',
  buff = '#c9a878',
  red = '#a05b45'
/** Window columns from the left end of the three houses. */
const columns = [2.15, 4.95, 10.3, 13.25, 16.4, 19.05]
const eaves = 9.72

const light = (k: Kit) => (o: Opening) => houseSash(k, o, { ...sixes, glass, trim: white, sill: '#e9e6dc' })

export function parksideTall(k: Kit, site: Feature) {
  onFront(k, site, tall.edge, (_, base, grade) =>
    k.at(0, 0, forward, 0, () => {
      const at: Grade = (x, z) => grade(x, z + forward)
      front(k, base)
      backs(k, base)
      roof(k)
      if (k.scope === 'district') garden(k, at)
    })
  )
  flagged(k, tallAt(-0.35, area.out(0)), tallAt(area.end, area.out(area.end)), ['w64759007'])
  // The pavement runs on to both sides of the drive.
  for (const [a, b] of [
    [area.end, 24.75],
    [28.5, 29.9],
  ])
    flagged(k, tallAt(a, 3.05), tallAt(b, 3.05), ['w64759007'])
  if (k.scope === 'building') return
  bikes(k, [
    { at: tallAt(3.6, 2.75), yaw: heading, kind: 1 },
    { at: tallAt(15.95, 2.75), yaw: heading, kind: 2 },
    { at: tallAt(17.5, 2.7), yaw: heading + 0.1, kind: 0 },
  ])
  bins(k, [
    { at: tallAt(9.6, 2.55), yaw: heading, kind: 1 },
    { at: tallAt(11.75, 2.55), yaw: heading, kind: 0 },
    { at: tallAt(22.3, 2.3), yaw: heading, kind: 2 },
  ])
}
const [from, to] = [tallAt(0, 0), tallAt(1, 0)]
const heading = Math.atan2(from[1] - to[1], to[0] - from[0])

function front(k: Kit, base: number) {
  const { l, r, wing, back } = range
  const rows: [number, number][] = [
    [7.3, 8.95],
    [4.4, 6.22],
  ]
  const windows = [
    ...columns.flatMap((x) => rows.map(([a, b]) => opening(x, 1.02, a, b, 0.12))),
    ...[4.95, 10.3, 16.4].map((x) => opening(x, 1.06, 1.27, 3.12, 0.12)),
  ]
  const ways = doors.map((x) => opening(x, 1.06, 0.36, 3.3, 0.2))
  // Joinery is placed from the middle of the wall, so shift the frame to the left end.
  brick(
    k,
    [l, 0],
    [r, 0],
    base,
    eaves,
    gault,
    [...windows, ...ways].map((o) => ({ ...o, x: o.x - l }))
  )
  for (const o of windows) {
    light(k)(o)
    flatArch(k, o, 0.27, 0.1, yellow)
    // Darker brick shows where shutters once hung.
    if (o.sill > 4) shutterGhosts(k, o, 'stock:#8d9294')
  }
  for (const o of ways) {
    archedDoor(k, o, gault, navy, { ribs: 0, impost: '#e9e6dc', wide: 0.3 })
    k.box(o.x, 0.28, 0.12, 1.3, 0.2, 0.5, 'stone:#b5ac9b')
    k.box(o.x, 0.16, 0.34, 1.5, 0.22, 0.7, 'stone:#b5ac9b')
    k.box(o.x + 0.02, 2.02, -0.13, 0.16, 0.07, 0.02, '#e9e6dc')
  }
  // The foot of the wall is painted white behind the railings.
  const gaps = [l, ...doors.flatMap((x) => [x - 0.75, x + 0.75]), r]
  for (let i = 0; i < gaps.length; i += 2) {
    const d = gaps[i + 1] - gaps[i]
    if (d > 0.5) k.box((gaps[i] + gaps[i + 1]) / 2, 0.2, 0.012, d, 0.62, 0.024, 'paintedStock:#e8e5db')
  }
  ivy(k, [climber.u - climber.w / 2, climber.u + climber.w / 2], [0.3, climber.high], { seed: 5, per: 26 })
  downpipe(k, l + 6.4, 0, 0, eaves - 0.15)
  downpipe(k, r - 0.25, 0, 7.6, eaves - 0.15)
  // The lower wing stands back from the front, in browner brick.
  const holes = [opening(1.7, 1, 0.95, 2.75, 0.12), opening(1.7, 1, 3.95, 5.65, 0.12)]
  brick(k, [r, -back], [wing, -back], base, 7.5, brown, holes)
  k.at((r + wing) / 2, 0, -back, 0, () => {
    for (const o of holes) {
      const p = { ...o, x: o.x - (wing - r) / 2 }
      light(k)(p)
      flatArch(k, p, 0.26, 0.09, 'stock:#b49a80')
    }
  })
  brick(k, [r, 0], [r, -back - 0.02], base, eaves, gault)
  k.box((r + wing) / 2 + 0.1, 7.5, -back + 0.14, wing - r + 0.2, 0.08, 0.3, white)
  k.box((r + wing) / 2 + 0.1, 7.56, -back + 0.28, wing - r + 0.4, 0.1, 0.11, 'metal:#2b2b2a')
  // The blue door of the passage beside No. 22.
  const { v, high } = passage,
    p = opening((passage.l + passage.r) / 2, 0.86, 0.06, 2.1, 0.1)
  brick(k, [passage.l - 0.1, v], [l, v], base, high, brown, [{ ...p, x: p.x + 0.1 - passage.l }])
  k.at(0, 0, v, 0, () => door(k, p, navy, { light: 0.02, bars: 0 }))
  k.box((passage.l + l) / 2, high + 0.03, v - 0.1, l - passage.l + 0.12, 0.08, 0.32, 'stone:#a8a192')
  brick(k, [l, v - 0.22], [passage.l - 0.1, v - 0.22], base, high, brown)
}

function backs(k: Kit, base: number) {
  const { l, r, deep, wing, back, rear, inner } = range
  brick(k, [l, -deep], [l, 0], base, eaves, sooty)
  const ups = (list: number[], a: number, b: number, w = 0.95) => list.map((x) => opening(x, w, a, b, 0.12))
  // From the right-hand end, as seen from the yard.
  const yard = [1.4, 4, 7.4, 10.4, 13.2]
  brick(
    k,
    [inner, -deep],
    [l, -deep],
    base,
    eaves,
    sooty,
    [
      ...ups(yard, 7.1, 8.7),
      ...ups(yard, 4.2, 5.9),
      ...ups([1.4, 7.4, 13.2], 1, 2.7),
      ...ups([4, 10.4], 0.1, 2.2, 0.9),
    ],
    (o) => (o.sill < 0.5 ? door(k, o, 'enamel:#3a4a44') : light(k)(o))
  )
  brick(k, [r, -deep], [inner, -deep], base, eaves, sooty)
  brick(k, [r, -back], [r, -deep], 7, eaves, gault)
  // Side of the lower wing along the drive.
  brick(k, [wing, -back], [wing, -11.7], base, 7.5, brown, [opening(5.4, 0.95, 4, 5.6, 0.12)], light(k))
  brick(k, [wing, -11.7], [r, -11.7], 3.5, 7.5, brown)
  // Rear rooms, falling in two steps towards the college.
  const mid = 19.4,
    end = -16.2
  brick(
    k,
    [inner, end],
    [inner, -deep],
    base,
    6.1,
    brown,
    [...ups([1.5, 4.8], 3.9, 5.4), ...ups([1.5, 4.8], 1, 2.6)],
    light(k)
  )
  brick(k, [mid, end], [inner, end], base, 6.1, brown, ups([1.8], 3.7, 5.2), light(k))
  brick(k, [mid, -deep], [mid, end], 3.5, 6.1, brown)
  gable(
    k,
    [mid, end],
    [inner, end],
    6.1,
    [
      [0, 6.1],
      [1.8, 7.7],
      [3.6, 6.1],
    ],
    brown
  )
  brick(k, [wing, -11.7], [wing, -rear], base, 3.6, brown, ups([3.4], 1, 2.4), light(k))
  brick(k, [wing, -rear], [inner, -rear], base, 3.1, brown, ups([1.9, 5.4], 1, 2.4, 1.3), light(k))
  brick(k, [inner, -rear], [inner, end], base, 3.1, brown)
}

function roof(k: Kit) {
  const { l, r, deep, wing, back, rear, inner } = range,
    o = 0.36,
    e = eaves - 0.2,
    y = 13.05
  const a: Point = [l - o, e, o],
    b: Point = [r + o, e, o],
    c: Point = [r + o, e + 0.1, -deep - o],
    d: Point = [l - o, e + 0.1, -deep - o],
    p: Point = [l + 3.6, y, -4.7],
    q: Point = [r - 3.6, y, -4.7]
  slope(k, slates, a, b, q, p)
  slope(k, slates, c, d, p, q)
  slope(k, slates, d, a, p)
  slope(k, slates, b, c, q)
  for (const [x, z] of [
    [a, p],
    [d, p],
    [p, q],
    [b, q],
    [c, q],
  ] as [Point, Point][])
    cap(k, x, z, 0.08)
  // Small blocks under the boarded eaves.
  const w = r - l,
    mid = (l + r) / 2
  k.box(mid, eaves - 0.22, 0.04, w + 0.06, 0.16, 0.08, '#c9c3b4')
  k.box(mid, eaves - 0.12, 0.2, w + 0.7, 0.05, 0.42, '#8d8779')
  k.box(mid, eaves - 0.13, 0.4, w + 0.84, 0.11, 0.11, 'metal:#2b2b2a')
  const n = Math.round(w / 0.45)
  for (let i = 0; i <= n; i++) k.box(l + (i * w) / n, eaves - 0.2, 0.19, 0.09, 0.11, 0.3, '#c9c3b4')
  for (const s of both) {
    const x = s < 0 ? l - 0.4 : r + 0.4
    k.box(x, eaves - 0.13, -deep / 2, 0.11, 0.11, deep + 0.9, 'metal:#2b2b2a')
  }
  k.box(mid, eaves - 0.05, -deep - 0.4, w + 0.8, 0.11, 0.11, 'metal:#2b2b2a')
  // The first stack has a shoulder, the second is thin.
  stack(k, [l + 6.35, -4.7], [1.15, 0.8], 12.4, 14.55, 'stock:#c3bfae', [buff, buff], 0.45)
  k.box(l + 6.1, 13.35, -4.7, 1.75, 1.3, 0.86, 'stock:#c3bfae')
  stack(k, [l + 12.8, -4.7], [0.62, 0.95], 12.4, 15.1, 'stock:#c3bfae', [buff, red], 0.55)
  // Lower wing: slates fall to the drive and to the road.
  const f: Point = [r, 7.46, -back + 0.3],
    g: Point = [wing + 0.24, 7.46, -back + 0.3],
    h: Point = [wing + 0.24, 7.46, -11.85],
    i: Point = [r, 10.2, -11.85],
    j: Point = [r, 10.2, -back - 3]
  slope(k, slates, f, g, j)
  slope(k, slates, g, h, i, j)
  cap(k, g, j)
  k.tri([wing, 7.45, -11.7], [r, 7.45, -11.7], [r, 10.15, -11.7], brown)
  k.tri([r, 7.45, -11.7], [r, 7.45, -deep], [r, 10.15, -deep], brown)
  k.tri([r, 7.45, -11.7], [r, 10.15, -deep], [r, 10.15, -11.7], brown)
  // The other side of the same ridge, over the back stairs.
  slope(k, slates, [19.4, 9.6, -11.85], [19.4, 9.6, -deep], [r, 10.2, -deep], [r, 10.2, -11.85])
  brick(k, [19.4, -11.7], [19.4, -deep], 6, 9.58, brown)
  brick(k, [r, -11.7], [19.4, -11.7], 4, 9.58, brown)
  k.tri([r, 9.55, -11.7], [19.4, 9.55, -11.7], [r, 10.15, -11.7], brown)
  // Rear rooms.
  const m = 19.4,
    end = -16.2,
    mm = (inner + m) / 2
  slope(
    k,
    slates,
    [inner - 0.15, 6, -deep],
    [inner - 0.15, 6, end - 0.15],
    [mm, 7.75, end - 0.15],
    [mm, 7.75, -deep]
  )
  slope(k, slates, [m + 0.15, 6, end - 0.15], [m + 0.15, 6, -deep], [mm, 7.75, -deep], [mm, 7.75, end - 0.15])
  cap(k, [mm, 7.75, -deep], [mm, 7.75, end - 0.15])
  slope(k, slates, [wing + 0.12, 3.55, -rear], [wing + 0.12, 3.55, -11.7], [m, 4.15, -11.7], [m, 4.15, -rear])
  k.tri([wing, 3.05, -rear + 0.01], [m, 3.05, -rear + 0.01], [m, 4.1, -rear + 0.01], brown)
  k.tri([wing, 3.05, -rear + 0.01], [m, 4.1, -rear + 0.01], [wing, 3.55, -rear + 0.01], brown)
  k.tri([m, 3.05, -rear], [m, 3.05, end], [m, 4.1, end], brown)
  k.tri([m, 3.05, -rear], [m, 4.1, end], [m, 4.1, -rear], brown)
  slope(k, lead, [m, 3.1, -rear - 0.1], [inner - 0.1, 3.1, -rear - 0.1], [inner - 0.1, 3.3, end], [m, 3.3, end])
}

/** Narrow paved area behind spear-headed railings, with clipped bushes. */
function garden(k: Kit, grade: Grade) {
  const y = grade(10, 1.5)
  const strip = (l: number, r: number) =>
    floor(k, [l, r, 0, area.out((l + r) / 2)], y - 0.028, 'pavement:#b4ad9e')
  strip(range.l, range.r)
  floor(k, [range.r, area.end, -range.back, area.out(21.7)], y - 0.028, 'pavement:#a59f92')
  for (const [l, r] of tallRails) {
    const n = Math.max(1, Math.round((r - l) / 4))
    for (let i = 0; i < n; i++) {
      const a = l + ((r - l) * i) / n,
        b = l + ((r - l) * (i + 1)) / n
      areaRail(k, a, b, area.out((a + b) / 2), grade, area.high)
    }
  }
  k.at(area.end, 0, 0, Math.PI / 2, () => areaRail(k, -area.out(area.end), 0.6, 0, () => y, area.high))
  for (const [i, [u, v, wide, high]] of bushes.entries())
    leafyShrub(k, [u, y - 0.03, v], wide, high, foliage(['#5a7a3a', '#6b8a40', '#4e6a38'][i % 3]), { seed: i })
}
