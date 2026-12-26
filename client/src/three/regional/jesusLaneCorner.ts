import type { Feature, Vec2 } from '../../geo'
import { panel, sheet, stroke } from '../blocks/botolphMasonry'
import { plainSash } from '../blocks/sashWindow'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { outline } from './jesusLaneHouses'
import {
  apron,
  arched,
  blue,
  downpipe,
  entrance,
  face,
  flags,
  flight,
  gardenGault,
  gravel,
  gutter,
  handrail,
  hole,
  iron,
  lay,
  lead,
  levels,
  light,
  lowWall,
  railing,
  ridgeRoll,
  slates,
  slopes,
  slot,
  slotHole,
  stack,
  stone,
  toFootway,
  wall,
  white,
  whitewash,
  window,
  worn,
  type Hole,
  type Roof,
} from './radegundParts'
import {
  bay,
  corner,
  floor,
  frontOf,
  fronts,
  gardenLine,
  gardenWall,
  laneGate,
  railings,
  reach,
  wallOf,
  type Line,
} from './radegundPlan'
import { slope } from './wesleyCourt'

// The west end of the south side of Jesus Lane: the pair at Nos 47 and 48 on the
// corner of Manor Street, the tall house behind them, No. 49 of about 1820
// with its west wing, and the iron gates across the lane beside it.
// https://www.geograph.org.uk/photo/8221987 (26 December 2025, Nos 47 and 48)
// https://www.geograph.org.uk/photo/5377250 (14 January 2017, the corner and Manor Street)
// https://www.geograph.org.uk/photo/3821507 (26 October 2013, the house on Manor Street)
// https://www.geograph.org.uk/photo/4154830 (4 September 2014, basement and cast railings of No. 48)
// https://www.geograph.org.uk/photo/8221983 (26 December 2025, No. 49 and its east side)
// https://www.geograph.org.uk/photo/3916894 (11 January 2014, No. 49 from the front)
// https://www.geograph.org.uk/photo/5377252 (14 January 2017, No. 49 and its west wing)
// https://www.geograph.org.uk/photo/8221978 (26 December 2025, the lane gates)
// Three views of each front were fitted together to the mapped corners, which
// gives the openings to about 0.1 m. Ridges follow the Environment Agency
// surface of 2022. The sides facing the yards behind are an estimate.
const gault = 'stock:#cbd0c2',
  tall = 'stock:#e4e2ca',
  pale = 'stock:#f4ecd2'
const both = [-1, 1]
const pairDatum = 1.95,
  tallDatum = 1.98,
  manorDatum = 2.08
const pairRoof: Roof = { eave: 6.9, ridge: 10.02, at: 4.72, back: 9.45, rear: 6.9 },
  tallRoof: Roof = { eave: 9.72, ridge: 12.1, at: 5.3, back: 10.35, rear: 10.5 },
  manorRoof: Roof = { eave: 9.5, ridge: 11.15, at: 2.52, back: 5.05, rear: 9.5 }
const kerb = { high: 0.42, tint: 'stock:#cbc9b5' }
const band = 1.2

/** Sashes of a side or a garden front. The cheap ones have no glazing bars. */
function sashes(k: Kit, holes: Hole[], near = false) {
  for (const o of holes) {
    if (near) {
      window(k, o)
      continue
    }
    plainSash(k, o.x, (o.sill + o.head) / 2, -0.09, o.w, o.head - o.sill)
    k.box(o.x, o.sill - 0.05, 0.02, o.w + 0.14, 0.1, 0.16, stone)
  }
}
/** Dark verge board where slates run over a gable. */
function verge(k: Kit, line: [number, number][]) {
  for (let i = 1; i < line.length; i++) {
    const [[a, y], [b, v]] = [line[i - 1], line[i]]
    k.box(
      (a + b) / 2,
      (y + v) / 2 - 0.03,
      0.03,
      Math.hypot(b - a, v - y),
      0.1,
      0.07,
      '#3b3a37',
      0,
      0,
      Math.atan2(v - y, b - a)
    )
  }
}

