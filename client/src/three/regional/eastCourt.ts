import type { Feature, Vec2 } from '../../geo'
import { masonry, opening, panel, sheet, type Opening, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { archRing, flatArch, houseSash, paint } from './jesusLaneHouses'
import {
  apron,
  archedDoor,
  both,
  brick,
  coping,
  door,
  downpipe,
  flight,
  floor,
  gable,
  gault,
  iron,
  kerb,
  lead,
  mixed,
  onFront,
  pairs,
  pipe,
  railings,
  red,
  sill,
  sixes,
  slate,
  sooty,
  stack,
  wall,
} from './parkerParts'
import { court } from './parkerPlan'
import { slope } from './wesleyCourt'

// East Court, 14 to 16 Parker Street, early 19th century, and the later blind
// gable beside it. Historic England 1065688.
// https://www.geograph.org.uk/photo/6027809 (29 August 2018, straight view)
// https://www.geograph.org.uk/photo/6939559 (3 October 2020, from the east)
// https://www.greatercambridgeplanning.org/media/bippd0nj/parker-street.pdf
// (Historic Core Appraisal, about 2006: the gable and its brown windows)
// Parapet 7.2 m and ridge 9.7 m follow the 2022 survey, which also puts the
// wall behind the mapped line. The garden side and the date of the gable are
// not recorded, so its windows are estimates.
const royal = 'enamel:#22408f',
  arches = 'stock:#bfc5c3',
  back = 8.9,
  z = -court.wall,
  threshold = 1.12,
  parapet = 7.2,
  crest = 9.7,
  middle = 4.85
/** Door and window axes of one house, from its east party wall. */
const axes = { door: 0.74, window: 2.98 }

/** White dormer with a triangular head over a pair of small casements. */
function dormer(k: Kit, x: number, face: number, low: number, roof: (v: number) => number) {
  const w = 1.0,
    head = low + 0.86,
    peak = head + 0.52,
    // The cheeks and ridge run back until they meet the slates.
    run = (y: number) => face - (y - roof(-face)) / 0.78
  panel(k, x, (low - 0.35 + head) / 2, face, w, head - low + 0.35, paint)
  k.tri(
    [x - w / 2 - 0.1, head, face + 0.03],
    [x + w / 2 + 0.1, head, face + 0.03],
    [x, peak, face + 0.03],
    '#e4e0d5'
  )
  panel(k, x, low + 0.45, face + 0.012, w - 0.26, 0.68, 'glass:#4a565e', 1, 0.8)
  for (const u of [-0.36, 0, 0.36]) k.box(x + u, low + 0.45, face + 0.025, 0.06, 0.74, 0.04, paint)
  k.box(x, low + 0.45, face + 0.025, w - 0.26, 0.028, 0.03, paint)
  k.box(x, low + 0.09, face + 0.05, w + 0.06, 0.07, 0.14, paint)
  for (const s of both) {
    const u = x + (s * w) / 2,
      p: Point = [u, low - 0.35, face],
      q: Point = [u, head, face],
      r: Point = [u, head, run(head)]
    if (s > 0) k.tri(p, r, q, lead)
    else k.tri(p, q, r, lead)
    const e = x + s * (w / 2 + 0.14),
      drop = head - 0.07
    slope(
      k,
      '#c9c8c2',
      [e, drop, face + 0.1],
      [e, drop, run(drop)],
      [x, peak + 0.03, run(peak)],
      [x, peak + 0.03, face + 0.1]
    )
    const lean = Math.atan2(peak - drop, w / 2 + 0.14)
    k.box(
      (e + x) / 2,
      (drop + peak) / 2,
      face + 0.09,
      Math.hypot(w / 2 + 0.14, peak - drop) + 0.03,
      0.09,
      0.06,
      paint,
      0,
      0,
      -s * lean
    )
  }
}

export function eastCourt(k: Kit, site: Feature) {
  const p = site.points
  apron(k, p[court.edge], p[court.edge + 1])
  onFront(k, site, court.edge, (w, base, grade) => {
    const house = w / 3,
      ground = Math.max(...[0.4, w / 2, w - 0.4].map((x) => grade(x, 0.8))) + 0.03
    const doors: number[] = [],
      sashes: number[] = []
    for (let i = 0; i < 3; i++) {
      doors.push(i * house + axes.door)
      sashes.push(i * house + axes.window)
    }
    const holes: Opening[] = [
      ...doors.map((x) => opening(x, 0.96, threshold, 3.62, 0.18)),
      ...doors.map((x) => opening(x, 0.92, 4.4, 6.02, 0.1)),
      ...sashes.map((x) => opening(x, 1.02, 4.4, 6.02, 0.1)),
      ...sashes.map((x) => opening(x, 1.1, 1.5, 3.46, 0.1)),
      ...sashes.map((x) => opening(x, 1.05, ground + 0.1, ground + 0.68, 0.12)),
    ]
    brick(k, [0, z], [w, z], base, parapet, sooty, holes, (o) => {
      if (o.sill === threshold) {
        archedDoor(k, o, sooty, royal, { ribs: 0, wide: 0.34 })
        return archRing(k, o.x, o.head - o.w / 2, o.w / 2, o.w / 2, 0.23, 0.005, arches)
      }
      if (o.sill < 1) {
        houseSash(k, o, { ...pairs, sill })
        return
      }
      houseSash(k, o, { ...sixes, sill: paint })
      flatArch(k, o, 0.28, 0.12, arches)
    })
    // One raised course below the plain top of the parapet.
    k.box(w / 2, 6.62, z + 0.02, w, 0.1, 0.08, sooty)
    k.box(w / 2, parapet + 0.03, z - 0.1, w + 0.04, 0.08, 0.42, coping)
    wall(k, [w, z - 0.28], [0, z - 0.28], (s) => masonry(k, s, 6.4, parapet, sooty))
    // Steep slates between end gables, with a dormer over each window.
    const eave = z - 0.3,
      foot = 6.75,
      pitch = (crest - foot) / (middle + eave),
      roof = (v: number) => foot + (v + eave) * pitch
    const plane = (a: Vec2, b: Vec2) =>
      slope(k, slate, [0.12, a[1], a[0]], [w - 0.12, a[1], a[0]], [w - 0.12, b[1], b[0]], [0.12, b[1], b[0]])
    plane([eave, foot], [-middle, crest])
    plane([-back - 0.18, 6.35], [-middle, crest])
    k.box(w / 2, crest + 0.03, -middle, w - 0.2, 0.1, 0.24, 'slate:#6f7072')
    const line: [number, number][] = [
      [0, 6.4],
      [back - middle, crest + 0.14],
      [back + z - 0.5, 7.3],
      [back + z, parapet],
    ]
    gable(
      k,
      [w, z],
      [w, -back],
      base,
      line.map(([d, y]): [number, number] => [back + z - d, y]).reverse(),
      sooty,
      coping
    )
    gable(k, [0, -back], [0, z], base, line, sooty, coping)
    for (const x of sashes) dormer(k, x, -2.35, 7.62, roof)
    for (const x of [house, 2 * house, w - 0.3])
      stack(
        k,
        [x, -middle + 0.15],
        [0.5, 1.9],
        8.2,
        10.85,
        gault,
        [red, red, red, red, red].slice(x > w - 1 ? 1 : 0),
        0.55
      )
    // Black pipes with hoppers break through the parapet band.
    for (const x of [house - 0.12, 2 * house - 0.12]) downpipe(k, x, z, ground, 6.95, pipe, true)
    for (const x of [1.72, house + 1.72, 2 * house + 1.72]) downpipe(k, x, z, ground, 6.6, pipe, true)
    // Garden side, an estimate: a sash above and below in each half of a house.
    const yard = grade(w / 2, -back - 0.4) + 0.12
    brick(
      k,
      [w, -back],
      [0, -back],
      base,
      6.4,
      gault,
      [0, 1, 2].flatMap((i) => [
        opening(i * house + 1.35, 0.98, 1.5, 3.3, 0.12),
        opening(i * house + 1.35, 0.95, 4.35, 5.95, 0.12),
        opening(i * house + 3.75, 0.95, 4.35, 5.95, 0.12),
        opening(i * house + 3.75, 0.98, yard, 2.75, 0.14),
      ]),
      (o) => {
        if (o.sill === yard) return door(k, o, royal)
        houseSash(k, o, { ...sixes, sill })
        flatArch(k, o, 0.27, 0.12, arches)
      }
    )
    k.box(w / 2, 6.36, -back - 0.16, w, 0.1, 0.11, pipe)
    // Front areas with steep steps to each door and spear railings along the pavement.
    const line2 = court.rail
    floor(k, [0, w, z, line2], ground, 'pavement:#9b9587')
    kerb(k, [0, line2], [w, line2], base, ground + 0.2)
    let from = 0.06
    for (const x of doors) {
      const end = flight(k, x, 1.0, z + 0.06, threshold, ground, 0.215, 'stone:#aaa396')
      for (const s of both) {
        const u = x + s * 0.54
        k.rod(u, threshold + 0.92, z + 0.08, u, ground + 0.95, end - 0.15, 0.022, iron, 6)
        k.box(u, ground + 0.48, end - 0.15, 0.034, 0.96, 0.034, iron)
        k.box(u, threshold + 0.45, z + 0.12, 0.034, 0.94, 0.034, iron)
      }
      if (x - 0.52 > from + 0.1) railings(k, [from, line2], [x - 0.52, line2], ground + 0.2)
      for (const s of both) k.box(x + s * 0.52, ground + 0.78, line2, 0.06, 1.24, 0.06, iron)
      railings(k, [x - 0.46, line2], [x + 0.46, line2], ground + 0.14, 1.04)
      from = x + 0.52
    }
    railings(k, [from, line2], [w - 0.06, line2], ground + 0.2)
    kerb(k, [w - 0.06, line2], [w - 0.06, z], base, ground + 0.2)
    railings(k, [w - 0.06, line2 - 0.1], [w - 0.06, z + 0.05], ground + 0.2)
  })
  return true
}

/**
 * Reclaimed brick: single dark, red and pale headers and stretchers laid over
 * whole bricks of the shared scan, 0.225 by 0.075 m.
 */
export function speckle(
  k: Kit,
  w: number,
  base: number,
  top: (x: number) => number,
  seed: number,
  share = 0.16
) {
  let n = seed
  const next = () => (n = (n * 16807) % 2147483647) / 2147483647
  const tints = [
    'stock:#7d766a',
    'stock:#b58563',
    'stock:#fff0d2',
    'stock:#676259',
    'stock:#c98a69',
    'stock:#8d8474',
  ]
  for (let j = 0; base + j * 0.075 < 9; j++)
    for (let i = 0; i * 0.225 < w; i++) {
      if (next() > share) continue
      const x = -w / 2 + (i + 0.5) * 0.225 + (j % 2) * 0.112,
        y = base + (j + 0.5) * 0.075,
        long = next() > 0.35 ? 0.215 : 0.105
      if (Math.abs(x) + long / 2 > w / 2 - 0.02 || y + 0.06 > top(x)) continue
      panel(k, x, y, 0.004, long, 0.064, tints[Math.floor(next() * tints.length)], 0.92 + next() * 0.16)
    }
}

/** Brown timber casement with a soldier course, as in the rebuilt walls. */
export function casement(k: Kit, o: Opening, lights = 2) {
  const { x, w, sill: low, head, depth } = o,
    y = (low + head) / 2,
    brown = '#4a3024'
  panel(k, x, y, -depth, w, head - low, 'glass:#4b5458', 1, 0.75)
  for (const s of both) {
    k.box(x + s * (w / 2 - 0.035), y, -depth + 0.035, 0.07, head - low, 0.08, brown)
    k.box(x, y + s * ((head - low) / 2 - 0.035), -depth + 0.035, w, 0.07, 0.08, brown)
  }
  for (let i = 1; i < lights; i++)
    k.box(x + (i / lights - 0.5) * w, y, -depth + 0.035, 0.08, head - low, 0.07, brown)
  k.box(x, low - 0.03, 0.03, w + 0.16, 0.06, 0.12, mixed)
  const n = Math.round((w + 0.2) / 0.075)
  for (let i = 0; i < n; i += 2)
    panel(
      k,
      x + ((i + 0.5) / n - 0.5) * (w + 0.2),
      head + 0.115,
      0.004,
      0.068,
      0.215,
      i % 3 ? 'stock:#a86a4d' : 'stock:#8d6a4c'
    )
}

export function parkerGable(k: Kit, site: Feature) {
  const p = site.points
  apron(k, p[2], p[3])
  onFront(k, site, 2, (w, base) => {
    const deep = 11.05,
      low = 5.5,
      peak = 7.15,
      mid = w / 2 - 0.35
    const top: [number, number][] = [
      [0, low],
      [mid, peak],
      [w, low],
    ]
    const line = (x: number) => {
      const t = x + w / 2
      return t < mid ? low + ((peak - low) * t) / mid : peak - ((peak - low) * (t - mid)) / (w - mid)
    }
    gable(k, [0, 0], [w, 0], base, top, mixed)
    wall(k, [0, 0], [w, 0], (s) => {
      speckle(k, s, 0.1, line, 4177)
      // The outline of a blocked opening below a soldier course.
      const x = -s / 2 + 2.3
      for (let i = 0; i < 9; i++)
        panel(k, x + (i - 4) * 0.078, 4.75, 0.006, 0.068, 0.215, i % 2 ? 'stock:#a58f72' : 'stock:#8f7a60')
      sheet(
        k,
        [x - 0.36, 4.62, 0.006],
        [x + 0.36, 4.62, 0.006],
        [x + 0.36, 4.64, 0.006],
        [x - 0.36, 4.64, 0.006],
        'stock:#4a443b'
      )
    })
    // West side: only the first two metres stand clear of East Court.
    brick(k, [w - 0.02, 0], [w - 0.02, -deep], base, low, mixed, [opening(1.05, 0.86, 4.15, 5.3, 0.1)], (o) =>
      casement(k, o)
    )
    wall(k, [w - 0.02, 0], [w - 0.02, -1.9], (s) => speckle(k, s, 0.1, () => 4, 977))
    // East side, towards the yard of Park Lodge.
    brick(
      k,
      [0, -deep],
      [0, 0],
      base,
      low,
      mixed,
      [opening(5.1, 0.95, 3.5, 4.6, 0.1), opening(9.2, 0.95, 3.5, 4.6, 0.1), opening(7.2, 0.95, 1, 2.1, 0.1)],
      (o) => casement(k, o)
    )
    wall(k, [0, -7], [0, 0], (s) => speckle(k, s, 0.1, () => 3.4, 3301, 0.12))
    gable(
      k,
      [w, -deep],
      [0, -deep],
      base,
      [
        [0, low],
        [w - mid, peak],
        [w, low],
      ],
      mixed
    )
    brick(
      k,
      [w - 0.9, -deep - 0.004],
      [0.9, -deep - 0.004],
      0.9,
      4.9,
      mixed,
      [opening(1.9, 1.2, 1, 2.3, 0.08), opening(1.9, 1.2, 3.6, 4.7, 0.08)],
      (o) => casement(k, o)
    )
    const o = 0.1,
      e = low - 0.04
    slope(
      k,
      slate,
      [-o, e, 0.06],
      [-o, e, -deep - 0.06],
      [mid, peak + 0.03, -deep - 0.06],
      [mid, peak + 0.03, 0.06]
    )
    slope(
      k,
      slate,
      [w + o, e, 0.06],
      [w + o, e, -deep - 0.06],
      [mid, peak + 0.03, -deep - 0.06],
      [mid, peak + 0.03, 0.06]
    )
    k.box(mid, peak + 0.05, -deep / 2, 0.2, 0.08, deep + 0.1, 'slate:#6f7072')
    k.box(-0.1, low - 0.06, -deep / 2, 0.14, 0.14, deep, '#3b2c24')
    k.box(w + 0.06, low - 0.06, -0.95, 0.14, 0.14, 1.9, '#3b2c24')
    // Two roof lights over the street end.
    const lean = Math.atan2(peak - low, w - mid)
    for (const v of [-1.3, -2.5])
      k.box(w - 1.2, low + 1.2 * Math.tan(lean) + 0.06, v, 0.8, 0.06, 0.62, 'glass:#5b6b75', 0, 0, -lean)
  })
  return true
}
