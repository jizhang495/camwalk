import type { Kit } from '../kit'
import { curtains, glass, openWall, plane, quad, upright } from '../regional/clareHallParts'
import { gault, gaultGain, pipe } from '../regional/croftGardensParts'
import { surveyFrame, type Wall } from '../regional/surveyFrame'
import { strip } from '../regional/wallFrame'
import { hole, type Hole } from '../regional/wychfieldParts'
import { bistro } from './displayJoinery'
import type { BuildingDetail } from './types'

// North block, flats 1–13. The photograph of King's Road looks across
// both gables, showing the black balconies and the two colours of slate.
// https://www.darwin.cam.ac.uk/study/accommodation/flats/
const frame = '#332b28',
  iron = 'metal:#282627',
  brick = 'brick:#dfb49e:#b6977a:0.65',
  slate = 'slate:#4f4c50',
  eaves = 8.5,
  top = 11.4,
  half = 3.075,
  valley = 3.47 + ((eaves - 5.69) * (11.48 - 3.47)) / (top - 5.69)

function balcony(k: Kit, x: number, y: number) {
  k.box(x, y - 0.044, 0.16, 2.34, 0.095, 0.57, 'stone:#756559')
  for (const height of [0.14, 0.87, 1.04]) k.box(x, y + height, 0.42, 2.27, 0.039, 0.046, iron)
  for (let i = -8; i <= 8; i++) {
    const u = x + 0.139 * i
    quad(k, u - 0.015, u + 0.015, y + 0.01, y + 1.04, 0.412, iron)
    if (i % 4) continue
    k.box(u, y + 0.53, 0.41, 0.047, 1.1, 0.047, iron)
    if (Math.abs(i) === 8) {
      for (const h of [0.13, 1.04]) k.box(u, y + h, 0.2, 0.041, 0.042, 0.45, iron)
      for (const z of [0.12, 0.27]) k.box(u, y + 0.54, z, 0.023, 1.01, 0.023, iron)
    }
  }
  for (const s of [-1, 1]) {
    const centre = x + s * 0.556
    for (const sign of [-1, 1])
      for (const h of [-1, 1])
        k.box(
          centre + sign * 0.139,
          y + 0.51 + h * 0.161,
          0.437,
          0.03,
          0.45,
          0.028,
          iron,
          0,
          0,
          -sign * h * 0.72
        )
  }
}

function light(k: Kit, h: Hole, seed: number, clear = false) {
  const x = (h.l + h.r) / 2,
    w = h.r - h.l,
    tall = w > 1.63
  glass(k, h, -0.15, { frame, bar: 0.072, lights: tall ? 3 : 2, tint: 'plateGlass:#a4b5b7' })
  curtains(k, h, clear ? 0.12 : [0.34, 0.73, 0.21, 0.17, 0.47][seed % 5], ['#b4aaa0', '#827d78'])
  if (!clear) quad(k, h.l, h.r, h.y, h.Y, -0.26, ['#262427', '#302e2b', '#282b2d'][seed % 3])
  if (h.Y < 8.22) k.box(x, h.Y + 0.106, 0.007, w + 0.24, 0.213, 0.09, brick)
  if (!tall) k.box(x, h.y - 0.048, 0.017, w + 0.14, 0.096, 0.23, brick)
}

function gable(k: Kit, wall: Wall, west: boolean) {
  const a = west ? 6.15 : 0,
    s = west ? 1 : -1
  wall([a, 0], [a + 6.15, 0], (w, base) => {
    const holes: Hole[] = []
    for (let i = 0; i < 3; i++) {
      const y = 0.17 + i * 2.74
      const pair = hole(s * 1.38, 1.93, y, 2.23),
        single = hole(-s * 1.43, 1.06, y + 0.69, 1.47)
      holes.push(pair, single)
      light(k, pair, i, west && !i)
      light(k, single, i + (west ? 1 : 2))
      if (i) balcony(k, s * 1.38, y)
    }
    openWall(k, w, base, eaves, holes, gault, [], 0.15, gaultGain)
    // Alternating brick quoins and a band of lighter fish-scale slates.
    for (let row = 0; row < 38; row++) {
      const width = row % 2 ? 0.19 : 0.33
      quad(
        k,
        s < 0 ? -half : half - width,
        s < 0 ? -half + width : half,
        0.03 + row * 0.222,
        0.252 + row * 0.222,
        0.007,
        brick
      )
    }
    if (!west) pipe(k, half, base, eaves)
    upright(
      k,
      [
        [-half, eaves],
        [half, eaves],
        [0, top],
      ],
      'slate:#888587'
    )
    for (let i = -8; i <= 8; i++) {
      const u = i * 0.214
      upright(
        k,
        [
          [u - 0.105, 9.11],
          [u, 9.02],
          [u + 0.105, 9.11],
          [u + 0.105, 9.48],
          [u - 0.105, 9.48],
        ],
        'matte:#867d6b',
        0.012
      )
    }
    k.box(0, eaves, 0.04, w, 0.13, 0.17, iron)
    for (const end of [-half, half]) strip(k, [end, eaves, 0.11], [0, top, 0.11], 0.116, 0.15, '#857568')
  })
  // Both valleys die into the transverse rear range, above the main stair.
  for (const x of [a, a + 6.15])
    plane(
      k,
      [
        [x, -0.14, eaves],
        [x, valley, eaves],
        [a + half, 11.48, top],
        [a + half, -0.14, top],
      ],
      slate
    )
  k.box(a + half, top, -5.64, 0.17, 0.1, 11.65, iron)
}

