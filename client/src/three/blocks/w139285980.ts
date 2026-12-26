import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  arch,
  archAt,
  archCentre,
  archYaw,
  centreBay,
  centreSill,
  porchPier,
  southRing,
  tall,
} from '../regional/memorialPlan'
import {
  band,
  both,
  brick,
  cap,
  chimney,
  column,
  cornice,
  dark,
  doorHole,
  eavesLine,
  gaps,
  gilt,
  iron,
  lights,
  lowEaves,
  lowRidge,
  lowWall,
  onWall,
  pantiles,
  plinth,
  quoin,
  rangeRoof,
  roundWindow,
  sash,
  sashes,
  slope,
  soldier,
  stone,
  swagDoor,
  tallEaves,
  tallRidge,
  timber,
  triple,
  urn,
  wall,
  weathered,
  cornerRoofs,
  ridgeTiles,
  type Side,
} from '../regional/memorialCourt'
import type { P3 } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// Clare College Memorial Court, east range, Sir Giles Gilbert Scott, 1922 to 1924.
// Grade II*, list entry 1115639. The arch, the windows and the centrepieces follow
// the straight view of 12 May 2022 and two of 7 September 2013. The court side of
// the south half follows the view of the south-east corner of that day. The north
// half is its mirror image, as the list entry and the views from the drive say.
// Nobody has photographed the west face of the arch straight on: it repeats the east
// one with the bell and scrolls that show through the doorway, and no doorway of its own.
// https://commons.wikimedia.org/wiki/File:Memorial_Court.jpg
// https://commons.wikimedia.org/wiki/File:Clare_College_Memorial_Court_01.JPG
// https://commons.wikimedia.org/wiki/File:Clare_College_Memorial_Court_04.JPG
// https://commons.wikimedia.org/wiki/File:Clare_College_Memorial_Court_-_geograph.org.uk_-_5142383.jpg
const along = (a: Vec2, b: Vec2, d: number): Vec2 => {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [a[0] + ((b[0] - a[0]) * d) / w, a[1] + ((b[1] - a[1]) * d) / w]
}
/** Metres from the arch to each bay of a wing. The fifth holds the centrepiece or the door. */
const bays = Array.from({ length: 9 }, (_, i) => centreBay + 2.25 * (i - 4)),
  middle = bays[4]
const regular = bays.filter((_, i) => i < 3 || i > 5)
/** Top of the arch front, and the springing line of its vault. */
const top = 9.95,
  spring = 6.3

/** Stone window with a pediment in the middle of each half of the garden front. */
function centrepiece(k: Kit, x: number) {
  k.box(x, 3.6, 0.02, 1.86, 3, 0.32, stone)
  k.box(x, 3.28, 0.06, 1.5, 2.1, 0.3, cap)
  k.box(x, 3.28, 0.075, 1.3, 1.9, 0.31, stone)
  lights(k, x, 2.32, 1.14, 1.8, [[1, 4]], 6, { out: 0.206, lintel: false })
  // Pediment on two short consoles.
  k.box(x, 5.03, 0.09, 2.02, 0.12, 0.4, stone)
  k.box(x, 5.12, 0.13, 2.14, 0.07, 0.5, weathered)
  const [l, r, y, h, z] = [x - 1.07, x + 1.07, 5.15, 0.27, 0.36]
  k.tri([l, y, z], [r, y, z], [x, y + h, z], stone)
  k.tri([l, y, z], [x, y + h, z], [x, y + h, 0], weathered)
  k.tri([l, y, z], [x, y + h, 0], [l, y, 0], weathered)
  k.tri([x, y + h, z], [r, y, z], [r, y, 0], weathered)
  k.tri([x, y + h, z], [r, y, 0], [x, y + h, 0], weathered)
  // Balcony-like sill on brackets over a small grille.
  k.box(x, 2.04, 0.12, 2.0, 0.22, 0.52, stone)
  k.box(x, 1.68, 0.1, 1.86, 0.5, 0.4, stone)
  k.box(x, 1.42, centreSill.front - 0.28, centreSill.w, 0.09, 0.56, weathered)
  for (const s of both) k.box(x + s * 0.76, 1.19, 0.1, 0.2, 0.38, 0.4, stone)
  k.box(x, 1.19, 0.005, 1.3, 0.34, 0.03, dark)
  for (let i = -5; i <= 5; i++)
    k.box(x + i * 0.12, 1.19, 0.03, 0.018, 0.34, 0.02, iron, 0, 0, i % 2 ? 0.5 : -0.5)
}

