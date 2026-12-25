import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { alongRun, onRun, wallRun } from '../regional/bandedWall'
import {
  gardenWalls,
  hedgeSize,
  hedges,
  terraceHeight,
  terraceSteps,
  terraceWalls,
} from '../regional/gardenHostelPlan'
import {
  boards,
  casement,
  drum,
  face,
  glassBlocks,
  lights,
  oversail,
  pierced,
  quad,
  rect,
  reveal,
  soldiers,
  stone,
  timber,
  white,
  type Hole,
} from '../regional/hostelParts'
import { gardenWall, hedge, pave, shrub } from '../regional/placeParts'
import { foliage, leafCard } from '../plants'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// Garden Hostel, King's College. Geddes Hyslop's brick ranges of 1948 to 1950
// lie to the south, the wing of 2000 to 2001 by Nicholas Ray Associates to the
// north. Owers Warwick added the top storey, the north bays and a west wing,
// finished in January 2021.
// North and west sides, undated, after those works:
// https://find-an-architect.architecture.com/owers-warwick-architects/cambridge/kings-college-garden-hostel
// Entrance in the south-east corner, December 2021 upload:
// https://barnesconstruction.co.uk/portfolio/old-garden-hostel-kings-college/
// South front in 2000, garden side in April 2002 and March 2009:
// https://cambridge2000.com/cambridge2000/html/0001/P1010027.html
// https://cambridge2000.com/cambridge2000/html/2002/P4035809.html
// https://e-architect.com/cambridge/kings-college-garden-hostel
// The stored outline stops 8 m short of the new west end. Its corner windows,
// glass strip and deep roof are drawn at the end of the outline instead.
// The finer scan of stock brick suits these smooth walls. The red scan came out
// far redder than the photographs.
const old = 'stock:#ecccbe',
  north = 'stock:#fbcbae',
  infill = 'stock:#d3bcbe',
  pale = 'stock:#fff6ee',
  arch = 'stock:#d2ad9e',
  course = 'stock:#b89283'
const panel = 'enamel:#b9bfc0',
  light = 'enamel:#e2e5e4',
  joint = '#8a9193'
const steel = 'metal:#8d9799',
  dark = 'metal:#3f4448',
  cap = 'metal:#c9cdcc'
const wood = 'matte:#a87a4a'
// Metres above the floor. The survey gives 8.6 to 8.8 for the old parapets
// and 11.7 for the roof of the north wing.
const top = 8.6,
  sill = 8.74,
  soffit = 10.98,
  roofEdge = 11.36,
  roofTop = 11.62
const heads = [2.42, 5.07, 7.72]
const tower = 12.35

const roof = { soffit, edge: roofEdge, top: roofTop, under: 'enamel:#cdd1cf', rim: cap, cover: 'metal:#949998' }
const newer = {
  ...roof,
  soffit: soffit - 0.06,
  edge: roofEdge - 0.08,
  top: roofTop - 0.1,
  rim: 'metal:#c0c4c4',
}

/** The three old windows of one bay, 1.1 m wide in stone. */
const column = (x: number, w = 1.12, from = 0): Hole[] =>
  heads.slice(from).map((h, i): Hole => [x - w / 2, x + w / 2, h - (i + from ? 1.62 : 1.6), h])

/** Brick storeys of the 1950 building between two corners. */
function oldWall(
  k: Kit,
  level: number,
  a: Vec2,
  b: Vec2,
  columns: Hole[],
  { also = [], brick = old, plinth = true }: { also?: Hole[]; brick?: string; plinth?: boolean } = {},
  paint?: (w: number, base: number) => void
) {
  face(k, level, a, b, (w, base) => {
    pierced(k, [0, w, base, top], [...columns, ...also], brick)
    for (const hole of columns) casement(k, hole)
    // A string course runs above bricks set on end.
    k.box(w / 2, 7.97, 0.005, w, 0.05, 0.06, course)
    soldiers(k, w / 2, 7.83, w, brick)
    if (plinth) k.box(w / 2, 0.68, 0.0, w, 0.1, 0.07, stone)
    k.box(w / 2, top + 0.05, -0.05, w + 0.06, 0.13, 0.24, cap)
    paint?.(w, base)
  })
}

const pipe = (k: Kit, x: number, base: number, finish = dark, head = top - 0.35) => {
  k.cyl(x, (head + base) / 2, 0.09, 0.05, 0.05, head - base, finish, 8)
  k.box(x, head + 0.05, 0.1, 0.24, 0.26, 0.2, finish)
}

/** Pale wall of the top storey with level joints and a white sill. */
function storey(k: Kit, w: number, finish = panel, posts: number[] = []) {
  rect(k, 0, w, top, soffit + 0.02, -0.06, finish)
  for (const y of [sill + 0.74, sill + 1.47]) k.box(w / 2, y, -0.057, w, 0.018, 0.012, joint)
  k.box(w / 2, sill - 0.04, -0.03, w + 0.02, 0.09, 0.14, white)
  for (const x of posts) k.cyl(x, (sill + soffit) / 2, 0.02, 0.045, 0.045, soffit - sill, '#d9dddc', 8)
}
/** Window of 2020 with small lights over the large ones. */
const window = (k: Kit, x: number, w: number, count: number) =>
  k.at(0, 0, -0.03, 0, () =>
    lights(k, [x - w / 2, x + w / 2, sill, sill + 1.68], count, { transom: 0.5, bar: 0.1 })
  )
/** Window under a bank of louvres, as on the wing of 2001. */
function louvred(k: Kit, x: number, w: number, count: number) {
  lights(k, [x - w / 2, x + w / 2, sill, sill + 1.44], count, { bar: 0.08, z: -0.03 })
  for (let i = 0; i < 6; i++) k.box(x, sill + 1.56 + i * 0.105, 0.08, w + 0.3, 0.018, 0.11, steel, 0.5)
  for (let i = 0; i <= count; i++)
    k.box(x + (i / count - 0.5) * (w + 0.2), sill + 1.84, 0.04, 0.03, 0.62, 0.05, steel)
  rect(k, x - w / 2 - 0.12, x + w / 2 + 0.12, sill + 1.46, soffit, -0.052, 'enamel:#8b9393')
}

/** Recessed bedroom doors with a projecting balcony and a slatted shade. */
function loggia(k: Kit, x: number, deck: number) {
  const w = 1.76,
    head = deck + 2,
    depth = 0.8
  const hole: Hole = [x, x + w, deck, head]
  reveal(k, hole, depth, north)
  k.at(0, 0, -depth, 0, () => lights(k, hole, 2, { bar: 0.09 }))
  soldiers(k, x + w / 2, head + 0.11, w + 0.2, north)
  if (deck < 1) return
  // Deck on a tapering bracket.
  const m = x + w / 2,
    out = 1.12
  k.box(m, deck - 0.04, out / 2 - depth / 2, w - 0.02, 0.1, out + depth, 'metal:#7d8384')
  for (const s of [-1, 1]) {
    const u = m + s * (w / 2 - 0.06)
    quad(k, [u, deck - 0.09, 0], [u, deck - 0.09, out], [u, deck - 0.16, out], [u, deck - 0.34, 0], steel)
    k.box(u, deck + 0.5, out / 2, 0.012, 0.66, out - 0.1, 'enamel:#dfe4e4')
    k.box(u, deck + 1.08, out / 2, 0.04, 0.04, out, steel)
    k.box(u, deck + 0.52, out - 0.02, 0.045, 1.12, 0.045, steel)
    k.box(u, deck + 0.52, 0.04, 0.035, 1.12, 0.035, steel)
  }
  k.box(m, deck + 0.52, out - 0.02, 0.045, 1.12, 0.045, steel)
  for (const s of [-1, 1])
    k.box(m + s * w * 0.235, deck + 0.5, out + 0.01, w * 0.42, 0.66, 0.012, 'enamel:#dfe4e4')
  k.box(m, deck + 1.08, out - 0.02, w - 0.06, 0.04, 0.045, steel)
}
function shade(k: Kit, x: number, y: number) {
  const w = 1.9,
    m = x + 0.88
  for (const [from, shift, drop] of [
    [0, 0, 0],
    [0.55, 0.34, 0.07],
  ]) {
    for (const s of [-1, 1]) {
      const u = m + shift + (s * w) / 2
      quad(
        k,
        [u, y - drop, from],
        [u, y - drop, from + 0.62],
        [u, y - drop - 0.05, from + 0.62],
        [u, y - drop - 0.2, from],
        steel
      )
    }
    for (let i = 0; i < 6; i++)
      k.box(m + shift, y - drop - 0.02, from + 0.06 + i * 0.1, w, 0.02, 0.07, '#e4e7e6', 0.4)
  }
}

