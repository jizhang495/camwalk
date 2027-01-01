import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import {
  brickFace,
  leadFlat,
  slope,
  wesleyBrick,
  wesleySlate,
  wesleyStone,
  zinc,
} from '../regional/wesleyCourt'
import { above, both, gable, gableFace, iron, pale, rangeEdge, ridge } from '../regional/wesleyRanges'
import {
  corner,
  dwarf,
  gardenWall,
  gardenWallHeight,
  greenhalgh,
  greenhalghRing,
} from '../regional/wesleyRangesPlan'
import { foliage, leafCard } from '../plants'
import { opening, panel, type Opening, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// The Greenhalgh Building of Wesley House by Cowper Griffith Architects, built
// with the Gutteridge Building from 2015. Peter Cook’s view from the path in
// Jesus College shows the north gable, the wing set back beside it and the low
// room in the corner. Nick Kane’s views from the terrace show the west side.
// https://www.cowpergriffith.co.uk/wesley-college/ (CGA-WH-0013, 2017)
// https://produzione.divisare.com/projects/379119-niall-mclaughlin-nick-kane-jesus-college (2017)
// The laser survey gives the plan and the heights. The east side and the south
// gable are not photographed, so their windows are estimates.
const datum = 2.35,
  eaves = 8.45,
  apex = 11.3,
  flat = 11.35,
  pitch = 0.95
const frame = 'metal:#6b7a83',
  glass = 'glass:#5c6d76',
  gault = 'stock:#e4ddc8'

/** Casements of dark metal in a square stone frame that stands flush with the brick. */
function casement(k: Kit, o: Opening, lights: number) {
  const { x, w, sill, head } = o,
    y = (sill + head) / 2,
    h = head - sill,
    rim = 0.13
  for (const s of both) k.box(x + s * (w / 2 - rim / 2), y, -0.07, rim, h, 0.17, wesleyStone)
  k.box(x, head - rim / 2, -0.07, w, rim, 0.172, wesleyStone)
  k.box(x, sill + 0.06, -0.045, w, 0.12, 0.2, pale)
  const inner = w - 2 * rim,
    high = h - rim - 0.12,
    mid = y - 0.005
  panel(k, x, mid, -0.13, inner, high, frame, 0.9, 0.75)
  const pitch = inner / lights
  for (let i = 0; i < lights; i++) {
    const u = x + (i + 0.5 - lights / 2) * pitch
    for (const s of both) {
      k.box(u + s * (pitch / 2 - 0.04), mid, -0.11, 0.06, high - 0.04, 0.05, frame)
      k.box(u, mid + s * (high / 2 - 0.05), -0.11, pitch - 0.06, 0.06, 0.05, frame)
    }
    panel(k, u, mid, -0.12, pitch - 0.1, high - 0.12, glass, 1, 0.85)
  }
}
type Pane = [x: number, sill: number, w: number, h: number, lights: number]
function side(k: Kit, w: number, base: number, high: number, panes: Pane[], x = 0) {
  const holes = panes.map(([u, sill, wide, h]) => opening(u - w / 2 - x, wide, sill, sill + h, 0.14))
  k.at(x + w / 2, 0, 0, 0, () => {
    brickFace(k, w, base, high, holes)
    holes.forEach((o, i) => casement(k, o, panes[i][4]))
  })
}

/** Black railings on a dwarf wall of old gault brick, which leave the gable on both sides. */
function railings(k: Kit) {
  for (const line of dwarf) {
    const [a, b] = line,
      long = length(a, b),
      n = Math.ceil(long / 3)
    for (let i = 0; i < n; i++) {
      const at = (t: number): Vec2 => [a[0] + ((b[0] - a[0]) * t) / n, a[1] + ((b[1] - a[1]) * t) / n]
      const [p, q] = [at(i), at(i + 1)],
        [x, z] = at(i + 0.5),
        w = long / n
      const low = Math.min(walkHeight(...p), walkHeight(...q), walkHeight(x, z)),
        high = Math.max(walkHeight(...p), walkHeight(...q)) + 0.62
      k.at(x, 0, z, yawOf(p, q), () => {
        k.box(0, (low - 0.1 + high) / 2, 0, w, high - low + 0.1, 0.26, gault)
        k.box(0, high + 0.05, 0, w, 0.11, 0.34, pale)
        const m = Math.round(w / 0.13)
        for (let j = 0; j < m; j++) k.box(((j + 0.5) / m - 0.5) * w, high + 0.66, 0, 0.02, 1.12, 0.02, iron)
        for (const y of [0.24, 1.08]) k.box(0, high + y, 0, w, 0.045, 0.014, iron)
        k.box(-w / 2, high + 0.68, 0, 0.04, 1.2, 0.04, iron)
        k.box(-w / 2, high + 1.3, 0, 0.055, 0.055, 0.055, iron, 0, Math.PI / 4)
      })
    }
  }
}
/** Brick wall between the garden of the college and that of Wesley House. */
function boundary(k: Kit) {
  const points = gardenWall
  for (let s = 1; s < points.length; s++) {
    const [a, b] = [points[s - 1], points[s]],
      n = Math.ceil(length(a, b) / 3),
      w = length(a, b) / n
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n,
        x = a[0] + (b[0] - a[0]) * t,
        z = a[1] + (b[1] - a[1]) * t,
        y = walkHeight(x, z)
      k.at(x, y, z, yawOf(a, b), () => {
        // The green garden door stands near the corner.
        const gate = s === 1 && i === n - 1
        k.box(
          0,
          gardenWallHeight / 2 - 0.1,
          0,
          w,
          gardenWallHeight + 0.2,
          gate ? 0.2 : 0.28,
          i % 2 ? 'stock:#b7ac9a' : 'stock:#c2b8a6'
        )
        k.box(0, gardenWallHeight + 0.03, 0, w, 0.09, 0.38, 'stock:#a59b8b')
        if (gate) {
          k.box(0, 0.98, 0, 1.24, 1.98, 0.3, '#2c5a43')
          for (const u of [-0.31, 0, 0.31]) k.box(u, 0.98, 0, 0.02, 1.9, 0.31, '#204535')
        }
      })
    }
  }
  wisteria(k)
  const [x, z] = points[0],
    y = walkHeight(x, z)
  k.at(x, y, z, 0.2, () => {
    k.box(0, 1.1, 0, 0.72, 2.5, 0.72, 'stock:#d8cfb9')
    k.box(0, 2.4, 0, 0.86, 0.12, 0.86, pale)
  })
}

