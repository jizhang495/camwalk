import { rng } from '../../art/pixel'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { sheet } from './homeFinish'
import { balustrade } from './homeModern'
import { sheet as facet, type P3 } from './placeParts'

// Cavendish, Harrison Drive. Opposing views in Geograph 5539884 and 6136870.
// The street plan supplies the walls, openings and intersecting roof slopes.
const stone = 'honedStone:#e1c698'
const timber = 'enamel:#302b28'
const white = 'enamel:#f2f0e9'
const steel = 'metal:#a5abaa'
const hardBrick = 'mixedStock:#d3967b:#99725e:0.93'
const levels = [0.12, 3.5, 6 + 2 / 3, 9 + 5 / 6]

/** Sloping beam in the elevation plane. */
function bar(
  k: Kit,
  a: number,
  b: number,
  x: number,
  y: number,
  z: number,
  h: number,
  d: number,
  paint: string
) {
  const span = Math.hypot(x - a, y - b)
  k.box((a + x) / 2, (b + y) / 2, z, span, h, d, paint, 0, 0, Math.atan2(y - b, x - a))
}

/** The outside flight descends to the right. Open risers leave the brickwork visible. */
function flight(k: Kit, y: number, top: number, z: number) {
  const steps = 9
  const pitch = (8.4 - 6) / steps
  const rise = (top - y) / steps
  for (let i = 0; i < steps; i++) {
    const x = 6 + (i + 0.5) * pitch
    k.box(x, y + rise * (i + 0.5) - 0.025, z, pitch + 0.018, 0.05, 0.83, 'metal:#676f70')
  }
  for (const edge of [z - 0.41, z + 0.41]) {
    bar(k, 6, y - 0.07, 8.4, top - 0.07, edge, 0.15, 0.045, steel)
    bar(k, 6, y + 1, 8.4, top + 1, edge, 0.05, 0.04, steel)
    for (let i = 0; i <= steps; i++) k.box(6 + pitch * i, y + rise * i + 0.5, edge, 0.025, 1, 0.025, steel)
  }
}

/** Private fire escape w148114041 against the north gable, independent of the public pavement. */
function fireEscape(k: Kit) {
  const landing = (l: number, r: number, y: number, right: boolean) => {
    k.box((l + r) / 2, y - 0.085, 1, r - l, 0.17, 1.84, steel)
    balustrade(k, l, r, y, 1.9, '#858c8b', 1)
    const side = right ? Math.PI / 2 : -Math.PI / 2
    k.at(right ? r : l, y, 1, side, () => balustrade(k, -0.9, 0.9, 0, 0, '#858c8b', 1))
  }
  for (let i = 1; i < levels.length; i++) {
    const low = levels[i - 1]
    const y = levels[i]
    const half = (low + y) / 2
    landing(4.33, 6, y, false)
    landing(8.4, 9.57, half, true)
    flight(k, low, half, 0.55)
    flight(k, y, half, 1.45)
    // Round bulkheads beside each door.
    k.cyl(5.85, y + 1.92, 0.075, 0.15, 0.15, 0.11, timber, 8, Math.PI / 2)
    k.cyl(5.85, y + 1.92, 0.14, 0.12, 0.12, 0.05, white, 8, Math.PI / 2)
  }
  k.at(6, levels[3], 1, Math.PI / 2, () => balustrade(k, 0, 0.9, 0, 0, '#858c8b', 1))
  for (const x of [4.33, 5.94, 8.46, 9.5]) {
    const y = x < 6 ? levels[3] : (levels[2] + levels[3]) / 2
    for (const z of [0.15, 1.84]) k.box(x, (y - 0.35) / 2, z, 0.085, y + 0.35, 0.085, steel)
  }
}

/** Return the Bath dressings down the jambs. The street plan cuts the actual openings. */
function dress(k: Kit, x: number, floor: number, width: number, height: number) {
  const head = (floor ? levels[floor] : 0) + 2.84
  const y = head - height / 2
  for (const s of [-1, 1]) {
    const edge = x + (s * width) / 2
    k.box(edge + s * 0.055, y, 0.006, 0.13, height + 0.04, 0.125, stone)
    const stile = edge - s * 0.035
    sheet(k, stile - 0.028, stile + 0.028, head - height, head, -0.012, timber)
  }
  sheet(k, x - width / 2, x + width / 2, head - 0.45, head - 0.354, -0.005, timber)
  if (width > 1.2) k.box(x, y, 0.003, 0.105, height, 0.13, stone)
}

