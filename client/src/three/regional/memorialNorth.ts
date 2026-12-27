import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import {
  band,
  both,
  cantRoof,
  cantSlopes,
  cap,
  chimney,
  columnBay,
  cornice,
  doorBay,
  doorHole,
  eavesLine,
  gaps,
  gardenQuoin,
  iron,
  lowEaves,
  lowRidge,
  meet,
  mix,
  onWall,
  pair,
  plinth,
  rangeRoof,
  ridgeTiles,
  rooflight,
  sash,
  slit,
  slope,
  stairWindow,
  stone,
  swagDoor,
  tallEaves,
  tallRidge,
  tile,
  turnedRoof,
  upper,
  wall,
  weathered,
  type FloorName,
  type Frieze,
  type Hole,
  type Side,
} from './memorialCourt'
import { eastRing } from './memorialPlan'
import { pantileUV, type P3 } from './placeParts'

// Scott's north ranges. The Burrell's Walk side follows the view of 12 January
// 2014 and the library side that of 27 August 2018. See both site records for
// the photographs, survey and estimates. Keep these in the Memorial Court
// painter, with no separate destination for an individual staircase.
const north = region.buildings.find((b) => b.id === 'w98523435')!
const ashby = region.buildings.find((b) => b.id === 'w98523436')!
const storeys = ['ground', 'first', 'second'] as const

/** The north ridge runs straight between the two canted corners, across the party line. */
function roofs() {
  const p = north.points,
    q = ashby.points,
    [sw, se, ne, nw] = eastRing
  const stop = meet([q[1], q[2]], [q[11], q[12]])
  const side = (a: Vec2, b: Vec2, c: Vec2, d: Vec2) => ({
    wall: [c, d] as [Vec2, Vec2],
    ridge: [mix(a, c, 0.5), mix(b, d, 0.5)] as [Vec2, Vec2],
  })
  const across = side(p[0], p[1], p[10], p[9]),
    link = side(q[2], stop, q[10], q[11])
  const east = cantRoof([p[1], p[2]], across, side(sw, nw, se, ne)),
    west = cantRoof([q[2], q[3]], link, across, 8.15)
  const front = eavesLine([stop, q[2], q[3], p[1], p[2], sw]),
    back = eavesLine([east.valley[0], west.valley[1]])
  const joint = meet([p[0], p[10]], [back[0], back[1]])
  return { stop, east, west, front, back, link, joint, seam: across.ridge[0] }
}

/** A small triangular roof return, narrowing to a point at the eaves. */
function valley(k: Kit, foot: Vec2, a: Vec2, b: Vec2) {
  const span = Math.hypot(a[0] - b[0], a[1] - b[1]),
    along = ((foot[0] - a[0]) * (b[0] - a[0]) + (foot[1] - a[1]) * (b[1] - a[1])) / span,
    run = Math.hypot(foot[0] - a[0], foot[1] - a[1]),
    drop = lowEaves - 0.14,
    length = Math.sqrt(run * run - along * along + (lowRidge - drop) ** 2)
  k.tri([foot[0], drop, foot[1]], [a[0], lowRidge, a[1]], [b[0], lowRidge, b[1]], tile, [
    pantileUV(-along / 0.295, 0),
    pantileUV(0, length),
    pantileUV(-span / 0.295, length),
  ])
}

/** White sashes in the same four-by-six and four-by-four lights as the south ranges. */
function row(k: Kit, floor: FloorName, xs: number[], frieze: Frieze, w = 1.22) {
  for (const x of xs)
    sash(k, x, floor, w, w < 1.1 ? 3 : 4, { ...(floor === 'first' && upper[frieze]), flush: true })
}

/** The plinth and the projecting cornice turn the corner with the wall. */
function masonry(k: Kit, { base, w }: Side, frieze: Frieze, holes: Hole[] = [], finish?: string) {
  wall(k, 0, w, base, frieze === 'tall' ? tallEaves : lowEaves, holes, 0, finish)
  for (const line of gaps(
    -0.06,
    w + 0.06,
    holes.map(({ x, w }) => ({ x, w: w + 0.6 }))
  ))
    plinth(k, base, line, 0, true)
  band(k, [-0.04, w + 0.04], frieze)
  if (frieze === 'tall') cornice(k, [-0.06, w + 0.06])
}

// The 2013 library-side view shows grey-brown piers well below the
// brightness of the limestone jamb. Keep the bond and grade only the
// south-facing range and its two angled returns into the court.
// https://commons.wikimedia.org/wiki/File:Clare_College_Memorial_Court_05.JPG
const courtFace = 'courtBrick:#b5c7ec:#868d9e:0.76'

