import { useEffect, useLayoutEffect, useMemo } from 'react'
import { useProjectionCleanup } from './usePhoto'
import * as T from 'three'
import type { Vec2 } from '../geo'
import type { ShopOpening } from './blocks/shopBacking'
import { type Kit, rigid, terrain } from './kit'
import { Model } from './Model'
import { usePrepareShader } from './Optics'
import { frontageLevels, Panels } from './MarketPhoto'
import { districtPhotos } from './materials'
import { length, yawOf } from './streetPlan'
import { bicycle } from './furniture'
import { eagleFront, gelatoFront } from './eagleFront'
import { chopElevation, chopOpenings, diningGlass, entranceGlass } from './chopHouse'
import { friarGable, friarLane, smokeEntrance } from './friarHouse'
import { taylorLibrary } from './taylorLibrary'
import { bathHouse } from './bathHouse'
import { benetCrafts, benetMeat, benetOpenings } from './benetShops'
import { benetBank } from './benetBank'
import { benetGifts } from './benetGifts'
import { benetNine } from './benetNine'
import { eagleWall as eagle, gelatoWall as gelato } from './eaglePlan'
import { wallFooting } from './foundations'
import { aisleStone, ashlarFace, churchOpenings, porchStone } from './benetChurch'

const photos = districtPhotos()

// The walls run left-to-right when standing on the street.
type Wall = [Vec2, Vec2]
type Plate = {
  file: string
  wall: Wall
  width: number
  height: number
  gain: number
  source?: string
  draw: (p: Panels) => void
}
const chalk = 'stone:#eee4cf',
  lead = 'metal:#38352f',
  brass = 'metal:#be9254',
  lintel = 'stone:#c7b28c'
const parade: Wall = [
  [8.82, 6.61],
  [8.94, 16.52],
]
const turn: Wall = [parade[1], [13.67, 15.96]]
// The gilded middle light is wider than the flanking panes.
const cornerBars = [0, 0.212, 0.678, 1]
const chop: Wall = [turn[1], [25.03, 12.25]]
const nine: Wall = [chop[1], eagle[0]]
const crafts: Wall = [gelato[1], [53.48, -0.43]]
const meat: Wall = [crafts[1], [58.55, -3.13]]
const bath: Wall = [
  [65.45, -6.87],
  [75.17, -11.49],
]
const bank: Wall = [
  [75.78, -4.45],
  [86.93, 15.85],
]
const bankFront: Wall = [[81.77, -7.22], bank[0]]
const gifts: Wall = [
  [70.49, -1.4],
  [65.38, 0.67],
]
const friar: Wall = [gifts[1], [57.68, 4.9]]
const lane: Wall = [friar[1], [62.77, 11.03]]
const smokeworks: Wall = [lane[1], [67.37, 16.36]]
const library: Wall = [
  [31.39, 19.11],
  [21.7, 22.86],
]
const inner: Wall = [library[1], [15.43, 25.8]]
const taylor: Wall = [
  [11.67, 28.81],
  [11.58, 43.28],
]
const porch: Wall = [
  [53.05, 18.29],
  [47.41, 18.23],
]
const churchFence: Wall[] = [
  [
    [54.4, 7.72],
    [48.23, 11.37],
  ],
  [
    [46.35, 12.38],
    [35.99, 17.48],
  ],
]
const gardenGate: Wall = [churchFence[0][1], churchFence[1][0]]

