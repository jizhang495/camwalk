import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { clippedHedge } from '../clippedHedge'
import { coat } from '../homeFinish'
import { along, glazed, houseDoor, pave, pitched, sheet, type P3 } from '../placeParts'
import type { Place } from '../placePainters'
import { thicket, tuft } from '../ruralParts'
import {
  bank,
  bend,
  boundary,
  gardenWall,
  hall,
  lamp,
  low,
  plate,
  pole,
  porchYaw,
  privet,
  rail,
  rear,
  room,
} from './plans/grantchesterHall'

// The front lawn has an old brick edge which returns around the corner
// into the gravel drive. Keep the centre flags flush at the crossing.
// John Sutton, 24 April 2021, https://www.geograph.org.uk/photo/6816798
function lawn(k: Kit) {
  const edge = [room(0.56, 5.94), room(2.99, 5.94), room(3.49, 5.81), room(3.73, 5.5), room(3.78, 4.71)]
  const turf = 'grass:#87a64a'
  pave(k, [room(0.55, 0.5), ...edge, room(3.75, 0.5)], 0.058, turf)
  pave(k, [room(-0.55, 0.5), room(-0.55, 5.94), room(-3.47, 5.94), room(-3.47, 0.5)], 0.058, turf)
  for (const line of [edge, [room(-3.48, 5.94), room(-0.56, 5.94)]])
    along(k, line, 0.147, (w, i) =>
      k.box(0, 0.025, 0, w - 0.004, 0.125, 0.215, i % 4 ? 'aggregate:#98836a' : 'aggregate:#afa088')
    )
  pave(k, [room(-0.55, 0), room(-0.55, 6.04), room(0.55, 6.04), room(0.55, 0)], 0.04, 'flags:#d5c5ae')
  pave(k, [room(-3.42, 0), room(4.33, 0), room(4.31, 0.51), room(-3.42, 0.51)], 0.018, 'aggregate:#bca68c')
  pave(k, [room(-3.51, 5.94), room(3.79, 5.94), room(3.16, 12.74), room(-3.51, 9.73)], 0.006, 'asphalt:#aca597')
  pave(k, [room(3.78, 5.94), room(4.25, 5.94), room(5.21, 0), room(3.69, 0)], 0.009, 'aggregate:#b8a084')
  along(k, boundary, 0.99, (w) => {
    k.box(0, 0.16, 0, w, 0.498, 0.22, coat('gault:#bda680').tint)
    k.box(0, 0.428, 0, w, 0.058, 0.241, 'aggregate:#968b77')
  })
}

// The parish guide shows a ramp with a low rail, followed by the
// hedge and the glazed door. Both ends of the walk lead to the drive.
function approach(k: Kit) {
  pave(k, [room(3.32, 0), room(5.12, 0), room(6.19, -6.6), room(3.14, -6.6)], 0.012, 'aggregate:#bda98c')
  pave(
    k,
    [hall(-4.2, -0.28), hall(-5.92, -0.28), hall(-6.04, 16.98), hall(-4.21, 17.36)],
    0.024,
    'aggregate:#958d7b'
  )
  pave(
    k,
    [hall(-4.4, 16.45), hall(-6.21, 16.45), hall(-8.91, 16.69), hall(-9.05, 18.86), hall(-4.4, 18.86)],
    0.014,
    'aggregate:#bca385'
  )
  clippedHedge(k, privet, 2.28, 0.83, '#4f692c')
  clippedHedge(k, rear, 1.53, 0.88, '#677c38')
  const stock = coat('gault:#bc9e73').tint
  along(k, gardenWall, 0.76, (w) => {
    k.box(0, 0.729, 0, w, 1.615, 0.27, stock)
    k.box(0, 1.549, 0, w, 0.088, 0.315, 'aggregate:#9d8d77')
  })
  along(k, rail, 1.45, (w, _i, last) => {
    for (const y of [0.4, 0.835]) k.box(0, y, 0, w, 0.076, 0.055, 'weatheredOak:#554938')
    for (const x of last ? [-w / 2, w / 2] : [-w / 2])
      k.box(x, 0.419, 0, 0.114, 0.988, 0.111, 'aggregate:#aaa28e')
  })
  for (let i = 0; i < 4; i++) tuft(k, ...hall(-6.07, 1.2 + i * 1.52), 0.4, '#8b995d')
  for (let i = 0; i < 24; i++)
    tuft(k, ...hall(-6.69 - i * 0.02, 6.31 + i * 0.427), 0.22 + (i % 4) * 0.05, '#799247')
}

