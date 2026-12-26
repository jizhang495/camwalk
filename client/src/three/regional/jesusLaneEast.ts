import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { outline } from './jesusLaneHouses'
import {
  black,
  broadStack,
  broadSteps,
  buff,
  cantedBay,
  coping,
  datum,
  dentils,
  flank,
  gableWall,
  gabledDormer,
  lintel,
  redDoor,
  redLine,
  roof,
  sash,
  sweptRail,
  type BayLook,
  type Cross,
} from './jesusLaneEastParts'
import {
  along,
  area,
  bay,
  frontLine,
  houses,
  paving,
  rearLine,
  steps,
  westLine,
  wings,
} from './jesusLaneEastPlan'
import {
  downpipe,
  face,
  gravel,
  gutter,
  flags,
  hole,
  lay,
  railing,
  ridgeRoll,
  slates,
  wall,
  white,
  whitewash,
  type Face,
  type Hole,
} from './radegundParts'
import { slope } from './wesleyCourt'

// 64 to 71 Jesus Lane, one design of about 1885 in soot-dark gault brick. The
// houses stand in pairs with two red doors under one stone lintel and shared
// steps. A canted stone bay stands at the other side of each house. Nos 66, 67,
// 70 and 71 have a gable over each pair, the others lead dormers.
// https://www.geograph.org.uk/photo/709780 (22 February 2008, Nos 66 to 69)
// https://www.geograph.org.uk/photo/3828240 (26 October 2013, the row from the west)
// https://www.geograph.org.uk/photo/8137634 (23 August 2025, No. 64 beside the older pair)
// https://cambridge2000.com/cambridge2000/html/0007/P7301970.html (2000, Nos 70 and 71)
// https://www.geograph.org.uk/photo/3815320 (26 October 2013, the backs of Nos 70 to 72)
// https://www.geograph.org.uk/photo/3917019 (11 January 2014, the backs of Nos 66 to 71)
// Positions come from these views fitted together to the mapped party lines,
// ridges and stacks from the Environment Agency surface of 2022. The lower
// storeys of the backs are not photographed, so their openings are an estimate.
export const bricks = ['stock:#cbd6d2', 'stock:#d4dedb', 'stock:#c2cdc9']
/** Cleaned courses above the white plinth. */
const cleaned = 'stock:#efe9cf'
export const rearBrick = 'stock:#c6c8b6'
export const plinth = 1.87
const frontGable: Cross = { half: 3.85, apex: roof.ridge }
const rearGables: Record<'high' | 'low', Cross> = {
  high: { half: 2.8, apex: 12.9 },
  low: { half: 2.7, apex: 13.28 },
}

export const stoneBay: BayLook = {
  half: bay.half,
  front: bay.front,
  out: bay.out,
  sill: 2,
  head: 4.05,
  top: 4.42,
  eave: 4.56,
  peak: 5.14,
  stone: buff,
  base: whitewash,
  plinth,
  light: 1.02,
  cellar: { w: 1.24, low: 0.16, high: 1.2 },
}