// Each return shares its shell's foundation even when part of the same
// photograph covers another building.
const wallLevel = frontageLevels({
  w134519874: [parade, turn, chop],
  w134519867: [nine],
  w149032866: [eagle, gelato],
  w134519866: [crafts, meat],
  w149032883: [bath],
  w1095395397: [bankFront, bank],
  w134521107: [gifts],
  w134521110: [friar, lane],
  w134521108: [smokeworks],
  w148880401: [library, inner, taylor],
  w134521042: [porch],
})
const signX = 2.35
function offset([a, b]: Wall, x: number, z: number): Vec2 {
  const w = length(a, b),
    dx = (b[0] - a[0]) / w,
    dz = (b[1] - a[1]) / w
  return [a[0] + x * dx - z * dz, a[1] + x * dz + z * dx]
}
function along(k: Kit, [a, b]: Wall, run: (w: number) => void) {
  k.at(a[0], 0, a[1], yawOf(a, b), () => run(length(a, b)))
}
function on(k: Kit, wall: Wall, run: (w: number) => void) {
  rigid(k, wallLevel(wall), () => along(k, wall, run))
}

// The hostel's upper-floor outline overlaps the individual ground-floor
// premises. Its south elevation is hidden behind the measured frontages.
export const benetShopOpenings: Record<string, ShopOpening[]> = {
  w134521108: [
    { from: smokeworks[0], to: smokeworks[1], span: [0.093, 0.951], head: 3.393, districtOnly: true },
  ],
  w134521107: [{ from: gifts[0], to: gifts[1], span: [0.282, 0.976], head: 2.53, districtOnly: true }],
  w134521110: [
    { from: friar[0], to: friar[1], span: [0.032, 0.97], head: 3.39, districtOnly: true },
    { from: lane[0], to: lane[1], span: [0.124, 0.912], head: 3.39, districtOnly: true },
  ],
  w134519874: chopOpenings,
  w134519867: [{ from: nine[0], to: nine[1], span: [0.1, 0.9], head: 3.23, districtOnly: true }],
  w149032883: [{ from: bath[0], to: bath[1], span: [0.13, 0.84], head: 2.7, districtOnly: true }],
  w134519866: [
    ...benetOpenings,
    // The hostel runs through Jack's just behind the projecting blue shopfront.
    { from: [13.92, 15.54], to: [53.48, -0.43], head: 3.04, span: [0.783, 0.85], districtOnly: true },
    // The hostel crosses the salon 1.13 m behind its windows.
    { from: [13.92, 15.54], to: [53.48, -0.43], head: 3.34, span: [0.292, 0.477], districtOnly: true },
    // The Eagle's two front rooms end at the west jamb of the coaching passage.
    { from: [13.92, 15.54], to: [53.48, -0.43], head: 3.34, span: [0.49, 0.702], districtOnly: true },
    // The west end of the hostel crosses the Chop House dining room.
    { from: [13.92, 15.54], to: [53.48, -0.43], head: 3.05, span: [0, 0.166], districtOnly: true },
    { from: [12.68, 11.73], to: [13.92, 15.54], head: 3.05, districtOnly: true },
    { from: [43.48, -0.85], to: [12.68, 11.73], head: 3.05, span: [0.746, 1], districtOnly: true },
  ],
}
export const benetEaves: Record<string, number> = {
  w134519874: 10.65,
  w134519867: 10.36,
  w149032866: 10.05,
  w134519866: 9.6,
  w134521107: 10.1,
  w134521110: 9.06,
  w149032883: 6.92,
}
export function benetFront(id: string, x: number, z: number, yaw: number) {
  const east = Math.sin(yaw),
    south = Math.cos(yaw)
  switch (id) {
    case 'w134519874':
      return east < -0.8 || south > 0.8
    case 'w134519866':
      return south > 0.7
    case 'w134519867':
    case 'w149032866':
      return south > 0.86 && z > 3
    case 'w149032883':
      return south > 0.8 && z > -13
    case 'w134521107':
      return south < -0.8
    case 'w134521110':
      return south < -0.8 || east < -0.65
    case 'w134521108':
      return east < -0.7 && south > 0.6
    case 'w1095395397':
      return east < -0.8 || south < -0.8
    case 'w148880401':
      // The short face over the Corpus Clock points just west of the main library range.
      return south < -0.6 || east < -0.85
    default:
      return false
  }
}
const street: Plate[] = [
  {
    file: 'sign',
    wall: eagle,
    width: 820,
    height: 547,
    gain: 1.42,
    draw(p) {
      const near = offset(eagle, signX, 0.29),
        far = offset(eagle, signX, 1.29)
      for (const edge of [
        [near, far],
        [far, near],
      ] as Wall[]) {
        p.patch(edge, 0, 1, 3.19, 4.55, [73, 51, 164, 60, 160, 188, 64, 181], 0.058)
        p.patch(edge, 0, 1, 4.61, 5.01, [72, 4, 166, 17, 166, 46, 69, 35], 0.049)
      }
    },
  },
  {
    file: 'posters',
    wall: gardenGate,
    source: 'tower',
    width: 500,
    height: 667,
    gain: 1.22,
    draw(p) {
      // Noticeboards tied to the street side of the iron railings.
      for (const [i, wall] of churchFence.entries()) {
        const n = i === 0 ? 2 : 3
        for (let j = 0; j < n; j++) {
          const x = j % 2 ? 262 : 95
          p.patch(
            wall,
            (j + 0.075) / n,
            (j + 0.94) / n,
            0.57,
            1.44,
            [x, 474, x + 167, 469, x + 167, 538, x, 531],
            0.074
          )
        }
      }
    },
  },
]

