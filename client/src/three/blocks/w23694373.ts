import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pave } from '../regional/castleEndGround'
import { clippedYew, weepingWillow } from '../regional/lutyensGarden'
import {
  boatDoor,
  bonnet,
  brick,
  brickOnEdge,
  doorcase,
  dressed,
  eaves,
  flatDormer,
  greatStack,
  hippedDormer,
  hoodedDormer,
  lead,
  mullioned,
  porthole,
  rubbed,
  slope,
  swag,
  tile,
  weathered,
} from '../regional/lutyensParts'
import { plate, rect } from '../regional/magdaleneRiver'
import { coping, crested, edge, pitch } from '../regional/magdaleneVillage'
import { yawOf } from '../streetPlan'
import { elevation, masonry, opening, sheet, type Opening, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// The west range of Benson Court, by Sir Edwin Lutyens, 1931-2, and the only
// part of his scheme that was built. Twenty-five equal bays face the lawn, with
// a staircase door in every fifth. Six stacks and all heights follow the 2022
// surface and the views below.
// https://historicengland.org.uk/listing/the-list/list-entry/1125505
// https://www.cambridge2000.com/cambridge2000/html/0007/P7181670.html (court, 18 July 2000)
// https://www.cambridge2000.com/cambridge2000/html/0006/P6081172.html (pool, 8 June 2000)
// https://gedmartin.net/martinalia-mainmenu-3/341-magdalene-cambridge-lutyens-building (court, November 2019)
// https://commons.wikimedia.org/wiki/File:1125505_II_MAGDALENE_COLLEGE,_BENSON_COURT_MAIN_BLOCK_Cambridge_20260523_0002.jpg
// https://commons.wikimedia.org/wiki/File:Benson_Court_Magdalene.jpg (17 May 2010)
// https://www.geograph.org.uk/photo/743993 (east corner, 22 March 2008)
// https://www.geograph.org.uk/photo/5342307 (square on, 10 December 2016)
export const bay = 2.78,
  bays = 25,
  ridge = eaves + slope * 3.5,
  stackTop = 15,
  gable = { centre: 3.48, half: 2.6, shoulder: 9.6, top: 12.75, end: 6.45 }
const sooty = 'portland:#d6d2c6',
  // A thin grey edge finishes the brick gables.
  verge = 'portland:#a8a093',
  wallTop = eaves + 0.05,
  // The lower storey stands proud below a sloping course of brick on edge.
  low = 2.47,
  set = 0.09,
  plinth = 0.78
/** Third of each five bays from the river end. */
const stair = (i: number) => i % 5 === 3
const place = (i: number, w: number) => (i - (bays + 1) / 2) * bay + w / 2
const numbers = Array.from({ length: bays }, (_, i) => i + 1)

const window = (x: number) => opening(x, 1.3, 2.95, 4.21, 0.15)
const upper = (x: number) => opening(x, 1.3, 5.63, 6.93, 0.15)
const cellar = (x: number, w: number) => opening(x, w, 0.8, 1.74, 0.15)

/** Brickwork of one front in its two planes, with string courses and cornice. */
function front(k: Kit, w: number, base: number, lower: Opening[], higher: Opening[]) {
  const shift = (o: Opening) => ({ ...o, x: o.x - w / 2 })
  masonry(k, w, base, low, brick, lower.map(shift), dressed)
  k.at(0, 0, -set, 0, () => masonry(k, w - 2 * set, 1.75, wallTop, brick, higher.map(shift), dressed))
  // The door cases cut through both courses.
  const doors = lower
    .filter((o) => o.head >= low)
    .map((o) => shift(o))
    .sort((a, b) => a.x - b.x)
  let left = -w / 2 - 0.05
  for (const o of [...doors, undefined]) {
    const right = o ? o.x - o.w / 2 - 0.3 : w / 2 + 0.05,
      c = (left + right) / 2,
      run = right - left
    k.box(c, low + 0.01, 0, run, 0.06, 0.13, brickOnEdge)
    sheet(
      k,
      [left, low + 0.03, 0.065],
      [right, low + 0.03, 0.065],
      [right, low + 0.25, -0.04],
      [left, low + 0.25, -0.04],
      brickOnEdge
    )
    k.box(c, low + 0.325, -0.09, run, 0.15, 0.12, dressed)
    if (o) left = o.x + o.w / 2 + 0.3
  }
  // Architrave, frieze and a bold cornice, whitened on top by the weather
  for (const [y, h, out, tint] of [
    [7.04, 0.08, 0.07, dressed],
    [7.25, 0.34, 0.04, dressed],
    [7.47, 0.1, 0.15, sooty],
    [7.62, 0.2, 0.36, sooty],
    [7.77, 0.1, 0.42, weathered],
    [7.88, 0.12, 0.48, weathered],
  ] as [number, number, number, string][])
    k.box(0, y, out / 2 - set - 0.1, w + 2 * (out - set), h, out + 0.2, tint)
}

/** One gable rising from the cornice, from the left end of its wall to `to`. */
function gableWall(k: Kit, from: number, to: number, apex: number, ends: [boolean, boolean]) {
  const { half, shoulder, top } = gable,
    z = -set
  const crest: Vec2[] = [
    [from, shoulder],
    [apex - half, shoulder],
    [apex, top],
    [apex + half, shoulder],
    [to, shoulder],
  ]
  const o = opening(apex, 1.25, 8.66, 9.82, 0.15)
  plate(
    k,
    [[from, wallTop], [to, wallTop], ...crest.slice().reverse()],
    [rect(o.x - o.w / 2, o.sill, o.x + o.w / 2, o.head)],
    brick,
    z
  )
  crested(k, crest, eaves - 0.3, z - 0.36, brick, true)
  k.at(0, 0, z, 0, () => {
    mullioned(k, o)
    k.box(apex, 11.35, 0.002, 0.09, 0.42, 0.02, '#241f1c')
  })
  coping(k, crest, z - 0.17, 0.42, verge, 0.06)
  for (const [i, x] of [from, to].entries())
    if (ends[i])
      sheet(
        k,
        [x, wallTop, z - (i ? 0 : 0.36)],
        [x, wallTop, z - (i ? 0.36 : 0)],
        [x, shoulder, z - (i ? 0.36 : 0)],
        [x, shoulder, z - (i ? 0 : 0.36)],
        brick
      )
}

// A stone skirt in short lengths, so that its foot follows the ground. The
// side in the pool leans out like a quay.
function skirt(k: Kit, from: number, to: number, base: number, lean: number, tint: string) {
  const n = Math.max(1, Math.round((to - from) / 3)),
    out = 0.06
  k.box((from + to) / 2, plinth - 0.03, out / 2, to - from, 0.06, out + 0.04, tint)
  for (let i = 0; i < n; i++) {
    const l = from + ((to - from) * i) / n,
      r = from + ((to - from) * (i + 1)) / n
    sheet(k, [l, base, out + lean], [r, base, out + lean], [r, plinth, out], [l, plinth, out], tint)
  }
  for (const x of [from, to]) {
    const p: Point[] = [
      [x, base, 0],
      [x, base, out + lean],
      [x, plinth, out],
      [x, plinth, 0],
    ]
    if (x === from) p.reverse()
    p.reverse()
    k.tri(p[0], p[1], p[2], tint)
    k.tri(p[0], p[2], p[3], tint)
  }
}

const model: BuildingDetail = {
  id: 'w23694373',
  name: 'Lutyens Building, Magdalene College',
  partOf: 'w137975134',
  view: [-130, -657.7, -141.7, -640.3, 5],
  wall: brick,
  roof: tile,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const [south, east, north, west] = site.points
    // Distances from the river end and back from the court wall
    const at = (t: number, d: number): Vec2 => {
      const u = t / 70.9,
        v = d / depth
      const p = [east[0] + (north[0] - east[0]) * u, east[1] + (north[1] - east[1]) * u],
        q = [south[0] + (west[0] - south[0]) * u, south[1] + (west[1] - south[1]) * u]
      return [p[0] + (q[0] - p[0]) * v, p[1] + (q[1] - p[1]) * v]
    }
    const depth = 9.2,
      T = 70.9,
      inner = depth - 3.5,
      trough = depth / 2
    // Benson Court
    elevation(k, site, east, north, (w, base, grade) => {
      const lower: Opening[] = [],
        higher: Opening[] = []
      for (const i of numbers) {
        const x = place(i, w)
        if (stair(i)) {
          const step = Math.max(0.36, grade(x - w / 2) + 0.05)
          // The doorcase lines its own lobby, so both holes in the brick are shallow.
          lower.push(opening(x, 1.15, step, low, 0.002))
          higher.push(opening(x, 1.15, 1.75, 2.68, 0.002), opening(x, 1.3, 4.38, 5.7, 0.15))
        } else higher.push(window(x), upper(x))
      }
      // Cellar lights stand under the piers beside each staircase.
      for (const i of [1.5, 4.5, 6.5, 9.5, 11.5, 14.5, 16.5, 19.5, 21.5, 24.5])
        lower.push(cellar(place(i, w), 1.1))
      front(k, w, base, lower, higher)
      let left = -w / 2 - 0.05
      for (const o of lower.filter((o) => o.head === low)) {
        const x = o.x - w / 2
        skirt(k, left, x - 0.98, base, 0.05, weathered)
        left = x + 0.98
        k.at(0, 0, -set * 0.4, 0, () => doorcase(k, { ...o, x, head: 2.68, depth: 0.95 }))
        swag(k, x, 6.55, o === lower[0])
        // Two worn steps down to the flags
        const ground = grade(x)
        k.box(x, (o.sill + base) / 2, 0.24, 1.9, o.sill - base, 0.62, weathered)
        if (o.sill - ground > 0.2)
          k.box(x, (o.sill - 0.16 + base) / 2, 0.52, 2.2, o.sill - 0.16 - base, 0.7, weathered)
      }
      skirt(k, left, w / 2 + 0.05, base, 0.05, weathered)
      for (const o of lower.filter((o) => o.head < low)) {
        mullioned(k, { ...o, x: o.x - w / 2 }, 4)
        rubbed(k, o.x - w / 2, o.head, 1.2, 0.32)
      }
      k.at(0, 0, -set, 0, () => {
        for (const o of higher) {
          if (o.w < 1.2) continue
          const x = o.x - w / 2
          mullioned(
            k,
            { ...o, x },
            5,
            [7, 41].includes(Math.round((x + w / 2) / bay) + (o.sill > 5 ? 30 : 0)) ? 1 : 0
          )
        }
      })
      for (const i of numbers.slice(2, -2)) {
        const x = place(i, w) - w / 2
        if (i === 3) flatDormer(k, x, -1)
        else if (i === 23) flatDormer(k, x, 1)
        else if (stair(i)) hoodedDormer(k, x)
        else hippedDormer(k, x)
      }
      gableWall(k, -w / 2 + set, gable.end - w / 2, gable.centre - w / 2, [false, true])
      gableWall(k, w / 2 - gable.end, w / 2 - 0.5, w / 2 - gable.centre, [true, true])
    })
    // The pool, with a high stone quay in place of the plinth
    elevation(k, site, west, south, (w, base) => {
      const lower: Opening[] = [],
        higher: Opening[] = []
      for (const i of numbers) higher.push(window(place(i, w)), upper(place(i, w)))
      // Count from the river end, as the photographs of this side do.
      const from = (i: number) => place(bays + 1 - i, w)
      for (let u = 0; u < 5; u++) {
        lower.push(opening(from(5 * u + 3), 0.98, 0.8, 1.78, 0.12))
        // Bathrooms fill the ground floor in threes beside each round window.
        // Beyond the second staircase from the river one group makes way for
        // the boat door.
        for (const c of [1.5, 4.5]) {
          if (u === 1 && c < 2) continue
          for (const s of [-1, 0, 1]) lower.push(cellar(from(5 * u + c) + s * 1.12, 0.96))
        }
      }
      const door = opening(from(6.62), 0.82, 0.36, 1.78, 0.32)
      lower.push(cellar(from(6), 0.96), cellar(from(7.1), 0.96), door)
      front(k, w, base, lower, higher)
      const x = door.x - w / 2
      const foot = Math.min(base, -1.3),
        quay = 'portland:#e6dfca'
      skirt(k, -w / 2 - 0.06, x - 0.46, foot, 0.4, quay)
      skirt(k, x + 0.46, w / 2 + 0.06, foot, 0.4, quay)
      sheet(k, [x - 0.46, foot, 0.4], [x + 0.46, foot, 0.4], [x + 0.46, 0.3, 0.16], [x - 0.46, 0.3, 0.16], quay)
      for (const o of lower) {
        const local = { ...o, x: o.x - w / 2 }
        if (o === door) boatDoor(k, local)
        else if (o.depth < 0.15) porthole(k, local)
        else mullioned(k, local, 4)
      }
      k.at(0, 0, -set, 0, () => {
        higher.forEach((o, i) =>
          mullioned(k, { ...o, x: o.x - w / 2 }, 5, [17, 23, 24, 30, 38].includes(i) ? 1 : 0)
        )
      })
      for (const i of numbers) hippedDormer(k, place(i, w) - w / 2)
    })
    // The end above the river has its own gable. A willow hides most of the
    // wall below the cornice, so just the openings that show are drawn.
    elevation(k, site, south, east, (w, base) => {
      const higher = [upper(w - 2), upper(w - 5.2), window(w - 3.7)]
      front(k, w, base, [], higher)
      skirt(k, -w / 2 - 0.05, w / 2 + 0.05, Math.min(base, -1), 0.12, weathered)
      k.at(0, 0, -set, 0, () => {
        for (const o of higher) mullioned(k, { ...o, x: o.x - w / 2 })
      })
      gableWall(k, w / 2 - gable.end + 0.15, w / 2 - set, w / 2 - gable.centre, [true, false])
      // A lead head drains the valley between the two gables.
      k.box(w / 2 - 0.45, 9.28, -0.02, 0.34, 0.3, 0.2, lead)
      k.cyl(w / 2 - 0.45, 8.5, -0.02, 0.05, 0.05, 1.4, lead, 8)
    })
    // No view shows the wall towards Buckingham Court. Two plain windows on
    // each floor repeat the rhythm of the other end.
    elevation(k, site, north, west, (w, base) => {
      const higher = [2.6, 5.4].flatMap((x) => [window(x), upper(x)])
      front(k, w, base, [], higher)
      skirt(k, -w / 2 - 0.05, w / 2 + 0.05, base, 0.05, weathered)
      k.at(0, 0, -set, 0, () => {
        for (const o of higher) mullioned(k, { ...o, x: o.x - w / 2 })
      })
    })

    // Two ridges run the length of the range with a lead trough between them.
    // A cross roof behind each court gable meets them at the same height.
    const p = (t: number, d: number, y: number): Point => {
      const [x, z] = at(t, d)
      return [x, y, z]
    }
    const low0 = (t: number, d: number) => p(t, d, eaves),
      high = (t: number, d: number) => p(t, d, ridge)
    const g = 3.5,
      far = T - g,
      dip = ridge - 0.45,
      // The cross roofs start behind the brick of the gables. Each face is a
      // fan from its first corner, so the faces with a notch begin there.
      behind = 0.25,
      { end } = gable,
      climb = (d: number) => eaves + slope * d
    for (const face of [
      [low0(2 * g, 0), low0(T - 2 * g, 0), high(far, g), high(g, g)],
      // River end: the court gable, the end gable and a hip beside the stack
      [p(end, behind, climb(2 * g - end)), low0(2 * g, 0), high(g, g), high(g, behind)],
      [low0(behind, behind), high(g, behind), high(g, g)],
      [low0(behind, behind), high(g, g), high(behind, g)],
      [p(behind, end, climb(2 * g - end)), high(behind, g), high(g, g), low0(0, 2 * g)],
      [low0(0, 2 * g), high(g, g), high(g, inner), low0(0, depth)],
      // Far end: one cross roof falls towards Buckingham Court
      [p(T - end, behind, climb(2 * g - end)), high(far, behind), high(far, g), low0(T - 2 * g, 0)],
      [p(T - 0.5, behind, climb(0.5)), low0(T, 0), low0(T, depth), high(far, inner), high(far, behind)],
      [low0(0, depth), high(g, inner), high(far, inner), low0(T, depth)],
    ])
      pitch(k, face, tile)
    pitch(k, [high(g, g), high(far, g), p(far, trough, dip), p(g, trough, dip)], lead)
    pitch(k, [p(g, trough, dip), p(far, trough, dip), high(far, inner), high(g, inner)], lead)
    for (const t of [g, far]) {
      const [a, b, c] = [high(t, g), p(t, trough, dip), high(t, inner)]
      if (t === g) k.tri(a, c, b, lead)
      else k.tri(a, b, c, lead)
    }
    for (const [a, b] of [
      [high(g, g), high(far, g)],
      [high(g, inner), high(far, inner)],
      [high(g, 0.3), high(g, g)],
      [high(0.3, g), high(g, g)],
      [high(far, 0.3), high(far, inner)],
      [high(g, inner), low0(0, depth)],
      [high(far, inner), low0(T, depth)],
    ])
      edge(k, a, b, 0.1, bonnet)
    for (const [a, b] of [
      [low0(2 * g, 0), high(g, g)],
      [low0(0, 0), high(g, g)],
      [low0(0, 2 * g), high(g, g)],
      [low0(T - 2 * g, 0), high(far, g)],
    ])
      edge(k, a, b, 0.05, lead)

    // Four stacks straddle both ridges midway between the staircases. The
    // taller pair stand on the cornice at the corners towards the pool.
    const yaw = yawOf(east, north)
    const stack = (t: number, d: number, base: number, foot: number, stone: boolean) => {
      const [x, z] = at(t, d)
      k.at(x, 0, z, yaw, () => greatStack(k, base, foot, stackTop, stone))
    }
    for (const i of [-1.5, -0.5, 0.5, 1.5]) stack(T / 2 + i * 5 * bay, depth / 2, dip - 0.6, 13.3, false)
    for (const t of [0.78, T - 0.78]) stack(t, depth - 1.75, wallTop - 0.1, 8.75, true)

    if (k.scope !== 'building') {
      // Flags run up to the plinth beside the mapped path.
      const strip = (t: number, d: number) => at(t, d)
      pave(k, [strip(6, 0), strip(6, -1.3), strip(69.5, -1.3), strip(69.5, 0)], -0.05, 'pavement:#cfcac0')
      weepingWillow(k)
      clippedYew(k)
    }
    return true
  },
}
export default model