/** Door bay towards the court: paired piers with Ionic heads carry a tiled entablature. */
function porch(k: Kit, x: number, ground: number) {
  const out = 0.3
  for (const s of both) {
    const u = x + s * porchPier.x
    k.box(u, 3.2, out - 0.15, 0.62, 4.6, 0.36, brick)
    k.box(u, 0.5, porchPier.front - 0.23, porchPier.w, 1.04, 0.46, stone)
    k.box(u, 5.26, out - 0.1, 0.7, 0.42, 0.4, stone)
    k.box(u, 5.46, out - 0.07, 0.82, 0.07, 0.46, cap)
    for (const t of both) k.cyl(u + t * 0.31, 5.33, out + 0.09, 0.105, 0.105, 0.08, cap, 12, Math.PI / 2)
    for (const t of [-0.13, 0, 0.13]) k.ball(u + t, 5.33, out + 0.1, 0.045, 0.06, 0.03, cap)
  }
  // Slab below the wide window.
  k.box(x, 3.7, 0.06, 2.86, 0.14, 0.34, stone)
  triple(k, x, 'first', 2.1, { sill: 3.86, h: 1.42, lintel: false })
  k.box(x + 1.18, 3.98, 0.12, 0.13, 0.24, 0.12, '#a33a30')
  swagDoor(k, { x, floor: 0.3 }, ground)
  k.cyl(x, 4.0 - 0.52, 0.32, 0.1, 0.07, 0.17, '!#ffe2b0', 10)
  k.box(x, 3.58, 0.2, 0.05, 0.05, 0.26, iron)
  for (const [half, deep] of [
    [3.2, 0.12],
    [2.2, out + 0.06],
  ]) {
    band(k, [x - half, x + half], 'stone', deep)
    pantiles(k, [
      [x - half - 0.12, 6.27, deep + 0.26],
      [x + half + 0.12, 6.27, deep + 0.26],
      [x + half + 0.12, 6.27 + 0.6 * (deep + 0.26), 0],
      [x - half - 0.12, 6.27 + 0.6 * (deep + 0.26), 0],
    ])
  }
  roundWindow(k, x - 2.25, 7.65)
  roundWindow(k, x + 2.25, 7.65)
  triple(k, x, 'second')
}