/** Dark fired upper wall with runs of paler replacement bricks, clear of the three lights and louvre. */
function gableBrick(k: Kit) {
  const fired = 'mixedStock:#aa735e:#836250:1'
  const patch = 'mixedStock:#ffdeb5:#bca88e:0.92'
  const z = 0.032
  const gaps = [
    [0, 2.58],
    [3.65, 4.39],
    [5.73, 6.47],
    [7.54, 10.12],
  ]
  for (const [l, r] of gaps) sheet(k, Math.max(1.11, l), Math.min(9.01, r), 9.85, 12.86, z, fired)
  sheet(k, 0, 1.11, 9.85, 11.72, z, fired)
  sheet(k, 9.01, 10.12, 9.85, 11.72, z, fired)
  for (const [l, r] of [
    [2.58, 3.65],
    [6.47, 7.54],
  ])
    sheet(k, l, r, 9.85, 10.8, z, fired)
  // The triangles share wall-space UVs so the courses stay horizontal to the apex.
  k.tri([0, 11.72, z], [1.11, 11.72, z], [1.11, 12.86, z], fired)
  k.tri([9.01, 11.72, z], [10.12, 11.72, z], [9.01, 12.86, z], fired)
  k.tri([1.11, 12.86, z], [4.63, 12.86, z], [4.63, 16.48, z], fired)
  k.tri([5.49, 12.86, z], [9.01, 12.86, z], [5.49, 16.48, z], fired)
  sheet(k, 4.63, 5.49, 12.86, 13.63, z, fired)
  sheet(k, 4.63, 5.49, 15.37, 16.48, z, fired)
  k.tri([4.63, 16.48, z], [5.49, 16.48, z], [5.06, 16.92, z], fired)
  // The stock bond has 13 courses per metre and a 1/3 m stretcher/header pair.
  const random = rng(148113994)
  for (let row = 129; row < 216; row++) {
    const y = row / 13
    for (let i = 0; i < 3; i++) {
      const cell = i * 10 + Math.floor(random(9))
      const x = (cell + (row % 2) / 2) / 3
      const r = x + ((row + i) % 3 === 0 ? 0.54 : 0.21)
      if (x < y - 11.58 || r > 21.7 - y || r > 10.08) continue
      if (y < 12.86 && !gaps.some(([l, end]) => x >= l && r <= end)) continue
      if (x < 5.61 && r > 4.51 && y > 13.4 && y < 15.55) continue
      sheet(k, x, r, y, y + 0.072, 0.047, patch)
    }
  }
}

function stairGable(k: Kit) {
  gableBrick(k)
  for (let floor = 0; floor < 4; floor++) {
    const offset = floor === 3 ? 1.945 : 3.165
    for (const s of [-1, 1]) dress(k, 5.06 + s * offset, floor, 0.82, 1.84)
    if (floor) {
      dress(k, 5.06, floor, 1.08, 2.76)
      k.box(5.06, levels[floor] - 0.116, 0.06, 10.12, 0.08, 0.12, timber)
    }
  }
  sheet(k, 4.63, 5.49, 13.63, 15.37, 0.015, '#211c19')
  for (const y of [13.63, 15.37]) k.box(5.06, y, 0.04, 1.14, 0.14, 0.15, stone)
  for (let i = 1; i < 13; i++) sheet(k, 4.64, 5.48, 13.61 + i * 0.13, 13.65 + i * 0.13, 0.037, '#453933')
  fireEscape(k)
}

/** Single tall light with a shallow tiled roof next to the chimney. */
function shedDormer(k: Kit) {
  facet(
    k,
    [
      [-0.69, 1.54, 0.48],
      [0.69, 1.54, 0.48],
      [0.69, 2.09, -2.05],
      [-0.69, 2.09, -2.05],
    ],
    'agedClay:#ac8f81'
  )
  for (const x of [-0.56, 0.56]) {
    const side: P3[] = [
      [x, -1.47, 0.32],
      [x, -1.47, -2.05],
      [x, 2.09, -2.05],
      [x, 1.57, 0.32],
    ]
    facet(k, x > 0 ? side : side.reverse(), timber)
    k.box(x, 0, 0.23, 0.14, 3.02, 0.26, stone)
  }
  k.box(0, 1.48, 0.32, 1.34, 0.19, 0.27, timber)
  k.box(0, -1.44, 0.2, 1.3, 0.16, 0.48, stone)
  k.box(0, 0, 0.21, 1, 2.78, 0.16, white)
  sheet(k, -0.42, 0.42, -1.27, 0.71, 0.313, 'glass:#445467')
  sheet(k, -0.42, 0.42, 0.78, 1.25, 0.313, 'glass:#63788c')
}