/** A round-headed opening: the brick around the curve and its white light. */
function archedLight(k: Kit, x: number, low: number, spring: number, r: number, brick: string) {
  const n = 14
  const arc = (i: number, s = r): Vec2 => [
    x - s * Math.cos((i * Math.PI) / n),
    spring + s * Math.sin((i * Math.PI) / n),
  ]
  const y1 = spring + r
  for (let i = 0; i < n; i++) {
    const p = arc(i),
      q = arc(i + 1),
      corner = i < n / 2 ? x - r : x + r
    k.tri([p[0], p[1], 0], [q[0], q[1], 0], [corner, y1, 0], brick)
    // Tapered bricks stand round the arch.
    const t = ((i + 0.5) * Math.PI) / n
    k.box(
      x - (r + 0.17) * Math.cos(t),
      spring + (r + 0.17) * Math.sin(t),
      0.004,
      0.32,
      (Math.PI * (r + 0.17)) / n - 0.012,
      0.05,
      i % 2 ? brick : arch,
      0,
      0,
      -t
    )
    quad(k, [p[0], p[1], 0.02], [q[0], q[1], 0.02], [q[0], q[1], -0.13], [p[0], p[1], -0.13], stone)
    const a = arc(i, r - 0.05),
      b = arc(i + 1, r - 0.05)
    k.box(
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      -0.09,
      Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.01,
      0.06,
      0.05,
      white,
      0,
      0,
      Math.atan2(b[1] - a[1], b[0] - a[0])
    )
    k.tri([p[0], p[1], -0.12], [q[0], q[1], -0.12], [x, spring, -0.12], 'glass:#3d474f')
  }
  if (low < spring) {
    k.box(x, (low + spring) / 2, -0.13, 2 * r, spring - low, 0.02, 'glass:#3d474f')
    for (const s of [-1, 1])
      k.box(x + s * (r - 0.03), (low + spring) / 2, -0.09, 0.06, spring - low, 0.05, white)
  }
  k.box(x, spring + r + 0.27, 0.03, 0.24, 0.44, 0.12, stone)
}

function entrance(k: Kit, w: number, base: number, step: number) {
  const x = w / 2,
    mid = (2.16 + step) / 2,
    tall = 2.16 - step
  // Oak doors under a stone lintel, then the fanlight with its iron rings.
  k.box(x, mid, -0.19, 1.5, tall, 0.06, '#5f3a1c')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.372, mid, -0.14, 0.725, tall - 0.05, 0.05, '#8a5228')
    for (const t of [0.2, 0.52, 0.82]) {
      k.box(x + s * 0.375, step + t * tall, -0.118, 0.54, tall * 0.26, 0.012, '#6d4020')
      k.box(x + s * 0.375, step + t * tall, -0.112, 0.46, tall * 0.21, 0.014, '#95592c')
    }
    k.box(x + s * 0.06, 1.12, -0.09, 0.03, 0.42, 0.05, dark)
    k.box(x + s * 0.9, 1.14, 0.02, 0.28, 2.32 - 2 * base, 0.3, stone)
    k.box(x + s * 0.9, 2.42, 0.04, 0.36, 0.1, 0.38, stone)
    // Small urns stand on the piers.
    k.cyl(x + s * 0.93, 2.52, 0.06, 0.08, 0.05, 0.12, stone, 10)
    k.ball(x + s * 0.93, 2.68, 0.06, 0.12, 0.14, 0.12, stone)
    k.cyl(x + s * 0.93, 2.83, 0.06, 0.02, 0.07, 0.08, stone, 10)
    k.box(x + s * 1.33, 3.72, 0.012, 0.34, 0.34, 0.04, stone)
  }
  k.box(x, 2.28, 0.0, 1.54, 0.2, 0.22, stone)
  k.box(x, step - 0.08, 0.12, 2.1, 0.16, 0.7, 'stone:#a7a59f')
  const ring = (u: number, v: number, r: number) => {
    for (let i = 0; i < 16; i++) {
      const t = ((i + 0.5) * Math.PI) / 8,
        px = u + r * Math.cos(t),
        py = v + r * Math.sin(t)
      if (py < 2.4 || Math.hypot(px - x, py - 2.4) > 0.75) continue
      k.box(px, py, -0.055, (Math.PI * r) / 8 + 0.01, 0.022, 0.022, white, 0, 0, t + Math.PI / 2)
    }
  }
  for (const [u, v] of [
    [-0.4, 2.52],
    [0, 2.52],
    [0.4, 2.52],
    [-0.2, 2.78],
    [0.2, 2.78],
  ])
    ring(x + u, v, 0.27)
  // Lantern on the keystone.
  k.box(x, 3.52, 0.2, 0.05, 0.05, 0.34, dark)
  k.cyl(x, 3.32, 0.34, 0.1, 0.17, 0.12, dark, 6)
  k.cyl(x, 3.13, 0.34, 0.15, 0.09, 0.28, 'glass:#8f9a95', 6)
}

/** King's College arms on the tower: three roses under a fleur-de-lis and a lion. */
function arms(k: Kit, x: number, y: number) {
  const outline: Vec2[] = [
    [-0.5, 0.56],
    [0.5, 0.56],
    [0.49, -0.1],
    [0.36, -0.36],
    [0, -0.58],
    [-0.36, -0.36],
    [-0.49, -0.1],
  ]
  const z = 0.14
  for (let i = 0; i < outline.length; i++) {
    const [a, b] = outline[i],
      [c, d] = outline[(i + 1) % outline.length]
    k.tri([x, y, z], [x + a, y + b, z], [x + c, y + d, z], stone)
    quad(k, [x + a, y + b, z], [x + c, y + d, z], [x + c, y + d, 0], [x + a, y + b, 0], stone)
  }
  const rose = 'stone:#c7b78f'
  for (const [u, v] of [
    [-0.24, -0.08],
    [0.24, -0.08],
    [0, -0.32],
  ]) {
    k.cyl(x + u, y + v, z + 0.02, 0.1, 0.12, 0.05, rose, 10, Math.PI / 2)
    k.cyl(x + u, y + v, z + 0.05, 0.035, 0.05, 0.03, rose, 8, Math.PI / 2)
  }
  k.box(x, y + 0.13, z + 0.01, 0.92, 0.025, 0.03, rose)
  k.box(x - 0.25, y + 0.34, z + 0.02, 0.05, 0.3, 0.04, rose)
  for (const s of [-1, 1]) k.box(x - 0.25 + s * 0.09, y + 0.38, z + 0.02, 0.05, 0.2, 0.04, rose, 0, 0, s * 0.5)
  k.box(x + 0.25, y + 0.34, z + 0.02, 0.3, 0.09, 0.05, rose, 0, 0, 0.2)
  k.box(x + 0.38, y + 0.43, z + 0.02, 0.1, 0.1, 0.05, rose)
  for (const u of [0.15, 0.24, 0.35]) k.box(x + u, y + 0.25, z + 0.02, 0.035, 0.14, 0.04, rose, 0, 0, 0.3)
}