function returns(k: Kit, wall: Wall) {
  for (const west of [false, true]) {
    const s = west ? 1 : -1,
      x = west ? 12.3 : 0,
      edge = west ? 15.65 : -2.98
    wall([x, west ? 0 : 3.47], [x, west ? 3.47 : 0], (w, base) => {
      const holes = [0.86, 3.6, 6.34].map((y) => hole(-s * 0.21, 0.87, y, 1.42))
      openWall(k, w, base, eaves, holes, gault, [], 0.15, gaultGain)
      if (west)
        k.at(0, 0, -0.15, Math.PI, () =>
          openWall(k, w, 0.13, 2.76, [hole(0.21, 0.87, 0.86, 1.42)], '#b5aa96', [], 0.07)
        )
      holes.forEach((h, i) => light(k, h, i, west && !i))
      for (let i = 0; i < 38; i++) {
        const width = i % 2 ? 0.34 : 0.2
        quad(
          k,
          s > 0 ? -w / 2 : w / 2 - width,
          s > 0 ? -w / 2 + width : w / 2,
          i * 0.222 + 0.03,
          i * 0.222 + 0.252,
          0.007,
          brick
        )
      }
      k.box(0, eaves, 0.05, w, 0.16, 0.24, iron)
    })
    wall([Math.min(edge, x), 3.47], [Math.max(edge, x), 3.47], (w, base) => {
      const holes = [hole(0, 1.1, 0.96, 1.36), hole(0, 1.1, 3.66, 1.36)]
      openWall(k, w, base, 5.69, holes, gault, [], 0.15, gaultGain)
      holes.forEach((h, i) => light(k, h, i))
      k.box(0, 5.63, 0.05, w, 0.15, 0.23, iron)
    })
    wall([edge, west ? 3.47 : 17.52], [edge, west ? 17.52 : 3.47], (w, base) => {
      const holes = [-4.83, -1.81, 1.69, 4.66].flatMap((x) => [
        hole(x, 1.24, 0.9, 1.44),
        hole(x, 1.24, 3.64, 1.44),
      ])
      openWall(k, w, base, 5.69, holes, gault, [[0.985 * s, top]], 0.15, gaultGain)
      holes.forEach((h, i) => light(k, h, i))
    })
    // The inside end of the return rises from the cross roof to the
    // outer eaves of the corresponding front gable.
    wall(
      [x, west ? 3.47 : valley],
      [x, west ? valley : 3.47],
      (w) => {
        upright(
          k,
          [
            [(-s * w) / 2, 5.69],
            [w / 2, eaves],
            [-w / 2, eaves],
          ],
          gault,
          0,
          gaultGain
        )
      },
      5.69
    )
    const outside = edge + 0.12 * s
    plane(
      k,
      [
        [x, 3.47, 5.69],
        [outside, 3.47, 5.69],
        [outside, 11.48, top],
        [x, 11.48, top],
      ],
      slate
    )
    plane(
      k,
      [
        [x, valley, eaves],
        [x, 11.48, top],
        [x - s * half, 11.48, top],
      ],
      slate
    )
  }
  plane(
    k,
    [
      [3.075, 11.48, top],
      [9.225, 11.48, top],
      [6.15, valley, eaves],
    ],
    slate
  )
  plane(
    k,
    [
      [15.79, 17.64, 5.69],
      [-3.1, 17.64, 5.69],
      [-3.1, 11.48, top],
      [15.79, 11.48, top],
    ],
    slate
  )
  wall([15.65, 17.52], [-2.98, 17.52], (w, base, grade) => {
    const holes = [-7.47, -4.3, 4.3, 7.47].flatMap((x) => [hole(x, 1.37, 0.86, 1.47), hole(x, 1.37, 3.6, 1.47)])
    const door = hole(0, 2.17, grade(0) + 0.03, 2.42, 0.32)
    openWall(k, w, base, 5.69, [...holes, door], gault, [], 0.15, gaultGain)
    glass(k, door, -0.32, { frame, lights: 2, bars: [0.83] })
    k.box(0, 2.59, 0.28, 2.62, 0.16, 0.74, iron)
    holes.forEach((h, i) => light(k, h, i))
    k.box(0, 5.63, 0.05, w, 0.14, 0.25, iron)
    for (const x of [-8.98, 2.02, 8.98]) pipe(k, x, base, 5.69)
  })
}

