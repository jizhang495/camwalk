import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import { side, type Plan } from '../conduitShell'
import type { Place } from '../placePainters'
import { garageDoor, glazed, houseDoor, pitched, sheet } from '../placeParts'

// The three listed houses on the west side, identified by their footprints
// and the listed positions. No signs, map pins or way through the Wilderness.
// Cambridge City Council, Conduit Head Road appraisal, January 2024 pp 12–13, 23
// https://www.greatercambridgeplanning.org/media/hrvfkgtz/conduit-head-road-conservation-area-appraisal.pdf
// Mapped edges at b4224293. Heights from the EA 1 m composite (2022), treating
// the upper ranges at Willow House and Shawms as rooftop rooms. Bay spacing,
// frames, colours, hidden elevations and exact changes in level are estimates.

const render = 'plaster:#f5f2e9'
const steel = 'metal:#41494b'
const felt = 'matte:#646765'

function frame(k: Kit, b: Feature, edge: number, draw: () => void) {
  const a = b.points[edge]
  k.at(a[0], 0, a[1], yawOf(a, b.points[(edge + 1) % b.points.length]), draw)
}

function range(k: Kit, p: Plan, h: number, finish = render, base = -0.65) {
  const [a, b, c, d] = p
  k.box((a + b) / 2, (base + h) / 2, (c + d) / 2, b - a, h - base, d - c, finish)
  k.box((a + b) / 2, h + 0.02, (c + d) / 2, b - a + 0.04, 0.04, d - c + 0.04, felt)
  for (const edge of ['front', 'back', 'right', 'left'] as const)
    side(k, p, edge, (w) => k.box(0, h + 0.08, -0.06, w, 0.2, 0.15, finish))
}

function lights(k: Kit, at: number, y: number, width: number, h = 1.5, n = 3, paint = steel) {
  glazed(k, at, y, width, h, { frame: paint, lights: n, sill: 'stone:#dbdacd' })
}

// Salix, 1934 and 1936. South windows turn both outside corners. The
// east door is tucked in the angle below a quarter-circle cantilever.
// https://capturingcambridge.org/madingley-road/conduit-head-road/salix-brandon-house-conduit-head-road/
function salix(k: Kit, b: Feature) {
  frame(k, b, 1, () => {
    const main: Plan = [-5.8, 0, -9.2, 2.15],
      east: Plan = [0, 14.6, -5.1, 0],
      hall: Plan = [-0.6, 4.3, -11.8, -5.1]
    range(k, main, 5.75)
    range(k, hall, 5.69)
    range(k, east, 2.9)
    side(k, main, 'front', () => {
      for (const y of [0.89, 3.65]) {
        lights(k, -1.63, y, 1.94)
        lights(k, 1.47, y, 2.77)
      }
      k.box(0, 0.83, 0.05, 5.8, 0.11, 0.15, render)
    })
    side(k, main, 'left', () => {
      lights(k, -2.7, 0.9, 3.7)
      for (const x of [-3.2, 0.4, 3.7]) lights(k, x, 3.65, 1.9)
    })
    side(k, main, 'right', () => {
      for (const y of [0.89, 3.65]) lights(k, -4.6, y, 2.05)
      lights(k, -1.2, 3.02, 1.45, 2.17, 2)
      k.box(-1.35, 5.34, 1.42, 3.7, 0.15, 2.84, render)
    })
    side(k, main, 'back', () => lights(k, 0, 3.6, 2.65))
    side(k, east, 'front', (w) => {
      for (let i = 0; i < 5; i++) lights(k, -w / 2 + 1.55 + i * 2.96, 0.89, 2.35)
      k.box(0, 0.83, 0.05, w, 0.11, 0.16, render)
      k.box(0, 3.86, -0.2, w, 0.06, 0.06, steel)
      for (let i = 0; i <= 10; i++)
        k.box(-w / 2 + 0.04 + (i * (w - 0.08)) / 10, 3.43, -0.2, 0.04, 0.87, 0.04, steel)
    })
    side(k, east, 'right', () => lights(k, -1.45, 0.89, 2.08))
    side(k, east, 'back', () => {
      for (const x of [-5.4, -2.1, 1.2]) lights(k, x, 1.24, 1.65, 1, 2)
    })
    side(k, hall, 'right', () => {
      lights(k, -2.38, 0.05, 1.46, 2.23, 2)
      garageDoor(k, 1.06, 0, 3.67, '#707777')
      lights(k, 0.76, 3.68, 3.8)
      for (let i = 0; i < 9; i++) {
        const tip = (j: number, y: number): [number, number, number] => [
          -3.35 + 2.22 * Math.cos((j * Math.PI) / 18),
          y,
          2.22 * Math.sin((j * Math.PI) / 18),
        ]
        sheet(k, [[-3.35, 2.57, 0], tip(i + 1, 2.57), tip(i, 2.57)], felt)
        sheet(k, [[-3.35, 2.43, 0], tip(i, 2.43), tip(i + 1, 2.43)], render)
        sheet(k, [tip(i + 1, 2.43), tip(i, 2.43), tip(i, 2.57), tip(i + 1, 2.57)], render)
      }
    })
    side(k, hall, 'back', () => {
      lights(k, 0, 3.57, 2.87)
      lights(k, -0.9, 1.24, 1.2, 1, 2)
    })
  })
}