/** Wisteria trained over the ground floor, with a stem in each gap between windows. */
function wisteria(k: Kit, base: number, from: number, to: number, stems: number[], low: number) {
  let seed = Math.round(from * 91 + to * 37)
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const { tints, light } = foliage('#6d8a45')
  const spray = (x: number, y: number) => {
    const turn = (random() - 0.5) * 2.6,
      size = 0.4 + random() * 0.22,
      out = 0.1 + random() * 0.2
    const [c, s] = [Math.cos(turn), Math.sin(turn)]
    leafCard(
      k,
      (across, along) => [
        x + s * size * along + c * 0.19 * size * across,
        y - c * size * along + s * 0.19 * size * across,
        out + 0.12 * Math.sin(Math.PI * along) - 0.06 * across * across,
      ],
      tints[(random() * tints.length) | 0],
      [0.7 * (light ?? 1), light ?? 1]
    )
  }
  for (let x = from; x < to; x += 0.1) spray(x, low + 0.42 + random() * 0.62)
  // Nothing reaches past the corners of the wall.
  const keep = (x: number) => Math.max(from, Math.min(to, x))
  const bark = ['#8b7a63', '#7c6b56', '#97866d']
  for (const x of stems) {
    for (let i = 0; i < 24; i++) spray(x + (random() - 0.5) * 0.8, 0.9 + random() * (low - 0.5))
    // Old stems wander up the gap, then turn along the wall above the windows.
    for (let i = 0; i < 5; i++) {
      const side = i % 2 ? -1 : 1,
        rise = low + 0.32 + random() * 0.4
      let last: [number, number, number] = [x + (random() - 0.5) * 0.7, base, 0.08],
        r = 0.026 + random() * 0.022
      for (let j = 0; j < 13; j++) {
        const up = j < 8,
          y = up ? 0.25 + ((j + 1) / 8) * (rise - 0.25) + (j < 7 ? (random() - 0.5) * 0.16 : 0) : last[1]
        const next: [number, number, number] = [
          keep(
            up
              ? x + Math.max(-0.55, Math.min(0.55, last[0] - x + (random() - 0.5) * 0.52))
              : last[0] + side * (0.2 + random() * 0.16)
          ),
          up ? y : Math.max(low + 0.24, Math.min(low + 0.8, y + (random() - 0.5) * 0.26)),
          0.05 + random() * 0.12,
        ]
        if (up || next[0] !== last[0]) k.rod(...last, ...next, r, bark[(i + j) % 3], 6)
        if (j > 1) {
          // Bare twigs reach out from every bend.
          const turn = (random() - 0.5) * 2.6,
            long = 0.2 + random() * 0.34
          k.rod(
            ...next,
            keep(next[0] + Math.sin(turn) * long),
            next[1] + Math.cos(turn) * long * 0.7,
            0.1,
            0.008,
            bark[j % 3],
            4
          )
        }
        last = next
        r *= 0.93
      }
    }
  }
}

/** Clear balustrade on the parapet of a roof terrace. */
function balustrade(k: Kit, a: Vec2, b: Vec2) {
  face(k, 0, a, b, (w) => {
    const n = Math.round(w / 1.3)
    for (let i = 0; i <= n; i++) k.box((i / n) * w, top + 0.5, -0.12, 0.035, 0.85, 0.05, steel)
    for (let i = 0; i < n; i++)
      k.box(((i + 0.5) / n) * w, top + 0.47, -0.12, w / n - 0.1, 0.66, 0.014, 'plateGlass:#dfe8e6')
    k.rod(0, top + 0.94, -0.12, w, top + 0.94, -0.12, 0.024, steel, 8)
  })
}