// The 2023–24 accommodation handbook shows the typical one-bed flat
// with a table by the wide window and a separate kitchen behind it.
function sittingRoom(k: Kit) {
  const plaster = '#aa9e86',
    oak = 'wood:#b18a5d'
  k.box(10.62, 0.125, -2.4, 3.24, 0.09, 4.58, oak)
  k.box(10.62, 2.76, -2.4, 3.24, 0.09, 4.58, plaster)
  k.box(9.02, 1.42, -2.4, 0.09, 2.61, 4.58, plaster)
  k.box(10.62, 1.42, -4.68, 3.23, 2.61, 0.1, plaster)
  k.box(12.18, 1.42, -3.97, 0.11, 2.61, 1.41, plaster)
  k.box(9.83, 1.27, -4.58, 0.96, 2.19, 0.089, 'wood:#856a4a')
  for (const x of [9.34, 10.32]) k.box(x, 1.28, -4.53, 0.084, 2.23, 0.09, oak)
  k.box(9.83, 2.42, -4.53, 1.06, 0.075, 0.09, oak)
  k.box(10.14, 1.19, -4.49, 0.17, 0.042, 0.067, 'metal:#bdbbb5')
  k.box(9.09, 0.23, -2.4, 0.058, 0.12, 4.58, oak)
  k.box(11.26, 0.23, -4.59, 1.77, 0.12, 0.064, oak)
  k.at(9.84, 0.17, -1.32, Math.PI / 2, () => bistro(k, oak, '#5a7272'))
  k.box(11.62, 0.42, -2.24, 0.92, 0.41, 1.92, '#525d62')
  k.box(11.98, 0.8, -2.24, 0.17, 0.6, 1.93, '#556269')
  for (const d of [1.8, 2.68]) k.box(11.52, 0.67, -d, 0.74, 0.14, 0.84, '#819399')
  k.box(11.75, 0.92, -2.62, 0.18, 0.44, 0.46, '#b28556', 0, 0, -0.16)
  k.box(11.72, 0.91, -1.76, 0.19, 0.39, 0.51, '#527574', 0, 0, -0.23)
  k.box(10.63, 0.43, -2.17, 0.68, 0.1, 0.93, oak)
  k.box(10.72, 0.507, -2.38, 0.19, 0.054, 0.26, '#724b3d', 0, -0.11)
  k.box(10.71, 0.557, -2.37, 0.18, 0.046, 0.24, '#405d68', 0, 0.07)
  for (const x of [10.35, 10.92]) k.box(x, 0.28, -2.17, 0.07, 0.24, 0.71, oak)
  k.box(11.36, 1.73, -4.57, 1.16, 0.72, 0.04, frame)
  k.box(11.36, 1.73, -4.54, 1.05, 0.61, 0.028, '#ae794b')
  k.box(11.36, 1.57, -4.51, 1.05, 0.29, 0.029, '#628175')
  k.cyl(10.31, 2.27, -2.1, 0.12, 0.23, 0.19, '#bd8a5b', 8)
  k.box(10.31, 2.55, -2.1, 0.016, 0.37, 0.016, iron)
}

const model: BuildingDetail = {
  id: 'w175227161',
  name: 'Ashworth Park',
  view: [-869.82, 797.52, -870.91, 805.8, 4.15],
  wall: gault,
  eaves,
  roofRise: 2.9,
  mass(k, site) {
    if (site.points.length !== 8) return false
    surveyFrame(k, site, 3, (wall) => {
      for (const west of [false, true]) gable(k, wall, west)
      returns(k, wall)
      sittingRoom(k)
    })
    return true
  },
}
export default model
