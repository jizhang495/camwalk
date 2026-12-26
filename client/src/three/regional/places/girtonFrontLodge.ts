import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { glazed, houseDoor, pave, pitched, sheet, stack, threshold, walls } from '../placeParts'

// Waterhouse's Front Lodge, west of Tower Drive. Girton College's 2025
// heritage statement describes two storeys, two stacks, moulded red brick,
// segmental heads, an open gabled porch and the Huntingdon Road crest.
// https://docs.planning.org.uk/20250828/179/T16HL6DXIZM00/6ttazxojchbabong.pdf#page=3
// https://historicengland.org.uk/listing/the-list/list-entry/1127293
// The residence is distinct from the Porters' Lodge at the college tower.
// https://www.girton.cam.ac.uk/sites/default/files/2023-09/_NewVisitormap.pdf
// T plan from OSM w155223742, regional EA 1 m range 5.2–7 m at b4224293.
// Allow for the steep roof and the lower rear range. Porch depth, rear
// fenestration, colours and stack positions are estimates. The crest is
// indicated by a plain shield without guessed arms.
const brick = 'brick:#9e503e'
const red = 'brick:#7a392e'
const clay = 'plain:#774638'
const trim = '#703d33'
const stone = 'stone:#d9bf93'
const wood = '#554132'

function casement(k: Kit, x: number, y: number, w: number, h: number, lights = 2) {
  glazed(k, x, y, w, h, { frame: '#efe4ca', lights, transom: 0.69, sill: stone })
  // Spring the segmental brick ring just outside the two jambs.
  const span = w + 0.18
  for (let i = 0; i < 9; i++) {
    const t = (i - 4) / 4.5
    k.box(
      x + (span * t) / 2,
      y + h + 0.075 + 0.1 * (1 - t * t),
      0.047,
      span / 9 - 0.008,
      0.17,
      0.1,
      i === 4 ? red : brick,
      0,
      0,
      Math.atan((-0.4 * t) / span)
    )
  }
}

function porch(k: Kit, base: number) {
  houseDoor(k, 0, base, '#415044', wood, false)
  const y = base + 2.42
  k.at(0, 0, 0.64, Math.PI / 2, () =>
    pitched(k, {
      w: 0.66,
      d: 0.92,
      eaves: y,
      ridge: y + 0.83,
      finish: clay,
      wall: 'board:#714734',
      trim: wood,
      over: 0.13,
      verge: 0.11,
    })
  )
  k.box(0, y - 0.06, 1.32, 1.86, 0.14, 0.13, wood)
  for (const s of [-1, 1]) {
    k.box(s * 0.79, y - 0.06, 0.67, 0.12, 0.14, 1.31, wood)
    k.rod(s * 0.79, y - 0.75, 0.04, s * 0.79, y - 0.08, 1.13, 0.075, wood, 4)
    k.box(s * 0.79, y - 0.5, 0.06, 0.13, 0.8, 0.12, wood)
  }
  k.box(0, y + 0.34, 1.34, 0.08, 0.74, 0.09, wood)
}

export default {
  homes: {
    w155223742(k, site) {
      const eaves = 4.93
      walls(k, site, eaves, (face, base, i) => {
        const h = i >= 5 ? 4.42 : eaves
        const w = face.w
        k.box(0, (base + h) / 2, -0.093, w, h - base, 0.186, brick)
        k.box(0, 0.16, 0.015, w, 0.28, 0.06, red)
        k.box(0, h - 0.15, 0.035, w, 0.11, 0.08, red)
        k.box(0, h - 0.05, 0.06, w, 0.07, 0.12, brick)
        if (i === 2) {
          porch(k, threshold(k, site, face, 0))
          for (const s of [-1, 1]) {
            casement(k, s * 2.67, 0.88, 1.6, 1.37, 3)
            casement(k, s * 2.67, 3, 1.35, 1.28)
            k.rod(s * (w / 2 - 0.13), base, 0.14, s * (w / 2 - 0.13), 4.79, 0.14, 0.047, 'metal:#393934')
          }
          // Work in the frame of the long face towards Tower Drive.
          k.at(0, 0, -2.59, 0, () => {
            pitched(k, { w: w / 2, d: 2.6, eaves, ridge: 7.35, finish: clay, wall: brick, over: 0.19, trim })
            stack(k, -1.9, 0, 5.4, 8.22, brick, 3)
            stack(k, 2.95, 0, 5.6, 8.01, brick, 2)
          })
          // Close the shoulders between the two roofs where the lower
          // rear eaves run into the back slope of the street range.
          k.box(-0.15, 4.65, -5.09, 5.73, 0.59, 0.18, brick)
          k.at(-0.15, 0, -6.04, Math.PI / 2, () => {
            pitched(k, {
              w: 2.32,
              d: 2.84,
              eaves: 4.42,
              ridge: 6.63,
              finish: clay,
              wall: brick,
              over: 0.15,
              trim,
            })
          })
        } else if (i === 1 || i === 3) {
          casement(k, 0, 0.83, 1.92, 1.43, 3)
          casement(k, 0, 3.03, 1.32, 1.38)
          if (i === 1) {
            k.box(0, 5.69, 0.056, 0.73, 0.087, 0.15, stone)
            k.box(0, 5.46, 0.055, 0.52, 0.4, 0.12, stone)
            sheet(
              k,
              [
                [-0.26, 5.27, 0.115],
                [0, 5.04, 0.115],
                [0.26, 5.27, 0.115],
              ],
              stone
            )
          }
        } else if (i === 6) {
          for (const x of [-1.27, 1.27]) {
            casement(k, x, 0.89, 1.12, 1.24)
            casement(k, x, 2.9, 0.98, 1.06)
          }
        } else if (i === 5 || i === 7) casement(k, 0, 1.14, 0.86, 1.01)
      })
    },
  },
  *paint(k) {
    // Estimated short walk from the porch to the existing asphalt.
    pave(
      k,
      [
        [-2359.52, -2663.84],
        [-2358.38, -2665.16],
        [-2355.2, -2662.4],
        [-2356.34, -2661.08],
      ],
      -0.03,
      'aggregate:#c6b599'
    )
    yield
  },
} satisfies Place