const aisle: Wall = [
  [62.4, 22.1],
  [43.24, 22.1],
]

function churchBuilding(k: Kit, stoneFaces: boolean) {
  const stone = aisleStone,
    grey = 'slate:#a4a3a4'
  // Aisles, clerestory, chancel and the shorter projecting north porch.
  function ridge(x: number, z: number, w: number, d: number, y: number, r: number, yaw = 0, recess = 0) {
    k.at(x, 0, z, yaw, () => {
      const pitch = Math.atan2(2 * r, w),
        span = Math.hypot(w / 2, r)
      k.box(0, y / 2 - 0.375, recess / 2, w, y + 0.75, d - recess, stone)
      if (recess)
        for (const s of [-1, 1])
          k.box(
            (s * (w - 0.12)) / 2,
            y / 2 - 0.375,
            (recess - d) / 2 + 0.005,
            0.12,
            y + 0.75,
            recess - 0.01,
            stone
          )
      for (const s of [-1, 1]) {
        const f = (d * s) / 2
        const facing = recess && stoneFaces ? porchStone : stone
        ashlarFace(k, [(-s * w) / 2, y, f], [(s * w) / 2, y, f], [0, y + r, f], facing)
        // Align the shared slate courses with the ridge on each slope.
        k.at((s * w) / 4, y + r / 2 + 0.035, 0, (s * Math.PI) / 2, () =>
          k.box(0, 0, 0, d + 0.34, 0.145, span + 0.27, grey, pitch)
        )
        for (const j of [-1, 1])
          k.box(
            (s * w) / 4,
            y + r / 2 + 0.126,
            j * (d / 2 + 0.12),
            span + 0.3,
            0.125,
            0.205,
            recess ? porchStone : 'matte:#464347',
            0,
            0,
            -s * pitch
          )
        k.box((s * w) / 2, y - 0.05, 0, 0.215, 0.15, d + 0.1, lead)
      }
      k.rod(0, y + r + 0.13, -d / 2 - 0.19, 0, y + r + 0.13, d / 2 + 0.19, 0.094, grey)
    })
  }
  // The 1 m survey at z 23–26 rises 6.5, 7.0, 7.5, 7.5 m along
  // the north aisle. Allow half a cell to the crest under the roll.
  ridge(53.03, 25.1, 5.84, 19.38, 6.23, 1.47, Math.PI / 2)
  ridge(56.8, 31.64, 7.16, 13.15, 9.38, 1.87, Math.PI / 2)
  ridge(53.03, 37.79, 5.59, 19.38, 6.25, 1.71, Math.PI / 2)
  ridge(65.13, 33.87, 7.01, 13.53, 6.13, 3.16)
  ridge(50.23, 20.29, 5.61, 4.03, 3.73, 2.45, 0, 1.36)
  for (const x of [48, 54.9, 59.65, 62.3]) {
    k.box(x, 2.385, 21.98, 0.43, 6.27, 0.81, stone)
    for (const y of [1, 4.5, 5.55]) k.box(x, y, 21.951, 0.521, 0.194, 0.88, chalk, -0.22)
  }
  for (let i = 0; i < 5; i++) k.box(51.63 + i * 2.33, 8.762, 28, 0.57, 0.833, 0.19, 'lattice:#c0bdd1')
  along(k, aisle, (w) => {
    for (const y of [0.31, 1.63, 6.23]) k.box(w / 2, y, 0.075, w, 0.18, 0.245, lintel)
  })
  churchOpenings(k, stoneFaces)
}