/** One half of either long front. `s` is -1 left of the arch and 1 to the right of it. */
function wing(k: Kit, o: Side, centre: number, s: -1 | 1, garden: boolean) {
  const at = (d: number) => centre + s * d
  const span = (a: number, b: number): Vec2 => (s < 0 ? [at(b), at(a)] : [at(a), at(b)])
  const x = at(middle),
    door = { x, floor: 0.3 },
    holes = garden ? [] : [doorHole(door)]
  const [x0, x1] = span(arch.half, tall)
  wall(k, x0, x1, o.base, tallEaves, holes)
  for (const line of gaps(x0 - 0.1, x1 + 0.1, garden ? [] : [{ x, w: 2.5 }])) plinth(k, o.base, line)
  band(k, [x0 - 0.1, x1 + 0.1])
  cornice(k, [x0 - 0.1, x1 + 0.1])
  const strip = (a: number, b: number, corner: 'near' | 'far' | 'none') => {
    const [l, r] = span(a, b)
    quoin(k, l, r, corner === 'none' ? 'none' : (corner === 'near') === s > 0 ? 'left' : 'right')
  }
  strip(arch.half, 5.8, 'near')
  strip(tall - 1.1, tall, 'far')
  const small = { sill: 1.12, h: 1.2, rows: 4 }
  if (garden) {
    strip(middle - 3.55, middle - 2.5, 'none')
    strip(middle + 2.5, middle + 3.55, 'none')
    band(k, [x - 3.65, x + 3.65], 'stone', 0.07)
    centrepiece(k, x)
    sashes(k, 'second', bays.map(at))
    sashes(k, 'ground', [x - 1.75, x + 1.75], 0.6, 2, small)
    sashes(k, 'first', [x - 1.75, x + 1.75], 0.6, 2, { ...small, sill: 4 })
  } else {
    porch(k, x, o.ground(x))
    sashes(k, 'second', regular.map(at))
    sashes(k, 'ground', [bays[3], bays[5]].map(at), 0.64, 2, { ...small, sill: 1.35 })
    sashes(k, 'first', [bays[3], bays[5]].map(at), 0.64, 2, { ...small, sill: 3.95, h: 1.3 })
  }
  for (const floor of ['ground', 'first'] as const) sashes(k, floor, regular.map(at))
  // The wall beside the arch rises into a pier with an urn.
  const [p0, p1] = span(arch.half, 5.75),
    p = (p0 + p1) / 2
  k.box(p, 9.5, -0.45, p1 - p0, 0.9, 0.9, brick)
  k.box(p, 9.99, -0.45, p1 - p0 + 0.1, 0.1, 1, cap)
  urn(k, p, 10.04, -0.45, 0.95)
}

/** Iron bars with gilded points, from x to X. */
function screen(k: Kit, x: number, X: number, y0: number, y1: number, z: number) {
  const n = Math.max(2, Math.round((X - x) / 0.115)),
    mid = (x + X) / 2
  for (const y of [y0 + 0.08, y0 + 0.42, y1 - 0.62, y1 - 0.28]) k.box(mid, y, z, X - x, 0.045, 0.04, iron)
  for (let i = 0; i < n; i++) {
    const u = x + ((i + 0.5) * (X - x)) / n
    k.box(u, (y0 + y1) / 2 - 0.12, z, 0.024, y1 - y0 - 0.24, 0.024, iron)
    k.cyl(u, y1 - 0.12, z, 0.002, 0.032, 0.26, gilt, 6)
    k.box(u, y1 - 0.7, z + 0.02, 0.03, 0.1, 0.02, gilt)
    k.box(u, y0 + 0.5, z + 0.02, 0.03, 0.1, 0.02, gilt)
  }
}
function lantern(k: Kit, x: number, y: number, z: number, size = 1) {
  k.cyl(x, y, z, 0.17 * size, 0.1 * size, 0.42 * size, 'glass:#5a6258', 6)
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3
    k.rod(
      x + 0.1 * size * Math.sin(a),
      y - 0.21 * size,
      z + 0.1 * size * Math.cos(a),
      x + 0.175 * size * Math.sin(a),
      y + 0.21 * size,
      z + 0.175 * size * Math.cos(a),
      0.014 * size,
      iron,
      4
    )
  }
  k.cyl(x, y + 0.3 * size, z, 0.05 * size, 0.22 * size, 0.2 * size, iron, 6)
  k.cyl(x, y + 0.45 * size, z, 0.015 * size, 0.05 * size, 0.14 * size, iron, 6)
  k.cyl(x, y - 0.25 * size, z, 0.12 * size, 0.05 * size, 0.09 * size, iron, 6)
}