export function cornerPair(k: Kit, site: Feature) {
  const { number: n, door, flight: steps } = fronts[site.id],
    west = n === 47,
    line = frontOf(site.id),
    { w, at } = line,
    roof = pairRoof
  const beside = west ? [3.85, 6.3] : [1.6, 4.17],
    panes = west ? undefined : { columns: 1, rows: 1 }
  const upper = [door, ...beside].map((x) => hole(x, 1, levels.first[0], levels.first[1])),
    lower = beside.map((x) => hole(x, 1.03, ...levels.ground)),
    way = hole(door, 0.99, floor, levels.door, 0.24)
  const lights = (west ? [3.9, 6.3] : [1.7]).map((x) => hole(x, 1, 0.22, 0.92)),
    hatch = west ? [] : [hole(3.55, 0.86, 0.05, 1.02, 0.12)]
  face(k, site, line, pairDatum, (f) => {
    wall(k, 0, w, f.base, band, whitewash, [...lights, ...hatch], true)
    wall(k, 0, w, band, roof.eave, gault, [...upper, ...lower, way])
    for (const o of lights) light(k, o)
    for (const { x, w: wide, sill, head } of hatch)
      k.box(x, (sill + head) / 2, -0.09, wide, head - sill, 0.06, blue)
    for (const o of [...upper, ...lower]) window(k, o, panes)
    entrance(k, way, undefined, true, west ? 1 : -1)
    gutter(k, west ? 0 : -0.1, west ? w + 0.3 : w, roof.eave)
    if (west) downpipe(k, 0.04, f.ground(0.1, 0.1) - 0.05, roof.eave - 0.3)
    const under = flight(k, f, steps, 0.92)
    for (const s of both) handrail(k, f, steps + s * 0.49, under, false)
    const [near, far] = railings(site.id)
    const pier = (x: number, wide: number, high: number) => {
      const g = f.ground(x, reach)
      k.box(x, g + high / 2 - 0.15, reach, wide, high + 0.3, 0.46, gault)
      k.box(x, g + high + 0.02, reach, wide + 0.04, 0.06, 0.5, worn)
    }
    if (west) {
      railing(k, f, [near[0], reach], [near[1], reach], 'cast', kerb)
      railing(k, f, [far[0], reach], [gardenWall.pier - 0.23, reach], 'cast', kerb)
      pier(gardenWall.pier, 0.46, 1.3)
    } else {
      // An open grille stands over the low wall next to the yard.
      const g = f.ground(0.7, reach)
      k.box(0.66, g + 0.08, reach, 1.36, 0.76, 0.24, gault)
      k.box(0.12, g + 0.08, reach / 2, 0.24, 0.76, reach, gault)
      for (let i = 0; i <= 5; i++) k.box(0.05 + i * 0.25, g + 0.92, reach, 0.022, 0.95, 0.022, iron)
      for (const y of [0.62, 0.98, 1.38]) k.box(0.68, g + y, reach, 1.3, 0.024, 0.024, iron)
      pier(1.7, 0.76, 1.42)
      railing(k, f, [2.08, reach], [near[1], reach], 'cast', kerb)
      railing(k, f, [far[0], reach], [far[1], reach], 'cast', kerb)
    }
    if (west) {
      const tip = w - 4.2,
        out = 0.214,
        y = roof.eave - 0.158
      slopes(k, -0.03, w + out, roof, -0.03, tip)
      slope(k, slates, [w + out, y, 0.24], [w + out, y, -roof.back - 0.24], [tip, roof.ridge, -roof.at])
      for (const z of [0.24, -roof.back - 0.24])
        k.rod(w + out, y + 0.02, z, tip, roof.ridge + 0.03, -roof.at, 0.07, '#74787b', 6)
      ridgeRoll(k, 0, tip, roof.ridge, -roof.at)
      stack(k, tip + 0.4, [4.25, 5.2], 9.4, 10.95, 2, gault, { w: 0.95, rows: 2 })
    } else {
      slopes(k, -0.06, w + 0.03, roof)
      ridgeRoll(k, 0, w, roof.ridge, -roof.at)
      stack(k, 0.266, [3.25, 6.35], 8.6, 12, 6, gault, { w: 0.54, clay: 'matte:#c39a62' })
    }
  })
  if (west) {
    face(k, site, wallOf(site.id, 2), pairDatum, (f) => {
      const holes = [2.3, 7.35].flatMap((x) => [
          hole(x, 1.06, ...levels.first),
          hole(x, 1.1, ...levels.ground),
        ]),
        cellar = [2.3, 7.35].map((x) => hole(x, 1.02, 0.24, 0.9))
      wall(k, 0, f.w, f.base, band, whitewash, cellar, true)
      wall(k, 0, f.w, band, roof.eave, gault, holes)
      for (const o of cellar) light(k, o)
      sashes(k, holes, true)
      gutter(k, -0.3, f.w, roof.eave)
      downpipe(k, f.w - 0.35, f.ground(f.w, 0.1) - 0.05, roof.eave - 0.3)
    })
    const level = foundationLevel(site)
    lowWall(k, level, gardenLine().slice(0, 4), gardenWall.high, gardenWall.thick, gault)
    // Flags run round the corner outside the wall.
    const side = wallOf(site.id, 2),
      { out } = gardenWall
    apron(k, line, w, w + out, reach, flags)
    apron(k, side, -reach, side.w, out, flags)
    const p = at(w + out, reach)
    let [e, g] = [0, 0]
    while (e < 4 && toFootway(at(w + out + e, reach)) > -0.1) e += 0.05
    while (g < 4 && toFootway(at(w + out, reach + g)) > -0.1) g += 0.05
    // The two footways meet a little outside this corner.
    let t = 1.15
    while (t > 0.6 && toFootway(at(w + out + e * t, reach + g * t)) < -0.12) t -= 0.03
    lay(k, [p, at(w + out, reach + g), at(w + out + e * t, reach + g * t), at(w + out + e, reach)], flags)
  } else {
    face(k, site, wallOf(site.id, 0), pairDatum, (f) => {
      const top: [number, number][] = [
        [0, roof.rear],
        [f.w - roof.at, roof.ridge],
        [f.w, roof.eave],
      ]
      k.at(f.w / 2, 0, 0, 0, () => outline(k, f.w, f.base, top, gault))
      verge(k, top)
    })
    yard(k, site)
  }
  back(k, site, pairDatum, roof.rear, gardenGault)
  apron(k, line, 0, w, reach + 0.1, flags)
  lay(k, [at(0, -0.05), at(w, -0.05), at(w, reach + 0.1), at(0, reach + 0.1)], gravel)
  return true
}