/** Wisteria over the wall beyond the garden door, in flower as in the view of 2017. */
function wisteria(k: Kit) {
  const [end, a, b] = gardenWall,
    leaf = foliage('#6f8c46'),
    flower = foliage('#b9acdd')
  let seed = 4711
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const [x, z] = a
  // Most of the growth hangs down the long wall towards the path. The
  // terminal spray turns the corner and reaches over the green garden door.
  const spray = (overDoor: boolean, count: number) => {
    for (let i = 0; i < count; i++) {
      const u = overDoor ? random() * 2.19 : -random() * 6.4,
        mass = random(),
        high = overDoor ? 1.07 + 0.41 * u + (1.56 - 0.48 * u) * Math.sqrt(mass) : 0.45 + 2.15 * Math.sqrt(mass),
        turn = (random() - 0.5) * 2.4,
        size = 0.42 + 0.2 * random(),
        out = 0.16 + 0.34 * random() * (0.4 + mass) - (high > 2.2 ? 0.25 * random() : 0),
        [c, s] = [Math.cos(turn), Math.sin(turn)],
        { tints, light = 1 } = i % 7 ? leaf : flower
      leafCard(
        k,
        (across, along) => [
          u + s * size * along + c * 0.17 * size * across,
          high - c * size * along + s * 0.17 * size * across,
          out + 0.1 * Math.sin(Math.PI * along),
        ],
        tints[(random() * tints.length) | 0],
        [0.7 * light, light]
      )
    }
  }
  k.at(x, walkHeight(x, z), z, yawOf(b, a), () => spray(false, 642))
  k.at(x, walkHeight(x, z), z, yawOf(a, end), () => spray(true, 118))
}