/** Brick front with a round arch over its entablature. Z is the face of the recess. */
function archFront(k: Kit, base: number, garden: boolean) {
  const { half, way, door } = arch,
    pilaster = 0.3,
    ring = 0.13,
    outer = way + ring + 0.68
  for (const s of both) {
    const [a, b] = [way + pilaster, half].map((d) => s * d),
      [l, r] = [Math.min(a, b), Math.max(a, b)]
    wall(k, l, r, base, spring)
    plinth(k, base, [l, r])
    band(k, [l, r])
    quoin(k, s > 0 ? l : r - 0.62, s > 0 ? l + 0.62 : r, s > 0 ? 'left' : 'right')
    // Stone pilaster of the opening, and the brick wall of the passage behind it.
    const u = s * (way + pilaster / 2)
    k.box(u, (5.27 + base) / 2, -0.22, pilaster, 5.27 - base, 0.56, stone)
    k.box(u, 5.16, -0.22, pilaster + 0.07, 0.14, 0.66, cap)
    k.box(u, 0.5, -0.2, pilaster + 0.06, 1.02, 0.66, stone)
    if (garden) {
      k.at(s * 4, 3.1, 0.3, 0, () => lantern(k, 0, 0, 0))
      k.box(s * 4, 2.62, 0.14, 0.06, 0.06, 0.36, iron)
      k.rod(s * 4, 2.62, 0.3, s * 4, 2.86, 0.3, 0.035, iron, 6)
      k.box(s * 4, 2.45, 0.02, 0.38, 0.4, 0.06, stone)
      k.box(s * 4, 2.45, 0.055, 0.28, 0.3, 0.02, dark)
    }
    roundWindow(k, s * 3.15, 8.75, 0.19)
    k.cyl(s * 3.15, 8.75, 0.02, 0.29, 0.29, 0.06, stone, 20, Math.PI / 2)
    k.box(s * 3.15, 8.4, 0.03, 0.14, 0.18, 0.08, stone)
    // Columns in the opening on low walls, with the iron screens beside them.
    k.box(s * 1.98, 0.47 + base / 2, -0.28, 2 * (way - 1.54), 0.94 - base, 0.6, stone)
    k.box(s * 1.98, 0.93, -0.28, 2 * (way - 1.54) + 0.04, 0.07, 0.68, weathered)
    column(k, s * 1.62, -0.26, 0.96, 5.27, 0.235)
    screen(k, Math.min(s * 1.86, s * way), Math.max(s * 1.86, s * way), 0.98, 3.65, -0.3)
  }
  // Entablature. The letters of the garden side are clear in the photograph of 2022.
  const deep = -0.24
  k.box(0, 5.4, deep, 2 * way + 0.02, 0.26, 0.6, stone)
  k.box(0, 5.76, deep + 0.01, 2 * way + 0.02, 0.46, 0.6, stone)
  k.box(0, 6.03, deep + 0.06, 2 * way + 0.1, 0.09, 0.68, 'portland:#beb7a6')
  k.box(0, 6.14, deep + 0.13, 2 * way + 0.16, 0.13, 0.78, stone)
  k.box(0, 6.25, deep + 0.1, 2 * way + 0.12, 0.09, 0.7, weathered)
  for (let i = 0; i < 48; i++) k.box((i - 23.5) * 0.1, 6.03, 0.17, 0.05, 0.07, 0.03, stone)
  for (const s of both) k.ball(s * 1.62, 6.17, 0.3, 0.09, 0.09, 0.06, cap)
  if (garden)
    k.sign(0, 5.76, 0.0745, 4.66, 0.26, 'SVI  MEMORES  ALIOS  FECERE  MERENDO', 'transparent', '#6d6657', 0, {
      font: 'Georgia,serif',
      height: 0.66,
      weight: 500,
      tracking: 0.1,
      border: false,
      pixelsPerMetre: 260,
    })
  // Brickwork round the arch, from the outer curve to the edges of the front.
  const corner = Math.atan2(top - spring, half),
    turns = [corner, Math.PI - corner]
  for (let i = 0; i <= 24; i++) turns.push((i * Math.PI) / 24)
  turns.sort((a, b) => a - b)
  const inside = outer - 0.06
  const curve = (t: number, r: number): P3 => [r * Math.cos(t), spring + r * Math.sin(t), 0]
  const edge = (t: number): P3 => {
    const c = Math.cos(t),
      s = Math.sin(t),
      r = Math.min(half / Math.max(1e-9, Math.abs(c)), (top - spring) / Math.max(1e-9, s))
    return [r * c, spring + r * s, 0]
  }
  for (let i = 1; i < turns.length; i++) {
    const [t, T] = [turns[i - 1], turns[i]]
    if (T - t < 1e-6) continue
    k.tri(curve(t, inside), edge(t), edge(T), brick)
    k.tri(curve(t, inside), edge(T), curve(T, inside), brick)
  }
  const stones = 33,
    mid = way + ring + 0.34
  for (let i = 0; i < stones; i++) {
    const t = ((i + 0.5) * Math.PI) / stones,
      proud = i % 2 ? 0.055 : 0.02
    k.box(
      mid * Math.cos(t),
      spring + mid * Math.sin(t),
      proud - 0.12,
      0.68,
      (mid * Math.PI) / stones + 0.035,
      0.24,
      i % 3 ? soldier : 'stock:#d1dae5',
      0,
      0,
      t
    )
    const r = way + ring / 2
    k.box(
      r * Math.cos(t),
      spring + r * Math.sin(t),
      -0.24,
      ring,
      (r * Math.PI) / stones + 0.012,
      0.66,
      stone,
      0,
      0,
      t
    )
  }
  // Head of the front: cornice, low stone pediment with scrolls and a palmette.
  k.box(0, top - 0.06, -0.08, 2 * half + 0.02, 0.17, 0.3, stone)
  k.box(0, top + 0.08, 0.02, 2 * half + 0.26, 0.12, 0.5, stone)
  k.box(0, top + 0.2, 0.08, 2 * half + 0.44, 0.13, 0.62, weathered)
  k.box(0, top + 0.37, -0.08, 5.9, 0.24, 0.42, stone)
  for (const [z, sign] of [
    [0.13, 1],
    [-0.29, -1],
  ])
    k.tri([-2.95 * sign, top + 0.49, z], [2.95 * sign, top + 0.49, z], [0, top + 0.72, z], stone)
  for (const s of both) {
    const y = [top + 0.49, top + 0.72],
      p: P3[] = [
        [s * 2.95, y[0], 0.13],
        [s * 2.95, y[0], -0.29],
        [0, y[1], -0.29],
        [0, y[1], 0.13],
      ]
    k.tri(p[0], p[1], p[2], weathered)
    k.tri(p[0], p[2], p[3], weathered)
    k.box(s * 2.93, top + 0.54, -0.08, 0.2, 0.24, 0.4, cap)
    for (const t of [0.14, 0.32]) k.cyl(s * t, top + 0.38, 0.15, 0.08, 0.08, 0.05, cap, 10, Math.PI / 2)
    k.ball(s * 0.12, top + 0.86, -0.02, 0.09, 0.16, 0.07, cap)
  }
  k.ball(0, top + 0.92, -0.02, 0.1, 0.2, 0.09, cap)
  if (garden) return doorway(k, base, door)
  // Scrolls and the bell above the inner entablature, seen through the doorway.
  for (const s of both) {
    for (let i = 0; i < 5; i++) {
      const t = i / 5
      k.box(
        s * (1.35 - 0.85 * t),
        spring + 0.12 + 0.34 * t * t,
        -0.2,
        0.24,
        0.16 + 0.1 * t,
        0.24,
        stone,
        0,
        0,
        -s * 0.8 * t
      )
    }
    k.cyl(s * 0.42, spring + 0.5, -0.2, 0.15, 0.15, 0.26, cap, 12, Math.PI / 2)
    k.box(s * 0.3, spring + 0.5, -0.2, 0.07, 1, 0.07, iron)
  }
  k.box(0, spring + 1.02, -0.2, 0.75, 0.08, 0.08, iron)
  k.cyl(0, spring + 0.72, -0.2, 0.1, 0.2, 0.36, 'metal:#4d4a3a', 12)
}

