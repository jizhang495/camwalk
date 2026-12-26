import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import {
  downpipe,
  eaves,
  gardenWalls,
  gault,
  hoops,
  red,
  ridge,
  roofFaces,
  roundDoor,
  sashWindow,
  stack,
  pavedFoot,
} from '../regional/emmanuelRoadParts'
import { along, emmanuelRoadWalls } from '../regional/emmanuelRoadPlan'
import { climber, creeper } from '../regional/newnhamPlanting'
import { yawOf } from '../streetPlan'
import { elevation, masonry, opening, type Opening, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 14 Emmanuel Road, a small late Georgian house of grey gault, end on to the
// road. It has one sash on each floor to the street, two square stacks and a
// coat of Virginia creeper.
// https://www.geograph.org.uk/photo/1182387 (17 February 2009, from the south-west)
// Cambridge Historic Core Appraisal, Emmanuel Road, about 2006 (street end)
// The creeper is drawn in summer leaf. Both photographs show it bare or brown.
const top = 4.55,
  crest = 5.76,
  out = 0.28,
  depth = 5.4
const rubbed = 'stock:#d8cba9'
const wave = (x: number, seed: number) => 0.3 * Math.sin(x * 2.1 + seed) + 0.18 * Math.sin(x * 5.3 + 2 * seed)
const clear = (o: Opening): [number, number, number, number] => [
  o.x - o.w / 2 - 0.08,
  o.x + o.w / 2 + 0.08,
  o.sill - 0.16,
  o.head + 0.05,
]

function street(k: Kit, w: number, base: number) {
  const x = 2.68 - w / 2
  const holes = [opening(x, 0.98, 0.62, 2.22, 0.1), opening(x, 0.92, 2.88, 4.24, 0.1)]
  masonry(k, w, base, top, gault, holes, '#ddd8c9')
  for (const o of holes) sashWindow(k, o, { arch: rubbed })
  eaves(k, -w / 2 - out, w / 2 + out, top, out)
  if (k.scope === 'building') return
  climber(k, 1401, [-w / 2 + 0.05, w / 2 - 0.05], () => top - 0.08, holes.map(clear), creeper, {
    foot: 2.5,
    density: 46,
    size: 0.42,
  })
  // Loose strands hang below the thick growth.
  climber(k, 1402, [-w / 2 + 0.1, w / 2 - 0.1], (u) => 2.7 + wave(u, 1), holes.map(clear), creeper, {
    foot: 1.75,
    density: 13,
    size: 0.36,
  })
}

function garden(k: Kit, w: number, base: number, grade: (x: number) => number) {
  const at = (s: number) => s - w / 2
  // Small sashes that slide sideways, three lights wide.
  const wide = [
      opening(at(1.5), 1.15, 3.42, 4.2, 0.1),
      opening(at(7.1), 1.1, 3.38, 4.14, 0.1),
      opening(at(1.5), 1, 1.22, 2.08, 0.1),
      opening(at(7.1), 1, 1.22, 2.02, 0.1),
    ],
    small = opening(at(4.25), 0.6, 3.36, 4.14, 0.1),
    door = opening(at(4.2), 0.92, base, 2.36, 0.18)
  masonry(k, w, base, top, gault, [...wide, small, door], '#ddd8c9')
  for (const o of wide) sashWindow(k, o, { columns: o.w > 1.05 ? 6 : 4, rows: 1, arch: rubbed, high: 0.22 })
  sashWindow(k, small, { columns: 2, rows: 1, arch: rubbed, high: 0.22 })
  roundDoor(k, door.x, grade(door.x) + 0.1, {
    a: 0.46,
    spring: 1.9,
    depth: 0.18,
    wall: gault,
    ring: rubbed,
    tint: 'enamel:#b4913c',
    ribs: 5,
  })
  downpipe(k, at(5.55), top, base)
  eaves(k, -w / 2 - out, w / 2 + out, top, out)
  if (k.scope === 'building') return
  climber(k, 1403, [-w / 2 + 0.05, w / 2 - 0.05], () => top - 0.08, [...wide, small].map(clear), creeper, {
    foot: 2.35,
    density: 44,
    size: 0.42,
  })
  climber(
    k,
    1404,
    [-w / 2 + 0.1, w / 2 - 0.1],
    (u) => 2.55 + wave(u, 3),
    [...[...wide, door].map(clear)],
    creeper,
    {
      foot: 0.7,
      density: 9,
      size: 0.38,
    }
  )
}

function roof(k: Kit, w: number) {
  const l = -w / 2 - out,
    r = w / 2 + out,
    y = top + 0.05,
    mid = -depth / 2,
    run = depth / 2 + out
  const a: Point = [l + run, crest, mid],
    b: Point = [r - run, crest, mid],
    p: Point[] = [
      [l, y, out],
      [r, y, out],
      [r, y, -depth - out],
      [l, y, -depth - out],
    ]
  roofFaces(k, [
    [p[0], p[1], b, a],
    [p[1], p[2], b],
    [p[2], p[3], a, b],
    [p[3], p[0], a],
  ])
  ridge(k, a, b)
  ridge(k, p[0], a)
  ridge(k, p[3], a)
  ridge(k, p[1], b)
  ridge(k, p[2], b)
  for (const x of [3.6, 5.45]) {
    const brick = x < 4 ? 'stock:#bd9f7c' : 'stock:#ab9d80'
    stack(k, x - w / 2, mid, [0.86, 0.8], 5.2, 7.36, brick, [])
    // Wider foot with a string of its own.
    k.box(x - w / 2, 5.55, mid, 1, 0.7, 0.94, brick)
    k.box(x - w / 2, 5.92, mid, 1.06, 0.09, 1, brick)
    for (const u of [-0.2, 0.2]) k.cyl(x - w / 2 + u, 7.5, mid + u / 2, 0.11, 0.14, 0.32, red, 8)
  }
}

const model: BuildingDetail = {
  id: 'w172396399',
  name: '14 Emmanuel Road',
  view: [607, -194.5, 616.8, -199, 2.8],
  mass(k, site) {
    const p = site.points
    elevation(k, site, p[2], p[3], (w, base) => street(k, w, base))
    elevation(k, site, p[3], p[0], (w, base, grade) => {
      garden(k, w, base, grade)
      roof(k, w)
    })
    // North side and back. The windows here are estimates.
    elevation(k, site, p[1], p[2], (w, base) => {
      const holes = [opening(1.2, 0.8, 3.1, 4.1, 0.1), opening(-2.4, 0.8, 3.1, 4.1, 0.1)]
      masonry(k, w, base, top, gault, holes, '#ddd8c9')
      for (const o of holes) sashWindow(k, o, { rows: 1, arch: rubbed, high: 0.22 })
      eaves(k, -w / 2 - out, w / 2 + out, top, out)
    })
    elevation(k, site, p[0], p[1], (w, base) => {
      const o = opening(0.4, 0.8, 3, 4.1, 0.1)
      masonry(k, w, base, top, gault, [o], '#ddd8c9')
      sashWindow(k, o, { rows: 1, arch: rubbed, high: 0.22 })
      eaves(k, -w / 2 - out, w / 2 + out, top, out)
    })
    gardenWalls(k, 'w172396399')
    if (k.scope === 'building') return true
    const { a, b } = emmanuelRoadWalls.find((l) => l.id === 'fourteen')!
    const gate = along(a, b, 0.81)
    k.at(gate[0], 0, gate[1], yawOf(a, b), () => hoops(k, 0, 1.98, 1.36, 0))
    // Shrubs inside the low wall, clear of its coping.
    const greens = [foliage('#5d7341'), foliage('#6b7f48'), foliage('#52683f')]
    const bushes: [s: number, r: number, w: number, h: number][] = [
      [4.3, -1.1, 1.7, 1.75],
      [5.8, -1.15, 1.6, 1.5],
      [7.4, -1.2, 1.7, 1.65],
      [5, -4.4, 1.9, 3.1],
    ]
    bushes.forEach(([s, r, wide, high], i) => {
      const [x, z]: Vec2 = along(a, b, s, r)
      leafyShrub(k, [x, 0, z], wide, high, greens[i % 3], { seed: i * 1.7 })
    })
    pavedFoot(k, p[2], p[3])
    pavedFoot(k, a, b, [0, 0.6])
    return true
  },
}
export default model