function churchBeds(k: Kit) {
  // Maintain the existing route to the gate with beds on either side.
  for (const quad of [
    [
      [36.42, 17.55],
      [46.2, 12.79],
      [44.38, 19.24],
      [37.92, 25.22],
    ],
    [
      [51.01, 12.8],
      [54.2, 8.25],
      [63.62, 21.89],
      [52.49, 21.91],
    ],
    [
      [37.99, 25.22],
      [42.68, 21.76],
      [42.91, 35.6],
      [39.14, 35.6],
    ],
  ] as Vec2[][]) {
    const [a, b, c, d] = quad.map(([x, z]): [number, number, number] => [x, -0.024, z])
    k.tri(a, b, c, 'grass:#679544')
    k.tri(a, c, d, 'grass:#709848')
  }
}

function railings(k: Kit) {
  const stone = 'stone:#bbac94'
  for (const edge of churchFence)
    along(k, edge, (w) => {
      k.box(w / 2, 0.127, 0, w, 0.655, 0.375, 'brick:#77614d')
      k.box(w / 2, 0.49, 0, w, 0.088, 0.406, stone)
      const n = Math.ceil(w / 0.134)
      for (let j = 0; j <= n; j++) {
        const x = (w * j) / n
        k.cyl(x, 1.021, 0, 0.014, 0.014, 1.09, lead, 6)
        k.cyl(x, 1.619, 0, 0.006, 0.052, 0.19, lead, 6)
        k.cyl(x, 1.512, 0, 0.041, 0.041, 0.049, lead, 6)
      }
      for (const y of [0.63, 1.431]) k.box(w / 2, y, 0, w, 0.036, 0.06, lead)
    })
  along(k, gardenGate, (w) => {
    for (const x of [0, w]) {
      k.cyl(x, 1.015, 0, 0.049, 0.056, 2.04, lead, 10)
      k.ball(x, 2.065, 0, 0.09, 0.135, 0.09, lead)
    }
    for (const r of [w / 2, w / 2 - 0.125]) {
      const point = (j: number): [number, number, number] => [
        w / 2 + r * Math.cos((j * Math.PI) / 26),
        2 + r * Math.sin((j * Math.PI) / 26),
        0,
      ]
      for (let j = 0; j < 26; j++) k.rod(...point(j), ...point(j + 1), 0.019, lead)
    }
  })
}

// The horizon needs the same porch datum and rooflines as the street.
// Only the street needs individual stones in front of the solid walls.
export function benetChurch(k: Kit, stoneFaces = false) {
  rigid(k, wallLevel(porch), () => churchBuilding(k, stoneFaces))
}

