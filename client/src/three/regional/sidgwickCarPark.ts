import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { parkedCar } from './parking'
import { hoops } from './sidgwickFurniture'
import { bar, finish, onGround } from './sidgwickHalls'
import {
  asphalt,
  bays,
  boards,
  bush,
  carHeading,
  cars,
  cones,
  evergreen,
  hallPlan,
  island,
  littleHoops,
  mitchellCorners,
  parkHedge,
  parkTrees,
  slabs,
  stepRail,
  terraceLevel,
} from './sidgwickHallsPlan'
import { shrub, tree, yewHedge, type Species } from './sidgwickPlanting'
import { lay } from './sidgwickPrecinct'
import { settingGround } from './sidgwickSettingGround'

// Asphalt car park between the halls and Sidgwick Avenue, painted with Lady
// Mitchell Hall. The kerb by the hall, the row of cars, the bay lines and the board
// were placed on the photographs of 17 June 2000 and 14 April 2008, trees and hedge
// on the height survey of 2022. The west half is an estimate.
// https://cambridge2000.com/cambridge2000/html/0006/P6171348.html
// https://www.geograph.org.uk/photo/783137
const tarmac = 'asphalt:#96979a',
  yellow = 'marking:#cbb060',
  granite = 'stone:#a9a69c',
  paving = 'flags:#c4c4bb'
// The mapped paving lies 17 to 21 mm below the terrain. Keep these over it.
const drive = -0.003,
  painted = 0.002

const map = (ring: Vec2[]) => ring.map((p) => hallPlan(...p))
/** A narrow painted line between two places in the frame. */
function stripe(k: Kit, a: Vec2, b: Vec2, wide = 0.09) {
  const d = length(a, b),
    [s, t] = [((b[1] - a[1]) / d) * (wide / 2), ((a[0] - b[0]) / d) * (wide / 2)]
  lay(k, {
    y: painted,
    finish: yellow,
    ring: map([
      [a[0] - s, a[1] - t],
      [b[0] - s, b[1] - t],
      [b[0] + s, b[1] + t],
      [a[0] + s, a[1] + t],
    ]),
  })
}
/** Granite edge a few centimetres high along a line in the frame. */
function kerbs(k: Kit, line: Vec2[], wide = 0.14, high = 0.05) {
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [hallPlan(...line[i - 1]), hallPlan(...line[i])]
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () =>
      k.box(0, high / 2 - 0.05, 0, length(a, b) + 0.05, high + 0.1, wide, granite)
    )
  }
}

/** Slender young trees with an open crown. The kind was not identified. */
const slender: Species = {
  height: 5.2,
  clear: 2.1,
  radius: 1.45,
  profile: (t) => Math.sqrt(Math.max(0, 1 - (2 * t - 0.9) ** 2 / 1.2)),
  leaves: 230,
  size: 0.55,
  tints: ['#a9bf7f', '#bccf92', '#97b070', '#c9d8a2'],
  bark: 'matte:#77705f',
  girth: 0.07,
}
/** Glossy evergreen against the south wall, up to the roof edge. */
const glossy: Species = {
  height: 7,
  clear: 0.9,
  radius: 1.75,
  profile: (t) => Math.min(1, 0.7 + t * 1.6) * Math.sqrt(Math.max(0, 1 - t ** 2.4)),
  leaves: 620,
  size: 0.62,
  tints: ['#7c9a52', '#8fae5f', '#6b8847', '#a3ba6d'],
  bark: 'matte:#6b6152',
  girth: 0.12,
  core: 'grass:#4c6136',
}

export function hallGrounds(k: Kit) {
  if (k.scope === 'building') return
  settingGround(k, 'halls')
  terrain(k, () => {
    lay(k, { ring: map(asphalt), y: drive, finish: tarmac })
    for (const { u, from, count } of bays)
      for (let i = 0; i <= count; i++) stripe(k, [u, from + i * 2.5], [u + 4.8, from + i * 2.5])
    // No parking along the kerb by the hall.
    stripe(k, [42.6, 84.6], [43.1, 94.2])
    const [n, e] = [asphalt[0], mitchellCorners.east]
    kerbs(k, [n, [39.2, 79], [37, 93.4], [31, 98.1]])
    kerbs(k, [asphalt[0], asphalt[1], [63.4, 84.4]])
    kerbs(k, [...island, island[0]])
    for (const ring of slabs) lay(k, { y: 0, finish: paving, ring: map(ring) })
    // Slabs between the wall and its kerb.
    lay(k, {
      y: 0,
      finish: paving,
      ring: map([[38.75, 75.5], [39.15, 79], [36.95, 93.35], [31, 98], e.s, e.se, e.e, [37.45, 75.5]]),
    })
  })
  onGround(k, () => {
    for (const [u, v] of cones) bollard(k, u, v)
    boardsOnIsland(k)
    handrail(k)
  })
  for (const [u, v, nose, paint] of cars)
    parkedCar(k, { centre: hallPlan(u, v), yaw: carHeading(nose), scale: 1, height: 1, paint })
  for (const p of parkTrees) {
    const [x, z] = hallPlan(...p)
    tree(k, x, z, slender)
    terrain(k, () => {
      lay(k, { y: painted, finish: 'aggregate:#80735f', ring: map(square(p, 0.6)) })
      kerbs(k, [...square(p, 0.66), square(p, 0.66)[0]], 0.12, 0.04)
    })
  }
  tree(k, ...hallPlan(...evergreen), glossy)
  const { se, e } = mitchellCorners.east,
    t = bush / length(se, e)
  shrub(k, ...hallPlan(se[0] + (e[0] - se[0]) * t + 0.75, se[1] + (e[1] - se[1]) * t), 1.75, 1.75)
  yewHedge(k, ...parkHedge, 1.85, 0.95)
  hoops(k, hallPlan(...littleHoops[0]), hallPlan(...littleHoops[1]), 4, [0, 1, 0, 0])
}
const square = ([u, v]: Vec2, r: number): Vec2[] => [
  [u - r, v - r],
  [u - r, v + r],
  [u + r, v + r],
  [u + r, v - r],
]

