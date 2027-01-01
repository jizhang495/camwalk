import type { Kit } from '../kit'
import { glass, openWall, plane, quad, upright } from '../regional/clareHallParts'
import { metal, pipe } from '../regional/croftGardensParts'
import { surveyFrame, type Wall } from '../regional/surveyFrame'
import { hole, type Hole } from '../regional/wychfieldParts'
import { bistro, shelves } from './displayJoinery'
import type { BuildingDetail } from './types'

// The existing house at 27 Barton Road survived the clearance of Croft Gardens.
// FCBStudios plan, sections and north elevation, and James Newton's photographs:
// https://architecturetoday.co.uk/feilden-clegg-bradley-studios-stephen-taylor-court-kings-college-cambridge/
// https://www.maxfordham.com/projects/stephen-taylor-court
const brick = 'stock:#fff9f7:#ae9c83:0.68',
  slate = 'slate:#545259',
  black = '#332f2d',
  stone = 'stone:#d3c6ad',
  oak = 'wood:#c18d5e'

function sash(k: Kit, h: Hole) {
  const { l, r, y, Y } = h
  glass(k, h, -0.15, { frame: '#52473b', lights: 3, bars: [0.25, 0.5, 0.75], bar: 0.032 })
  k.box((l + r) / 2, (y + Y) / 2, -0.1, r - l, 0.06, 0.05, black)
  k.box((l + r) / 2, y - 0.04, 0, r - l + 0.17, 0.09, 0.19, stone)
  k.box((l + r) / 2, Y + 0.084, 0.007, r - l + 0.22, 0.168, 0.11, stone)
}

function house(k: Kit, wall: Wall) {
  const e = 6.68,
    top = 8.34
  wall([0, 0], [13.17, 0], (w, base, grade) => {
    const windows = [-4.89, -2.44, 2.44, 4.89].flatMap((x) => [
      hole(x, 1.12, 0.23, 0.87),
      hole(x, 1.18, 1.63, 1.74),
      hole(x, 1.11, 4.41, 1.48),
    ])
    windows.push(hole(0, 1.09, 4.41, 1.48))
    const door = hole(0, 1.38, grade(0) + 0.09, 2.74, 0.24)
    openWall(k, w, base, e, [...windows, door], brick, [], 0.15)
    windows.forEach((h) => sash(k, h))
    glass(k, door, -0.24, { frame: '#51473c', bars: [0.84], lights: 2 })
    k.box(0, door.y + 0.45, -0.19, 1.31, 0.88, 0.05, 'wood:#635141')
    k.box(0, door.Y + 0.11, 0.16, 1.82, 0.19, 0.46, stone)
    for (const x of [-0.76, 0.76]) k.box(x, door.y + 1.37, 0.04, 0.15, 2.74, 0.17, stone)
    k.box(0, 3.79, 0, w, 0.11, 0.13, stone)
    for (const x of [-3.66, 3.66]) pipe(k, x, base, e)
  })
  wall([0, 7.07], [0, 0], (w, base, grade) => {
    const x = 1.27 - w / 2,
      door = hole(x, 2.07, grade(x), 2.3, 0.25)
    openWall(k, w, base, e, [door], brick, [], 0.15)
    quad(k, 0.15, w / 2, base, e, 0.015, 'render:#e7d8bd')
    pipe(k, 0.11, base, e)
    k.box(x, door.y + 1.15, -0.25, 2.07, 2.3, 0.05, 'wood:#ddd2bd')
    for (const s of [-1, 1]) k.box(x + s * 1.08, door.y + 1.16, 0.01, 0.095, 2.33, 0.19, '#ece6d4')
    k.box(x, door.Y + 0.05, 0.01, 2.26, 0.1, 0.19, '#ece6d4')
    k.box(x - 0.8, door.y + 1.07, -0.196, 0.06, 0.37, 0.06, metal)
  })
  wall([13.17, 7.07], [0, 7.07], (w, base) => {
    const upper = [hole(-4.58, 1.02, 4.66, 1.09), hole(-1.06, 1.12, 4.35, 1.57), hole(4.77, 1.12, 4.35, 1.57)]
    openWall(k, w, base, e, upper, brick, [], 0.15)
    upper.forEach((h) => sash(k, h))
  })
  wall([13.17, 0], [13.17, 7.07], (w, base) => openWall(k, w, base, e, [], brick))
  k.box(6.585, e, -3.535, 13.48, 0.15, 7.38, black)
  plane(
    k,
    [
      [-0.18, -0.18, e],
      [13.35, -0.18, e],
      [9.65, 3.54, top],
      [3.52, 3.54, top],
    ],
    slate
  )
  plane(
    k,
    [
      [13.35, 7.25, e],
      [-0.18, 7.25, e],
      [3.52, 3.54, top],
      [9.65, 3.54, top],
    ],
    slate
  )
  plane(
    k,
    [
      [-0.18, 7.25, e],
      [-0.18, -0.18, e],
      [3.52, 3.54, top],
    ],
    slate
  )
  plane(
    k,
    [
      [13.35, -0.18, e],
      [13.35, 7.25, e],
      [9.65, 3.54, top],
    ],
    slate
  )
  for (const [x, d] of [
    [0.52, 3.68],
    [6.93, 4.39],
    [12.61, 3.45],
  ]) {
    k.box(x, 7.89, -d, 0.81, 2.74, 0.96, brick)
    for (const y of [8.97, 9.21]) k.box(x, y, -d, 0.95, 0.13, 1.1, brick)
    for (const s of [-1, 0, 1]) k.cyl(x, 9.43, -d + 0.32 * s, 0.115, 0.13, 0.35, 'stone:#9c8264', 8)
  }
}