function back(k: Kit, site: Feature, datum: number, high: number, tint: string) {
  face(k, site, wallOf(site.id, 3), datum, (f) => {
    const c = f.w / 2,
      holes = [
        hole(c - 1.7, 0.98, 4.5, 6.05),
        hole(c + 1.9, 0.98, 4.5, 6.05),
        hole(c + 1.9, 1.04, 1.5, 3.3),
        hole(c - 1.7, 0.95, 0.2, 2.3, 0.12),
      ]
    wall(k, 0, f.w, f.base, high, tint, holes, true)
    sashes(k, holes.slice(0, 3))
    k.box(holes[3].x, 1.25, -0.08, 0.95, 2.1, 0.06, blue)
    gutter(k, 0, f.w, high)
  })
}

/** Gravel yard between No. 48 and the railings of No. 49, with the flags of the street running on before it. */
function yard(k: Kit, site: Feature) {
  const west = frontOf(site.id).at,
    east = frontOf('w100357135').at
  const out = (at: Line['at'], u: number) => {
    let v = 0
    while (v < 7 && toFootway(at(u, v)) > -0.1) v += 0.05
    return at(u, v)
  }
  const [a, b] = [west(0, 0), east(corner.right + 0.12, 0)]
  const [p, q] = [west(0, reach + 0.1), east(corner.right + 0.12, reach + 0.12)]
  lay(k, [a, p, q, b], gravel)
  lay(k, [p, out(west, 0), out(east, corner.right + 0.12), q], flags)
  lay(k, [a, b, east(corner.right + 0.12, -10.2), west(0, -11.5)], gravel)
}