/** Doors either side of the long court. The narrower western corner has slits in the brickwork. */
function corner(k: Kit, o: Side, east: boolean) {
  const x = o.w / 2,
    door = { x, floor: 0.3 }
  masonry(k, o, 'stone', [doorHole(door)], courtFace)
  swagDoor(k, door, o.ground(x), true)
  if (!east) {
    for (const s of both) slit(k, x + s * 1.7)
    return row(k, 'first', [x - 1.7, x + 1.7], 'stone', 0.98)
  }
  for (const s of both) {
    pair(k, x + s * 2.1, 'ground', 1.2, { flush: true })
    pair(k, x + s * 2.1, 'first', 1.2, { ...upper.stone, flush: true })
  }
  // A shallow relief stands in for the indistinct carving on the disc.
  k.cyl(x, 4.62, 0.02, 0.58, 0.58, 0.08, stone, 24, Math.PI / 2)
  k.cyl(x, 4.62, 0.05, 0.49, 0.49, 0.08, weathered, 24, Math.PI / 2)
  for (let i = 0; i < 20; i++) {
    const point = (n: number): [number, number, number] => {
      const a = (Math.PI * n) / 10,
        r = n % 2 ? 0.24 : 0.42
      return [x + r * Math.cos(a), 4.62 + r * Math.sin(a), 0.095]
    }
    k.tri(point(i), point(i + 1), [x, 4.62, 0.18], cap)
  }
}

/** Sides and columned ends of the low garden pavilions. */
function pavilion(k: Kit, site: Feature, ends: number[], sides: number[]) {
  const p = site.points
  for (const i of ends)
    onWall(k, north, p[i], p[i + 1], (o) => {
      // Set the engaged shafts slightly into the wall, within the mapped edge.
      k.at(0, 0, -0.08, 0, () => columnBay(k, o, true))
    })
  for (const i of sides)
    onWall(k, north, p[i], p[i + 1], (o) => {
      masonry(k, o, 'stone')
      if (o.w < 2.3) return
      for (const floor of ['ground', 'first'] as const) row(k, floor, [o.w / 2], 'stone', o.w < 4 ? 1.02 : 1.22)
      if (ends.includes(i - 1)) gardenQuoin(k, 0, 1, 0.9)
      if (ends.includes(i + 1)) gardenQuoin(k, o.w, -1, 0.9)
    })
}

export function northRange(k: Kit, site: Feature) {
  const p = site.points
  onWall(k, site, p[0], p[1], (o) => {
    const x = o.w / 2,
      door = { x, floor: 0.3 }
    masonry(k, o, 'low', [doorHole(door)], courtFace)
    for (const s of both) {
      const at = [1.3, 3.9, 6.5, 9.1, 11.7, 14.3].map((d) => x + s * d)
      slit(k, x + s * 1.6, 2.1)
      row(k, 'ground', at.slice(1), 'low')
      row(k, 'first', at, 'low')
      k.box(x + s * 10.4, 3.3, 0.002, 0.03, 4.4, 0.01, 'stock:#9ea4ac')
    }
    swagDoor(k, door, o.ground(x), true)
  })
  onWall(k, site, p[1], p[2], (o) => corner(k, o, true))
  // The rest of this wall is inside the east range.
  onWall(k, site, eastRing[2], p[3], (o) => masonry(k, o, 'stone'))
  pavilion(k, site, [3, 7], [4, 5, 6, 8])

  // Burrell's Walk. The stair window spans the landing opposite the court door.
  onWall(k, site, p[9], p[10], (o) => {
    const x = o.w / 2
    masonry(k, o, 'low')
    for (const floor of ['ground', 'first'] as const) {
      row(
        k,
        floor,
        both.flatMap((s) => [4.9, 7.5, 10.1, 13.4].map((d) => x + s * d)),
        'low'
      )
      row(k, floor, [x - 2.4, x + 2.4], 'low', 0.92)
    }
    stairWindow(k, x, 2.4, 5.25, 1.2, true)
    for (const d of [-12, -8.7, -5.4, 5.4, 8.7, 12]) rooflight(k, x + d, 4.3, lowEaves, lowRidge, 0.42)
  })

  const { east, joint, seam: a, front, back } = roofs()
  const b = east.ridge[0]
  slope(k, [front[2], front[3]], [b, a], lowEaves, lowRidge, 4.25)
  slope(k, [back[0], joint], [a, b], lowEaves, lowRidge, 4.25, 'plain')
  ridgeTiles(k, [a[0], lowRidge, a[1]], [b[0], lowRidge, b[1]])
  cantSlopes(k, [p[1], p[2]], east, [front[3], front[4]])
  // Continue the roof of w139285980 from its gable to the diagonal ridge.
  const end = mix(eastRing[2], p[2], 0.5),
    bend = east.ridge[1]
  valley(k, front[4], end, bend)
  slope(k, eavesLine([eastRing[2], east.valley[1]]) as [Vec2, Vec2], [bend, end], lowEaves, lowRidge, 4.25)
  ridgeTiles(k, [end[0], lowRidge, end[1]], [bend[0], lowRidge, bend[1]])
  rangeRoof(k, {
    ring: [[-494.7, p[3][1]], p[3], p[4], [-494.7, p[4][1]]],
    eaves: lowEaves,
    ridge: 8.97,
    hips: [3.15, 0],
    detail: 'plain',
  })
  rangeRoof(k, {
    ring: [[p[7][0], -162.2], p[7], p[8], [p[8][0], -162.2]],
    eaves: lowEaves,
    ridge: 9.55,
    hips: [3.85, 0],
    detail: 'plain',
  })
  for (const x of [-525.1, -511.9])
    chimney(k, x, mix(a, b, (x - a[0]) / (b[0] - a[0]))[1], 0, lowRidge - 0.8, lowRidge + 1.9)
  chimney(k, -498.5, -165.3, Math.PI / 2, 8.8, 11.6)
}