export function eastHouse(k: Kit, site: Feature) {
  const house = houses[site.id],
    { number: n, place, door, gable } = house,
    line = frontLine(place),
    { w } = line,
    X = along(door, w),
    inner = door === 'left' ? 1 : -1
  // No. 68 was white in 2000 and has been stripped since. Its bricks stayed paler.
  const tint = n === 68 ? 'stock:#dfe8e4' : bricks[n % 3]
  face(k, site, line, datum, (f) => {
    const upper = [
      [5.22, 6.97],
      [8.18, 9.95],
    ].flatMap(([sill, head]) => [1.5, bay.at].map((t) => hole(X(t), 1.17, sill, head, 0.22)))
    const way = hole(X(0.66), 0.92, 1.12, 3.85, 0.26),
      hatch = n === 64 || n === 66 ? [hole(X(1.93), 0.62, 0.12, 0.92, 0.08)] : []
    const pale = n >= 66 && n <= 69
    wall(k, 0, w, f.base, plinth, whitewash, [way, ...hatch], true)
    if (pale) wall(k, 0, w, plinth, 2.3, cleaned, [way], false, white)
    wall(k, 0, w, pale ? 2.3 : plinth, 10.75, tint, [way, ...upper], false, white)
    upper.forEach((o, i) => {
      sash(k, o, n === 68 && i < 2 ? 2 : 1)
      lintel(k, o)
    })
    redDoor(k, way)
    lintel(k, way, buff, { x: X(0.66), w: 1.32, high: 0.32 })
    for (const o of hatch) redHatch(k, o)
    cantedBay(k, f, X(bay.at), { ...stoneBay, columns: n === 68 ? 2 : 1 })
    // The telephone cable runs along the whole row above the bays.
    k.rod(0, 5.06, 0.02, w, 5.06, 0.02, 0.014, black, 5)
    if (n === 71) for (const y of [6.72, 9.55]) k.box(X(0.42), y, 0.006, 0.17, 0.17, 0.012, '#24211e')

    // Eaves and roof towards the street.
    const l = door === 'left' && gable ? frontGable.half : 0,
      r = door === 'right' && gable ? w - frontGable.half : w
    dentils(k, l, r, roof.eave, tint)
    gutter(k, l, r, roof.eave)
    flank(k, w, X, gable ? frontGable : undefined)
    ridgeRoll(k, 0, w, roof.ridge, -roof.at)
    if (gable) {
      const pane = hole(X(0.69), 0.92, 10.84, 12.36, 0.2)
      gableWall(k, X, frontGable, tint, pane, 0.69)
      sash(k, pane)
      lintel(k, pane, buff, { w: 1.14, high: 0.25 })
      coping(k, X, frontGable)
    }
    gabledDormer(k, X(gable ? 4.28 : 3.1))
    if (n % 2) {
      downpipe(k, 0.05, f.ground(0.3, 0.1) - 0.05, roof.eave - 0.3)
      broadStack(k, 0, tint, n === 69 ? 'matte:#c98a58' : 'matte:#d2b48a')
    }
    if (n === 64) {
      broadStack(k, w, tint, 'matte:#d2b48a')
      downpipe(k, w - 0.07, 9.35, roof.eave - 0.3)
    }
    approach(k, f, X, inner)
  })
  if (n === 64) westGable(k, site)
  garden(k, site)
  const { at } = line
  lay(k, [at(0, -0.05), at(w, -0.05), at(w, area + 0.1), at(0, area + 0.1)], gravel)
  pavement(k, place, area + 0.08)
  return true
}

/** Flags from the railings to the road, with a stone kerb along the service road. */
export function pavement(k: Kit, place: number, near: number) {
  for (const piece of paving(place, near)) lay(k, piece, flags)
  if (place < 7) for (const piece of paving(place, near, 0.14)) lay(k, piece, 'portland:#a3a19a', -0.03)
}

/** Low red door of the basement beside the steps. */
function redHatch(k: Kit, { x, w, sill, head, depth }: Hole) {
  const y = (sill + head) / 2,
    h = head - sill
  k.box(x, y, 0.02 - depth, w, h, 0.05, 'enamel:#8d1c22')
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.03), y, 0.045 - depth, 0.06, h, 0.07, '#d8d3c6')
  k.box(x, head - 0.03, 0.045 - depth, w - 0.12, 0.06, 0.07, '#d8d3c6')
  k.box(x, y, 0.047 - depth, 0.014, h - 0.1, 0.008, redLine)
}

function approach(k: Kit, f: Face, X: (t: number) => number, inner: number) {
  const [l, r] = [X(0), X(steps.half)].sort((a, b) => a - b)
  const under = broadSteps(k, f, l, r, steps)
  const x = X(steps.half) - inner * 0.06
  sweptRail(k, x, under, steps.landing, f.ground(x, steps.reach), steps.reach)
  const [a, b] = [X(steps.half + 0.03), X(f.w)].sort((p, q) => p - q)
  railing(k, f, [a, area], [b, area], 'hoops', { high: 0.12, tint: 'portland:#94938a' })
}

/** The end of the row stands over the roof of No. 63, with a patch of render beside the stack. */
function westGable(k: Kit, site: Feature) {
  const { place } = houses[site.id]
  face(k, site, westLine(place), datum, (f) => {
    const mid = f.w / 2
    k.at(mid, 0, 0, 0, () =>
      outline(
        k,
        f.w,
        8.6,
        [
          [0, roof.eave],
          [roof.at, roof.ridge],
          [f.w, roof.eave],
        ],
        bricks[0],
        '#6f7376'
      )
    )
    k.box(2.05, 10.75, 0.012, 1.5, 2.1, 0.024, 'plaster:#b3a794')
  })
}