/** Stone doorway between the columns of the garden side, with its iron gate folded open. */
function doorway(k: Kit, base: number, door: number) {
  const z = -0.3
  for (const s of both) {
    k.box(s * (door + 0.19), (3.25 + base) / 2, z, 0.38, 3.25 - base, 0.42, stone)
    k.box(s * (door + 0.06), 1.62, z + 0.02, 0.1, 3.26, 0.44, cap)
    // Each leaf stands against the jamb, inside the passage.
    k.at(s * (door - 0.02), 0, -arch.leaf.back, (s * Math.PI) / 2, () => {
      const l = s > 0 ? 0 : -1
      for (const x of [l + 0.03, l + 0.97]) k.box(x, 1.6, 0, 0.05, 3.1, 0.05, iron)
      for (const y of [0.1, 1, 2.6, 3.12]) k.box(l + 0.5, y, 0, 0.98, 0.05, 0.04, iron)
      for (let i = 1; i < 8; i++) k.box(l + i / 8, 1.6, 0, 0.022, 3.05, 0.022, iron)
    })
  }
  k.box(0, 3.54, z, 2 * door + 0.76, 0.58, 0.42, stone)
  k.box(0, 3.285, z + 0.02, 2 * door + 0.22, 0.1, 0.44, cap)
  k.box(0, 3.87, z + 0.03, 2 * door + 0.86, 0.09, 0.5, 'portland:#beb7a6')
  k.box(0, 3.98, z + 0.08, 2 * door + 1.06, 0.15, 0.62, stone)
  const y = 4.05,
    w = door + 0.5
  for (const [d, sign] of [
    [z + 0.3, 1],
    [z - 0.22, -1],
  ])
    k.tri([-w * sign, y, d], [w * sign, y, d], [0, y + 0.2, d], stone)
  for (const s of both) {
    const p: P3[] = [
      [s * w, y, z + 0.3],
      [s * w, y, z - 0.22],
      [0, y + 0.2, z - 0.22],
      [0, y + 0.2, z + 0.3],
    ]
    k.tri(p[0], p[1], p[2], weathered)
    k.tri(p[0], p[2], p[3], weathered)
    k.cyl(s * (w - 0.1), y + 0.07, z + 0.05, 0.09, 0.09, 0.4, cap, 10, Math.PI / 2)
  }
  // Arms of the college on a carved shield. The chevrons are Clare's.
  k.box(0, 4.08, z + 0.36, 0.42, 0.72, 0.1, cap)
  k.ball(0, 4.5, z + 0.36, 0.15, 0.2, 0.09, cap)
  k.ball(0, 3.68, z + 0.35, 0.14, 0.17, 0.08, cap)
  for (const s of both) {
    k.box(s * 0.22, 4.1, z + 0.38, 0.06, 0.62, 0.09, stone)
    for (const v of [3.92, 4.07, 4.22])
      k.box(s * 0.075, v, z + 0.415, 0.19, 0.045, 0.03, weathered, 0, 0, -s * 0.6)
  }
}