const model: BuildingDetail = {
  id: 'w26194150',
  name: 'Garden Hostel, King’s College',
  aliases: ['Old Garden Hostel', 'New Garden Hostel'],
  view: [-582.4, -2.2, -548, 24.8, 6.2],
  wall: old,
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    const level = foundationLevel(site)
    const at = (i: number, j: number, t: number): Vec2 => [
      p[i][0] + (p[j][0] - p[i][0]) * t,
      p[i][1] + (p[j][1] - p[i][1]) * t,
    ]
    const wall = (a: Vec2, b: Vec2, paint: (w: number, base: number) => void) => face(k, level, a, b, paint)

    // South front, eleven windows a floor. The top storey there is an estimate
    // after the other sides.
    const south = [2.6, 7.45, 9.65, 12.85, 15.3, 18.3, 20.7, 23.8, 26.2, 29.3, 31.4]
    oldWall(
      k,
      level,
      p[0],
      p[1],
      south.flatMap((x) => column(x)),
      {},
      (w, base) => {
        for (const x of [11.25, 27.75]) pipe(k, x, base)
        for (const x of [2.6, 18.3, 31.4]) for (const y of [2.93, 5.6]) k.box(x, y, 0, 0.32, 0.3, 0.05, stone)
        storey(k, w, light, [0.1, 5.2, 9.7, 14.2, 18.7, 23.2, 27.7, w - 0.1])
        for (let i = 0; i < 7; i++) louvred(k, 2.7 + i * 4.52, 2.9, 3)
      }
    )
    // The return has the garden door below two round windows.
    const rounds = [5.05, 7.55]
    oldWall(k, level, p[1], p[2], column(3.75), { also: [[0.45, 1.25, -0.3, 2.3]] }, (_, base) => {
      const step = Math.max(base + 0.1, -0.15)
      k.box(0.85, (2.3 + step) / 2, -0.12, 0.8, 2.3 - step, 0.05, '#4f5a50')
      for (const y of [0.75, 1.55]) k.box(0.85, y, -0.09, 0.5, 0.6, 0.02, 'glass:#46525b')
      for (const s of [-1, 1]) k.box(0.85 + s * 0.5, (2.4 + base) / 2, 0.02, 0.2, 2.4 - base, 0.24, stone)
      k.box(0.85, 2.42, 0.05, 1.36, 0.2, 0.32, stone)
      for (const s of [-1, 1]) {
        k.box(0.85 + s * 0.3, 2.66, 0.05, 0.62, 0.12, 0.24, stone, 0, 0, -s * 0.5)
        k.ball(0.85 + s * 0.52, 2.62, 0.08, 0.13, 0.13, 0.12, stone)
      }
      k.ball(0.85, 2.78, 0.1, 0.12, 0.17, 0.12, stone)
      for (const y of rounds) {
        k.cyl(0.85, y, 0.0, 0.46, 0.46, 0.12, stone, 24, Math.PI / 2)
        k.cyl(0.85, y, 0.055, 0.34, 0.34, 0.03, white, 24, Math.PI / 2)
        k.cyl(0.85, y, 0.066, 0.29, 0.29, 0.03, 'glass:#46525b', 24, Math.PI / 2)
        k.cyl(0.85, y, 0.074, 0.17, 0.17, 0.03, white, 20, Math.PI / 2)
        k.cyl(0.85, y, 0.078, 0.135, 0.135, 0.03, 'glass:#46525b', 20, Math.PI / 2)
        for (const t of [0, Math.PI / 2]) k.box(0.85, y, 0.08, 0.6, 0.03, 0.03, white, 0, 0, t)
      }
    })
    oldWall(k, level, p[2], p[3], column(3.7), {}, () => {
      for (const y of [2.93, 5.6]) k.box(3.7, y, 0, 0.32, 0.3, 0.05, stone)
    })

    // Entrance court. Two wings meet at a cut corner with the main door.
    oldWall(
      k,
      level,
      p[3],
      p[4],
      [2.9, 6, 9].flatMap((x) => column(x)),
      { plinth: false },
      (w, base) => {
        wisteria(k, base, 0.2, w - 0.7, [1.3, 4.45, 7.5], 2.5)
        for (const x of [4.35, 7.4]) k.box(x, 2.95, 0.012, 0.34, 0.3, 0.04, stone)
        k.box(0.75, 8.2, 0.03, 0.4, 0.62, 0.07, stone)
        for (const x of [3.9, 5]) k.box(x, 7.62, 0.0, 0.22, 0.22, 0.05, dark)
      }
    )
    oldWall(
      k,
      level,
      p[4],
      p[5],
      column(length(p[4], p[5]) / 2, 1.12, 1),
      { also: [[length(p[4], p[5]) / 2 - 0.75, length(p[4], p[5]) / 2 + 0.75, -0.6, 3.15]], plinth: false },
      (w, base) => {
        archedLight(k, w / 2, 2.38, 2.4, 0.75, old)
        const floor =
          k.scope === 'building'
            ? 0
            : walkHeight((p[4][0] + p[5][0]) / 2 + 0.3, (p[4][1] + p[5][1]) / 2 + 0.3) - level
        entrance(k, w, base, floor + 0.02)
        rect(k, 0, w, top, tower, 0, pale)
        k.box(w / 2, top + 0.02, 0.02, w, 0.18, 0.1, stone)
        soldiers(k, w / 2, 9.8, w, 'stock:#e4c5b0')
        arms(k, w / 2, 9.05)
      }
    )
    const arches = [1.5, 4.55, 7.65]
    oldWall(
      k,
      level,
      p[5],
      p[6],
      arches.flatMap((x) => column(x, 1.12, 1)),
      { also: arches.map((x): Hole => [x - 0.76, x + 0.76, 0.62, 2.86]), plinth: false },
      (w, base) => {
        for (const x of arches) {
          archedLight(k, x, 0.7, 2.1, 0.76, old)
          for (const u of [-0.25, 0.25]) k.box(x + u, 1.4, -0.085, 0.045, 1.4, 0.045, white)
          for (const u of [-0.32, 0.32]) k.box(x + u, 2.38, -0.085, 0.045, 0.6, 0.045, white)
          for (const y of [0.74, 0.98, 1.92, 2.13]) k.box(x, y, -0.08, 1.46, 0.055, 0.05, white)
          k.box(x, 0.63, 0.02, 1.62, 0.1, 0.2, stone)
          for (const s of [-1, 1]) k.box(x + s * 1.0, 2.1, 0.01, 0.4, 0.15, 0.08, stone)
          k.box(x + 1.45, 2.98, 0.012, 0.34, 0.3, 0.04, stone)
        }
        k.box(w - 0.75, 8.2, 0.03, 0.4, 0.62, 0.07, stone)
        wisteria(k, base, 0.7, w - 0.2, [0.35, 3.05, 6.1, 9.1], 2.62)
      }
    )
    oldWall(
      k,
      level,
      p[6],
      p[7],
      [1.9, 4.9].flatMap((x) => column(x))
    )
    oldWall(k, level, p[7], p[8], column(3.1))
    // East side of the old north range, as far as the glass stair.
    const split = 9.75
    const back = at(8, 9, (p[8][1] - split) / (p[8][1] - p[9][1]))
    oldWall(
      k,
      level,
      p[8],
      back,
      [1.8, 4.9, 8].flatMap((x) => column(x))
    )

    // Roofs of the two terraces.
    const slab = 'flags:#b9b5ab'
    quad(k, up(p[1], top), up(p[2], top), up(p[3], top), up([p[3][0] - 0.1, 34.4], top), slab)
    quad(k, up([-523.9, 26.5], top), up(p[6], top), up(p[7], top), up(p[8], top), slab)
    for (const [a, b] of [
      [p[1], p[2]],
      [p[2], p[3]],
      [p[3], [-529.95, 34.5]],
      [[-523.9, 26.5], p[6]],
      [p[6], p[7]],
      [p[7], p[8]],
    ] as [Vec2, Vec2][])
      balustrade(k, a, b)

    northSide(k, level, p)
    westEnd(k, level, p)
    westSide(k, level, p)
    gardenSide(k, level, p, back)

    // Top storey towards the entrance court, behind the terraces.
    wall([-529.95, 34.45], [-530.08, 29.35], (w) => {
      storey(k, w, light, [0.08])
      louvred(k, 2.35, 3.9, 3)
    })
    wall([-527.4, 26.45], [-523.9, 26.5], (w) => {
      storey(k, w, light, [w - 0.06])
      louvred(k, w / 2, 3.3, 4)
    })
    wall([-523.9, 26.5], back, (w) => {
      storey(k, w, light, [0.08, 5.6, 11.2])
      for (const x of [2.8, 8.4, 13.9]) louvred(k, x, 3.2, 3)
    })

    // Stair tower with a stone coping and four balls.
    const T: Vec2[] = [p[4], p[5], [-527.4, 24.5], [-536.6, 24.5], [-536.6, 29.3]]
    T.forEach((a, i) => {
      const b = T[(i + 1) % T.length]
      wall(a, b, (w) => {
        if (i) rect(k, 0, w, top, tower, 0, pale)
        k.box(w / 2, tower + 0.06, -0.06, w + 0.12, 0.16, 0.36, stone)
        k.box(w / 2, tower + 0.18, -0.09, w + 0.02, 0.1, 0.3, 'stone:#a89d84')
      })
    })
    for (let i = 2; i < T.length; i++)
      k.tri(up(T[0], tower), up(T[i - 1], tower), up(T[i], tower), 'metal:#8f9391')
    for (const [x, z] of [
      [-529.85, 28.85],
      [-527.75, 26.6],
      [-536.25, 24.85],
      [-536.25, 28.95],
    ]) {
      k.cyl(x, tower + 0.28, z, 0.13, 0.19, 0.14, stone, 12)
      k.ball(x, tower + 0.62, z, 0.3, 0.3, 0.3, 'stone:#ab9f86')
    }

    // The roof of 2001 ends at the brick pier. The later one starts beyond it.
    oversail(
      k,
      [
        [-534.65, -19.45, 1],
        [-534.62, split, 0],
        [-524, split, 2.15],
        [-524, 5.4, 0.9],
        [-524, -4.3, 0.4],
        [-526, -4.3, 0.9],
        [-526, -13.9, 0.3],
        [-527.3, -13.9, 1.25],
        [-527.3, -19.65, 1.1],
      ],
      roof
    )
    oversail(
      k,
      [
        [-534.6, split + 0.12, 1],
        [-534.55, 24.45, 0],
        [-527.45, 24.45, 0],
        [-527.45, 26.45, 1],
        [-523.9, 26.5, 1],
        [-523.95, split + 0.12, 0],
      ],
      newer
    )
    oversail(
      k,
      [
        [-569.4, 34.45, 1],
        [-529.95, 34.45, 1],
        [-530.05, 29.35, 0],
        [-536.65, 29.35, 0],
        [-536.65, 24.6, 1],
        [-555.25, 25, 1],
        [-555.3, 23.25, 1],
        [-569.6, 23.6, 1.7],
      ],
      newer,
      { at: [-570.05, 26.2], radius: [0.27, 0.62] }
    )
    k.box(-566.4, roofTop + 0.3, 29, 3.2, 0.8, 2.2, 'metal:#55595c')
    k.box(-527.6, roofTop + 0.35, -3.2, 2.6, 0.9, 1.7, 'enamel:#d8dcda')
    for (const [x, z] of [
      [-541.5, 29],
      [-543, 29.4],
      [-549.4, 28.6],
      [-558.2, 29.2],
      [-560, 28.7],
    ])
      k.cyl(x, roofTop + 0.25, z, 0.05, 0.05, 0.7, steel, 8)

    if (k.scope !== 'building') grounds(k, p)
    return true
  },
}
const length = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])
const up = ([x, z]: Vec2, y: number): [number, number, number] => [x, y, z]

