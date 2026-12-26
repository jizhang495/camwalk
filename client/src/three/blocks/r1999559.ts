import type { Kit } from '../kit'
import {
  concrete,
  dark,
  felt,
  shaded,
  shell,
  within,
  type Grid,
  type Wall,
} from '../regional/churchillCollegeParts'
import { quad } from '../regional/churchillGlass'
import type { BuildingDetail } from './types'

// West Court, Churchill College. The December 2025 planning set shows the existing bays
// on all three floors. In its plans the playing fields are at the top, North Court on
// the right and the two-storey link to South Court on the left. See the site record.
const grid: Grid = { at: [-1118.2, -948.3], yaw: 1.194 }
const brick = 'stock:#c4b9b2',
  reveal = 'stock:#867c76',
  oak = 'matte:#71503d',
  flashing = 'metal:#677771',
  glass = ['glass:#46545d', 'glass:#384148', 'glass:#52616a', 'glass:#3d4951']
const top = 8.8,
  levels = [0.43, 3.12, 5.81]

// Centres in metres from the left when facing the range. The broad bays have four
// panes, the narrower ones three. On the gallery side some only light a kitchen.
type Bay = [centre: number, width: number]
type Courses = [ground: Bay[], first: Bay[], second: Bay[]]
const outside: Record<Wall['side'], Courses> = {
  n: [
    [
      [11.2, 2.8],
      [21.15, 3.35],
      [28.85, 2.8],
    ],
    [
      [9.15, 3.35],
      [22.75, 2.65],
      [27.15, 2.65],
      [35.4, 2.2],
    ],
    [
      [11.2, 2.8],
      [23, 3.35],
      [28.85, 2.8],
    ],
  ],
  e: [
    [
      [10.3, 2.65],
      [14.6, 2.65],
      [21.8, 2.8],
      [34.15, 3.3],
    ],
    [
      [8.9, 3.3],
      [19.8, 3.3],
      [34.15, 3.3],
    ],
    [
      [10.8, 3.3],
      [16.2, 3.3],
      [21.6, 3.3],
      [34.15, 3.3],
    ],
  ],
  s: [
    [[9.1, 3.35]],
    [
      [11.25, 2.8],
      [21.1, 3.35],
      [26.6, 3.35],
      [35.4, 2.2],
    ],
    [
      [8.95, 3.35],
      [23.2, 3.35],
      [29, 2.85],
    ],
  ],
  w: [
    [
      [8.7, 2.8],
      [14.4, 3.35],
      [19.9, 3.35],
      [34.45, 3.25],
    ],
    [
      [10.35, 2.6],
      [14.7, 2.6],
      [19.85, 3.35],
      [34.1, 3.3],
    ],
    [
      [8.95, 3.3],
      [15.9, 2.65],
      [20.2, 2.65],
      [34.4, 3.3],
    ],
  ],
}

const inside: Record<Wall['side'], Courses> = {
  s: [
    [
      [3.6, 3.2],
      [8.85, 3.2],
    ],
    [
      [3.25, 2.7],
      [7.5, 2.7],
      [15.55, 2.05],
      [20.2, 3.2],
    ],
    [
      [3.3, 3.2],
      [9.05, 2.7],
      [18.1, 2.65],
    ],
  ],
  w: [
    [],
    [
      [4.8, 2.05],
      [9.5, 3.2],
      [14.6, 2.6],
      [18.65, 2.6],
    ],
    [
      [7.4, 2.7],
      [18.1, 3.2],
    ],
  ],
  n: [
    [],
    [
      [3.65, 3.2],
      [9, 2.7],
      [15.45, 2.05],
      [20.25, 3.2],
    ],
    [
      [3, 2.6],
      [7.2, 2.6],
      [18.1, 2.65],
    ],
  ],
  e: [
    [],
    [
      [4.7, 2.05],
      [9.6, 3.2],
      [15.3, 2.7],
      [20.1, 3.2],
    ],
    [
      [7.35, 3.2],
      [20.4, 2.7],
    ],
  ],
}