/** 49 Jesus Lane: three storeys and three bays between narrow recesses. */
export function tallHouse(k: Kit, site: Feature) {
  const line = frontOf(site.id),
    { w, at } = line,
    { door, flight: steps } = fronts[site.id],
    roof = tallRoof
  const bays: [number, number][] = [
    [2.75, 1.1],
    [6.09, 0.97],
    [9.4, 1.12],
  ]
  const upper = bays.flatMap(([x, wide]) => [hole(x, wide, 8.2, 9.22), hole(x, wide, levels.first[0], 6.66)]),
    lower = [bays[0], bays[2]].map(([x, wide]) => hole(x, wide + 0.05, 1.64, 3.68)),
    way = hole(door, 0.99, floor, 3.72, 0.24),
    slots = [0.98, 4.45, 7.74, 11.15].map((x) => slotHole(x, 1.38, 9.24, 0.52)),
    cellar = [2.75, 9.3].map((x) => hole(x, 1.12, 0.28, 0.84))
  face(k, site, line, tallDatum, (f) => {
    wall(k, 0, w, f.base, band, 'stock:#dcd8c2', cellar, true)
    wall(k, 0, w, band, roof.eave, tall, [...upper, ...lower, way, ...slots])
    for (const o of cellar) light(k, o)
    for (const o of upper) window(k, o, { rows: o.sill > 8 ? 1 : 2 })
    for (const o of lower) window(k, o)
    for (const o of slots) slot(k, o, tall)
    entrance(k, way, undefined, true, 1)
    k.box(door + 0.85, floor + 1.35, 0.018, 0.13, 0.22, 0.036, '#a9a596')
    gutter(k, -0.1, w + 0.1, roof.eave)
    for (const x of [0.07, w - 0.07]) downpipe(k, x, f.ground(x, 0.1) - 0.05, roof.eave - 0.3)
    const under = flight(k, f, steps, 0.94)
    for (const s of both) handrail(k, f, steps + s * 0.5, under, false)
    for (const [a, b] of railings(site.id)) railing(k, f, [a, reach], [b, reach], 'spikes', kerb)
    railing(k, f, [corner.right, reach], [corner.right, corner.back + 0.1], 'spikes', kerb)
    // They turn back to the wall beside the lane.
    railing(k, f, [0.06, 0.08], [0.06, reach - 0.05], 'spikes', kerb)
    slopes(k, -0.06, w + 0.06, roof)
    ridgeRoll(k, 0, w, roof.ridge, -roof.at)
    stack(k, 0.266, [4.2, 8.3], 10.9, 12.9, 6, tall, { w: 0.54 })
    stack(k, w - 0.266, [2.6, 6.5], 10.6, 13.1, 8, tall, { w: 0.54 })
    gates(k, f.ground(-2, 0))
  })
  // East side, over the lane. It has one window on each of two floors.
  face(k, site, wallOf(site.id, 0), tallDatum, (f) => {
    const q = (d: number) => f.w - d
    const holes = [hole(q(6.2), 1.02, 7.55, 8.92), hole(q(5), 1.02, 1.5, 3.2)]
    wall(k, 0, f.w, f.base, 9.4, tall, holes, true)
    const top: [number, number][] = [
      [0, roof.rear],
      [q(roof.at), roof.ridge],
      [f.w, roof.eave],
    ]
    k.at(f.w / 2, 0, 0, 0, () => outline(k, f.w, 9.4, top, tall))
    verge(k, top)
    sashes(k, holes, true)
    // Round iron plates of the tie bars.
    for (const [d, y] of [
      [1.27, 7.3],
      [4.6, 6.95],
      [7.5, 6.8],
      [1.14, 4.13],
      [4.2, 3.9],
      [7, 3.7],
    ])
      k.cyl(q(d), y, 0.03, 0.15, 0.15, 0.05, iron, 12, Math.PI / 2)
  })
  face(k, site, wallOf(site.id, 2), tallDatum, (f) => {
    const top: [number, number][] = [
      [0, roof.eave],
      [roof.at, roof.ridge],
      [f.w, roof.rear],
    ]
    k.at(f.w / 2, 0, 0, 0, () => outline(k, f.w, f.base, top, tall))
    verge(k, top.slice(0, 2))
    // Newer brick shows where a lower building once leaned on the wall.
    sheet(k, [0.35, 0.05, 0.006], [3.8, 0.05, 0.006], [3.8, 3.72, 0.006], [0.35, 4.1, 0.006], pale)
  })
  face(k, site, wallOf(site.id, 3), tallDatum, (f) => {
    const holes = [1.9, 6.1, 10.3].flatMap((x) => [
      hole(x, 1.02, 7.9, 9.3),
      hole(x, 1.02, 4.6, 6.4),
      ...(x === 6.1 ? [] : [hole(x, 1.05, 1.6, 3.5)]),
    ])
    const exit = hole(6.1, 0.98, 0.2, 2.4, 0.12)
    wall(k, 0, f.w, f.base, roof.rear, gardenGault, [...holes, exit], true)
    sashes(k, holes)
    k.box(6.1, 1.3, -0.08, 0.98, 2.2, 0.06, blue)
    gutter(k, 0, f.w, roof.rear)
  })
  apron(k, line, 0, corner.right + 0.12, reach + 0.12, flags)
  lay(k, [at(0, -0.05), at(w, -0.05), at(w, reach + 0.12), at(0, reach + 0.12)], gravel)
  const r = corner.right + 0.12
  lay(k, [at(w, corner.back), at(r, corner.back), at(r, reach + 0.12), at(w, reach + 0.12)], gravel)
  lane(k)
  return true
}