/** North side of the south range: link, bays of 2020, glass slot, old windows. */
function northSide(k: Kit, level: number, p: Vec2[]) {
  const edge = (x: number): Vec2 => [
    x,
    p[18][1] + ((p[18][0] - x) / (p[18][0] - p[19][0])) * (p[19][1] - p[18][1]),
  ]
  const deep = 26.6
  // Tower face, its tall stair window, then the set-back link.
  face(k, level, p[18], edge(-536.6), (w, base) => {
    rect(k, 0, w, base, top, 0, old)
    k.box(w / 2, top + 0.02, 0.02, w + 0.1, 0.2, 0.12, stone)
  })
  face(k, level, edge(-536.6), [-536.6, deep], (w, base) => {
    const hole: Hole = [0.42, w - 0.25, 0.7, 7.6]
    pierced(k, [0, w, base, top], [hole], old)
    k.box(w / 2, top + 0.02, 0.02, w + 0.1, 0.2, 0.12, stone)
    const [x0, x1, y0, y1] = hole,
      m = (x0 + x1) / 2
    k.box(m, (y0 + y1) / 2, -0.12, x1 - x0, y1 - y0, 0.02, 'glass:#59646a')
    for (let i = 0; i <= 4; i++)
      k.box(x0 + (i / 4) * (x1 - x0), (y0 + y1) / 2, -0.06, i % 4 ? 0.06 : 0.12, y1 - y0, 0.14, stone)
    for (let j = 0; j <= 16; j++)
      k.box(m, y0 + (j / 16) * (y1 - y0), -0.06, x1 - x0, j % 16 ? 0.055 : 0.12, 0.13, stone)
  })
  face(k, level, [-536.6, deep], [-539.2, deep], (w, base) => {
    rect(k, 0, w, base, top, 0, 'stock:#cfa796')
    rect(k, 0.7, 1.7, 5.9, 7.6, -0.0, 'stock:#bd9484')
    for (const x of [0.7, 1.7]) k.box(x, 6.75, 0, 0.11, 1.8, 0.05, 'stock:#cfa796')
    storey(k, w)
  })
  const east = edge(-539.2),
    slot = edge(-553.35)
  face(k, level, [-539.2, deep], east, (w, base) => {
    rect(k, 0, w, base, top, 0, infill)
    storey(k, w)
  })
  face(k, level, east, slot, (w, base) => {
    const doors = [1.95, 7.45, 12.2],
      small = [3.6, 5.7, 10.45]
    const holes = doors.flatMap((x) => [0.12, 2.86, 5.52].map((y): Hole => [x - 0.83, x + 0.83, y, y + 2.18]))
    const vents = small.flatMap((x) => [1.4, 4.1, 6.76].map((y): Hole => [x - 0.21, x + 0.21, y, y + 0.44]))
    pierced(k, [0, w, base, top], [...holes, ...vents], infill)
    for (const hole of holes) {
      k.at(0, 0, -0.12, 0, () => lights(k, hole, 2, { bar: 0.085 }))
      reveal(k, hole, 0.12, infill)
      const x = (hole[0] + hole[1]) / 2,
        y = hole[2]
      soldiers(k, x, hole[3] + 0.11, 1.9, 'stock:#bd9f9c')
      if (y < 1) continue
      // Shallow guard with two pale panels.
      k.box(x, y - 0.06, 0.16, 1.98, 0.07, 0.34, 'metal:#7d8384')
      for (const s of [-1, 1]) {
        k.box(x + s * 0.48, y + 0.42, 0.29, 0.88, 0.86, 0.02, 'enamel:#cfd6d8')
        k.box(x + s * 0.96, y + 0.42, 0.16, 0.02, 0.86, 0.26, 'enamel:#cfd6d8')
      }
      k.box(x, y + 0.42, 0.3, 0.04, 1, 0.04, steel)
      k.box(x, y + 0.92, 0.29, 2.02, 0.035, 0.05, steel)
    }
    for (const [x0, x1, y0, y1] of vents) {
      k.at(0, 0, -0.05, 0, () => lights(k, [x0, x1, y0, y1], 1, { bar: 0.075 }))
      soldiers(k, (x0 + x1) / 2, y1 + 0.11, 0.5, 'stock:#bd9f9c')
    }
    storey(k, w, panel, [0.42, w - 0.35])
    for (const x of [2.3, 7.2, 11.9]) window(k, x, 2.34, 3)
    pipe(k, 0.35, base)
    k.box(w / 2, top + 0.05, -0.05, w + 0.04, 0.12, 0.24, cap)
  })
  // Glass blocks fill the slot between the new and old brickwork.
  const [sx, sz] = slot,
    inner: Vec2 = [sx - 0.02, sz + 0.4],
    west: Vec2 = [-555.2, p[19][1] + 0.4]
  face(k, level, slot, inner, (w, base) => rect(k, 0, w, base, soffit, 0, infill))
  face(k, level, inner, west, (w, base) => {
    rect(k, 0, w, base, 0.2, 0, dark)
    glassBlocks(k, [0.05, w - 0.05, 0.2, soffit - 0.15], 0, '#7c8386', 4)
    rect(k, 0, w, soffit - 0.15, soffit + 0.05, 0, dark)
  })
  face(k, level, west, p[20], (w, base) => {
    rect(k, 0, w, base, top, 0, old)
    storey(k, w)
    k.box(w / 2, top + 0.05, -0.05, w, 0.12, 0.24, cap)
  })
  const turn = 8.9 / length(p[20], p[21])
  const join: Vec2 = [p[20][0] + (p[21][0] - p[20][0]) * turn, p[20][1] + (p[21][1] - p[20][1]) * turn]
  oldWall(
    k,
    level,
    p[20],
    join,
    [1.7, 4.25, 6.8].flatMap((x) => column(x)),
    { plinth: false },
    (w, base) => {
      for (const x of [0.5, w - 0.35]) pipe(k, x, base)
      storey(k, w, panel, [0.5, w - 0.3])
      window(k, 1.75, 1.6, 2)
      window(k, 5.7, 3.1, 3)
    }
  )
  face(k, level, join, p[21], (w, base) => {
    const strip: Hole = [0.18, 0.62, 0.3, 7.7]
    const corners = [0.6, 3.36, 6.12].map((y): Hole => [w - 1.9, w, y, y + 1.55])
    pierced(k, [0, w, base, top], [strip, ...corners], infill)
    k.at(0, 0, 0, 0, () => glassBlocks(k, [0.23, 0.57, 0.3, 7.65], -0.06))
    for (const x of [0.2, 0.6]) k.box(x, 4, -0.03, 0.05, 7.4, 0.1, dark)
    k.box(0.4, 7.72, -0.03, 0.46, 0.08, 0.1, dark)
    for (const [x0, x1, y0, y1] of corners) {
      k.at(0, 0, -0.08, 0, () => {
        lights(k, [x0, x1, y0, y1], 1)
        k.box(x0 + 0.62, (y0 + y1) / 2, 0.034, 0.08, y1 - y0, 0.07, white)
      })
      soldiers(k, (x0 + x1) / 2, y1 + 0.11, x1 - x0, 'stock:#bd9f9c')
      k.box((x0 + x1) / 2, y0 - 0.03, 0.02, x1 - x0 + 0.06, 0.05, 0.2, white)
    }
    for (const y of [2.6, 5.05, 7.45]) k.box(1.85, y, 0.0, 0.2, 0.2, 0.04, '#232628')
    storey(k, w, panel, [0.1])
    window(k, w / 2 + 0.2, w - 0.45, 5)
    k.box(w / 2, top + 0.05, -0.05, w + 0.1, 0.13, 0.26, cap)
  })
}

/** West end, where the path from the drive arrives. The openings are estimates. */
function westEnd(k: Kit, level: number, p: Vec2[]) {
  const door = k.scope === 'building' ? 0 : walkHeight(p[22][0] - 0.3, p[22][1]) - level
  ;[
    [p[21], p[22]],
    [p[22], p[0]],
  ].forEach(([a, b], i) => {
    face(k, level, a, b, (w, base) => {
      const rows = [0.6, 3.36, 6.12]
      const corner = i ? [] : rows.map((y): Hole => [0, 1.15, y, y + 1.55])
      const pairs = (i ? [3.4] : [3.3]).flatMap((x) => rows.map((y): Hole => [x - 0.85, x + 0.85, y, y + 1.35]))
      const entry: Hole | undefined = i ? [0.1, 1.8, base, door + 2.45] : undefined
      pierced(k, [0, w, base, top], [...corner, ...pairs, ...(entry ? [entry] : [])], infill)
      k.at(0, 0, -0.08, 0, () => {
        for (const hole of corner) lights(k, hole, 1)
        for (const hole of pairs) lights(k, hole, 2)
      })
      for (const [x0, x1, y0, y1] of [...corner, ...pairs]) {
        soldiers(k, (x0 + x1) / 2, y1 + 0.11, x1 - x0 + 0.1, 'stock:#bd9f9c')
        k.box((x0 + x1) / 2, y0 - 0.03, 0.02, x1 - x0 + 0.06, 0.05, 0.2, white)
      }
      if (entry) {
        k.at(0, 0, -0.25, 0, () => {
          lights(k, [0.1, 1.8, door + 0.02, door + 2.45], 2, { bar: 0.09, transom: 0.5, frame: '#4b5356' })
          for (const s of [-1, 1]) k.box(0.95 + s * 0.12, door + 1.05, 0.1, 0.03, 0.6, 0.04, steel)
        })
        reveal(k, [0.1, 1.8, base, door + 2.45], 0.25, infill)
        k.box(0.95, door - 0.06, 0.1, 1.8, 0.14, 0.7, 'stone:#a7a59f')
        k.box(0.95, door + 2.62, 0.45, 2.3, 0.12, 1.1, cap)
      }
      storey(k, w, panel, i ? [w - 0.1] : [])
      if (i) window(k, 2.6, 4.2, 4)
      else window(k, 2.6, 4.8, 5)
      k.box(w / 2, top + 0.05, -0.05, w + 0.1, 0.13, 0.26, cap)
    })
  })
}