// The low brick seat and both glazed returns stand on one precast lip.
// Compress the ground-floor projection to keep it inside the walking clearance.
function bay(k: Kit, [x, w]: Bay, floor: number, out = floor ? 0.62 : 0.2) {
  const y = levels[floor],
    seed = Math.round(10 * x) + 7 * floor,
    sill = y + 0.5,
    head = y + 2.18,
    count = Math.round(w / 0.82)
  k.box(x, y - 0.02, out / 2, w + 0.06, 0.18, out + 0.07, concrete)
  k.box(x, y + 0.285, out / 2, w, 0.43, out, brick)
  k.box(x, (sill + head) / 2, out / 2 - 0.025, w - 0.04, head - sill, out, glass[seed % 4])
  const left = x - w / 2,
    right = x + w / 2
  for (let i = 0; i <= count; i++) {
    const mid = left + 0.04 + ((w - 0.08) * i) / count
    if (i < count && (seed + i * 7) % 9 < 2)
      quad(
        k,
        mid,
        mid + (w - 0.08) / count,
        sill,
        head,
        out - 0.014,
        seed % 2 ? 'matte:#b4ada2' : 'matte:#82665a'
      )
    if (!floor) k.box(mid, (sill + head) / 2, out - 0.015, 0.08, head - sill, 0.09, oak)
    else quad(k, mid - 0.035, mid + 0.035, sill, head, out, oak)
  }
  if (floor)
    for (const s of [-1, 1]) {
      k.at(x + s * (w / 2 - 0.01), 0, out, (s * Math.PI) / 2, () => {
        quad(k, Math.min(0, s * 0.085), Math.max(0, s * 0.085), sill, head, 0, oak)
      })
    }
  for (const v of [sill, head - 0.07]) quad(k, left, right, v, v + 0.07, out + 0.013, oak)
  k.box(x, head + 0.065, out / 2, w + 0.13, 0.13, out + 0.1, flashing)
}

function light(k: Kit, x: number, y: number, width: number) {
  const bottom = y + (width > 1.4 ? 0.08 : 0.58),
    head = y + 2.27
  k.box(x, (bottom + head) / 2, 0.01, width, head - bottom, 0.1, oak)
  quad(k, x - width / 2 + 0.065, x + width / 2 - 0.065, bottom + 0.07, head - 0.06, 0.068, glass[1])
  if (width > 1.4) {
    k.box(x - width * 0.23, (bottom + head) / 2, 0.078, 0.06, head - bottom, 0.05, oak)
    quad(k, x - width / 2, x + width / 2, bottom, bottom + 0.42, 0.082, 'metal:#4e4947')
  } else quad(k, x - width / 2, x + width / 2, y + 1.42, y + 1.49, 0.086, oak)
}

function entrance(k: Kit, x: number, step: number, z: number) {
  const head = 2.63
  k.box(x, (step + head) / 2, z, 1.18, head - step, 0.1, oak)
  quad(k, x - 0.48, x + 0.48, step + 0.17, head - 0.12, z + 0.06, glass[1])
  k.box(x, step + 0.96, z + 0.075, 0.96, 0.07, 0.05, dark)
  k.box(x + 0.43, step + 1.04, z + 0.115, 0.04, 0.32, 0.06, 'metal:#c8c3b6')
  if (z >= 0) k.box(x, step - 0.06, 0.075, 1.25, 0.12, 0.34, concrete)
}

// The mapped footprint is solid. Recess the shadowed walls and lobbies only
// a handspan, keeping the piers tight to the wall and the collision line clear.
function walk(k: Kit, l: number, r: number, base: number, piers: number[], doors: number[], court = true) {
  // A courtyard hole has no player-radius margin. Keep even the pier faces,
  // door furniture and concrete upstand inside the physical range.
  const middle = (l + r) / 2
  k.box(middle, (base + 2.72) / 2, -0.4, r - l + (court ? 0.54 : 0.04), 2.72 - base, 0.32, reveal)
  k.box(
    middle,
    (base + 0.21) / 2,
    court ? -0.25 : -0.08,
    r - l - 0.04,
    0.21 - base,
    court ? 0.32 : 0.44,
    shaded
  )
  for (const x of piers) k.box(x, 1.465, court ? -0.3 : -0.025, 0.41, 2.51, 0.42, brick)
  for (const x of doors) {
    entrance(k, x, 0.21, -0.235)
    k.box(x - 1.29, 1.42, -0.2, 1.05, 2.42, 0.16, oak)
    quad(k, x - 1.75, x - 0.83, 1.54, 2.55, -0.11, glass[2])
    for (let j = 0; j < 7; j++) quad(k, x - 1.76, x - 0.82, 0.36 + j * 0.16, 0.39 + j * 0.16, -0.108, dark)
  }
}