// Willow House, 1932. The raised bedroom and its balcony interrupt the
// horizontal bands facing the garden. Five tall casements face north.
// https://historicengland.org.uk/listing/the-list/list-entry/1331936
function willow(k: Kit, b: Feature) {
  frame(k, b, 1, () => {
    const house: Plan = [0, 16.35, -6.12, 0],
      porch: Plan = [-2.7, 2.3, -11, -6.12],
      addition: Plan = [-5.6, 0, -6.5, -2.1],
      upper: Plan = [4.18, 8.2, -6.1, 0]
    range(k, house, 5.91)
    range(k, addition, 2.93)
    range(k, porch, 3.1)
    range(k, upper, 7.98, render, 5.93)
    side(k, house, 'front', () => {
      for (const x of [-6.09, 2, 6.08]) {
        lights(k, x, 0.77, 3.58, 1.72, 4)
        lights(k, x, 3.93, 3.5, 1.17, 4)
      }
      lights(k, -2, 0.06, 3.43, 2.47, 4)
      lights(k, -2, 3.49, 3.45, 0.65, 5)
      lights(k, -2, 4.83, 3.57, 2.39, 4)
      k.box(-2, 4.64, 0.71, 4.07, 0.2, 1.48, render)
      k.box(-2, 5.08, 1.39, 4.07, 0.8, 0.13, render)
      for (const x of [-3.98, -0.02]) k.box(x, 5.08, 0.7, 0.11, 0.8, 1.4, render)
    })
    side(k, house, 'back', () => {
      for (const x of [-6.2, -3.1, 0, 3.1, 6.2]) lights(k, x, 3.27, 1.23, 2.14, 2)
      for (const x of [-5.85, -1.56, 2.6]) lights(k, x, 0.97, 3.35, 1.38, 4)
    })
    side(k, porch, 'back', () => {
      lights(k, 0.41, 0.04, 1.86, 2.3, 2)
      k.box(0.41, 2.54, 0.7, 3.12, 0.15, 1.45, render)
    })
    side(k, house, 'right', () => {
      lights(k, 0, 0.9, 3.43)
      lights(k, 0, 3.74, 3.25)
    })
    side(k, house, 'left', () => lights(k, 0, 3.73, 3.45))
    side(k, addition, 'front', () => lights(k, 0, 0.7, 4.36, 1.65, 5))
    side(k, addition, 'left', () => lights(k, 0, 1.1, 2.23, 1.33))
    side(k, porch, 'right', () => lights(k, 0, 1.18, 2.4, 1.14))
    side(k, upper, 'right', () => {
      lights(k, 0, 6.12, 1.46, 1.67, 2)
      k.box(0, 7.98, 1.68, 4.2, 0.17, 3.39, render)
    })
    side(k, upper, 'back', () => lights(k, 0, 6.44, 2.5, 0.98))
  })
}