/** Cone of rough exposed concrete with a flat top. */
function bollard(k: Kit, u: number, v: number) {
  rigid(k, k.ground(u, v), () => {
    // Beside the steps the paving lies up to half a metre over the ground.
    const lift = v < 71.3 ? Math.max(0, terraceLevel - k.ground(u, v)) : 0
    k.cyl(u, 0.31 + lift, v, 0.165, 0.215, 0.82, 'asphalt:#b5b2a8', 14)
    k.cyl(u, 0.725 + lift, v, 0.155, 0.165, 0.02, 'asphalt:#c5c2b8', 14)
  })
}

/** Black rail down the steps by the hall, bent over at both ends. */
function handrail(k: Kit) {
  const { u, head, foot } = stepRail,
    black = finish.black
  rigid(k, terraceLevel, () => {
    const low = k.ground(u, foot) - terraceLevel
    const [a, b]: [number, number][] = [
      [head, 0.92],
      [foot - 0.5, low + 0.92],
    ]
    k.rod(u, -0.1, head, u, a[1], head, 0.024, black, 8)
    k.rod(u, low - 0.1, b[0], u, b[1], b[0], 0.024, black, 8)
    bar(k, [u, a[1], head - 0.05], [u, b[1], b[0]], 0.05, 0.045, black)
    bar(k, [u, b[1], b[0]], [u, b[1] - 0.02, foot], 0.05, 0.045, black)
    k.rod(u, b[1] - 0.02, foot, u, b[1] - 0.2, foot + 0.04, 0.024, black, 8)
  })
}

/**
 * The University board of 14 April 2008 and the map case beside it. Only the lines
 * that can be read on the photograph are lettered. The sheet in the case stays plain.
 */
function boardsOnIsland(k: Kit) {
  const { sign, map } = boards,
    red = 'enamel:#c2281f',
    grey = 'enamel:#4d565b'
  k.at(sign.u, 0, sign.v, 0.12, () =>
    rigid(k, k.ground(0, 0), () => {
      const w = sign.w
      for (const s of [-1, 1]) k.box(s * (w / 2 - 0.12), 0.45, -0.04, 0.07, 1.1, 0.07, 'metal:#b5b9b9')
      k.box(0, 1.08, 0, w, 0.46, 0.05, red)
      k.box(0, 0.66, 0, w, 0.36, 0.05, grey)
      k.box(-w / 2 + 0.22, 1.1, 0.028, 0.2, 0.26, 0.012, 'enamel:#e9d9a8')
      k.box(-w / 2 + 0.22, 1.1, 0.036, 0.15, 0.2, 0.01, red)
      const text = (y: number, h: number, wide: number, words: string, x = 0) =>
        k.sign(x, y, 0.03, wide, h, words, 'transparent', '#f5f2ea', 0, {
          font: 'Georgia,serif',
          weight: 700,
          height: 0.82,
          border: false,
          pixelsPerMetre: 300,
        })
      text(1.18, 0.17, 1.66, 'UNIVERSITY OF CAMBRIDGE', 0.17)
      text(1, 0.15, 0.8, 'Sidgwick Site', 0.17)
      text(0.68, 0.13, 1.3, 'No Unauthorised Parking')
    })
  )
  k.at(map.u, 0, map.v, 0.12, () =>
    rigid(k, k.ground(0, 0), () => {
      const w = map.w
      k.box(0, 1.42, 0, w, 1.15, 0.12, finish.black)
      k.box(0, 1.46, 0.062, w - 0.24, 0.84, 0.01, 'matte:#cfd2cd')
      k.box(0, 0.68, 0, w, 0.24, 0.06, red)
      for (const s of [-1, 1]) k.box(s * (w / 2 - 0.06), 0.4, 0, 0.09, 1, 0.09, finish.black)
    })
  )
}
