import type { Kit } from '../kit'
import { shelf } from '../regional/eddingtonElevations'
import { coat, panel as brickwork } from '../regional/homeFinish'
import { panel, windowGlass } from '../wallPanel'
import { collegeGlazing } from './collegeGlazing'
import type { BuildingDetail } from './types'

// John Sutton, 3 July 2023, through the Hobson Street service gate.
// https://www.geograph.org.uk/photo/7530116
const buff = coat('gault:#f2d79f:#fff0d2:0.60')
const sideBrick = coat('gault:#d2c19f:#e9dfc8:0.46')
const frame = 'enamel:#26292b',
  surround = '#fff3df',
  width = 1.59,
  sill = 3.59,
  head = 13.28,
  roof = 13.58,
  face = 0.17

// A continuous pale lining between the brick piers. Each tall light has
// a narrow opening leaf and three horizontal slots above its dark head.
function stack(k: Kit, x: number, bay: number) {
  // Return the lining all the way to the frames, standing 28 mm proud.
  for (const side of [-1, 1])
    k.box(x + side * (width / 2 + 0.043), (sill + head) / 2, 0.114, 0.086, head - sill, 0.168, surround)
  k.box(x, head + 0.043, 0.114, width + 0.172, 0.086, 0.168, surround)
  const leaf = bay % 2 ? 1 : -1
  const broad = width / 2 - 0.073 + 0.38,
    narrow = width / 2 - 0.073 - 0.38
  for (let floor = 0; floor < 3; floor++) {
    const bottom = sill + 3.32 * floor
    const top = bottom + 2.11
    const mid = (top + bottom) / 2
    const end = floor === 2 ? head : bottom + 3.32
    panel(k, x, mid, 0.03, width, top - bottom, frame)
    // The broad panes on either side of the pipe reflect different things.
    // Keep the narrow opening lights separate from the pale drawn folds.
    const centre = x - (leaf * narrow) / 2
    if ((bay === 1 && floor === 2) || (bay === 2 && floor < 2)) {
      collegeGlazing(k, centre, mid, 0.048, broad, 1.956, {
        style: 'sash',
        seed: 0,
        curtain: 'drawn',
        curtainTint: 'glass:#d3eae0',
      })
    } else {
      const tint = floor === 2 ? 'glass:#c5e1f1' : (floor + bay) % 3 ? 'glass:#9bb9b6' : 'glass:#657781'
      windowGlass(k, centre, mid, 0.048, broad, 1.956, 0, false, tint)
    }
    windowGlass(k, x + (leaf * broad) / 2, mid, 0.048, narrow, 1.956, 0, false, 'glass:#849da5')
    k.box(x + leaf * 0.38, mid, 0.069, 0.063, 1.99, 0.051, frame)
    k.box(x, bottom + 0.036, 0.106, width, 0.072, 0.193, frame)
    panel(k, x, (top + end) / 2, 0.03, width, end - top, '#f4e5d1')
    for (const y of [0.077, 0.192, 0.307]) panel(k, x, top + y, 0.043, width - 0.055, 0.04, '#564d44')
    panel(k, x, top + 0.19, 0.055, 0.045, 0.38, surround)
  }
}

export default {
  id: 'w1476229095',
  name: 'Yusuf Hamied Court from Hobson Street',
  view: [269.45, -290.93, 305.85, -309.1, 8.6],
  // The gallery ends short of the fourth, unsigned shop. The two
  // middle cuts meet under Kimchili's continuous window at the bend.
  shopOpenings: [
    { from: [329.25, -367.94], to: [312.84, -368.09], head: 2.766, span: [0.284, 0.74] },
    { from: [329.25, -367.94], to: [312.84, -368.09], head: 2.766, span: [0.8, 1] },
    { from: [312.84, -368.09], to: [297.3, -366.48], head: 2.766, span: [0, 0.225] },
    { from: [312.84, -368.09], to: [297.3, -366.48], head: 2.766, span: [0.257, 0.981] },
  ],
  facade(k, { x, z, w, h }) {
    // Only edge 2. Keep the King Street shops in EastFrontages and the
    // existing shell elsewhere around the court.
    if (Math.abs(x - 305.79) > 0.1 || Math.abs(z + 312.205) > 0.1) return false
    const half = w / 2
    let left = -half
    for (const [i, u] of [-3.74, -0.24, 3.24, 6.46].entries()) {
      brickwork(k, left, u - width / 2, sill, head, face, buff)
      stack(k, u, i)
      left = u + width / 2
    }
    brickwork(k, left, half, sill, head, face, buff)
    brickwork(k, -half, half, -0.18, sill, face, buff, 0, 0.82, 1)
    brickwork(k, -half, half, head, roof, face, buff)
    // The hopper is centred on the pier between the two unobscured bays.
    k.cyl(1.5, 6.475, 0.26, 0.075, 0.075, 13.05, frame, 8)
    k.box(1.5, 13.14, 0.29, 0.45, 0.384, 0.26, frame)
    for (const y of [3.72, 6.96, 10.26]) k.box(1.5, y, 0.255, 0.2, 0.052, 0.19, frame)

    // Close just this return into the old roof. The depth is estimated.
    // The 2023 skyline and EA samples behind this corner suggest a 13.75 m coping.
    const depth = 2.9
    for (const side of [-1, 1])
      k.at(side * half, 0, 0, (side * Math.PI) / 2, () => {
        brickwork(k, side < 0 ? 0 : -face, side < 0 ? face : 0, -0.18, h, 0, sideBrick)
        brickwork(k, side < 0 ? -depth : -face, side < 0 ? face : depth, h, roof, 0, sideBrick)
      })
    k.at(0, 0, -depth, Math.PI, () => brickwork(k, -half, half, h, roof, 0, sideBrick))
    shelf(k, 0, roof, w, -depth, -0.115, 'aggregate:#b3afa5')
    k.box(0, roof + 0.085, 0.07, w + 0.09, 0.17, 0.37, surround)
    return true
  },
} satisfies BuildingDetail