/** Dark half timbering over a bank of white casements. Origin is at the wall under the eave. */
function dormer(k: Kit, slope: number) {
  const tile = 'agedClay:#cda69c'
  const side = 1.72
  const head = 0.53
  const top = 2.67
  const back = -head / slope
  const ridge = -top / slope
  const a: P3 = [0, top, 0.42]
  const b: P3 = [0, top, ridge]
  for (const sign of [-1, 1]) {
    const x = side * sign
    const roof: P3[] = [[x, head, 0.42], [x, head, back], b, a]
    facet(k, sign > 0 ? roof : roof.reverse(), tile)
    const cheek: P3[] = [
      [x, -1.42, 0.32],
      [x, -1.42, back],
      [x, head, back],
      [x, head, 0.32],
    ]
    facet(k, sign > 0 ? cheek : cheek.reverse(), timber)
    bar(k, 0, top, x, head, 0.43, 0.16, 0.18, white)
  }
  k.tri([-side, head, 0.32], [side, head, 0.32], [0, top, 0.32], 'render:#eee9de')
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.42
    const h = (top - head) * (1 - Math.abs(x) / side)
    k.box(x, head + h / 2, 0.355, 0.108, h, 0.09, timber)
  }
  k.box(0, head, 0.34, 3.52, 0.14, 0.13, timber)
  k.box(0, -1.35, 0.2, 3.52, 0.15, 0.48, stone)
  for (const sign of [-1, 1]) {
    const mid = sign * 0.86
    k.box(mid, -0.4, 0.24, 1.65, 1.76, 0.16, white)
    for (let i = -1; i <= 1; i++) {
      const x = mid + 0.52 * i
      const glass = i === sign ? 'glass:#627381' : 'glass:#425061'
      sheet(k, x - 0.22, x + 0.22, -1.18, -0.12, 0.337, glass)
      sheet(k, x - 0.22, x + 0.22, -0.05, 0.38, 0.337, glass)
    }
  }
  for (const x of [-1.68, 0, 1.68]) k.box(x, -0.4, 0.345, 0.105, 1.85, 0.11, timber)
}

function stack(k: Kit, x: number, z: number, low: number, top: number) {
  const h = top - low - 0.4
  k.box(x, low + h / 2, z, 1.34, h, 0.86, hardBrick)
  for (const dx of [-0.51, 0, 0.51]) k.box(x + dx, low + h / 2, z + 0.45, 0.19, h, 0.08, hardBrick)
  k.box(x, top - 0.45, z, 1.47, 0.17, 0.97, hardBrick)
  k.box(x, top - 0.27, z, 1.56, 0.19, 1.04, stone)
  for (const dx of [-0.48, -0.16, 0.16, 0.48]) k.cyl(x + dx, top - 0.1, z, 0.106, 0.125, 0.2, '#72564a', 6)
}

/** Smb1001, Ibberson Building, 20 April 2022. Stop at the first two
 * dormers on the lawn. The adjoining party wall is back on edge 2. */
