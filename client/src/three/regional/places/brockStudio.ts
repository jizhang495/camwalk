import type { Vec2 } from '../../../geo'
import { foldedPane } from '../../blocks/collegeGlazing'
import { terrain, type Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { coat, type Coat } from '../homeFinish'
import { bar, casement, paintWall, type Hole } from '../homeFronts'
import { backWindow } from '../homeVilla'
import type { Place } from '../placePainters'
import { garageDoor, glazed, gravelUV, houseDoor, pave, pitched, sheet, shrub, stack } from '../placeParts'
import { thicket } from '../ruralParts'
import { wheeledBin } from '../yardParts'
import { at, bay, bays, bins, origin, screen, yaw } from './plans/brockStudio'

// 35 Madingley Road and the Brock brothers' studio, list entry 1331872.
// https://historicengland.org.uk/listing/the-list/list-entry/1331872
// North front and east flank photographed by Smb1001, 16 October 2021.
// https://commons.wikimedia.org/wiki/File:35_Madingley_Road,_Cambridge.jpg
// https://commons.wikimedia.org/wiki/File:Studio_to_rear_of_35_Madingley_Road,_Cambridge.jpg
// The EA 1 m survey (TL4055, December 2019) separates the low garage
// from the three-storey house. Depths and hidden faces are estimates.
const peach = coat('painted:#d18e66')
const buff = coat('gault:#cfa472:#dcc4ab:0.52')
const tile = coat('tile:#9b5942')
const slate = coat('slate:#60636a').tint
const clay = coat('agedClay:#934e39').tint
const trim = '#dedbd0'
const stone = 'stone:#dfd2ba'
const iron = 'metal:#37383a'
const green = 'wood:#28534d'
const eaves = 8.91

// A sash can have two broad side lights, a full grid or just a meeting rail.
type Sash = [x: number, low: number, w: number, h: number, cols: number, rows: number, curtain?: boolean]
function windows(k: Kit, w: number, top: number, finish: Coat, lights: Sash[], garden = false) {
  const deep = 0.127
  const holes = lights.map(
    ([x, low, w, h]): Hole => ({
      kind: 'window',
      x,
      low,
      top: low + h,
      w,
      lights: 1,
      deep,
    })
  )
  paintWall(k, {
    w,
    base: -0.7,
    tops: [
      [0, top],
      [w, top],
    ],
    holes,
    paint: () => finish,
    sills: 'street',
  })
  for (const [x, low, wide, h, cols, rows, curtain] of lights) {
    k.box(x, low - 0.043, -0.016, wide + 0.13, 0.086, 0.23, stone)
    // The garden sashes retain their recesses, stone sills and pane
    // divisions. Only the north and east frames need projecting bars.
    if (garden) {
      backWindow(k, { x, low, top: low + h, w: wide, lights: cols, deep }, trim, true, 35)
      for (const t of [0.25, 0.75]) panel(k, x, low + h * t, -deep + 0.015, wide - 0.09, 0.023, trim)
      continue
    }
    const y = low + h / 2
    casement(k, x, low, wide, h, -deep, 1, 'plain', trim, 35)
    if (curtain) foldedPane(k, x - wide / 2 + 0.05, low + h * 0.27, -deep + 0.01, wide - 0.1, h * 0.46)
    for (let i = 1; i < cols; i++)
      bar(k, x + (i / cols - 0.5) * wide, y, -0.088, rows === 2 ? 0.069 : 0.023, h - 0.08, 0.04, trim)
    for (let i = 1; i < rows; i++)
      bar(k, x, low + (h * i) / rows, -0.072, wide - 0.09, 2 * i === rows ? 0.052 : 0.022, 0.05, trim)
  }
}

function projectingBay(k: Kit, centre: number) {
  const corners = bay(centre)
  for (let i = 1; i < corners.length; i++) {
    const [x, z] = corners[i - 1],
      [u, v] = corners[i]
    const w = Math.hypot(u - x, v - z)
    const opening = i === 2 ? 1.09 : 0.91
    k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
      windows(k, w, 6.31, peach, [
        [w / 2, 1.05, opening, 1.92, 3, 4, true],
        [w / 2, 4.02, opening, 1.62, 3, 4],
      ])
      k.box(w / 2, 0.15, 0.01, w, 0.225, 0.036, '#342e29')
      for (const y of [1, 3.97]) k.box(w / 2, y, 0.04, w + 0.07, 0.108, 0.13, trim)
      k.box(w / 2, 6.02, 0.031, w + 0.05, 0.065, 0.123, stone)
      k.box(w / 2, 6.15, 0.04, w + 0.08, 0.155, 0.148, trim)
      k.box(w / 2, 6.27, 0.087, w + 0.15, 0.079, 0.23, 'metal:#796f60')
    })
  }
  sheet(
    k,
    corners.map(([x, z]) => [x, 6.31, z]),
    'felt:#736e66'
  )
}