/** West side of the north wing, with six bays of 2001 and the end of the old range. */
function westSide(k: Kit, level: number, p: Vec2[]) {
  face(k, level, p[17], p[18], (w, base) => {
    const bays = Array.from({ length: 6 }, (_, i) => 1.8 + i * 4.55)
    const decks = [0.12, 2.86, 5.52]
    const recesses = bays.flatMap((x) => decks.map((y): Hole => [x, x + 1.76, y, y + 2]))
    const vents = bays.flatMap((x) => decks.map((y): Hole => [x + 2.35, x + 2.7, y + 0.95, y + 1.3]))
    const turn = 28.9
    pierced(k, [0, turn, base, top], [...recesses, ...vents], north)
    for (const x of bays) {
      for (const y of decks) loggia(k, x, y)
      shade(k, x, 7.98)
      shade(k, x, 5.2)
    }
    for (const hole of vents) k.at(0, 0, -0.06, 0, () => lights(k, hole, 1, { bar: 0.05 }))
    k.box(turn / 2, top + 0.05, -0.05, turn, 0.12, 0.24, white)
    // The old gable wall still divides the two roofs.
    k.box(turn + 0.3, (roofEdge + top) / 2 - 0.1, -0.35, 0.6, roofEdge - top - 0.2, 0.94, 'stock:#a98a80')
    k.box(turn + 0.3, top + 0.02, 0.03, 0.66, 0.2, 0.2, stone)
    const holes = [31, 33.5, 36, 38.5].flatMap((x) => column(x))
    const slits = decks.map((y): Hole => [40.6, 40.95, y + 0.75, y + 1.9])
    pierced(k, [turn, w, base, top], [...holes, ...slits], old)
    for (const hole of holes) casement(k, hole)
    for (const hole of slits) k.at(0, 0, -0.06, 0, () => lights(k, hole, 1, { bar: 0.05 }))
    soldiers(k, (turn + w) / 2, 7.83, w - turn, old)
    k.box((turn + w) / 2, 7.97, 0.005, w - turn, 0.05, 0.06, course)
    k.box((turn + w) / 2 + 0.3, top + 0.05, -0.05, w - turn - 0.6, 0.12, 0.24, white)
    for (const x of [turn + 0.75, 40]) pipe(k, x, base)
    // The top storey follows the bays below.
    storey(k, w, light, [...bays.map((x) => x + 3.72), 0.1, 34.7, 40.2])
    for (const x of bays) louvred(k, x + 1.5, 2.9, 3)
    for (const x of [31.9, 37.4]) louvred(k, x, 3.1, 3)
  })
}