function churchyard(k: Kit) {
  benetChurch(k, true)
  rigid(k, wallLevel(gardenGate), () => railings(k))
  terrain(k, () => churchBeds(k))
  const edge: Wall = [churchFence[0][0], [65.54, 22.74]]
  along(k, edge, () => {
    for (let j = 0; j < 4; j++) {
      const x = 2.36 + j * 2.4
      k.at(x, k.ground(x, 0.305) + 0.04, 0.305, 0.094 * j - 0.1, () =>
        bicycle(k, ['#884235', '#232222', '#48515a', '#465046'][j], j === 0)
      )
    }
    for (let j = 0; j < 9; j++) {
      const x = 2.32 + j * 1.55
      k.ball(x, k.ground(x, -0.72) + 1.01, -0.72, 0.98, 1 + 0.25 * Math.sin(x), 0.82, 'grass:#55733b')
    }
    const y = k.ground(0.09, 0.035)
    k.cyl(0.09, y + 1.617, 0.035, 0.068, 0.078, 3.234, lead, 12)
    for (const [i, name] of [
      'Cambridge Corn Exchange',
      'Tourist Information Centre',
      'Market Square',
      'Cambridge Arts Theatre',
    ].entries()) {
      k.box(1.02, y + 3.04 - i * 0.218, 0.034, 1.87, 0.216, 0.067, lead)
      k.sign(1.012, y + 3.042 - i * 0.218, 0.073, 1.84, 0.208, name, '#202023', '#f0e7cc')
    }
  })
}

// Deployed blinds and gilded corner window, 23 May 2026:
// https://commons.wikimedia.org/wiki/File:1126171_II_1%2C_KING%27S_PARADE_Cambridge_20260523_0002.jpg
// https://cambridgechophouse.co.uk/pre-theatre-dinner
function chopAwning(k: Kit, start: number, end: number) {
  // Stripe the fabric itself so the colours continue across the underside.
  // The cloth has a shallow sag between the back roller and the leading rail.
  const count = 21
  const point = (i: number, t: number): [number, number, number] => [
    start + ((end - start) * i) / (count * 2),
    3.36 - 1.08 * t - 0.076 * Math.sin(t * Math.PI),
    0.32 + 1.82 * t,
  ]
  for (let i = 0; i < count * 2; i++) {
    const cloth = i % 2 ? '#dcd1bb' : '#f1eae0'
    for (let j = 0; j < 5; j++) {
      const a = point(i, j / 5),
        b = point(i + 1, j / 5),
        c = point(i, (j + 1) / 5),
        d = point(i + 1, (j + 1) / 5)
      k.tri(a, c, d, cloth)
      k.tri(a, d, b, cloth)
    }
  }
  k.rod(start, 3.36, 0.32, end, 3.36, 0.32, 0.053, '#e5d3b5')
  k.rod(start, 2.28, 2.14, end, 2.28, 2.14, 0.034, '#a99881')
  for (const x of [start + 0.065, end - 0.065]) {
    k.rod(x, 2.15, 0.285, x, 2.25, 2.14, 0.021, lead)
    k.rod(x, 2.25, 2.14, x, 2.28, 2.14, 0.034, lead)
    k.box(x, 2.15, 0.275, 0.082, 0.167, 0.088, lead)
  }
}