// Six raised panels, fluted pilasters and a pediment below the twenty-pane sash.
function entrance(k: Kit) {
  k.at(9.54, 0, 0, 0, () => {
    k.box(0, 0.095, 0.21, 2.07, 0.28, 0.51, stone)
    k.box(0, 0.258, 0.15, 1.56, 0.08, 0.42, stone)
    k.box(0, 1.57, 0.027, 1.15, 2.57, 0.069, green)
    for (const side of [-1, 1]) {
      for (const [y, h] of [
        [0.92, 0.93],
        [1.91, 0.84],
        [2.58, 0.33],
      ]) {
        k.box(side * 0.244, y, 0.071, 0.377, h, 0.043, '#426860')
        k.box(side * 0.244, y, 0.098, 0.308, h - 0.082, 0.026, green)
      }
      const x = side * 0.78
      k.box(x, 1.52, 0.085, 0.39, 2.72, 0.23, trim)
      for (let i = -2; i <= 2; i++) panel(k, x + i * 0.061, 1.47, 0.204, 0.022, 2.23, '#aca898')
      for (const y of [0.23, 2.66, 2.75]) k.box(x, y, 0.12, 0.456, 0.084, 0.256, trim)
      k.box(x, 2.82, 0.15, 0.508, 0.085, 0.29, trim)
    }
    k.box(0, 3.063, 0.1, 2.05, 0.415, 0.23, trim)
    for (let i = -2; i <= 2; i++) k.box(i * 0.46, 3.071, 0.217, 0.088, 0.3, 0.071, '#c6c2b5')
    k.box(0, 3.304, 0.133, 2.17, 0.12, 0.32, trim)
    sheet(
      k,
      [
        [-1.09, 3.36, 0.195],
        [1.09, 3.36, 0.195],
        [0, 3.79, 0.195],
      ],
      '#d8d5c8'
    )
    for (const s of [-1, 1]) {
      const slope = -s * Math.atan2(0.43, 1.09)
      k.box(s * 0.545, 3.565, 0.157, 1.21, 0.123, 0.3, trim, 0, 0, slope)
      k.box(s * 0.545, 3.642, 0.16, 1.24, 0.036, 0.326, 'metal:#696658', 0, 0, slope)
    }
    k.box(0.455, 1.78, 0.11, 0.064, 0.134, 0.08, iron)
    k.cyl(0, 2.196, 0.133, 0.08, 0.08, 0.047, iron, 12, Math.PI / 2)
  })
}