function lawnEnd(k: Kit, p: Vec2[]) {
  const iron = 'metal:#433733'
  const strings = (width: number) => {
    for (const y of [3.42, 6.58, 9.75]) k.box(width / 2, y, 0.055, width, 0.065, 0.12, iron)
  }
  k.at(p[4][0], 0, p[4][1], yawOf(p[4], p[5]), () => {
    // A broad flush stack straddles the existing 16.8 m ridge.
    const fired = 'mixedStock:#b07b69:#836456:1'
    k.box(5.66, 16.91, -0.34, 2.03, 1.86, 0.88, fired)
    k.box(5.66, 17.74, -0.34, 2.16, 0.16, 0.97, hardBrick)
    k.box(5.66, 17.91, -0.34, 2.26, 0.18, 1.04, stone)
    for (let i = 0; i < 6; i++) k.cyl(4.81 + i * 0.34, 18.09, -0.34, 0.11, 0.13, 0.18, iron, 6)
    bar(k, 6.68, 16.13, 11.39, 13.05, 0.114, 0.12, 0.14, stone)
    strings(11.32)
    dress(k, 6.02, 3, 0.82, 1.84)
    dress(k, 9.795, 0, 0.82, 1.84)
    // Round wall plates in two staggered lines, with the lower lights clear.
    for (const [x, y] of [
      [6.8, 12.44],
      [6.96, 9.41],
      [9.54, 11.84],
      [9.68, 9.15],
      [9.83, 6.23],
      [10.59, 2.04],
      [7.9, 1.27],
    ]) {
      k.cyl(x, y, 0.047, 0.175, 0.175, 0.095, iron, 10, Math.PI / 2)
      k.cyl(x, y, 0.106, 0.132, 0.132, 0.04, 'metal:#a8aaa8', 10, Math.PI / 2)
    }
  })
  k.at(p[5][0], 0, p[5][1], yawOf(p[5], p[6]), () => {
    const bay = Math.hypot(p[6][0] - p[5][0], p[6][1] - p[5][1]) / 11
    const width = 3 * bay
    strings(width)
    for (const x of [0.425, 1.1375, 1.7125, 2.5]) {
      for (let f = x === 2.5 ? 1 : 0; f < 3; f++) dress(k, x * bay, f, 1.39, 1.93)
    }
    // The attic casements sit over a stepped cornice below the roof edge.
    k.box(width / 2, 10.63, 0.061, width, 0.29, 0.15, hardBrick)
    k.box(width / 2, 10.81, 0.097, width, 0.12, 0.25, stone)
    k.box(width / 2, 10.91, 0.13, width, 0.088, 0.32, iron)
    for (const x of [2.55, 6.89]) k.at(x, 12.42, 0, 0, () => dormer(k, 3.7 / 5.66))
    for (const x of [4.72, 9.06]) k.at(x, 0, -1.15, Math.PI / 2, () => stack(k, 0, 0, 13.05, 16.8))
  })
}

export function cavendishRear(k: Kit, p: Vec2[]) {
  lawnEnd(k, p)
  // The last 6.6 m of edge 10 are visible above and beside the lower neighbour.
  k.at(p[10][0], 0, p[10][1], yawOf(p[10], p[11]), () => {
    k.at(25.58, 11.89, 0, 0, () => shedDormer(k))
    stack(k, 23.34, -0.1, 9.73, 18.18)
    k.box(24.42, 5.86, 0.14, 0.13, 12.2, 0.13, 'metal:#413735')
    for (let f = 0; f < 3; f++) {
      for (const x of [22.29, 26.21]) dress(k, x, f, 1.39, 1.93)
      k.box(24.15, levels[f + 1] - 0.116, 0.06, 6.6, 0.08, 0.12, timber)
    }
  })
  k.at(p[11][0], 0, p[11][1], yawOf(p[11], p[12]), () => stairGable(k))
  k.at(p[12][0], 0, p[12][1], yawOf(p[12], p[13]), () => {
    for (let f = 0; f < 3; f++) {
      for (const x of [1.05, 5.7, 10.77]) dress(k, x, f, 0.82, 1.84)
      for (const x of [3.135, 8.27, 13.55]) dress(k, x, f, 1.39, 1.93)
      k.box(7.445, levels[f + 1] - 0.116, 0.06, 14.89, 0.08, 0.12, timber)
    }
    k.at(3.08, 11.85, 0, 0, () => shedDormer(k))
    k.box(4.46, 9.65, 0.08, 1.17, 0.24, 0.32, hardBrick)
    stack(k, 4.46, -0.13, 9.73, 18.18)
    stack(k, 13.2, -4.39, 15.3, 18.41)
    for (const x of [7.5, 12.03]) k.at(x, 11.85, 0, 0, () => dormer(k, 5.2 / 5.075))
    for (const x of [1.94, 9.61]) k.box(x, 5.71, 0.13, 0.11, 12.02, 0.11, 'metal:#413735')
  })
  // Rear of the lawn range. Leave the later link between the two dormers clear.
  k.at(p[5][0], 0, p[5][1], yawOf(p[5], p[6]), () => {
    stack(k, 2.11, -7.8, 13.8, 17.33)
    stack(k, 7.05, -8.58, 13.8, 17.33)
    stack(k, 20.93, -5.85, 15.6, 17.91)
    for (const x of [3.04, 18.62]) k.at(x, 13.1, -11.32, Math.PI, () => dormer(k, 3.7 / 5.66))
  })
}