// The entrance returns behind the plinth on Bene't Street.
// https://commons.wikimedia.org/wiki/File:Cambridge_Chop_House_-_geograph.org.uk_-_7780995.jpg
function chopFront(k: Kit) {
  const oak = '#37251f',
    bead = '#684732'
  // Close the mitre where the glazed bays project past the brick corner.
  const [x, z] = offset(parade, length(...parade) + 0.107, 0.137)
  k.at(x, wallLevel(turn), z, (yawOf(...parade) + yawOf(...turn)) / 2, () => {
    k.box(0, 1.59, 0, 0.355, 2.45, 0.329, oak)
    k.box(0, 1.59, 0.172, 0.083, 2.45, 0.031, bead)
    k.box(0, 3.123, 0, 0.423, 0.636, 0.394, oak)
    k.box(0, 0.183, 0, 0.374, 0.366, 0.325, '#e3dace')
  })
  for (const edge of [parade, turn, chop]) {
    on(k, edge, (width) => {
      const side = edge === parade ? 'parade' : edge === turn ? 'corner' : 'benet'
      chopElevation(k, width, side)
      const w = edge === chop ? width * 0.56 : width
      const glass = edge === chop ? width * 0.275 : w
      const bays = edge === parade ? 8 : 3
      const edges =
        edge === turn
          ? cornerBars.map((u) => u * glass)
          : Array.from({ length: bays + 1 }, (_, i) => (i * glass) / bays)
      k.box(w / 2, 3.1, 0.143, w, 0.58, 0.291, oak)
      for (const y of [2.838, 3.35, 3.421])
        k.box(w / 2, y, 0.182, w + 0.034, 0.067, 0.334, y === 3.421 ? lead : oak)
      k.box(w / 2, 2.895, 0.303, w, 0.029, 0.05, bead)
      k.box(glass / 2, -0.06, 0.135, glass, 0.784, 0.273, '#e3dace')
      k.box(glass / 2, 0.35, 0.17, glass, 0.074, 0.313, oak)
      k.box(glass / 2, 0.397, 0.182, glass, 0.023, 0.271, bead)
      diningGlass(k, edges, side)
      for (let j = 0; j <= bays; j++) {
        const x = edges[j]
        const post = !j || j === bays || (edge === parade && j === 4)
        k.box(x, 1.59, 0.208, post ? 0.127 : 0.055, 2.48, 0.157, oak)
        k.box(x, 1.59, 0.29, 0.022, 2.48, 0.02, bead)
        for (const y of [0.47, 2.55, 2.636]) k.box(x, y, 0.239, post ? 0.162 : 0.088, 0.045, 0.151, bead)
        for (const s of [-1, 1]) {
          if ((j === 0 && s === -1) || (j === bays && s === 1)) continue
          k.rod(x, 2.56, 0.261, x + s * 0.079, 2.735, 0.261, 0.023, oak)
          k.rod(x + s * 0.079, 2.735, 0.261, x + s * 0.286, 2.826, 0.261, 0.023, oak)
        }
      }
      if (edge !== chop) {
        const n = edge === parade ? 2 : 1
        for (let j = 0; j < n; j++) chopAwning(k, (j * w) / n + 0.061, ((j + 1) * w) / n - 0.061)
        return
      }
      const entrance = (glass + w) / 2,
        door = width * 0.4395
      entranceGlass(k, width)
      k.box(w - 0.071, 3.148, 0.317, 0.183, 0.7, 0.123, oak)
      for (const x of [w - 0.121, w - 0.071, w - 0.021]) k.box(x, 3.125, 0.38, 0.023, 0.398, 0.022, bead)
      k.box(w - 0.071, 3.48, 0.312, 0.262, 0.106, 0.186, lead)
      k.sign(w / 2, 3.11, 0.299, w - 0.05, 0.412, 'CAMBRIDGE CHOP HOUSE', '#eee3cf', '#37251f', 0, {
        weight: 400,
        font: 'Georgia, serif',
        height: 1.02,
        tracking: 0.036,
        border: false,
        pixelsPerMetre: 320,
        raised: true,
      })
      k.box(entrance, 0.086, 0.281, w - glass, 0.172, 0.565, '#915640')
      k.box(entrance, 0.239, 0.173, w - glass, 0.136, 0.358, '#a5694e')
      for (const x of [width * 0.381, width * 0.498, w - 0.075]) {
        k.box(x, 1.57, 0.147, 0.103, 2.53, 0.137, oak)
        k.box(x, 1.57, 0.222, 0.048, 2.53, 0.023, bead)
      }
      for (const y of [0.573, 2.353]) k.box(door, y, 0.127, 1.38, 0.085, 0.065, oak)
      k.box(door, 0.447, 0.132, 0.329, 0.066, 0.046, brass)
      k.rod(door - 0.526, 1.084, 0.201, door - 0.526, 1.388, 0.201, 0.02, brass)
      for (const y of [1.084, 1.388]) k.rod(door - 0.526, y, 0.096, door - 0.526, y, 0.201, 0.019, brass)
    })
  }
}