function front(k: Kit) {
  windows(k, 15.8, eaves, peach, [
    [2.34, 1.14, 1.84, 1.82, 3, 2, true],
    [2.34, 4.02, 1.84, 1.61, 3, 2],
    [2.34, 6.91, 1.69, 1.35, 3, 2],
    [6.42, 6.96, 0.94, 1.34, 1, 2],
    [9.54, 3.94, 1.4, 1.6, 5, 4],
    [9.54, 6.92, 0.76, 1.36, 1, 2],
    [12.69, 6.96, 1.14, 1.34, 1, 2],
  ])
  for (const x of bays) projectingBay(k, x)
  k.box(7.9, 0.121, 0, 15.8, 0.204, 0.035, '#342e29')
  for (const x of [8.52, 10.51]) k.box(x, 7.32, 0.027, 0.132, 3.08, 0.076, peach.tint)
  k.box(9.52, 5.94, 0.027, 2.21, 0.27, 0.075, peach.tint)
  for (const y of [2.97, 5.64]) {
    k.box(2.34, y + 0.134, 0.019, 2.18, 0.261, 0.081, stone)
    k.box(2.34, y + 0.145, 0.077, 0.24, 0.332, 0.073, stone)
  }
  for (const y of [1.29, 4.17, 7.06]) {
    k.box(2.34, y, 0.102, 1.9, 0.024, 0.033, iron)
    for (const x of [1.52, 3.16]) k.box(x, y, 0.051, 0.026, 0.04, 0.14, iron)
  }
  for (const y of [3.39, 5.89]) k.box(0.32, y, 0.036, 0.362, 0.362, 0.064, iron, 0, 0, Math.PI / 4)
  for (const x of [4.22, 15.01]) {
    k.cyl(x, 4.41, 0.063, 0.056, 0.056, 8.82, iron, 8)
    k.box(x, 6.03, 0.076, 0.196, 0.166, 0.15, iron)
  }
  entrance(k)
}

// The long wall facing the gravel side path. The rear addition has a
// different window spacing and the small service lights by the junction.
function side(k: Kit) {
  const lights: Sash[] = []
  for (const low of [0.89, 3.78, 6.72]) {
    for (const x of [1.06, 6.38]) lights.push([x, low, 0.98, low > 6 ? 1.45 : 1.72, 2, 2])
    lights.push([3.02, low + 0.43, 0.39, 0.84, 1, 2])
  }
  windows(k, 9.15, eaves, buff, lights)
  houseDoor(k, 4.44, 0.18, 'wood:#425749', trim, false)
  for (const x of [1.85, 3.92, 8.28]) {
    k.cyl(x, 4.39, 0.081, 0.048, 0.048, 8.9, iron, 8)
    k.cyl(x, 3.45, 0.089, 0.118, 0.055, 0.19, iron, 8)
    for (const y of [1.04, 3.54, 6.26]) k.box(x, y, 0.081, 0.13, 0.055, 0.13, iron)
  }
  // The projecting ironwork high on the east wall.
  k.box(1.66, 7.99, 0.39, 0.076, 0.083, 0.84, iron)
  k.rod(1.66, 7.29, 0.012, 1.66, 7.99, 0.74, 0.023, iron)
}

function house(k: Kit) {
  front(k)
  k.at(0, 0, -9.15, -Math.PI / 2, () => side(k))
  k.at(15.8, 0, 0, Math.PI / 2, () => {
    windows(
      k,
      8.15,
      eaves,
      buff,
      [
        [2.5, 3.85, 1.04, 1.62, 3, 4],
        [5.99, 3.85, 1.04, 1.62, 3, 4],
        [2.5, 6.86, 1.04, 1.35, 3, 4],
        [5.99, 6.86, 1.04, 1.35, 3, 4],
      ],
      true
    )
  })
  // Step the rear wall to the outline. The number and width of the
  // openings on these two stretches follow the listing by analogy.
  k.at(15.8, 0, -8.15, Math.PI, () => {
    const lights: Sash[] = []
    for (const y of [0.9, 3.87, 6.83])
      for (const x of [1.25, 3.22]) lights.push([x, y, 1, y > 6 ? 1.34 : 1.63, 3, 4])
    windows(k, 4.5, eaves, buff, lights, true)
  })
  k.at(11.3, 0, -8.15, Math.PI / 2, () => windows(k, 1, eaves, buff, []))
  k.at(11.3, 0, -9.15, Math.PI, () => {
    const lights: Sash[] = []
    for (const y of [0.9, 3.87, 6.83])
      for (const x of [1.42, 3.8, 7.22, 9.48])
        if (x < 5 || y > 6) lights.push([x, y, 1.06, y > 6 ? 1.38 : 1.61, 3, 4])
    windows(k, 11.3, eaves, buff, lights, true)
  })
  k.at(7.9, 0, -4.075, 0, () =>
    pitched(k, {
      w: 7.9,
      d: 4.075,
      eaves,
      ridge: 10.18,
      finish: slate,
      wall: buff.tint,
      hips: [3.4, 3.4],
      over: 0.17,
      trim: '#544c41',
    })
  )
  // Return the roof over the slightly deeper eastern wing.
  sheet(
    k,
    [
      [0, eaves, -9.18],
      [0, eaves, -7.95],
      [11.31, eaves, -7.95],
      [11.31, eaves, -9.18],
    ],
    slate
  )
  stack(k, 5.24, -2.14, 9.25, 10.96, buff.tint, 2)
  k.box(18.235, 1.11, -2.4, 4.87, 3.12, 4.8, peach.tint)
  k.box(18.235, 2.69, -2.4, 4.93, 0.11, 4.92, 'felt:#514c43')
  garageDoor(k, 18.15, 0.04, 3.78, green)
}