/** Gravel lane through the gates to the yard behind. */
function lane(k: Kit) {
  const west = frontOf('w100357135').at,
    house = frontOf('w100355798'),
    east = (v: number) => house.at(house.w, v)
  let v = 0
  while (v < 7 && toFootway(west(-2, v)) > -0.1) v += 0.05
  lay(k, [west(0, v), east(v), east(-12), west(0, -12)], gravel)
}
/** Listed cast-iron gates of about 1830, folded back against the two houses. */
function gates(k: Kit, ground: number) {
  const { back: z, pier, high, leaf, tall: top } = laneGate,
    lane = frontOf('w100357135'),
    house = frontOf('w100355798')
  const [cx, cz] = house.at(house.w, 0),
    [ax, az] = lane.a,
    [bx, bz] = lane.b,
    len = Math.hypot(bx - ax, bz - az)
  // The other house in the frame of this front.
  const other: Vec2 = [((cx - ax) * (bx - ax) + (cz - az) * (bz - az)) / len, 0]
  for (const [x, s] of [
    [-pier / 2, 1],
    [other[0] + pier / 2, -1],
  ]) {
    k.box(x, ground + high / 2 - 0.15, -z, pier, high + 0.3, 0.5, s > 0 ? tall : gault)
    for (const y of [0.4, 1.95]) k.box(x, ground + y, -z, pier + 0.012, 0.3, 0.512, 'stone:#c8c5b6')
    k.box(x, ground + high + 0.03, -z, pier + 0.16, 0.12, 0.64, 'stone:#b9b6a6')
    k.box(x, ground + high + 0.13, -z, pier - 0.06, 0.1, 0.42, 'stone:#b9b6a6')
    const u = x - s * (pier / 2 - 0.05)
    k.at(u, ground, -z - 0.3 - leaf / 2, Math.PI / 2, () => {
      for (const y of [0.12, 1.12, 2.02]) k.box(0, y, 0, leaf, 0.05, 0.035, iron)
      const n = 13
      for (let i = 0; i <= n; i++) {
        const stout = i === 0 || i === n,
          v = (i / n - 0.5) * (leaf - 0.05),
          tip = top - 0.16
        k.box(v, tip / 2 + 0.03, 0, stout ? 0.05 : 0.024, tip, stout ? 0.05 : 0.024, iron)
        k.cyl(v, top - 0.08, 0, 0, 0.032, 0.17, iron, 5)
        if (!stout) k.box(v + leaf / n / 2, 0.6, 0, 0.016, 0.92, 0.016, iron)
      }
    })
  }
}