// The two shopfronts replace the south wall. Load them with the shell so
// the recesses also have a back when the photographic layer is absent.
export function paintEagle(k: Kit) {
  const base = (wall: Wall) => (k.scope === 'building' ? 0 : wallFooting(...wall, wallLevel(wall), -0.16))
  along(k, gelato, (w) => gelatoFront(k, w, base(gelato)))
  // The panel below each hanging sign is visible from both approaches.
  along(k, eagle, (w) => {
    const x = signX
    k.box(x, 3.87, 0.79, 0.099, 1.472, 1.078, lead)
    k.box(x, 4.81, 0.79, 0.084, 0.427, 1.03, lead)
    for (const y of [3.153, 4.585, 5.066]) k.box(x, y, 0.79, 0.156, 0.046, 1.179, lead)
    k.rod(x, 5.123, 0.06, x, 5.123, 1.458, 0.035, lead)
    k.rod(x, 5.938, 0.06, x, 5.123, 1.183, 0.026, lead)
    for (let j = 0; j < 3; j++) {
      const a = (i: number): [number, number, number] => [
        x,
        5.3 + Math.cos(i * 0.524) * 0.133 + j * 0.19,
        0.27 + Math.sin(i * 0.524) * 0.133,
      ]
      for (let i = 0; i < 12; i++) k.rod(...a(i), ...a(i + 1), 0.013, lead, 6)
    }
    // Projecting architrave and two small brass lanterns over the pub doorway.
    const door = eagleFront(k, w, base(eagle))
    for (const y of [3.61, 3.786]) k.box(door, y, 0.178, 2.355, 0.145, 0.415, lintel)
    for (const s of [-1, 1]) {
      k.box(door + s * 0.886, 1.842, 0.113, 0.128, 3.574, 0.177, lintel)
      const u = door + 1.27 * s
      k.rod(u, 3.328, 0.09, u, 3.296, 0.487, 0.027, lead)
      k.cyl(u, 3.012, 0.476, 0.116, 0.074, 0.294, '!#ffdc93', 6)
      k.cyl(u, 3.236, 0.476, 0.027, 0.179, 0.154, lead, 6)
      k.cyl(u, 2.823, 0.476, 0.119, 0.017, 0.099, lead, 6)
    }
    for (const u of [w * 0.756, w * 0.962]) k.box(u, 1.602, 0.104, 0.069, 3.104, 0.141, lead)
    k.box(w * 0.858, 3.15, 0.111, w * 0.223, 0.129, 0.147, lead)
  })
}