function studio(k: Kit) {
  // Long tiled upper storey and the small link tower at the garden end.
  k.box(1.16, 1.22, -17.88, 7.46, 3.74, 13.58, buff.tint)
  k.box(1.16, 4.16, -17.88, 7.46, 2.14, 13.58, tile.tint)
  k.at(1.16, 0, -17.88, Math.PI / 2, () =>
    pitched(k, {
      w: 6.79,
      d: 3.73,
      eaves: 5.23,
      ridge: 7.98,
      finish: clay,
      wall: tile.tint,
      over: 0.15,
      trim: '#7a5445',
    })
  )
  k.box(4.52, 2.61, -10.53, 2.9, 6.23, 2.76, buff.tint)
  k.at(4.52, 0, -10.53, 0, () =>
    pitched(k, {
      w: 1.45,
      d: 1.38,
      eaves: 5.72,
      ridge: 7.16,
      finish: clay,
      wall: buff.tint,
      hips: [1.4, 1.4],
      over: 0.08,
    })
  )

  // The little gable stands in front of the tall studio light. It is
  // seen almost end-on from the drive down the east side of the house.
  k.box(-1.286, 1.25, -10.1, 2.57, 3.7, 2.01, buff.tint)
  k.at(-1.289, 0, -9.075, 0, () => {
    k.box(0, 1.16, 0, 2.17, 2.42, 0.066, green)
    for (let i = -6; i <= 6; i++) panel(k, i * 0.165, 1.19, 0.038, 0.019, 2.34, '#20413d')
    k.box(0, 2.4, 0.061, 2.38, 0.145, 0.19, trim)
    for (const side of [-1, 1]) k.box(side * 0.055, 1.15, 0.07, 0.08, 0.25, 0.04, iron)
    sheet(
      k,
      [
        [-1.29, 3.06, 0],
        [1.29, 3.06, 0],
        [0, 4.32, 0],
      ],
      tile.tint
    )
    glazed(k, 0, 3.26, 0.516, 0.52, { transom: 0.5, glass: 'glass:#455152' })
    for (const s of [-1, 1]) k.box(s * 0.645, 3.69, 0, 1.84, 0.085, 0.15, '#70493c', 0, 0, -s * 0.774)
  })
  k.at(-1.286, 0, -10.11, Math.PI / 2, () =>
    pitched(k, {
      w: 1,
      d: 1.285,
      eaves: 3.08,
      ridge: 4.32,
      finish: clay,
      wall: tile.tint,
      over: 0.075,
      verge: 0.04,
      trim: '#664437',
    })
  )

  // A glazed box straddles the ridge over half the deep wing.
  const ivory = 'render:#e5dfcd'
  k.box(1.16, 6.78, -14.51, 4.86, 3.34, 7.48, ivory)
  k.at(1.16, 0, -14.51, Math.PI / 2, () =>
    pitched(k, {
      w: 3.74,
      d: 2.43,
      eaves: 8.45,
      ridge: 9.79,
      finish: slate,
      wall: ivory,
      over: 0.075,
      verge: 0.05,
      trim,
    })
  )
  k.at(1.16, 0, -10.764, 0, () => {
    for (const x of [-1.45, 0, 1.45]) {
      glazed(k, x, 5.17, 1.25, 3.11, { frame: trim, lights: 3, transom: 0.5, glass: 'glass:#a6aeae' })
      for (let y = 5.69; y < 8.2; y += 0.52) k.box(x, y, 0.046, 1.24, 0.035, 0.049, trim)
    }
    sheet(
      k,
      [
        [-2.1, 8.51, 0.035],
        [2.1, 8.51, 0.035],
        [0, 9.67, 0.035],
      ],
      'glass:#a1adab'
    )
    for (let i = -4; i <= 4; i++) {
      const h = 1.17 - Math.abs(i) * 0.255
      k.box(i * 0.46, 8.51 + h / 2, 0.06, 0.064, h, 0.042, trim)
    }
    k.box(0, 8.91, 0.061, 2.8, 0.05, 0.052, trim)
  })

  k.at(4.89, 0, -17.88, Math.PI / 2, () => {
    for (const x of [-4.86, -1.62, 1.62, 4.86]) {
      panel(k, x, 0.78, 0.031, 2.76, 2.15, '#493d30')
      for (let i = 0; i < 10; i++) {
        const point = (j: number): [number, number, number] => [
          x + 1.38 * Math.cos((j * Math.PI) / 10),
          1.84 + 0.96 * Math.sin((j * Math.PI) / 10),
          0.031,
        ]
        k.tri([x, 1.84, 0.031], point(i), point(i + 1), '#493d30')
      }
      backWindow(k, { x, low: 3.5, top: 4.84, w: 1.26, lights: 3, deep: -0.012 }, trim, true, 35)
    }
  })
  k.at(1.16, 0, -24.67, Math.PI, () => {
    for (const x of [-1.9, 1.9])
      backWindow(k, { x, low: 3.54, top: 4.89, w: 1.57, lights: 2, deep: -0.012 }, trim, true, 35)
  })
  stack(k, 3.5, -23.88, 4.96, 7.7, buff.tint)
}