/** Closed leaf on the line of the paths. This footprint has no walkable passage. */
function gardenDoor(k: Kit, x: number, ground: number) {
  const head = 2.55,
    h = head - ground + 0.08
  for (const s of both) {
    k.box(x + s * 0.82, head - h / 2, 0, 0.38, h, 0.34, stone)
    k.box(x + s * 0.66, head - h / 2, 0.02, 0.09, h, 0.36, weathered)
  }
  k.box(x, head + 0.25, -0.025, 2.02, 0.5, 0.39, stone)
  k.box(x, head + 0.54, 0.05, 2.24, 0.1, 0.44, weathered)
  k.box(x, head - h / 2, -0.24, 1.3, h, 0.12, 'matte:#392e25')
  for (const s of both) {
    k.box(x + s * 0.31, head - 0.8, -0.17, 0.53, 1.33, 0.06, 'glass:#252e33')
    k.box(x + s * 0.31, head - 1.94, -0.17, 0.53, 0.73, 0.06, 'matte:#4c3c2e')
    k.box(x + s * 0.1, ground + 1, -0.12, 0.035, 0.27, 0.06, iron)
  }
}

export function libraryRange(k: Kit, site: Feature) {
  const p = site.points,
    { stop, west, front, link, joint, seam, back } = roofs()
  // Both staircases meet the ends of the mapped paths. The door between
  // them faces the short spur from the lawn, slightly east of centre.
  const stairs = [-569.6, -548.6],
    gate = -556.8
  onWall(k, site, p[0], p[1], (o) => {
    const [left, right] = stairs.map((x) => x - p[0][0]),
      pass = gate - p[0][0]
    masonry(k, o, 'tall', [
      ...[left, right].map((x) => ({ x, w: 1.9, foot: 0.25, head: 3.05 })),
      { x: pass, w: 1.28, foot: o.base, head: 2.59 },
    ])
    // Keep the front of the low plinth within the original pavement edge.
    for (const x of [left, right]) k.at(0, 0, -0.24, 0, () => doorBay(k, x, o.base, o.ground(x), 0.3, true))
    gardenDoor(k, pass, o.ground(pass))
    const middle = [left + 4.15, left + 7, left + 9.9, pass, pass + 2.13, right - 4.1]
    for (const floor of storeys) {
      row(k, floor, [4.1, 6.6, o.w - 6.6, o.w - 4.1], 'tall', 1.02)
      row(k, floor, floor === 'ground' ? middle.filter((x) => x !== pass) : middle, 'tall')
    }
    gardenQuoin(k, 0, 1)
    gardenQuoin(k, o.w, -1)
  })
  // Garden front with taller lights at the staircase landings.
  onWall(k, site, p[11], p[12], (o) => {
    const pass = p[11][0] - gate
    masonry(k, o, 'tall', [{ x: pass, w: 1.28, foot: o.base, head: 2.59 }])
    gardenDoor(k, pass, o.ground(pass))
    for (const floor of storeys) {
      const regular = [-2, -1, 0, 1, 2, 3, 4].map((i) => pass + i * 2.55)
      row(k, floor, floor === 'ground' ? regular.filter((x) => x !== pass) : regular, 'tall')
    }
    for (const x of stairs) stairWindow(k, p[11][0] - x, 2.6, 5.35, 1.2, true)
  })
  for (const [a, b] of [
    [p[1], stop],
    [p[14], p[0]],
    [p[13], p[14]],
  ])
    onWall(k, site, a, b, (o) => {
      masonry(k, o, 'tall')
      for (const floor of storeys) row(k, floor, [o.w / 2 - 2.5, o.w / 2, o.w / 2 + 2.5], 'tall')
      gardenQuoin(k, 0, 1)
      gardenQuoin(k, o.w, -1)
    })
  onWall(k, site, p[12], p[13], (o) => masonry(k, o, 'tall'))
  onWall(k, site, stop, p[11], ({ w }) => {
    wall(k, 0, w, 5.6, tallEaves)
    cornice(k, [0, w])
  })
  const bend: Vec2 = [-576, -142.1],
    northEnd: Vec2 = [-576, -143.8],
    eastEnd: Vec2 = [-541.2, -142.1]
  turnedRoof(
    k,
    [p[0], p[1], stop, p[12], p[13], p[14]],
    [[eastEnd, bend], [eastEnd], [bend, eastEnd], [northEnd, bend], [northEnd], [bend, northEnd]],
    tallEaves,
    tallRidge,
    4.2,
    'plain'
  )
  for (const x of [-575.3, -565, -553.6, -541.8]) chimney(k, x, bend[1], 0, tallRidge - 0.8, tallRidge + 1.8)

  // Carry the low range at its own level across the 20 cm difference
  // between the two foundation medians. Each wall still samples its own ground.
  const lift = k.scope === 'building' ? 0 : foundationLevel(north) - foundationLevel(site)
  k.at(0, lift, 0, 0, () => {
    onWall(k, north, stop, p[2], (o) => {
      masonry(k, o, 'stone')
      for (const floor of ['ground', 'first'] as const) row(k, floor, [2.1, 4.5, 6.9], 'stone')
    })
    onWall(k, north, p[2], p[3], (o) => corner(k, o, false))
    onWall(k, north, north.points[10], p[4], (o) => masonry(k, o, 'stone'))
    pavilion(k, site, [4, 8], [5, 6, 7, 9])
    onWall(k, north, p[10], p[11], (o) => {
      masonry(k, o, 'low')
      for (const floor of ['ground', 'first'] as const) row(k, floor, [1.7, 4.4, 7.1], 'low')
    })
    cantSlopes(k, [p[2], p[3]], west, [front[1], front[2]])
    // The garden wall steps behind the pavilions at a shallower angle
    // than the courtyard cant. Run the tiles out to its own short eaves.
    slope(
      k,
      eavesLine([p[6], p[7]]) as [Vec2, Vec2],
      [mix(...west.ridge, 0.5)],
      lowEaves,
      lowRidge,
      4.25,
      'plain'
    )
    valley(k, front[2], seam, west.ridge[1])
    slope(k, [joint, back[1]], [west.ridge[1], seam], lowEaves, lowRidge, 4.25, 'plain')
    ridgeTiles(k, [seam[0], lowRidge, seam[1]], [west.ridge[1][0], lowRidge, west.ridge[1][1]])
    const [a, b] = [link.ridge[1], west.ridge[0]]
    slope(k, [front[0], front[1]], [b, a], lowEaves, lowRidge, 4.5)
    // The west ridge and eaves converge by 20 cm. The rolls lie on one
    // plane, so bed both sloping faces on boards under the skewed edges.
    const plank = ([x, z]: Vec2, high = false): P3 => [x, high ? lowRidge - 0.16 : lowEaves - 0.3, z]
    for (const [i, left, right] of [
      [0, a, b],
      [1, b, west.ridge[1]],
    ] as const) {
      k.tri(plank(front[i]), plank(front[i + 1]), plank(right, true), 'matte:#5c4a41')
      k.tri(plank(front[i]), plank(right, true), plank(left, true), 'matte:#5c4a41')
    }
    slope(k, eavesLine([west.valley[0], p[11]]) as [Vec2, Vec2], [a, b], lowEaves, lowRidge, 4.5, 'plain')
    ridgeTiles(k, [a[0], lowRidge, a[1]], [b[0], lowRidge, b[1]])
    rangeRoof(k, {
      ring: [[p[4][0], -162.1], p[4], p[5], [p[5][0], -162.1]],
      eaves: lowEaves,
      ridge: 8.9,
      hips: [3.05, 0],
      detail: 'plain',
    })
    rangeRoof(k, {
      ring: [[-541.3, p[8][1]], p[8], p[9], [-541.3, p[9][1]]],
      eaves: lowEaves,
      ridge: 9.1,
      hips: [3.35, 0],
      detail: 'plain',
    })
    chimney(k, -537.6, -165.3, Math.PI / 2, 8.2, 11.1)
  })
}