const model: BuildingDetail = {
  id: 'w408943016',
  name: 'Greenhalgh Building',
  partOf: 'w408942229',
  view: [322, -586.3, 329.4, -567.9, 5],
  mass(k, site) {
    const g = greenhalgh,
      [gx, gz] = g.west,
      end: Vec2 = [gx + g.gable, -567.93],
      tie: Vec2 = [gx + g.gable, g.north]
    const ring = greenhalghRing
    const face = (a: Vec2, b: Vec2, paint: (w: number, base: number, step: (x: number) => number) => void) =>
      rangeEdge(k, site, a, b, paint, datum)
    // North gable: two single windows over a doorway walled up in brick.
    face(end, [gx, gz], (w, base) => {
      const x = w / 2
      const panes: Pane[] = [
        [x, 3.75, 0.94, 1.72, 1],
        [x, 6.72, 0.94, 1.72, 1],
      ]
      side(k, w, base, eaves, panes)
      gable(k, { x, half: w / 2, shoulder: 8.75, shelf: 0.34, apex, from: eaves, stone: wesleyStone })
      for (const s of both) k.box(x + s * 0.62, (base + 2.72) / 2, 0.01, 0.13, 2.72 - base, 0.08, wesleyStone)
      k.box(x, 2.78, 0.01, 1.37, 0.13, 0.08, wesleyStone)
      k.box(x, base + 0.22, 0.02, 1.37, 0.24, 0.1, pale)
    })
    face(tie, end, (w, base) => side(k, w, base, eaves, []))
    // Wing set back beside the gable.
    face([g.east, g.north], tie, (w, base) => {
      const x = w - 1.55
      side(k, w, base, eaves, [
        [x, 1, 1.12, 1.3, 2],
        [x, 3.95, 1.12, 1.3, 2],
        [x, 6.75, 1.12, 1.3, 2],
      ])
      gutter(k, w)
      // A narrow light beside the gable on each of the upper floors.
      for (const y of [4.7, 7.4]) k.box(w - 0.32, y, 0.012, 0.13, 1.7, 0.05, wesleyStone)
      k.box(0.16, (base + eaves) / 2, 0.07, 0.1, eaves - base, 0.1, zinc)
    })
    // West side over the low corner room.
    face([gx, gz], [326.4, -564], (w, base) => {
      side(k, w, base, eaves, [
        [2.35, 3.98, 1.46, 1.36, 2],
        [2.35, 6.68, 1.46, 1.36, 2],
      ])
      k.box(w / 2, eaves - 0.02, 0.05, w, 0.2, 0.22, wesleyStone)
      k.box(w - 0.3, 5.6, 0.08, 0.1, 5.6, 0.1, zinc)
      // Doorway behind an iron gate.
      k.box(0.6, 1.02, 0.02, 0.92, 2.2, 0.06, '#1f2325')
      k.box(0.6, 2.2, 0.03, 1.16, 0.17, 0.12, wesleyStone)
      for (let i = 0; i < 7; i++) k.box(0.24 + i * 0.12, 1.02, 0.07, 0.02, 2.05, 0.02, iron)
    })
    lowRoom(k, face)
    // East and south sides, by estimate.
    face([g.east, g.front], [g.east, g.north], (w, base) => {
      side(k, w, base, eaves, [
        [2.6, 3.95, 1.12, 1.3, 2],
        [2.6, 6.75, 1.12, 1.3, 2],
        [6.8, 1, 1.46, 1.36, 2],
        [6.8, 3.95, 1.46, 1.36, 2],
        [6.8, 6.75, 1.46, 1.36, 2],
      ])
      k.box(w / 2, eaves - 0.02, 0.05, w, 0.2, 0.22, wesleyStone)
    })
    face([g.bay, g.front], [g.east, g.front], (w, base) => {
      side(k, w, base, eaves, [
        [w / 2, 0.9, 1.7, 1.5, 3],
        [w / 2, 3.95, 1.46, 1.36, 2],
        [w / 2, 6.7, 1.46, 1.36, 2],
      ])
      gable(k, { x: w / 2, half: w / 2, shoulder: 8.75, shelf: 0.34, apex, from: eaves, stone: wesleyStone })
    })
    face([g.bay, g.south], [g.bay, g.front], (w, base) => side(k, w, base, eaves, []))
    face(ring[0], [g.bay, g.south], (w, base) => {
      side(k, w, base, eaves, [
        [3.9, 3.95, 1.12, 1.3, 2],
        [3.9, 6.75, 1.12, 1.3, 2],
      ])
      gutter(k, w)
    })
    above(k, site, () => roof(k), datum)
    if (k.scope === 'district')
      terrain(k, () => {
        // Dug bed along the wall and round the gable, as laid out in 2017.
        const edge = [2.1, 2.5, 2.2, 2.6, 2.3, 2.5, 3.1, 3.4, 2.7, 1.9, 1.2],
          from = 312.6,
          pitch = 2.36
        const back = (x: number) => -571.5 + ((x - 304.95) * 3.1) / 22.5
        for (let i = 1; i < edge.length; i++) {
          const [a, b] = [from + (i - 1) * pitch, from + i * pitch]
          k.convexGround(
            [
              [a, back(a) - edge[i - 1]],
              [a, back(a)],
              [b, back(b)],
              [b, back(b) - edge[i]],
            ],
            0.012,
            'aggregate:#7a6048'
          )
        }
      })
    if (k.scope === 'district')
      above(
        k,
        site,
        () => {
          railings(k)
          boundary(k)
        },
        0
      )
    return true
  },
}
function gutter(k: Kit, w: number) {
  k.box(w / 2, eaves - 0.03, 0.12, w, 0.13, 0.14, iron)
  k.box(w / 2, eaves - 0.14, 0.03, w, 0.14, 0.12, wesleyStone)
}