// Closely spaced vertical boards wrap from the solid panels onto the fascia.
function boards(k: Kit, l: number, r: number, y: number, Y: number) {
  const tones = ['wood:#c39063', 'wood:#a87450', 'wood:#d7a87a', 'wood:#b9865d', 'wood:#bb926c']
  const n = Math.ceil((r - l) / 0.072),
    width = (r - l) / n
  for (let i = 0; i < n; i++)
    quad(
      k,
      l + width * i,
      l + width * (i + 1) - 0.005,
      y,
      Y,
      0.006,
      tones[(i * i + 3 * i + Math.floor(i / 7)) % 5]
    )
}

function gardenRoom(k: Kit, wall: Wall) {
  const glazing = (h: Hole, n: number) => {
    glass(k, h, -0.13, { tint: 'plateGlass:#aab5b4', frame: black, bar: 0.087, lights: n, bars: [0.79] })
    const x = (h.l + h.r) / 2
    for (const s of [-1, 1]) k.box(x + s * 0.17, 1.08, -0.048, 0.22, 0.037, 0.07, 'metal:#c0c1b9')
  }
  wall([11.8, 12.69], [1.35, 12.69], (w, base) => {
    const door = hole(-0.15, 5.92, 0.08, 2.72)
    openWall(k, w, base, 2.88, [door], oak, [], 0.13)
    boards(k, -w / 2, door.l, 0.11, 2.84)
    boards(k, door.r, w / 2, 0.11, 2.84)
    glazing(door, 6)
  })
  wall([1.35, 12.69], [1.35, 8.42], (w, base) => {
    const light = hole(0.29, 2.23, 0.08, 2.72)
    openWall(k, w, base, 2.88, [light], oak, [], 0.13)
    boards(k, -w / 2, light.l, 0.11, 2.84)
    boards(k, light.r, w / 2, 0.11, 2.84)
    glazing(light, 2)
  })
  for (const [a, b, c, d] of [
    [0, 8.42, 0, 7.07],
    [1.35, 8.42, 0, 8.42],
    [13.17, 7.07, 13.17, 8.05],
    [13.17, 8.05, 11.8, 8.05],
    [11.8, 8.05, 11.8, 12.69],
  ])
    wall([a, b], [c, d], (w, base) => {
      openWall(k, w, base, 2.88, [], oak)
      boards(k, -w / 2, w / 2, 0.11, 2.84)
    })
  k.box(6.59, 3.23, -7.53, 13.22, 0.79, 1, oak)
  k.box(5.96, 3.23, -10.525, 11.92, 0.79, 4.99, oak)
  k.box(5.96, 3.64, -10.04, 12, 0.09, 6.07, black)
  k.box(12.6, 3.64, -7.55, 1.29, 0.09, 1.08, black)
  wall([11.92, 13.02], [0, 13.02], (w) => boards(k, -w / 2, w / 2, 2.84, 3.61), 2.84)
  wall([0, 13.02], [0, 7.07], (w) => boards(k, -w / 2, w / 2, 2.84, 3.61), 2.84)
  for (let i = 0; i < 42; i++) k.box(0.68, 2.83, -8.38 - i * 0.11, 1.34, 0.013, 0.019, '#7f5138')
  // The posts outside the footprint have matching solids in the court plan.
  for (const [x, d] of [
    [0.26, 10.38],
    [0.26, 12.95],
    [3.68, 12.95],
    [6.9, 12.95],
    [10.15, 12.95],
    [11.69, 12.95],
  ]) {
    k.box(x, 0.05, -d, 0.104, 0.49, 0.104, 'metal:#87827b')
    k.box(x, 1.55, -d, 0.2, 2.64, 0.19, 'wood:#d4ae78')
    k.cyl(x + 0.19, 2.82, -d + 0.21, 0.068, 0.068, 0.04, metal, 8)
  }
  // Leave a clear floor inside the glazed doors. The shared tables and
  // reading corner are estimates, visible only through the closed glazing.
  k.box(6.57, 0.033, -9.88, 10.4, 0.083, 5.61, 'stone:#cfc1ad')
  k.box(6.55, 1.45, -7.15, 10.4, 2.85, 0.12, '#e2d9c7')
  k.box(10.45, 1.45, -9.86, 0.1, 2.85, 5.55, '#d4c8b5')
  for (const [x, d] of [
    [3.14, 8.95],
    [8.77, 9.77],
  ])
    k.at(x, 0.075, -d, x / 3, () => bistro(k, oak, '#56666a'))
  k.at(6.21, 0.075, -7.42, Math.PI, () => {
    shelves(k, 1.88, oak, [], 5)
    const books = ['#674734', '#718177', '#bc7d49', '#834946', '#415263', '#c6b997']
    for (let row = 0; row < 5; row++)
      for (let i = 0; i < 25; i++) {
        if ((row * 5 + i) % 11 === 0) continue
        const x = -0.9 + i * 0.072,
          y = 0.144 + (row * 1.956) / 5
        quad(
          k,
          x,
          x + 0.067,
          y,
          y + 0.21 + ((i * 3 + row) % 5) * 0.024,
          0.11,
          books[(row + i * 5) % books.length]
        )
      }
  })
  for (const x of [3.14, 8.77]) {
    k.box(x, 2.56, -9.5, 0.02, 0.56, 0.02, black)
    k.cyl(x, 2.26, -9.5, 0.1, 0.31, 0.16, '#535559', 9)
  }
}