/** West wing of No. 49, three storeys under one slope that falls to the yard. */
export function tallWing(k: Kit, site: Feature) {
  const low = 9.92,
    high = 11.15,
    rear = 10.75
  face(k, site, wallOf(site.id, 1), tallDatum, (f) => {
    const sashWide = hole(1.06, 1.14, 5.1, 7.05),
      spring = 1.8,
      r = 0.52,
      arch = hole(1.8, 2 * r, 0.32, spring + r, 0.14)
    wall(k, 0, f.w, f.base, 9.4, tall, [sashWide, arch], true)
    sheet(k, [0, 9.4, 0], [f.w, 9.4, 0], [f.w, low, 0], [0, high, 0], tall)
    window(k, sashWide, { columns: 4, rows: 2 })
    // The newer brick of the main wall carries on here, round the arched light.
    const patch = (a: number, b: number, y: number, v: number, u: number) =>
      sheet(k, [a, y, 0.005], [b, y, 0.005], [b, v, 0.005], [a, u, 0.005], pale)
    patch(0, 1.28, 0.05, 3.62, 3.72)
    patch(2.32, f.w - 0.35, 0.05, 3.5, 3.56)
    patch(1.28, 2.32, spring + r, 3.56, 3.62)
    arched(k, 1.8, spring, r, 0.14, pale)
    const z = -0.13
    panel(k, 1.8, (0.32 + spring + r) / 2, z, 2 * r, spring + r - 0.32, 'glass:#2f373c', 1, 0.8)
    for (const x of [-r + 0.03, -r / 3, r / 3, r - 0.03])
      k.box(1.8 + x, (0.32 + spring) / 2, z + 0.02, 0.035, spring - 0.32, 0.03, white)
    for (const y of [0.36, 0.86, 1.33, spring]) k.box(1.8, y, z + 0.02, 2 * r, 0.035, 0.03, white)
    for (const t of [0.25, 0.5, 0.75])
      stroke(
        k,
        1.8 + 0.2 * Math.cos(t * Math.PI),
        spring + 0.2 * Math.sin(t * Math.PI),
        1.8 + r * Math.cos(t * Math.PI),
        spring + r * Math.sin(t * Math.PI),
        z + 0.02,
        0.03,
        white
      )
    for (let i = 0; i < 8; i++) {
      const [a, b] = [(i * Math.PI) / 8, ((i + 1) * Math.PI) / 8]
      for (const e of [0.2, r - 0.025])
        stroke(
          k,
          1.8 + e * Math.cos(a),
          spring + e * Math.sin(a),
          1.8 + e * Math.cos(b),
          spring + e * Math.sin(b),
          z + 0.021,
          0.035,
          white
        )
    }
  })
  face(k, site, wallOf(site.id, 2), tallDatum, (f) => {
    const holes = [
      hole(1.2, 0.9, 8.15, 9.25),
      hole(4.35, 0.9, 8.15, 9.25),
      hole(1.2, 0.92, 5.05, 6.45),
      hole(4.35, 0.92, 5.05, 6.45),
      hole(1.15, 0.92, 2.1, 3.55),
    ]
    wall(k, 0, f.w, f.base, low, tall, holes, true)
    sashes(k, holes, true)
    gutter(k, -0.05, f.w + 0.05, low)
    downpipe(k, 0.2, f.ground(0.2, 0.1) - 0.05, low - 0.3)
    slope(
      k,
      slates,
      [-0.05, low - 0.08, 0.2],
      [f.w + 0.05, low - 0.08, 0.2],
      [f.w + 0.05, rear, -3.42],
      [-0.05, high, -3.42]
    )
  })
  face(k, site, wallOf(site.id, 3), tallDatum, (f) => {
    const holes = [hole(1.7, 0.95, 7.9, 9.2), hole(1.7, 0.95, 4.7, 6.3)]
    wall(k, 0, f.w, f.base, 9.4, tall, holes, true)
    sheet(k, [0, 9.4, 0], [f.w, 9.4, 0], [f.w, rear, 0], [0, low, 0], tall)
    sashes(k, holes)
  })
  // The slope of the main roof falls below this wall near the garden.
  face(k, site, wallOf(site.id, 0), tallDatum, (f) => {
    sheet(k, [0, 9.4, 0.01], [f.w, 9.4, 0.01], [f.w, high, 0.01], [0, rear, 0.01], tall)
  })
  return true
}