type Face = (a: Vec2, b: Vec2, paint: (w: number, base: number) => void) => void
/** Low corner room with one window that turns the corner. */
function lowRoom(k: Kit, face: Face) {
  const [a, , c, d] = corner,
    top = 3.32
  const wrap = (w: number, base: number, inner: number, outer: number, lights: number) => {
    const o = opening((inner + outer) / 2, Math.abs(outer - inner), 0.86, 2.62, 0.14)
    k.at(w / 2, 0, 0, 0, () => {
      brickFace(k, w, base, top, [{ ...o, x: o.x - w / 2 }])
      casement(k, { ...o, x: o.x - w / 2 }, lights)
      k.box(0, top + 0.07, -0.1, w + 0.12, 0.17, 0.42, wesleyStone)
      k.box(0, (0.2 + base) / 2, 0.02, w + 0.03, 0.2 - base, 0.08, pale)
    })
  }
  // North, then west. Both windows meet at a stone post on the corner.
  face(c, d, (w, base) => wrap(w, base, 1.02, w - 0.02, 1))
  face(d, a, (w, base) => {
    wrap(w, base, 0.02, 1.62, 2)
    k.box(w - 0.2, 1.65, 0.07, 0.1, 3.3, 0.1, zinc)
    k.box(w - 0.2, 3.2, 0.1, 0.26, 0.24, 0.2, zinc)
  })
  face(d, a, () => {
    // Lead roof with a slight fall.
    const w = length(c, d),
      deep = length(d, a)
    k.box(deep / 2, top - 0.04, -w / 2, deep - 0.1, 0.1, w - 0.1, leadFlat)
  })
}

function roof(k: Kit) {
  const g = greenhalgh,
    [gx, gz] = g.west,
    over = 0.18
  const slate = (...points: Point[]) => slope(k, wesleySlate, ...points)
  const run = (flat - eaves) / pitch,
    north = g.north - over + run,
    south = g.south + over - run
  const w = 326.3,
    e = g.east,
    low = eaves - 0.02
  slate([e, low, g.north - over], [w, low, g.north - over], [w, flat, north], [e, flat, north])
  // Stone eaves close the slope from below, where the wall turns away from it.
  const [p, q, r, s]: Point[] = [
    [w, low - 0.01, g.north - over],
    [326.98, low - 0.01, g.north - over],
    [326.47, low - 0.01, -564],
    [w, low - 0.01, -564],
  ]
  k.tri(p, q, r, wesleyStone)
  k.tri(p, r, s, wesleyStone)
  slate([326.05, low, g.south + over], [e, low, g.south + over], [e, flat, south], [w - 0.05, flat, south])
  slope(k, leadFlat, [w, flat, north], [e, flat, north], [e, flat, south], [w, flat, south])
  for (const z of [north, south]) ridge(k, [w, flat - 0.02, z], [e, flat - 0.02, z])
  // Both gables have their own ridge, a little below the coping.
  const top = apex - 0.14
  const cross = (l: number, r: number, face: number, back: number, foot: number) => {
    const m = (l + r) / 2
    const [a, b, c, d]: Point[] = [
      [l, low, face],
      [l, low, foot],
      [m, top, back],
      [m, top, face],
    ]
    slate(a, b, c, d)
    slate([r, low, foot], [r, low, face], [m, top, face], [m, top, back])
    ridge(k, [m, top, face], [m, top, back])
  }
  const reach = (top - eaves) / pitch
  cross(gx, gx + g.gable, gz + 0.3, g.north - over + reach, g.north)
  cross(g.bay, g.east, g.front - 0.3, g.south + over - reach, g.south)
  // East wall above the eaves, and the end that shows over the slope of the 1930 range.
  k.at(g.east, 0, 0, Math.PI / 2, () => {
    // Local X runs north here, so it is minus Z.
    gableFace(
      k,
      [
        [-g.south, eaves - 0.1],
        [-g.north, eaves - 0.1],
        [-north, flat + 0.02],
        [-south, flat + 0.02],
      ],
      0,
      wesleyBrick
    )
  })
  k.at(w, 0, 0, -Math.PI / 2, () =>
    gableFace(
      k,
      [
        [g.north, eaves - 0.1],
        [g.south, eaves - 0.1],
        [south, flat],
        [north, flat],
      ],
      0,
      wesleyBrick
    )
  )
}
export default model
