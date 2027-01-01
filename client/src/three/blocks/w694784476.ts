import type { Kit } from '../kit'
import { iron, ivory, sash, slopeWithDormers } from '../regional/bartonLakeParts'
import { curtains, glass, openWall, plane, quad, upright } from '../regional/clareHallParts'
import { pipe } from '../regional/croftGardensParts'
import { coat, soldiers } from '../regional/homeFinish'
import { surveyFrame, type Wall } from '../regional/surveyFrame'
import { strip } from '../regional/wallFrame'
import { hole, type Hole } from '../regional/wychfieldParts'
import { bistro, lining } from './displayJoinery'
import type { BuildingDetail } from './types'

// Once Architecture, completed 2019. The view of 27 May 2020 shows five
// sashes, two tall stacks and the return of the separate garage at left.
// https://www.cambridge2000.com/cambridge2000/html/2020/P52720045.html
// Heights, studio and green extension: planning report 16/0837/FUL, §§2 and 8.8.
// https://democracy.cambridge.gov.uk/documents/s37355/160837FUL%20-%2095%20Barton%20Road.pdf
const brick = coat('gault:#e5c59f:#d5bea1:0.37')
const tile = 'plain:#393436',
  stone = 'stone:#d6c4a6',
  oak = 'wood:#ac743b'
const eaves = 6.77,
  ridge = 9.81,
  span = 20.34,
  back = 11.44

function frontDoor(k: Kit) {
  const h = hole(0, 2.73, 0.32, 2.71)
  glass(k, h, -0.147, { frame: ivory, lights: 1, bars: [0.27, 0.54, 0.81], tint: 'plateGlass:#93a4aa' })
  quad(k, h.l, h.r, h.y, h.Y, -0.28, '#282726')
  for (const s of [-1, 1]) {
    k.box(s * 1.02, 1.67, -0.085, 0.028, 2.62, 0.035, ivory)
    k.box(s * 0.702, 1.67, -0.06, 0.12, 2.7, 0.19, ivory)
    k.box(s * 1.48, 1.67, 0.19, 0.314, 2.67, 0.44, ivory)
    for (const y of [0.421, 2.916]) k.box(s * 1.48, y, 0.19, 0.384, 0.22, 0.51, stone)
    k.box(s * 1.99, 0.28, 0.49, 0.23, 0.56, 1.13, brick.tint)
    k.box(s * 1.99, 0.6, 0.49, 0.298, 0.08, 1.18, stone)
  }
  k.box(0, 1.667, -0.067, 1.263, 2.691, 0.122, oak)
  for (const s of [-1, 1])
    for (const [y, h] of [
      [0.77, 0.64],
      [1.73, 0.87],
      [2.614, 0.547],
    ]) {
      k.box(0.291 * s, y, 0.009, 0.47, h, 0.034, 'wood:#82542d')
      k.box(0.291 * s, y, 0.032, 0.38, h - 0.09, 0.025, oak)
    }
  k.box(0, 1.174, 0.03, 0.405, 0.101, 0.051, 'metal:#d2a656')
  k.cyl(0.483, 1.48, 0.045, 0.047, 0.047, 0.13, 'metal:#bb9857', 8)
  for (let i = 1; i <= 3; i++) k.box(0, i * 0.053, 1.575 - i * 0.44, 3.72, i * 0.106, 0.44, stone)
  k.box(0, 3.104, 0.285, 3.81, 0.205, 0.72, ivory)
  upright(
    k,
    [
      [-1.92, 3.19],
      [1.92, 3.19],
      [0, 4.01],
    ],
    ivory,
    0.56
  )
  for (const x of [-1.98, 1.98]) {
    strip(k, [x, 3.19, 0.63], [0, 4.04, 0.63], 0.117, 0.141, stone)
    plane(
      k,
      [
        [x, -0.71, 3.26],
        [x, 0.02, 3.26],
        [0, 0.02, 4.11],
        [0, -0.71, 4.11],
      ],
      tile
    )
  }
  for (const x of [-2.2, 2.2]) k.box(x, 2.54, 0.08, 0.091, 0.235, 0.17, 'metal:#756748')
}

function opening(k: Kit, h: Hole, i: number, clear = false) {
  sash(k, h, i, clear)
  const l = h.l - 0.06,
    r = h.r + 0.06,
    y = h.Y + 0.15
  soldiers(
    k,
    [
      [l, h.Y, 0.006],
      [r, h.Y, 0.006],
      [r + 0.04, y, 0.006],
      [l - 0.04, y, 0.006],
    ],
    brick,
    0.15,
    0,
    r - l
  )
}