export default {
  *paint(k) {
    const drive: Vec2[] = [
      [-3.28, -8.95],
      [0, -8.95],
      [0, 0],
      [20.68, 0],
      [22.07, 1.2],
      [22.2, 8.4],
      [16.9, 10.5],
      [11.95, 13.9],
      [2.1, 12.6],
      [-3.28, 5],
    ]
    pave(
      k,
      drive.map(([x, z]) => at(x, z)),
      -0.028,
      'looseGravel:#b59d80',
      gravelUV
    )
    yield
    for (const x of [0.04, 4.96, 5.53, 7.18, 7.77, 11.25, 11.94, 13.36])
      shrub(k, ...at(x, 1.23), 1.02 + 0.19 * Math.sin(x * 3), '#4c713e')
    thicket(k, screen, 1.12, 2.47, { rough: 0.27, sprays: 8 })
    bins.forEach(([x, z], i) =>
      wheeledBin(k, x, z, yaw + (i === 2 ? 0 : -Math.PI / 2), i === 2 ? '#364b63' : '#427052')
    )
    terrain(k, () =>
      k.at(origin[0], 0, origin[1], yaw, () => {
        k.box(-3.295, 0.39, -4.5, 1.53, 1.52, 0.21, 'gault:#988665')
        k.box(-3.295, 1.21, -4.5, 1.55, 0.13, 0.251, 'gault:#ad9d7d')
      })
    )
  },
  homes: {
    w169843788(k) {
      k.at(origin[0], 0, origin[1], yaw, () => {
        house(k)
        studio(k)
      })
    },
  },
} satisfies Place