/** Three-storey house behind No. 47, facing Manor Street over a square bay. */
export function manorHouse(k: Kit, site: Feature) {
  const line = wallOf(site.id, 2),
    { w, at } = line,
    roof = manorRoof,
    seam = 6.52
  const older = 'stock:#cfcfbd',
    newer = 'stock:#e6dec6'
  const columns = [2.35, 5.95, 9.72],
    upper = columns.map((x) => hole(x, 0.88, 7.52, 8.68)),
    middle = columns.map((x) => hole(x, 1.02, 4.52, 6.24)),
    south = hole(9.65, 1.05, 1.62, 3.5),
    way = hole(bay.door, 0.99, floor, 3.72, 0.22),
    cellar = hole(9.65, 1, 0.26, 0.8)
  face(k, site, line, manorDatum, (f) => {
    wall(k, 0, w, f.base, band, older, [cellar], true)
    wall(k, 0, w, band, seam, older, [...middle, south, way])
    wall(k, 0, w, seam, roof.eave, newer, upper)
    light(k, cellar)
    for (const o of [...upper, ...middle, south]) window(k, o)
    // Scars of old lime mortar run unevenly over the wall. Each is one skewed patch.
    for (const [x, y, wide, tallness, lean, shade] of [
      [4.55, 8.1, 0.95, 1.5, 0.06, 0.94],
      [3.1, 6.74, 0.9, 0.24, -0.05, 0.86],
      [4.2, 6.66, 1.1, 0.16, 0.05, 0.92],
      [6.3, 6.6, 1.2, 0.14, 0.03, 0.88],
      [7.4, 6.5, 0.7, 0.2, -0.06, 0.9],
      [7.02, 5.95, 0.42, 0.34, 0.08, 0.84],
      [7.1, 4.75, 0.34, 0.46, -0.07, 0.86],
      [1.1, 8.55, 0.28, 0.2, 0.05, 0.86],
      [11.4, 7.6, 0.26, 0.2, -0.04, 0.86],
    ]) {
      const [l, r, d, t] = [x - wide / 2, x + wide / 2, y - tallness / 2, y + tallness / 2]
      sheet(
        k,
        [l + lean, d, 0.004],
        [r, d + lean, 0.004],
        [r - lean, t, 0.004],
        [l, t - lean, 0.004],
        'paintedStock:#b9ae97',
        shade,
        shade
      )
    }
    entrance(k, way, undefined, false, 0, 'enamel:#23272b', 'enamel:#121416')
    gutter(k, -0.08, w + 0.08, roof.eave)
    downpipe(k, w - 0.12, f.ground(w, 0.1) - 0.05, roof.eave - 0.3)
    squareBay(k, f.ground(1, 1.2) - 0.15, older)
    // A landing in front of the door, with steps down to the south.
    const deep = 1.05,
      from = bay.door - 0.55,
      foot = f.ground(bay.step, 0.6),
      n = 6
    // Each step begins where the one above it ends, so their sides share no plane.
    let left = from
    for (let i = 0; i <= n; i++) {
      const y = floor - (i * (floor - foot)) / (n + 1),
        to = bay.door + 0.6 + i * ((bay.step - bay.door - 0.6) / n)
      k.box(
        (left + to) / 2,
        (y + foot - 0.2) / 2,
        deep / 2,
        to - left,
        y - foot + 0.2,
        deep,
        i % 2 ? worn : stone
      )
      left = to
    }
    const top = floor + 0.92,
      end = foot + 0.98
    k.rod(from, top, deep, bay.door + 0.6, top, deep, 0.018, iron, 5)
    k.rod(bay.door + 0.6, top, deep, bay.step, end, deep, 0.018, iron, 5)
    for (let i = 0; i <= 12; i++) {
      const x = from + ((bay.step - from) * i) / 12,
        t = Math.max(0, (x - bay.door - 0.6) / (bay.step - bay.door - 0.6)),
        y = top + (end - top) * t
      k.box(x, y - 0.45, deep, 0.018, 0.9, 0.018, iron)
    }
    slopes(k, -0.05, w + 0.05, roof)
    ridgeRoll(k, 0, w, roof.ridge, -roof.at)
    // A broad stack on the wall towards No. 47 and a small one at the far end.
    k.at(0.3, 0, -2.45, Math.PI / 2, () =>
      stack(k, 0, [-0.75, 0.75], 6.6, 12.75, 4, older, { w: 0.62, clay: 'matte:#b9714c' })
    )
    k.at(w - 0.3, 0, -2.9, Math.PI / 2, () => stack(k, 0, [-0.65, 0.65], 10, 11.95, 4, older, { w: 0.5 }))
  })
  for (const edge of [1, 3])
    face(k, site, wallOf(site.id, edge), manorDatum, (f) => {
      const top: [number, number][] = [
        [0, roof.eave],
        [f.w / 2, roof.ridge],
        [f.w, roof.eave],
      ]
      k.at(f.w / 2, 0, 0, 0, () => outline(k, f.w, f.base, top, newer))
      verge(k, top)
    })
  face(k, site, wallOf(site.id, 0), manorDatum, (f) => {
    const holes = [2.6, 6.6, 10.6].flatMap((x) => [
      hole(x, 0.9, 7.5, 8.7),
      hole(x, 0.98, 4.5, 6.1),
      ...(x === 6.6 ? [] : [hole(x, 0.98, 1.6, 3.3)]),
    ])
    const exit = hole(6.6, 0.98, 0.15, 2.3, 0.12)
    wall(k, 0, f.w, f.base, roof.eave, older, [...holes, exit], true)
    sashes(k, holes)
    k.box(6.6, 1.22, -0.08, 0.98, 2.15, 0.06, blue)
    gutter(k, 0, f.w, roof.eave)
  })
  const { out, high, thick } = gardenWall
  lowWall(k, foundationLevel(site), gardenLine().slice(3), high, thick, gault)
  apron(k, line, 0, w, out, flags)
  lay(k, [at(bay.w, 0), at(w, 0), at(w, out), at(bay.w, out)], gravel)
  return true
}