/** Timber bay to the Fellows' Garden between two drums of glass blocks. */
function gardenSide(k: Kit, level: number, p: Vec2[], back: Vec2) {
  // North end, closed brick below grey panels. Its openings are not known.
  face(k, level, p[16], p[17], (w, base) => {
    rect(k, 0, w, base, top, 0, north)
    // Weathered grey sheets with open joints, as in the architects' view from the car park.
    rect(k, 0, w, top, soffit + 0.02, -0.06, 'matte:#9ca3a1')
    for (const y of [sill + 0.86, sill + 1.72]) k.box(w / 2, y, -0.055, w, 0.02, 0.014, '#5b6463')
    for (let i = 1; i < 5; i++) k.box((i / 5) * w, 9.85, -0.055, 0.02, 2.2, 0.014, '#5b6463')
    k.box(w / 2, top + 0.05, -0.05, w + 0.04, 0.12, 0.24, white)
    k.box(w - 0.1, 9.85, -0.02, 0.2, 2.25, 0.1, white)
  })

  // Line of the timber front, south to north, then round the nose.
  const [a, b] = [p[10], p[11]]
  const line = (z: number): Vec2 => [a[0] + ((z - a[1]) / (b[1] - a[1])) * (b[0] - a[0]), z]
  const start = 5.75
  // South drum, standing in the corner of the old range.
  const rs = 1.78
  drum(k, [-523.72, 7.55], rs, -0.32, Math.PI - 0.05, 0.05, soffit)
  k.cyl(-523.72, -0.1, 7.55, rs + 0.06, rs + 0.06, 0.4, 'stone:#b9b3a6', 28)
  face(k, level, back, [-524.25, 5.7], (w, base) => {
    rect(k, 0, w, base, soffit, -0.02, 'matte:#e2e3de')
  })

  face(k, level, line(start), b, (w, base) => {
    const deep = 1.35
    // Brick pier, then open and glazed bays in turn.
    rect(k, 0, 1.5, base, top, 0, north)
    k.box(0.75, top + 0.05, -0.1, 1.54, 0.1, 0.3, cap)
    k.at(0, 0, 0, Math.PI / 2, () => rect(k, -0.02, 2.4, base, top, 0, north))
    const open: [number, number][] = [
      [1.5, 2.95],
      [5, 6.75],
      [9, w],
    ]
    const glazed: [number, number][] = [
      [3.2, 4.75],
      [7.05, 8.75],
    ]
    const floors: [number, number][] = [
      [0.05, 2.7],
      [2.98, 5.4],
      [5.68, 8.1],
    ]
    for (const [l, r] of glazed)
      for (const [i, [y0, y1]] of floors.entries()) {
        const ground = !i && l > 7
        if (ground) continue
        k.at(0, 0, -0.1, 0, () => lights(k, [l, r, y0, y1], 1, { bar: 0.09, frame: wood }))
        k.box(
          l + (i % 2 ? 0.18 : r - l - 0.2),
          (y0 + y1) / 2,
          -0.078,
          0.24,
          y1 - y0 - 0.2,
          0.004,
          i % 2 ? 'glass:#6f3a44' : 'glass:#3f6e6b'
        )
      }
    // Posts run the full height.
    for (const [l, r] of [
      [2.95, 3.2],
      [4.75, 5],
      [6.75, 7.05],
      [8.75, 9],
    ])
      boards(k, [l, r, l > 6 ? 2.7 : base, 8.1], 0.02, Math.round(l * 3))
    for (const [l, r] of open)
      for (const [i, [y0, y1]] of floors.entries()) {
        if (!i && l > 3) continue
        const m = (l + r) / 2
        // Balcony behind the front: door on the left, boards and a small light.
        k.at(0, 0, -deep, 0, () => {
          k.box(l + (r - l) * 0.19, (y0 + y1) / 2, 0.02, (r - l) * 0.38, y1 - y0, 0.05, 'glass:#46525b')
          for (const x of [l + 0.04, l + (r - l) * 0.38])
            k.box(x, (y0 + y1) / 2, 0.04, 0.07, y1 - y0, 0.08, wood)
          boards(k, [l + (r - l) * 0.4, r, y0, y1], 0.01, i * 5)
          if (l > 3) {
            k.box(l + (r - l) * 0.74, y0 + 1.42, 0.03, 0.42, 0.42, 0.06, 'matte:#c89a62')
            k.box(l + (r - l) * 0.74, y0 + 1.42, 0.045, 0.24, 0.24, 0.05, 'glass:#46525b')
          }
        })
        quad(k, [l, y0, 0], [l, y0, -deep], [l, y1, -deep], [l, y1, 0], wood)
        quad(k, [r, y0, 0], [r, y0, -deep], [r, y1, -deep], [r, y1, 0], wood)
        quad(k, [l, y1, 0], [r, y1, 0], [r, y1, -deep], [l, y1, -deep], 'matte:#8a6238')
        quad(k, [l, y0, 0], [r, y0, 0], [r, y0, -deep], [l, y0, -deep], 'matte:#8f8a80')
        if (!i) continue
        for (let j = 0; j < 7; j++)
          k.box(m, y0 + 0.12 + j * 0.115, 0.0, r - l - 0.06, 0.045, 0.03, j % 2 ? wood : 'matte:#b98d5c')
        for (const x of [l + 0.05, m, r - 0.05]) k.box(x, y0 + 0.55, -0.03, 0.03, 1.1, 0.04, steel)
        k.box(m, y0 + 1.1, -0.03, r - l, 0.035, 0.045, steel)
      }
    // Boarded store under the northern bays, set back behind two steel columns.
    k.at(0, 0, -0.75, 0, () => {
      boards(k, [5, w - 1.6, base, 2.7], 0, 3)
      k.box(6.1, 1.5, 0.03, 0.4, 0.4, 0.06, 'matte:#c89a62')
      k.box(6.1, 1.5, 0.045, 0.22, 0.22, 0.05, 'glass:#46525b')
      lights(k, [w - 1.6, w, 0.02, 2.7], 2, { bar: 0.1, frame: '#d8d6cc' })
      k.box(w - 0.55, 1.35, 0.05, 0.7, 2.4, 0.02, 'matte:#c08a4c')
    })
    for (const x of [5, w]) quad(k, [x, base, 0], [x, base, -0.75], [x, 2.7, -0.75], [x, 2.7, 0], wood)
    quad(k, [5, 2.7, 0], [w, 2.7, 0], [w, 2.7, -0.75], [5, 2.7, -0.75], 'matte:#8a6238')
    k.cyl(7.2, (2.7 + base) / 2, -0.12, 0.07, 0.07, 2.7 - base, 'metal:#7e94a3', 12)
    // Steel floor edges and the boarded parapet.
    for (const y of [2.84, 5.54]) {
      k.box((1.5 + w) / 2, y, 0.03, w - 1.5, 0.28, 0.06, wood)
      for (const s of [-1, 1]) k.box((1.5 + w) / 2, y + s * 0.09, 0.08, w - 1.5, 0.05, 0.09, 'metal:#8398a4')
    }
    boards(k, [1.5, w, 8.1, 8.82], 0.03, 2)
    k.box((1.5 + w) / 2, 8.33, 0.06, w - 1.5, 0.07, 0.09, 'metal:#8398a4')
    k.box((1.5 + w) / 2, 8.84, -0.05, w - 1.5, 0.05, 0.24, steel)
    k.rod(w - 0.05, base, 0.16, w - 0.05, 9.0, 0.16, 0.055, 'metal:#b9c2c6', 10)
    rail(k, 6.8, w, (s) => [s, 0.02])
  })

  // The nose bends out and round to the north pier.
  const knots: Vec2[] = [
    b,
    [-521.6, -6.6],
    [-520.95, -8],
    [-520.4, -9.2],
    [-520.2, -10.1],
    [-520.45, -10.95],
    [-521.05, -11.55],
    [-521.75, -11.8],
    p[13],
  ]
  const nose = wallRun(smooth(knots, 4))
  const seen: [number, number][] = [
    [0.05, 2.7],
    [2.98, 5.4],
    [5.68, 8.1],
  ]
  const l = 4.55,
    r = 6.15,
    end = nose.length
  const curve = (s0: number, s1: number, y0: number, y1: number, seed: number) => {
    const n = Math.max(1, Math.round((s1 - s0) / 0.14))
    for (let i = 0; i < n; i++)
      onRun(k, nose, s0 + (i / n) * (s1 - s0), s0 + ((i + 1) / n) * (s1 - s0), 0, (w) => {
        rect(k, 0.006 - w / 2, w / 2 - 0.006, y0, y1, 0.012, timber(i + seed))
        rect(k, -w / 2, w / 2, y0, y1, 0, '#6b4a2e')
      })
  }
  seen.forEach(([y0, y1], i) => {
    curve(0, l, i ? y0 - 0.28 : -0.3, y1, i)
    curve(r, end, i ? y0 - 0.28 : -0.3, y1, 40 + i)
    onRun(k, nose, l, r, -0.02, (w) => {
      lights(k, [-w / 2, w / 2, y0, y1], 2, { bar: 0.11, frame: 'matte:#c08a4c' })
      k.box(0, y0 - 0.14, 0.0, w, 0.28, 0.06, wood)
    })
  })
  curve(0, end, 8.1, 8.82, 7)
  const hoop = (y: number, h: number, d: number, finish: string, out: number, step = 0.42) => {
    const n = Math.ceil(end / step)
    for (let i = 0; i < n; i++)
      onRun(k, nose, (i / n) * end, ((i + 1) / n) * end, out, (w) => k.box(0, y, 0, w + 0.02, h, d, finish))
  }
  for (const y of [2.75, 2.93, 5.45, 5.63, 8.33]) hoop(y, 0.05, 0.1, 'metal:#8398a4', 0.05)
  hoop(8.84, 0.05, 0.2, steel, -0.04)
  hoop(-0.2, 0.5, 0.06, 'stone:#a7a59f', 0.02)
  // Terrace rail: seven slats between uprights.
  for (let j = 0; j < 7; j++) hoop(8.98 + j * 0.115, 0.04, 0.03, j % 2 ? '#9b8a70' : '#aca08a', 0, 0.55)
  hoop(9.86, 0.04, 0.05, steel, 0, 0.55)
  for (let i = 0; i <= 7; i++)
    onRun(k, nose, (i / 7.001) * (end - 0.02), (i / 7.001) * (end - 0.02) + 0.01, -0.05, () =>
      k.box(0, 9.35, 0, 0.035, 1.1, 0.045, steel)
    )

  // Terrace floor and the flat roof over the southern bays.
  const deck = 8.62
  const floor = Array.from({ length: 13 }, (_, i) => alongRun(nose, (i / 12) * (end - 0.001)))
  const from = up([-526, -4.3], deck)
  for (let i = 1; i < floor.length; i++)
    k.tri(from, up(floor[i - 1], deck), up(floor[i], deck), 'matte:#a59a88')
  k.tri(from, up(line(-4.3), deck), up(floor[0], deck), 'matte:#a59a88')
  k.tri(from, up(floor[12], deck), up([-526, -12.7], deck), 'matte:#a59a88')
  quad(
    k,
    up([-524, start], deck),
    up(line(start), deck),
    up(line(-4.3), deck),
    up([-524, -4.3], deck),
    'metal:#9aa09f'
  )

  // North pier and its white return with three small windows.
  const pier: Vec2 = [p[13][0], p[13][1]]
  face(k, level, pier, p[14], (w, base) => {
    rect(k, 0, w, base, top, 0, north)
    k.box(w / 2, top + 0.05, -0.1, w + 0.04, 0.1, 0.3, cap)
    for (const x of [0.1, w - 0.1]) k.box(x, top + 0.55, -0.1, 0.035, 0.95, 0.04, steel)
    k.box(w / 2, top + 1, -0.1, w, 0.04, 0.05, steel)
    k.box(w / 2, top + 0.5, -0.1, w - 0.3, 0.7, 0.014, 'plateGlass:#cfdcdc')
  })
  face(k, level, p[14], p[15], (w, base) => {
    const holes = [1.5, 4.2, 6.9].map((y): Hole => [1.05, 1.5, y, y + 0.45])
    pierced(k, [0, w, base, top], holes, 'matte:#e8e8e3')
    for (const hole of holes) {
      k.at(0, 0, -0.08, 0, () => lights(k, hole, 1, { bar: 0.05, frame: '#5b6467' }))
      reveal(k, hole, 0.08, 'matte:#e8e8e3')
    }
    k.box(w / 2, base + 0.35, 0.01, w, 0.7, 0.03, 'stone:#a7a59f')
    k.box(w / 2, top + 0.05, -0.05, w, 0.1, 0.2, cap)
  })
  quad(k, up(p[13], top), up(p[14], top), up(p[15], top), up([-526, -12.6], top), 'metal:#9aa09f')

  // Glass lobby, the north drum, white wall and the end of the brickwork.
  const x = -528.25
  face(k, level, [x, p[15][1]], [x, -15.05], (w, base) => {
    rect(k, 0, w, base, 0.05, 0, dark)
    k.box(w / 2, (soffit + 0.05) / 2, 0, w, soffit - 0.05, 0.03, 'glass:#4d666c')
    for (const y of [0.1, 2.5, 5.2, 7.9, soffit - 0.05]) k.box(w / 2, y, 0.03, w, 0.07, 0.05, '#7f9499')
    for (const u of [0.03, w - 0.03]) k.box(u, soffit / 2, 0.03, 0.06, soffit, 0.05, '#7f9499')
    k.box(w * 0.75, 1.1, 0.06, 0.03, 0.5, 0.04, steel)
  })
  face(k, level, p[15], [x, p[15][1]], (w, base) => {
    rect(k, 0, w, base, top, 0, 'matte:#e8e8e3')
    rect(k, 0, w, top, soffit, 0, light)
  })
  drum(k, [-528.9, -16.5], 1.6, 0.42, Math.PI - 0.42, 0.05, soffit)
  k.cyl(-528.9, -0.1, -16.5, 1.66, 1.66, 0.4, 'stone:#b9b3a6', 28)
  face(k, level, [x, -17.9], [x, -19.25], (w, base) => {
    rect(k, 0, w, base, top - 0.2, 0, 'matte:#e8e8e3')
    rect(k, 0, w, top - 0.2, soffit, 0, 'enamel:#99a19f')
  })
  const tip: Vec2 = [p[16][0], -19.25]
  face(k, level, [x, -19.25], tip, (w, base) => rect(k, 0, w, base, top, 0, 'matte:#e8e8e3'))
  face(k, level, tip, p[16], (w, base) => {
    rect(k, 0, w, base, top, 0, north)
    k.box(w / 2, top + 0.05, -0.05, w + 0.04, 0.12, 0.24, cap)
  })
  quad(
    k,
    up([x, -19.25], soffit),
    up([-534, -19.3], soffit),
    up([-534, -19.3], top),
    up([x, -19.25], top),
    'metal:#7f8887'
  )

  // Glazed top storey behind the terrace.
  const glassy = (a: Vec2, b: Vec2, panes: number, solid: number[] = []) =>
    face(k, level, a, b, (w) => {
      storey(k, w, light)
      const s = w / panes
      for (let i = 0; i < panes; i++) {
        if (solid.includes(i)) continue
        lights(k, [i * s + 0.06, (i + 1) * s - 0.06, sill, soffit - 0.12], 2, {
          bar: 0.06,
          frame: '#b9c1c3',
          transom: 0.55,
          z: -0.03,
        })
      }
      k.box(w / 2, soffit - 0.06, 0.02, w, 0.1, 0.12, steel)
    })
  glassy([-524, 5.65], [-524, -4.3], 6, [2])
  glassy([-524, -4.3], [-526, -4.3], 1)
  glassy([-526, -4.3], [-526, -13.9], 5, [1])
  glassy([-526, -13.9], [-527.4, -13.9], 1)

  // Pergola over the terrace.
  const y = 11.18
  for (const [u, z0, z1] of [
    [-525.7, -4.5, -12],
    [-522, -4.7, -11.9],
  ])
    k.box(u, y, (z0 + z1) / 2, 0.1, 0.16, z0 - z1, 'metal:#8398a4')
  for (let i = 0; i < 14; i++) k.box(-523.8, y + 0.19, -4.75 - i * 0.55, 4.5, 0.22, 0.03, '#6f787c', 0.35)
  for (const z of [-5, -8.4, -11.8]) k.cyl(-522, (deck + y) / 2, z, 0.045, 0.045, y - deck, 'metal:#a9b4ba', 10)
}

