import type { Kit } from '../kit'
import { onPlot } from '../regional/millRoadWork'
import { glazed, sheet, type P3 } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// Cambridge Technopark, viewed from the south in October 2020.
// https://www.geograph.org.uk/photo/6655199. The November 2025
// Bidwells particulars confirm the dark individual signs of units
// 2 to 4, lower ribbon windows and unbroken brick panels above.
const brick = 'brick:#997e67:#7f6c57:0.42'
const roof = 'ribbedMetal:#78746b'
const frame = 'enamel:#422f29'
const paint = 'enamel:#62453e'
const sill = 'stone:#a28d7c'
const zinc = 'metal:#afa99c'
const width = 68.76

// Three parallel workshop ridges run east-west in the December 2019
// Environment Agency profile of TL4555. The western office projects
// from the first two and the lower back room meets the third.
function spans(k: Kit) {
  for (const [start, ridge, stop, top] of [
    [0, 4.58, 10.64, 7.17],
    [10.64, 16.74, 22.54, 7.43],
    [22.54, 29.48, 36.43, 7.94],
  ]) {
    const point = (x: number, v: number, h = 4.67): P3 => [x, h, -v]
    sheet(k, [point(0, start), point(width, start), point(width, ridge, top), point(0, ridge, top)], roof)
    sheet(k, [point(0, ridge, top), point(width, ridge, top), point(width, stop), point(0, stop)], roof)
    k.box(width / 2, top, -ridge, width + 0.16, 0.13, 0.24, zinc)
    sheet(k, [point(width, start), point(width, stop), point(width, ridge, top)], brick)
    sheet(k, [point(0, stop), point(0, start), point(0, ridge, top)], brick)
    k.rod(width + 0.02, 4.7, -start, width + 0.02, top, -ridge, 0.082, paint, 6)
    k.rod(width + 0.02, top, -ridge, width + 0.02, 4.7, -stop, 0.082, paint, 6)
  }
}

function pier(k: Kit, x: number) {
  k.box(x, 3.07, 0.076, 0.49, 6.26, 0.23, paint)
  k.box(x, 6.2, 0.097, 0.63, 0.13, 0.36, zinc)
  k.cyl(x - 0.32, 2.96, 0.113, 0.055, 0.056, 6.17, frame, 7)
}

function light(k: Kit, x: number, w: number, base = 0.9) {
  glazed(k, x, base, w, 1.42, { frame, lights: Math.round(w / 0.82), sill, glass: 'glass:#364346' })
  k.box(x, base + 1.48, 0.058, w + 0.12, 0.12, 0.14, frame)
}

function entrance(k: Kit, x: number, floor: number, unit?: number) {
  const high = 2.34 - floor
  k.at(x, 0, 0, 0, () => {
    k.box(0, (2.34 + floor) / 2, 0.048, 1.72, high, 0.11, frame)
    for (const side of [-1, 1]) {
      k.box(0.417 * side, (2.34 + floor) / 2, 0.111, 0.749, high - 0.17, 0.023, 'glass:#313936')
      k.box(0.097 * side, 1.12, 0.179, 0.036, 0.51, 0.061, zinc)
    }
    k.box(0, 1.11, 0.133, 1.62, 0.087, 0.057, paint)
    k.box(0, 2.4, 0.282, 2.22, 0.18, 0.81, frame)
    k.box(0, 2.307, 0.459, 0.69, 0.025, 0.19, '#cec6af')
    if (unit) {
      k.box(0, 2.942, 0.103, 1.29, 0.925, 0.21, frame)
      k.sign(0, 2.949, 0.215, 0.54, 0.63, String(unit), 'transparent', '#dfab54', 0, {
        weight: 700,
        border: false,
      })
    }
  })
}

function office(k: Kit, base: number, floor: number) {
  k.box(-4.6, (base + 7.27) / 2, -6.565, 9.24, 7.27 - base, 31.95, brick)
  k.box(-4.6, 7.295, -6.565, 9.36, 0.14, 32.06, 'aggregate:#807e76')
  k.box(-3.11, (base + 4.64) / 2, -29.48, 6.24, 4.64 - base, 13.9, brick)
  k.box(-3.11, 4.69, -29.48, 6.37, 0.14, 14.04, 'aggregate:#7f7c75')
  k.at(-4.6, 0, 9.41, 0, () => {
    for (const y of [0.95, 4.64]) for (const x of [-2.18, 2.17]) light(k, x, 3.58, y)
    k.box(0, 7.28, 0.033, 9.39, 0.132, 0.19, sill)
    for (const x of [-4.4, 4.38]) k.cyl(x, 3.6, 0.093, 0.056, 0.056, 7.43, frame, 8)
  })
  // Low return to the workshop entrance beside the projecting office.
  k.at(0.02, 0, 9.41, Math.PI / 2, () => {
    entrance(k, 4.29, floor, 2)
    light(k, 1.64, 2.18)
    light(k, 7.04, 3)
    pier(k, 8.91)
  })
  k.at(-9.22, 0, -22.54, -Math.PI / 2, () => {
    for (let i = 0; i < 6; i++) for (const y of [0.95, 4.64]) light(k, 2.67 + i * 5.32, 3.33, y)
  })
}

export default {
  id: 'w169740928',
  name: 'Cambridge Technopark',
  aliases: ['Technopark Newmarket Road'],
  view: [3222.3, -948.21, 3202.16, -981.5, 1.67],
  wall: brick,
  roof,
  eaves: 4.67,
  roofRise: 3.27,
  mass(k, site) {
    onPlot(k, site, site.points[1], site.points[2], ({ foot, floor }) => {
      const base = Math.min(
        foot([0, 0], [width, 0]),
        foot([width, 0], [width, 36.43]),
        foot([width, 36.43], [-6.24, 36.43]),
        foot([-9.22, 22.54], [-9.22, -9.41]),
        foot([-9.22, -9.41], [0, -9.41])
      )
      k.box(width / 2, (base + 4.67) / 2, -18.215, width, 4.67 - base, 36.43, brick)
      spans(k)
      office(k, base, floor(0.3, -5.12))
      k.box(width / 2, 5.43, -0.136, width, 1.52, 0.272, brick)
      k.box(width / 2, 6.21, -0.115, width + 0.08, 0.081, 0.322, zinc)
      const bay = width / 7
      for (let i = 0; i < 7; i++) {
        const x = i * bay
        pier(k, x + 0.31)
        light(k, x + 2.77, 3.24)
        entrance(k, x + 5.27, floor(x + 5.27), i < 2 ? i + 3 : undefined)
        light(k, x + 7.87, 2.6)
      }
      pier(k, width - 0.31)
      // Rear access and downpipes are estimates on the service side.
      k.at(width, 0, -36.43, Math.PI, () => {
        for (let i = 0; i < 7; i++) {
          const x = (i + 0.5) * bay
          if (i === 1 || i === 5) k.box(x, 1.82, 0.047, 3.65, 3.76, 0.092, 'ribbedMetal:#837f7a')
          else light(k, x, 3.14, 2.16)
          k.cyl(x - 4.63, 2.29, 0.11, 0.063, 0.063, 4.86, frame, 7)
        }
        k.box(width / 2, 4.65, 0.052, width, 0.163, 0.17, frame)
      })
    })
    return true
  },
} satisfies BuildingDetail