// Shawms, 1938. The roof room is bowed on the south side. Project the
// timber courses at the sills and between floors, leaving the sliders flush.
// https://historicengland.org.uk/listing/the-list/list-entry/1268363
function shawms(k: Kit, b: Feature) {
  frame(k, b, 3, () => {
    const timber = 'matte:#785443',
      frame = '#efe5cf'
    const p: Plan = [0, 18.3, -7.35, 0]
    range(k, p, 5.57, timber)
    for (const edge of ['front', 'back', 'left', 'right'] as const)
      side(k, p, edge, (w) => {
        for (const y of [0.17, 0.38, 2.39, 2.6, 2.81, 3.02, 5.09, 5.3, 5.51])
          k.box(0, y, 0.012, w, 0.024, 0.025, '#45382d')
      })
    side(k, p, 'front', () => {
      for (let i = -2; i <= 2; i++) {
        lights(k, i * 3.56, 3.18, 3.54, 1.78, 4, frame)
        lights(k, i * 3.56, 0.56, i < 0 ? 2.85 : 3.52, 1.7, i < 0 ? 3 : 4, frame)
      }
    })
    side(k, p, 'back', () => {
      for (const x of [-5.86, -0.4, 5.06]) lights(k, x, 3.19, 4.96, 1.77, 4, frame)
      for (const x of [-6.7, -2.3, 5.77]) lights(k, x, 0.68, 4.35, 1.54, 4, frame)
      lights(k, 1.73, 0.04, 2.09, 2.15, 2, frame)
      k.box(1.73, 2.43, 0.82, 3.1, 0.13, 1.71, frame)
      for (const x of [0.38, 3.08]) k.box(x, 1, 1.44, 0.07, 2.81, 0.07, steel)
    })
    side(k, p, 'left', () => lights(k, 1.4, 3.19, 2.17, 1.75, 2, frame))
    side(k, p, 'right', () => lights(k, 0.8, 0.64, 3.31, 1.72, 3, frame))
    const top: Plan = [6.46, 12.14, -5.35, -2.14]
    range(k, top, 8.02, timber, 5.6)
    k.box(6, 6.69, -4.11, 0.93, 3.93, 0.86, 'stone:#959283')
    side(k, top, 'front', () => {
      for (let i = -2; i <= 2; i++) {
        const z = 0.56 - 0.097 * i * i
        k.at(i * 1.13, 0, z, Math.atan(0.172 * i), () => {
          lights(k, 0, 5.86, 1.18, 2.04, 1, frame)
          k.box(0, 7.99, -0.43, 1.24, 0.16, 0.94, felt)
          k.box(0, 5.74, -0.43, 1.24, 0.23, 0.94, timber)
        })
      }
    })
  })
}

// Unidentified neighbours. Roof direction, brick, doors facing the drive
// and lane respectively, and all joinery inferred from plan and local scale.
function drive(k: Kit, b: Feature) {
  frame(k, b, 7, () => {
    const wall = 'brick:#a67858'
    k.box(7.45, 2.5, -3.16, 14.9, 6.4, 6.32, wall)
    k.at(7.45, 0, -3.16, 0, () =>
      pitched(k, { w: 7.45, d: 3.16, eaves: 5.7, ridge: 7.1, finish: 'slate:#676368', wall })
    )
    for (const x of [2.29, 7.45, 12.61]) {
      lights(k, x, 0.56, 3.54, 1.86, 4)
      lights(k, x, 3.57, 2.79)
    }
    for (const s of [-1, 1])
      k.at(7.45 + s * 7.45, 0, -3.16, (s * Math.PI) / 2, () => {
        lights(k, -0.9, 3.7, 1.67, 1.21, 2)
        lights(k, 1.24, 0.89, 1.94, 1.47, 2)
      })
    k.at(7.45, 0, -6.32, Math.PI, () => {
      for (const x of [-4.58, 4.58]) for (const y of [0.94, 3.58]) lights(k, x, y, 2.61)
      range(k, [-2.1, 2.1, 0, 2.2], 5.36, 'plaster:#dbd6bf')
      k.at(0, 0, 2.2, 0, () => {
        houseDoor(k, -0.71, 0, '#285858')
        lights(k, 0.68, 0.36, 1.06, 1.69, 1)
        lights(k, 0, 3.54, 2.14, 1.28, 2)
      })
    })
  })
}
function lane(k: Kit, b: Feature) {
  frame(k, b, 1, () => {
    const wall = 'stock:#c6b485'
    k.box(8.54, 2.3, -4.62, 17.08, 5.8, 9.24, wall)
    k.at(8.54, 0, -4.62, 0, () =>
      pitched(k, { w: 8.54, d: 4.62, eaves: 5.2, ridge: 6.1, finish: 'metal:#64695f', wall })
    )
    garageDoor(k, 2.6, 0, 4.22, '#715344')
    houseDoor(k, 7.24, 0, '#333939')
    k.box(7.35, 2.36, 0.63, 3, 0.18, 1.31, '#51483e')
    for (const x of [2.6, 7.24, 11.34, 15.04]) lights(k, x, 3.26, 2.45, 1.42)
    lights(k, 12.55, 0.79, 5.88, 1.48, 6)
    k.at(8.54, 0, -9.24, Math.PI, () => {
      for (const x of [-6, -2, 2, 6]) {
        lights(k, x, 0.23, 3.54, 1.95, 3)
        lights(k, x, 3.26, 2.67, 1.48)
      }
    })
    for (const s of [-1, 1])
      k.at(8.54 + s * 8.54, 0, -4.62, (s * Math.PI) / 2, () => {
        lights(k, 0, 3.25, 3.4, 1.43)
        lights(k, -1.85, 1.2, 1.8, 1, 2)
      })
  })
}
export default {
  homes: { w176206691: salix, w334571165: willow, w176206717: shawms, w176206707: drive, w176206721: lane },
} satisfies Place