/** The backs: a gable over the middle of each pair and a wing under it. */
function garden(k: Kit, site: Feature) {
  const { number: n, place, door, wing } = houses[site.id],
    line = rearLine(place),
    { w } = line,
    X = along(door === 'left' ? 'right' : 'left', w),
    { half, out } = wings[wing],
    cross = rearGables[wing],
    // Behind No. 71 the walls start on the roof of the former public house.
    over = n === 71
  const eave = wing === 'high' ? 9.78 : 7.15,
    top = wing === 'high' ? 10.45 : 7.95
  face(k, site, line, datum, (f) => {
    const low = over ? 1.5 : f.base,
      g = Math.max(f.ground(X(3.6), 0.1), f.base + 0.1)
    const panes = [
      ...(over ? [] : [hole(X(4.75), 1.02, 1.75, 3.45, 0.1)]),
      hole(X(4.55), 1.02, 5.2, 6.95, 0.1),
      hole(X(4.55), 1.02, 8.15, 9.95, 0.1),
    ]
    const pane = wing === 'high' ? hole(X(0.7), 0.84, 10.68, 11.93, 0.1) : hole(X(0.7), 0.88, 10.4, 11.95, 0.1)
    const exit = over ? [] : [hole(X(3.45), 0.92, g + 0.05, g + 2.1, 0.12)]
    wall(k, 0, w, low, 10.75, rearBrick, [...panes, ...exit, pane], !over)
    for (const o of panes) rearSash(k, o)
    for (const o of exit) {
      k.box(o.x, (o.sill + o.head) / 2, -0.09, o.w, o.head - o.sill, 0.06, 'enamel:#f0ece0')
      k.box(o.x, o.head - 0.4, -0.055, o.w - 0.3, 0.55, 0.016, 'glass:#3a444a')
      k.box(o.x, o.sill - 0.06, 0.12, o.w + 0.2, 0.14, 0.34, 'portland:#a3a196')
    }
    gableWall(k, X, cross, rearBrick, pane, 0.7)
    rearSash(k, pane)
    const [l, r] = [X(cross.half), X(w)].sort((a, b) => a - b)
    dentils(k, l, r, roof.eave, rearBrick)
    gutter(k, l, r, roof.eave)
    flank(k, w, X, cross)
    gabledDormer(k, X(4.35), '#a9adb0')

    // The wing under the gable, with one slope of slates.
    const [a, b] = [X(0), X(half)].sort((p, q) => p - q),
      side = X(half) > X(0) ? 1 : -1
    const lights = [
      ...(over ? [] : [hole(X(1.35), 0.95, 1.8, 3.4, 0.1)]),
      hole(X(1.35), 0.95, 4.75, 6.3, 0.1),
      ...(wing === 'high' ? [hole(X(1.5), 0.95, 7.55, 9.12, 0.1)] : []),
    ]
    k.at(0, 0, out, 0, () => {
      wall(k, a, b, low, eave - 0.03, rearBrick, lights, !over)
      for (const o of lights) rearSash(k, o)
      dentils(k, a, b, eave, rearBrick)
      k.box((a + b) / 2, eave - 0.08, 0.2, b - a, 0.11, 0.12, black)
    })
    k.at(X(half), 0, out / 2, (side * Math.PI) / 2, () => {
      const tops: [number, number][] = [
        [0, side > 0 ? eave : top],
        [out, side > 0 ? top : eave],
      ]
      outline(k, out, low, tops, rearBrick)
    })
    const fall = ((top - eave) / out) * 0.24
    const p = side > 0 ? a : a - 0.07,
      q = side > 0 ? b + 0.07 : b,
      z = out + 0.24
    slope(k, slates, [p, eave - fall, z], [q, eave - fall, z], [q, top, 0], [p, top, 0])
    k.box((p + q) / 2, top + 0.02, 0.05, q - p, 0.1, 0.1, '#7c8084')
    const foot = over ? low : g - 0.05
    downpipe(k, X(half + 0.12), foot, roof.eave - 0.3)
    k.at(0, 0, out, 0, () => downpipe(k, X(0.12), foot, eave - 0.25))
  })
}
const rearSash = (k: Kit, o: Hole) => {
  sash(k, o, 2)
  k.box(o.x, o.head + 0.09, 0.006, o.w + 0.2, 0.18, 0.024, 'stock:#c9b98e')
}