/** Straight run of the terrace rail between two distances along a wall. */
function rail(k: Kit, from: number, to: number, at: (s: number) => [number, number]) {
  const [x0, z] = at(from),
    [x1] = at(to),
    m = (x0 + x1) / 2
  for (let j = 0; j < 7; j++) k.box(m, 8.98 + j * 0.115, z, x1 - x0, 0.04, 0.03, j % 2 ? '#9b8a70' : '#aca08a')
  k.box(m, 9.86, z, x1 - x0, 0.04, 0.05, steel)
  const n = Math.round((x1 - x0) / 1.2)
  for (let i = 0; i <= n; i++) k.box(x0 + (i / n) * (x1 - x0), 9.35, z - 0.04, 0.035, 1.1, 0.045, steel)
}

/** Points of a Catmull-Rom curve through the knots. */
function smooth(knots: Vec2[], steps: number): Vec2[] {
  const out: Vec2[] = []
  for (let i = 0; i < knots.length - 1; i++) {
    const [a, b, c, d] = [knots[i - 1] ?? knots[i], knots[i], knots[i + 1], knots[i + 2] ?? knots[i + 1]]
    for (let j = 0; j < steps; j++) {
      const t = j / steps
      out.push(
        [0, 1].map(
          (n) =>
            0.5 *
            (2 * b[n] +
              (c[n] - a[n]) * t +
              (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t +
              (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t ** 3)
        ) as Vec2
      )
    }
  }
  return [...out, knots[knots.length - 1]]
}

/** Hedges, garden walls, the south terrace and the court at the main door. */
function grounds(k: Kit, p: Vec2[]) {
  for (const line of hedges) hedge(k, line, hedgeSize.h, hedgeSize.d, '#bdd25c')
  for (const { line, h } of gardenWalls) gardenWall(k, line, h, 'stock:#e3c2b2', 'stock:#b89283', 0.3)
  for (const line of terraceWalls) gardenWall(k, line, terraceHeight, 'stock:#ecccbe', 'stock:#cfa996', 0.34)
  terrain(k, () => {
    for (const [x, z] of terraceSteps)
      k.at(x, 0, z, 0, () => {
        for (const i of [0, 1]) k.box(0, 0.05 + i * 0.07, 0.35 - i * 0.4, 2.5, 0.12, 0.5, 'stone:#c2b8a2')
      })
  })
  for (const [x, size] of [
    [-564.6, 1.15],
    [-560.6, 1.35],
    [-557.4, 1.05],
    [-552.8, 1.3],
    [-549.6, 1.15],
    [-544.3, 1.45],
    [-542.2, 1.25],
    [-539.2, 1],
  ])
    shrub(k, x, 35.5 + size * 0.25, size, x % 2 ? '#5d7f45' : '#6f8452')
  // Planting along the garden side, as in April 2002.
  for (const [x, z, size, tint] of [
    [-517.6, -13.4, 2.3, '#4f6c39'],
    [-516.6, -16.2, 1.9, '#58753f'],
    [-519, 6.2, 1, '#7f9a5a'],
    [-518.4, 3.1, 0.75, '#6f8452'],
    [-518.2, 0.2, 0.7, '#7c9450'],
    [-517.8, -3, 0.75, '#5d7f45'],
    [-516.6, -7.4, 0.6, '#7c9450'],
  ] as const)
    shrub(k, x, z, size, tint)
  // Worn tarmac of the car park, once tennis courts. It is blank on the map.
  pave(
    k,
    [
      [-581.6, -4.5],
      [-579.2, -6.5],
      [-571.8, -6.9],
      [-569.7, -8.4],
      [-569, -11],
      [-570.3, -48.4],
      [-541.6, -48.4],
      [-542.8, -30],
      [-543.7, -20],
      [-544.2, -4],
      [-545, 18.4],
      [-577.7, 17.9],
      [-581.7, 17.8],
      [-581.7, 0],
    ],
    -0.035,
    'asphalt:#8a8278'
  )
  // Tarmac in front of the entrance, with a strip of brick paving to the door.
  pave(
    k,
    [p[4], p[3], [p[3][0] - 0.1, 42.5], [-516.5, 42.5], [-516.5, 26.75], p[6], p[5]],
    -0.03,
    'asphalt:#96908a'
  )
  const [dx, dz] = [p[5][0] - p[4][0], p[5][1] - p[4][1]],
    d = Math.hypot(dx, dz)
  const door = (u: number, v: number): Vec2 => [
    (p[4][0] + p[5][0]) / 2 + (dx * u - dz * v) / d,
    (p[4][1] + p[5][1]) / 2 + (dz * u + dx * v) / d,
  ]
  pave(k, [door(-1, 0.3), door(-1.25, 4.4), door(1.25, 4.4), door(1, 0.3)], -0.015, 'herringbone:#c98d72')
}
export default model