// The largely hidden western service wing follows the map outline and
// the low roof in the south elevation. Door positions are estimates.
function utility(k: Kit, wall: Wall) {
  const e = 2.53
  for (const [a, b, c, d] of [
    [13.17, 0, 21.53, 0],
    [21.53, 0, 21.46, 12.12],
    [21.46, 12.12, 15.45, 12.18],
    [15.45, 12.18, 15.47, 6.26],
    [15.47, 6.26, 13.17, 6.26],
  ]) {
    wall([a, b], [c, d], (w, base) => {
      openWall(k, w, base, e, [], 'wood:#695b4c')
      if (a === 13.17 || a === 21.46)
        for (const s of [-1, 1]) {
          const x = (w * s) / 4
          k.box(x, 1.15, 0.01, w * 0.42, 2.24, 0.04, 'wood:#4c453d')
          for (let i = -6; i <= 6; i++) k.box(x + i * w * 0.032, 1.15, 0.04, 0.028, 2.23, 0.027, black)
        }
    })
  }
  k.box(17.37, 2.48, -3.13, 8.47, 0.15, 6.37, black)
  plane(
    k,
    [
      [13.17, 0, e],
      [21.57, 0, e],
      [21.57, 3.13, 4.04],
      [13.17, 3.13, 4.04],
    ],
    slate
  )
  plane(
    k,
    [
      [21.57, 6.3, e],
      [13.17, 6.3, e],
      [13.17, 3.13, 4.04],
      [21.57, 3.13, 4.04],
    ],
    slate
  )
  wall(
    [21.51, 0],
    [21.51, 6.3],
    (w) =>
      upright(
        k,
        [
          [-w / 2, e],
          [w / 2, e],
          [0, 4.04],
        ],
        'wood:#695b4c'
      ),
    e
  )
  k.box(18.48, 2.49, -9.19, 6.17, 0.14, 6.05, 'zinc:#585655')
}

const model: BuildingDetail = {
  id: 'w175227173',
  name: 'Holmcroft',
  partOf: 'w997797829',
  view: [-839.58, 873.735, -835.48, 865.89, 2.37],
  wall: brick,
  eaves: 6.68,
  roofRise: 1.66,
  mass(k, site) {
    if (site.points.length !== 12) return false
    surveyFrame(k, site, 9, (wall) => {
      house(k, wall)
      gardenRoom(k, wall)
      utility(k, wall)
    })
    return true
  },
}
export default model