function decoration(k: Kit) {
  churchyard(k)
  on(k, nine, (w) => benetNine(k, w))
  on(k, gifts, (w) => benetGifts(k, w))
  on(k, bankFront, (w) => benetBank(k, w, 'front'))
  on(k, bank, (w) => benetBank(k, w, 'side'))
  on(k, taylor, (w) => {
    const h = 13.22
    k.box(w / 2, -0.13, 0.067, w, 1.55, 0.183, lintel)
    k.box(w / 2, h - 0.033, 0.049, w + 0.023, 0.138, 0.27, chalk)
    k.cyl(0.051, h * 0.5, 0.13, 0.046, 0.057, h, lead, 8)
    for (let i = 1; i < h; i += 2.66) k.cyl(0.051, i, 0.13, 0.065, 0.065, 0.062, lead, 8)
    taylorLibrary(k, w, 'trumpington')
  })
  chopFront(k)
  on(k, crafts, (w) => benetCrafts(k, w))
  on(k, meat, (w) => benetMeat(k, w))
  on(k, library, (w) => taylorLibrary(k, w, 'library'))
  on(k, inner, (w) => taylorLibrary(k, w, 'inner'))
  on(k, friar, (w) => friarGable(k, w))
  on(k, lane, (w) => friarLane(k, w))
  on(k, smokeworks, (w) => {
    // Close the sides of the shopfront over the generic ground-floor sill.
    // Black jambs frame the single-width opening and low stone step.
    for (const x of [0.62, 1.49]) k.box(x, 1.82, 0.288, 0.11, 3.49, 0.056, lead)
    k.box(1.055, 0.13, 0.293, 0.76, 0.1, 0.063, lintel)
    for (const x of [0.29, 0.5]) k.box(w * x, 2.23, 0.282, 0.084, 2.73, 0.058, lead)
    k.box(w * 0.395, 0.86, 0.282, w * 0.21 + 0.084, 0.081, 0.076, lead)
    smokeEntrance(k, w)
  })
  on(k, bath, (w) => bathHouse(k, w))
  on(k, eagle, (w) => k.box(w / 2, 3.96, 0.09, w, 0.065, 0.231, lead))
}
// Gold lettering applied directly to the glass. Leave the gaps between
// the letters transparent so the dining room moves behind them.
function CornerWindow() {
  const map = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 480
    const c = canvas.getContext('2d')!
    c.textAlign = 'center'
    c.fillStyle = '#efd290'
    c.shadowColor = '#291807'
    c.shadowBlur = 5
    c.shadowOffsetY = 3
    for (const [word, size, baseline] of [
      ['THE', 38, 60],
      ['CAMBRIDGE', 74, 144],
      ['CHOP', 119, 272],
      ['HOUSE', 116, 389],
    ] as const) {
      c.font = size + 'px Georgia,serif'
      c.fillText(word, 256, baseline, 484)
    }
    c.fillRect(48, 429, 416, 4)
    c.fillRect(77, 439, 358, 2)
    const texture = new T.CanvasTexture(canvas)
    texture.colorSpace = T.SRGBColorSpace
    texture.anisotropy = 4
    return texture
  }, [])
  useEffect(() => () => map.dispose(), [map])
  const [x, z] = offset(turn, (length(...turn) * (cornerBars[1] + cornerBars[2])) / 2, 0.257)
  return (
    <mesh position={[x, wallLevel(turn) + 1.515, z]} rotation-y={yawOf(...turn)}>
      <planeGeometry args={[2.015, 1.31]} />
      <meshStandardMaterial
        map={map}
        side={T.DoubleSide}
        transparent
        depthWrite={false}
        roughness={0.4}
        emissiveMap={map}
        emissive="#74562a"
      />
    </mesh>
  )
}

function Elevation({ plate }: { plate: Plate }) {
  const geometry = useMemo(() => {
    const p = new Panels(plate.width, plate.height)
    p.level = wallLevel(plate.wall)
    plate.draw(p)
    return p.geometry()
  }, [plate])
  const material = useMemo(() => {
    const map = photos.get('/benet/' + (plate.source ?? plate.file) + '.jpg')
    const mat = new T.MeshStandardMaterial({ map })
    mat.roughness = 0.81
    mat.color.setScalar(plate.gain)
    return mat
  }, [plate])
  const ref = usePrepareShader()
  useProjectionCleanup(geometry, material)
  return <mesh ref={ref} geometry={geometry} material={material} receiveShadow />
}
export function BenetStreet() {
  useLayoutEffect(photos.mount, [])
  return (
    <>
      {/* The district centre updates in steps. Keep the tower until this
          group hands it to the horizon, even at the street clip boundary. */}
      <Model landmark paint={decoration} />
      <CornerWindow />
      {street.map((plate) => (
        <Elevation key={plate.file} plate={plate} />
      ))}
    </>
  )
}