// The lower blind is raised on the west pair. Furnish the small part of
// the reception room visible through that sash, keeping the door shut.
function reception(k: Kit) {
  lining(k, 3.5, 2.92, 4.32, '#c8b596', 'wood:#826348')
  k.box(-1.08, 0.37, -2.68, 0.94, 0.62, 1.82, '#5f7475')
  k.box(-1.4, 0.85, -2.68, 0.22, 0.59, 1.81, '#495d5e')
  k.box(-1.19, 0.84, -2.11, 0.26, 0.42, 0.51, '#bb8752', 0, 0.12, -0.19)
  k.at(0.32, 0, -1.86, 0.23, () => bistro(k, 'wood:#856447', '#716b5f'))
  k.box(0.42, 1.82, -4.25, 1.38, 0.89, 0.061, 'wood:#7e5d46')
  k.box(0.42, 1.82, -4.21, 1.22, 0.77, 0.034, '#87a3af')
  k.box(0.42, 1.65, -4.17, 1.22, 0.39, 0.078, '#627756')
  k.cyl(1.32, 0.842, -2.87, 0.026, 0.033, 1.68, 'metal:#8e673c', 8)
  k.cyl(1.32, 1.67, -2.87, 0.19, 0.296, 0.349, '#efd6a2', 10)
}

function house(k: Kit, wall: Wall) {
  wall([0, 0], [span, 0], (w, base) => {
    const windows: Hole[] = []
    for (const x of [-7.86, -4.79, 0, 4.62, 7.71]) {
      windows.push(hole(x, 1.36, 4.2, 1.72))
      if (x) windows.push(hole(x, 1.36, 0.83, 2.14))
    }
    openWall(k, w, base, eaves, [hole(0, 2.73, 0.32, 2.71), ...windows], brick.tint, [], 0.14, brick.gain)
    windows.forEach((h, i) => opening(k, h, i, i === 6))
    frontDoor(k)
    k.at(4.62, 0.32, -0.141, 0, () => reception(k))
    for (const x of [-3.34, 3.34]) pipe(k, x, base, eaves - 0.08)
    for (const x of [-6.26, 6.26]) k.box(x, 2.55, 0.065, 0.091, 0.21, 0.14, 'metal:#756748')
    k.box(-6.26, 5.84, 0.062, 0.202, 0.278, 0.159, iron)
  })
  // Both side windows are high dormers. The approved west elevation
  // has no lower openings towards No. 97 (16/0837/FUL §8.22).
  for (const side of [0, span]) {
    const start = side ? 0 : back
    wall([side, start], [side, back - start], (w, base) =>
      openWall(k, w, base, eaves, [], brick.tint, [], 0.14, brick.gain)
    )
  }
  wall([span, back], [0, back], (w, base) => {
    // The Cheffins aerial of no. 97 shows six upper sashes on this side
    // and a row of four glazed doors beside the west extension.
    const lights = [-7.79, -4.74, -1.59, 1.59, 4.74, 7.79].flatMap((x) => [
      hole(x, 1.37, 4.23, 1.71),
      ...(x > -2 ? [hole(x, 1.64, 0.41, 2.53)] : []),
    ])
    openWall(k, w, base, eaves, lights, brick.tint, [], 0.14, brick.gain)
    lights.forEach((h, i) => opening(k, h, i + 3))
  })
  // The survey shows the low roof extending beyond the mapped rectangle.
  // The 2026 sale photographs of no. 97 show its russet cladding, three
  // sliding lights and panels on the planted roof.
  // https://www.cheffins.co.uk/residential/property/5-bed-barton-road-cambridge-cb3-34934890
  const l = 13.23,
    r = 20.33,
    d = 15.65,
    rust = 'metal:#9d5035'
  for (const x of [l, r]) {
    wall([x, x === l ? d : back], [x, x === l ? back : d], (w, base) => {
      openWall(k, w, base, 3.72, [], rust)
      for (let j = 1; j < 5; j++) k.box((j / 5 - 0.5) * w, 1.856, 0.013, 0.018, 3.72, 0.028, '#833c26')
    })
  }
  wall([r, d], [l, d], (w, base) => {
    const h = hole(0, 6.47, 0.387, 2.682)
    openWall(k, w, base, 3.73, [h], rust)
    glass(k, h, -0.14, { lights: 3, frame: iron, tint: 'plateGlass:#8a9da4' })
    curtains(k, h, 0.12)
    k.at(0, 0.386, -0.149, 0, () => {
      lining(k, 6.76, 2.738, 3.889, '#d2ccc1', '#b5aa98')
      k.box(1.53, 0.286, -2.41, 2.63, 0.464, 0.984, '#c4c2b9')
      k.box(1.53, 0.744, -2.827, 2.63, 0.494, 0.196, '#b4b1a9')
      for (const x of [0.343, 2.719]) {
        k.box(x, 0.577, -2.382, 0.225, 0.337, 0.96, '#bab7b1')
        k.box(x + (x > 1 ? -0.299 : 0.299), 0.727, -2.437, 0.426, 0.41, 0.217, '#688080', -0.11, 0, 0.204)
      }
      k.box(1.52, 0.399, -1.056, 1.49, 0.072, 0.701, '#77604b')
      for (const x of [0.91, 2.13]) k.box(x, 0.184, -1.056, 0.113, 0.37, 0.64, iron)
      k.at(-1.62, 0, -2.03, 0.27, () => bistro(k, '#8f7054', '#697e79'))
    })
  })
  k.box((l + r) / 2, 3.72, -(d + back) / 2, r - l + 0.08, 0.17, d - back + 0.08, rust)
  k.box((l + r) / 2, 3.838, -(d + back) / 2, r - l - 0.29, 0.086, d - back - 0.29, 'matte:#70734b')
  for (const x of [l + 1.52, l + 3.14, l + 4.76])
    for (const z of [back + 1.62, back + 2.89]) {
      k.box(x, 3.941, -z, 1.613, 0.119, 1.252, iron)
      k.box(x, 4.017, -z, 1.563, 0.034, 1.206, 'metal:#333238')
    }
}