/** Passage below the vault, from the garden to the court. */
function passage(k: Kit, base: number) {
  const { way, front, wall: outer, half } = arch,
    long = 2 * (front - 0.5)
  for (const s of both)
    k.at(s * way, 0, 0, (-s * Math.PI) / 2, () => {
      // Local x runs along the passage. The porters' lodge has its door on the south side.
      const lodge = s < 0 ? [{ x: 0.1, w: 1.1, foot: 0.02, head: 2.35 }] : []
      wall(k, -long / 2, long / 2, base, spring, lodge)
      plinth(k, base, [-long / 2, lodge.length ? -0.62 : long / 2])
      if (lodge.length) plinth(k, base, [0.82, long / 2])
      band(k, [-long / 2, long / 2])
      if (lodge.length) {
        k.box(0.1, 1.2, -0.12, 1.1, 2.36, 0.06, timber)
        k.box(0.1, 1.6, -0.09, 0.8, 1.1, 0.05, 'glass:#3b434a')
        for (const x of both) k.box(0.1 + x * 0.63, 1.2, 0.03, 0.18, 2.5, 0.2, stone)
        k.box(0.1, 2.5, 0.05, 1.7, 0.22, 0.26, stone)
      }
      for (const x of [-1.75, 1.75]) {
        sash(k, x, 'ground', 1.05, 3)
        sash(k, x, 'first', 1.05, 3)
      }
    })
  k.box(0, -0.06, 0, 2 * way, 0.16, 2 * outer, 'flags:#cfc8ba')
  const r = way + 0.05,
    n = 16
  for (let i = 0; i < n; i++) {
    const [t, T] = [i, i + 1].map((v) => (v * Math.PI) / n)
    const p = (a: number, z: number): P3 => [r * Math.cos(a), spring + r * Math.sin(a), z]
    const uv = (a: number, z: number): Vec2 => [z, r * a]
    k.tri(
      p(t, front - 0.5),
      p(T, front - 0.5),
      p(T, -front + 0.5),
      brick,
      [uv(t, 3), uv(T, 3), uv(T, -3)],
      [0.62, 0.62, 0.62]
    )
    k.tri(
      p(t, front - 0.5),
      p(T, -front + 0.5),
      p(t, -front + 0.5),
      brick,
      [uv(t, 3), uv(T, -3), uv(t, -3)],
      [0.62, 0.62, 0.62]
    )
  }
  k.rod(0, spring + way, 0, 0, 5, 0, 0.012, iron, 4)
  lantern(k, 0, 4.55, 0, 1.7)
  // Sides of the recess in front of the arch, then the walls above the tiles.
  for (const s of both) {
    for (const t of both)
      k.at(s * half, 0, 0, (-s * Math.PI) / 2, () => {
        const [a, b] = [t * front, t * outer].sort((p, q) => p - q)
        wall(k, a, b, base, tallEaves + 0.8)
        plinth(k, base, [a, b])
        band(k, [a, b])
        cornice(k, [a, b])
      })
    k.box(s * (half + 0.12), 9.9, 0, 0.24, 1.4, 2 * front, brick)
    k.box(s * (half + 0.16), top + 0.2, 0, 0.4, 0.13, 2 * front, weathered)
  }
}