// No. 16 is a separate private home, visible to the left of the Reading
// Room in 6816798. The parish guide's first photograph shows scalloped
// bargeboards, two narrow casements and the low, set-back entrance.
// Keep this house out of the directory and its door shut.
function oldSchoolHouse(k: Kit) {
  const plaster = 'render:#efe9da'
  const white = '#f4eddc'
  const grey = '#95a39e'
  const roof = { wall: plaster, finish: 'plainClay:#53463e', trim: white, over: 0.16, verge: 0.13 }
  const light = (x: number, bottom: number, w = 0.84) => {
    glazed(k, x, bottom, w, 1.257, { frame: white, sill: 'stone:#9e9f93' })
    for (let i = 1; i <= 3; i++) k.box(x, bottom + 0.314 * i, 0.049, w, 0.022, 0.024, white)
  }
  // Coordinates from the front west corner. Ridge and eaves estimated
  // from the gable photograph and TL4055 rather than the default roof.
  k.at(-1623.29, 0, 2633.26, Math.atan2(1.39, -4.32), () => {
    k.box(-2.715, 1.718, -3.798, 3.65, 4.454, 7.596, plaster)
    k.at(-2.715, 0, -3.798, Math.PI / 2, () =>
      pitched(k, { ...roof, w: 3.798, d: 1.825, eaves: 3.945, ridge: 6.66 })
    )
    for (const y of [0.456, 2.739]) light(-2.715, y)
    for (const s of [-1, 1]) {
      const edge = (i: number, lower: boolean): P3 => {
        const x = (i * 1.971) / 30
        const scallop = 0.125 + 0.219 * (1 - Math.sin(((i % 5) * Math.PI) / 5))
        return [-2.715 + s * x, 6.642 - 1.488 * x - (lower ? scallop : 0), 0.156]
      }
      for (let i = 0; i < 30; i++)
        sheet(k, [edge(i, false), edge(i + 1, false), edge(i + 1, true), edge(i, true)], white)
    }
    k.box(-1.627, 4.64, -6.472, 0.44, 1.464, 0.512, plaster)
    k.box(-1.627, 5.352, -6.472, 0.49, 0.128, 0.574, '#988970')
    k.cyl(-1.627, 5.678, -6.472, 0.045, 0.045, 0.573, 'metal:#514e4a', 6)

    k.box(-0.283, 0.877, -4.57, 1.25, 2.469, 6.059, plaster)
    k.box(-0.28, 2.167, -4.571, 1.349, 0.116, 6.216, 'metal:#706e66')
    k.box(-0.28, 2.05, -1.478, 1.35, 0.092, 0.138, white)
    k.at(-0.31, -0.182, -1.534, 0, () => {
      houseDoor(k, 0, 0, grey, white, false)
      k.box(0, 1.605, 0.086, 0.169, 0.344, 0.023, 'glass:#34444a')
      k.box(0.553, 1.308, 0.034, 0.129, 0.094, 0.041, '#5e5140')
      k.sign(0.553, 1.308, 0.057, 0.119, 0.087, '16', '#393534', white, 0, { border: false })
    })
    k.at(0.343, 0, -2.314, Math.PI / 2, () => glazed(k, 0, 0.727, 0.515, 0.871, { frame: white, transom: 0.6 }))

    k.box(-6.29, 1.949, -8.614, 4.75, 4.742, 10.46, plaster)
    for (const z of [-6, -11.23])
      k.at(-6.29, 0, z, 0, () =>
        pitched(k, { ...roof, w: 2.375, d: 2.615, eaves: 4.32, ridge: 6.52, over: 0.022 })
      )
    k.at(-8.665, 0, -8.614, -Math.PI / 2, () => {
      for (const x of [-3.55, -0.67, 2.98]) for (const y of [0.631, 2.694]) light(x, y, 0.903)
    })
    k.at(-6.29, 0, -13.844, Math.PI, () => {
      for (const x of [-1.24, 1.24]) for (const y of [0.631, 2.694]) light(x, y)
    })
  })
}

export default {
  homes: { w179316473: oldSchoolHouse },
  *paint(k) {
    lawn(k)
    yield
    approach(k)
    yield
    // The clipped hedge and brick edging wrap the inside of the bend.
    // The irregular shrubs nearer High Street flank a break to the garden.
    clippedHedge(k, bend, 2.17, 1.01, '#847242')
    along(k, bend, 0.75, (w) => k.box(0, 0.019, -0.465, w, 0.227, 0.266, coat('gault:#bcad84').tint))
    thicket(k, bank, 1.69, 1.62, { size: 0.67, sprays: 5, core: ['#52693b', '#617135', '#74802b'] })
    clippedHedge(k, low, 1.15, 1.17, '#687346')
    yield
    const stand = ([x, z]: Vec2, paint: () => void) =>
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, porchYaw, paint))
    stand(pole, () => {
      k.cyl(0, 3.82, 0, 0.078, 0.119, 7.88, 'bark:#645144', 9)
      for (const y of [1.35, 1.63, 6.89, 7.09, 7.57]) k.cyl(0, y, 0, 0.113, 0.113, 0.04, 'metal:#706860', 9)
      k.box(0, 1.49, 0.108, 0.156, 0.36, 0.02, '#d7d7cb')
      k.box(0, 1.371, 0.122, 0.14, 0.08, 0.008, '#4e729d')
    })
    stand(lamp, () => {
      const steel = 'metal:#c7c7bd'
      k.cyl(0, 2.818, 0, 0.04, 0.073, 5.85, steel, 9)
      k.cyl(0, 0.64, 0, 0.086, 0.086, 1.48, steel, 9)
      k.box(0, 5.77, 0, 0.33, 0.073, 0.23, steel)
      k.box(0, 5.721, 0, 0.29, 0.035, 0.19, '#e6e5dc')
    })
    stand(plate, () => {
      for (const side of [-1, 1]) k.box(side * 0.397, 0.337, 0, 0.067, 0.832, 0.059, '#c8c5b1')
      k.box(0, 0.697, 0.037, 1.056, 0.201, 0.047, '#f1ede2')
      k.sign(0, 0.697, 0.064, 1.019, 0.17, 'VICARAGE DRIVE', '#191a20', '#f3eee1', 0, { border: false })
    })
  },
} satisfies Place