/** Bay of brick and buff-painted joinery with a deep lead roof. */
function squareBay(k: Kit, base: number, tint: string) {
  const { w, out } = bay,
    sill = 1.66,
    head = 3.72,
    paint = '#cbb48e',
    plinth = 1.06
  const side = (long: number, brick: number, sash: [number, number], glazed: boolean) => {
    const lights = hole((sash[0] + sash[1]) / 2, sash[1] - sash[0], sill, head, 0.12)
    const under = hole(lights.x, lights.w * 0.8, 0.3, 0.72)
    wall(k, 0, long, base, plinth, whitewash, glazed ? [under] : [], true)
    wall(k, 0, long, plinth, sill - 0.04, tint)
    wall(k, 0, brick, sill - 0.04, 4.02, tint)
    if (glazed) light(k, under, 3)
    k.box(long / 2, sill - 0.28, 0.05, long + 0.08, 0.1, 0.14, 'stone:#b0ab98')
    k.box((brick + long) / 2, sill - 0.05, 0.05, long - brick + 0.08, 0.1, 0.14, paint)
    if (brick >= long - 0.05) return
    // Panelled posts, a frieze and the sash between them.
    for (const [a, b] of [
      [brick, sash[0]],
      // The post at the front corner ends just behind the brick of the return.
      [sash[1], brick ? long : long - 0.012],
    ])
      if (b - a > 0.02) {
        k.box((a + b) / 2, (sill + 4.02) / 2, -0.05, b - a, 4.02 - sill, 0.1, paint)
        if (b - a > 0.2)
          k.box((a + b) / 2, (sill + head) / 2, 0.006, b - a - 0.12, head - sill - 0.3, 0.012, '#c0a780')
      }
    k.box((sash[0] + sash[1]) / 2, (head + 4.02) / 2, -0.05, sash[1] - sash[0], 4.02 - head, 0.1, paint)
    window(k, lights, { columns: 1, rows: 1 }, false)
  }
  k.at(0, 0, 0, -Math.PI / 2, () => side(out, 1.2, [1.36, 2.12], true))
  k.at(0, 0, out, 0, () => side(w, 0, [0.4, 1.5], true))
  k.at(w, 0, out, Math.PI / 2, () => side(out, out, [0, 0.01], false))
  // The lead flat oversails on all three sides.
  k.box(w / 2 + 0.03, 4.09, out / 2 + 0.06, w + 0.3, 0.16, out + 0.3, '#4a4a48')
  k.box(w / 2 + 0.05, 4.22, out / 2 + 0.1, w + 0.5, 0.12, out + 0.42, '#55585a')
  k.box(w / 2 + 0.05, 4.3, out / 2 + 0.08, w + 0.4, 0.06, out + 0.34, lead)
}