const model: BuildingDetail = {
  id: 'w139285980',
  name: 'Clare College Memorial Court',
  aliases: ['Memorial Court', 'Clare Memorial Court', 'Clare College Porters’ Lodge, Queen’s Road'],
  view: [-462.5, -121.8, -488.8, -123, 6.2],
  wall: brick,
  eaves: tallEaves,
  roofRise: tallRidge - tallEaves,
  mass(k, site: Feature) {
    const [sw, se, ne, nw] = site.points
    const xEast = ((archCentre[1] - se[1]) / (ne[1] - se[1])) * Math.hypot(ne[0] - se[0], ne[1] - se[1]),
      xWest = ((archCentre[1] - nw[1]) / (sw[1] - nw[1])) * Math.hypot(sw[0] - nw[0], sw[1] - nw[1])
    const pair = (w: number, [a, b]: Vec2): number[] => [w - a, w - b]
    onWall(k, site, se, ne, (o) => {
      for (const s of both) wing(k, o, xEast, s, true)
      const [l, r] = [xEast - tall, xEast + tall]
      lowWall(k, o, pair(l, [1.35, 3.75]), { to: l, frieze: 'stone' })
      lowWall(k, o, [r + 1.3, r + 3.3], { from: r, frieze: 'stone' })
    })
    onWall(k, site, nw, sw, (o) => {
      for (const s of both) wing(k, o, xWest, s, false)
      const [l, r] = [xWest - tall, xWest + tall]
      lowWall(k, o, pair(l, [1.15, 3.3]), { to: l, frieze: 'stone', size: 1.05 })
      lowWall(k, o, [r + 1.15, r + 3.75], { from: r, frieze: 'stone', size: 1.05 })
    })
    const eastAt = (d: number) => along(se, ne, xEast + d),
      westAt = (d: number) => along(nw, sw, xWest - d)
    const mid = (d: number): Vec2 => {
      const [a, b] = [eastAt(d), westAt(d)]
      return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    }
    // Ends of the tall part above the low roofs.
    for (const [a, b] of [
      [westAt(-tall), eastAt(-tall)],
      [eastAt(tall), westAt(tall)],
    ])
      onWall(k, site, a, b, ({ w }) => {
        wall(k, 0, w, 5.6, tallEaves)
        cornice(k, [-0.1, w + 0.1])
      })
    const { half, front } = arch
    rangeRoof(k, {
      ring: [eastAt(-tall), eastAt(-half), westAt(-half), westAt(-tall)],
      eaves: tallEaves,
      ridge: tallRidge,
      hips: [0, 4.2],
    })
    rangeRoof(k, {
      ring: [eastAt(half), eastAt(tall), westAt(tall), westAt(half)],
      eaves: tallEaves,
      ridge: tallRidge,
      hips: [4.2, 0],
    })
    // The ridges run on into the higher roof above the arch.
    const deep = 3.3,
      low = tallRidge - ((tallRidge - tallEaves) * deep) / arch.wall
    for (const s of both) {
      const [a, b] = s < 0 ? [-half, -1.6] : [1.6, half]
      rangeRoof(k, {
        ring: [archAt(a, deep), archAt(b, deep), archAt(b, -deep), archAt(a, -deep)],
        eaves: low,
        ridge: tallRidge,
        hips: [0, 0],
        over: 0,
      })
    }
    rangeRoof(k, {
      ring: [archAt(-half, front), archAt(half, front), archAt(half, -front), archAt(-half, -front)],
      eaves: top + 0.32,
      ridge: 13.2,
      hips: [front, front],
      over: 0.05,
    })
    // Low ends of the range. The south one runs into the canted corner of the court.
    const { ridge, valley } = cornerRoofs().southEast,
      depth = arch.wall
    const [e0, e1] = eavesLine([valley[0], eastAt(-tall)]),
      [w0, w1] = eavesLine([westAt(-tall), sw, southRing[8]])
    slope(k, [e0, e1], [mid(-tall), ridge[0]], lowEaves, lowRidge, depth)
    slope(k, [w0, w1], [ridge[0], mid(-tall)], lowEaves, lowRidge, depth)
    const bend = ridge[0],
      stop = mid(-tall)
    ridgeTiles(k, [bend[0], lowRidge, bend[1]], [stop[0], lowRidge, stop[1]])
    const [, end] = rangeRoof(k, {
      ring: [eastAt(tall), ne, nw, westAt(tall)],
      eaves: lowEaves,
      ridge: lowRidge,
      hips: [0, 0],
    })
    k.tri([ne[0], lowEaves, ne[1]], [nw[0], lowEaves, nw[1]], [end[0], lowRidge, end[1]], brick)
    for (const d of [-19.6, -9.3, 9.3, 19.6]) {
      const [x, z] = mid(d)
      chimney(k, x, z, archYaw, tallRidge - 0.75, tallRidge + 1.75)
    }
    k.at(archCentre[0], 0, archCentre[1], archYaw, () => {
      passage(k, -0.35)
      k.at(0, 0, front, 0, () => archFront(k, -0.35, true))
      k.at(0, 0, -front, Math.PI, () => archFront(k, -0.35, false))
      // Railed platform and flagstaff on the ridge above the arch.
      const y = 13.25
      k.box(-1.1, y + 0.02, 0, 2.7, 0.08, 1.1, 'metal:#74797a')
      for (const z of [-0.5, 0.5]) {
        for (const x of [-2.4, -1.1, 0.2]) k.rod(x, y, z, x, y + 1, z, 0.022, iron, 6)
        for (const h of [0.5, 1]) k.rod(-2.4, y + h, z, 0.2, y + h, z, 0.022, iron, 6)
      }
      for (const x of [-2.4, 0.2])
        for (const h of [0.5, 1]) k.rod(x, y + h, -0.5, x, y + h, 0.5, 0.022, iron, 6)
      k.cyl(0.05, y + 3, 0, 0.035, 0.07, 6, '#eceae4', 10)
      k.ball(0.05, y + 6.05, 0, 0.09, 0.09, 0.09, gilt)
    })
    return true
  },
}
export default model