function hip(k: Kit) {
  const l = -0.36,
    r = span + 0.36,
    a = 3.95,
    b = span - a,
    d = -0.35,
    D = back + 0.35,
    z = back / 2,
    h = 6.65
  for (const flip of [false, true]) {
    k.at(flip ? span : 0, 0, flip ? -back : 0, flip ? Math.PI : 0, () => {
      slopeWithDormers(k, [l, r, d, h], [a, b, z, ridge], tile, [
        [6.36, 1.71, 1.33, 9.06, 2],
        [10.17, 1.71, 1.33, 9.06, 2],
        [13.98, 1.71, 1.33, 9.06, 2],
      ])
      // Cut the dormer in the lower part of the hip and close the triangle
      // above it. The west en-suite has obscure glazing (condition 13).
      k.at(span, 0, 0, Math.PI / 2, () => {
        const inset = (z - d) * 0.8,
          near = d + inset,
          far = D - inset,
          run = l + (a - l) * 0.8,
          height = h + (ridge - h) * 0.8
        slopeWithDormers(
          k,
          [d, D, l, h],
          [near, far, run, height],
          tile,
          [[z, 1.32, 1.14, 8.94, 1]],
          ivory,
          !flip
        )
        plane(
          k,
          [
            [near, run, height],
            [far, run, height],
            [z, a, ridge],
          ],
          tile
        )
      })
      k.box(span / 2, h - 0.04, 0.185, r - l, 0.145, 0.49, iron)
      k.box(span + 0.162, h - 0.04, -z, 0.45, 0.145, D - d, iron)
    })
  }
  k.box(span / 2, ridge, -z, b - a, 0.113, 0.19, iron)
  for (const u of [7.12, 13.28]) {
    k.box(u, 9.83, -4.46, 0.79, 1.616, 0.96, brick.tint)
    for (const y of [10.27, 10.49]) k.box(u, y, -4.46, 0.94, 0.127, 1.08, brick.tint)
    for (let i = 0; i < 10; i++) k.box(u - 0.409 + i * 0.091, 10.39, -3.939, 0.055, 0.19, 0.064, stone)
    k.cyl(u, 10.835, -4.41, 0.093, 0.122, 0.451, 'stone:#81624a', 9)
  }
}

function studio(k: Kit, wall: Wall) {
  const l = -4.07,
    r = 2.59,
    a = -10.86,
    b = -3.34,
    c = (l + r) / 2,
    h = 3.29
  for (const d of [a, b])
    wall([d === a ? l : r, d], [d === a ? r : l, d], (w, base) => {
      openWall(k, w, base, h, [], brick.tint, [[0, 5.76]], 0.14, brick.gain)
    })
  wall([l, b], [l, a], (w, base) => openWall(k, w, base, h, [], brick.tint, [], 0.14, brick.gain))
  wall([r, a], [r, b], (w, base) => {
    const panels = [-1.635, 1.635].map((x) => hole(x, 2.94, 0.013, 2.23))
    openWall(k, w, base, h, panels, brick.tint, [], 0.152, brick.gain)
    for (const h of panels) {
      quad(k, h.l, h.r, h.y, h.Y, -0.15, oak)
      for (let i = 1; i < 16; i++) {
        const x = h.l + (i * (h.r - h.l)) / 16
        quad(k, x - 0.011, x + 0.011, h.y, h.Y, -0.133, '#4c3426')
      }
      k.box((h.l + h.r) / 2, 1.09, -0.101, 0.29, 0.064, 0.088, iron)
    }
  })
  k.at(r, 0, -a, Math.PI / 2, () => {
    slopeWithDormers(k, [-0.13, b - a + 0.13, -0.21, 3.13], [-0.13, b - a + 0.13, r - c, 5.76], tile, [
      [1.92, 1.61, 0.23, 5.06, 2],
      [5.6, 1.61, 0.23, 5.06, 2],
    ])
  })
  plane(
    k,
    [
      [l - 0.21, a - 0.13, 3.13],
      [l - 0.21, b + 0.13, 3.13],
      [c, b + 0.13, 5.76],
      [c, a - 0.13, 5.76],
    ],
    tile
  )
  for (const u of [l - 0.17, r + 0.17]) k.box(u, 3.08, -(a + b) / 2, 0.15, 0.13, b - a + 0.26, iron)
}

export default {
  id: 'w694784476',
  name: '95 Barton Road',
  view: [-1347.094, 648.742, -1345.15, 679.9, 4.31],
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    if (site.points.length !== 4) return false
    surveyFrame(k, site, 1, (wall) => {
      house(k, wall)
      hip(k)
      studio(k, wall)
    })
    return true
  },
} satisfies BuildingDetail