function elevation(k: Kit, { side, w }: Wall, base: number) {
  const court = w < 30,
    link = !court && side === 'w'
  const beams = [2.72, 5.41, 8.1]
  quad(k, 0, w, 2.72, top, 0, brick)
  const span = court && (side === 's' || side === 'n') ? w + 0.62 : w
  for (const y of beams) k.box(w / 2, y + 0.2, -0.112, span, 0.4, 0.38, concrete)
  k.box(w / 2, 8.585, -0.085, w, 0.18, 0.39, flashing)
  k.box(w / 2, 8.74, -0.1, w, 0.12, 0.31, 'metal:#634f4a')

  if (court) {
    if (side === 's') {
      quad(k, -0.27, 10.95, base, 2.72, -0.24, brick)
      k.at(0, 0, -0.24, 0, () => inside.s[0].forEach((opening) => bay(k, opening, 0, 0.11)))
      walk(k, 10.9, w, base, [11.08], [14.45, 20.65])
    } else if (side === 'n') walk(k, 0, w, base, [5.15, 10.4, 15.8], [13.35, 20.6])
    else if (side === 'e') walk(k, 0, w, base, [6.3, 11.9, w - 0.2], [4, 9.9, 18.65])
    else walk(k, 0, w, base, [5.55, 13.6], [3.3, 16.8])
  } else {
    const end = side === 's' ? 19.15 : w
    quad(k, 0, end, base, 2.72, 0, brick)
    if (side === 's') walk(k, end, w, base, [19.35, 24.8, 30.35, 32.1, w - 0.21], [34.6], false)
    if (side === 'n') {
      for (const x of [7.75, 25.22, 34.95]) light(k, x, levels[0], 0.91)
      for (const y of levels.slice(1)) light(k, 6.15, y, 1.94)
    }
    if (side === 's' || link) for (const y of levels) light(k, 6.1, y, 1.9)
    if (side === 'e') {
      light(k, 12.45, levels[0], 1.63)
      light(k, 18.4, levels[0], 0.88)
      entrance(k, 5.8, 0.02, 0.012)
      for (const y of levels.slice(1)) light(k, 5.8, y, 1.95)
      // Solid bathroom panel between the north-facing sets.
      k.box(14.8, 4.23, 0.3, 2.65, 2.22, 0.65, brick)
      k.box(14.8, 3.07, 0.31, 2.74, 0.18, 0.69, concrete)
    }
    const tower = side === 'n' || side === 's' ? 16.05 : 26.6
    const low = link ? 5.65 : base
    k.box(tower, (low + 9.94) / 2, -1.3, 3.65, 9.94 - low, 3.05, brick)
    k.box(tower, 9.98, -1.3, 3.72, 0.08, 3.1, shaded)
    for (const sign of [-1, 1]) {
      const x = tower + sign * 2.44
      if (!link) quad(k, x - 0.62, x + 0.62, base, 8.56, 0.099, reveal)
      for (const y of link ? [levels[2]] : levels) {
        if (sign < 0 && y === levels[0] && (side === 'n' || side === 's'))
          entrance(k, x, side === 'n' ? 0.37 : 0.015, 0.076)
        else {
          quad(k, x - 0.53, x + 0.53, y, y + 2.22, 0.116, oak)
          for (const h of [y + 0.07, y + 1.14]) quad(k, x - 0.46, x + 0.46, h, h + 1, 0.127, glass[1])
        }
      }
    }
  }
  const run = (court ? inside : outside)[side]
  run.forEach((row, floor) => {
    if (!court || floor) row.forEach((opening) => bay(k, opening, floor))
  })
}

export default {
  id: 'r1999559',
  name: 'West Court, Churchill College',
  view: [-1138.666, -976.28, -1111.344, -965.478, 3.87],
  eaves: top,
  roofRise: 0,
  roof: felt,
  wall: brick,
  mass(k, site) {
    if (site.points.length !== 4 || site.holes?.[0]?.length !== 4) return false
    shell(
      k,
      site,
      grid,
      [
        { at: [0, 0, 37, 6.73], top },
        { at: [0, 6.73, 7.71, 29.35], top },
        { at: [30.25, 6.73, 37, 29.35], top },
        { at: [0, 29.35, 37, 36.36], top },
      ],
      (wall, base) => elevation(k, wall, base)
    )
    within(k, grid, () => {
      // The other two stairs sit within the ranges. A tank enclosure rises
      // behind the tower facing North Court.
      for (const [x, z] of [
        [3.2, 5.2],
        [33.3, 30.8],
      ]) {
        k.box(x, 9.13, z, 3.2, 1.04, 3.25, brick)
        k.box(x, 9.7, z, 3.29, 0.1, 3.34, shaded)
        k.box(x, 9.78, z, 2.75, 0.08, 2.75, glass[0])
      }
      k.box(32.75, 9.2, 9.76, 2.9, 1.16, 3.4, brick)
      k.box(32.75, 9.82, 9.76, 2.98, 0.08, 3.48, felt)
    })
    return true
  },
} satisfies BuildingDetail
