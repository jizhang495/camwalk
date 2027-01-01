import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { weepingWillow } from '../lutyensGarden'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { panel } from '../../blocks/botolphMasonry'
import { centre, depth, desk, entrance, half, lowTree, opening, shaft, yaw } from './plans/westCourtReception'

// West Court, Jesus Lane. The college's gallery shows the inscription, brick
// cheeks and three tiers of glass. The 1 m EA survey gives the setback and
// two roof levels. The lantern sits in the gap between two OSM outlines.
// https://www.jesus.cam.ac.uk/conferences-and-events/events/frankopan-hall
// https://nickkane.co.uk/wp-content/uploads/2019/06/jes40.jpg
// https://nickkane.co.uk/wp-content/uploads/2019/06/jes43.jpg
const brick = 'brick:#ad6e55',
  dark = 'metal:#403734',
  oak = '#bf9365',
  lightOak = '#dab784',
  cream = '#ead6af',
  lamp = '#fff9d8'
const sides = [-1, 1]

function inscription(k: Kit) {
  k.box(0, 2.9, -0.242, 4.48, 0.69, 0.53, 'portland:#e2c9a6')
  k.box(0, 3.255, -0.17, 4.53, 0.092, 0.5, dark)
  k.box(0, 2.58, -0.122, 4.49, 0.07, 0.37, cream)
  for (const s of sides)
    k.sign(s * 1.06, 2.9, 0.032, 1.49, 0.267, s < 0 ? 'W E S T' : 'C O U R T', 'transparent', '#48352a', 0, {
      font: 'Georgia,serif',
      height: 0.81,
      weight: 600,
      border: false,
    })
  // Shield set into the middle of the stone band.
  panel(k, 0, 2.955, 0.034, 0.319, 0.217, '#9a342d')
  k.tri([-0.16, 2.846, 0.034], [0, 2.707, 0.034], [0.16, 2.846, 0.034], '#9a342d')
  panel(k, 0, 3.015, 0.039, 0.27, 0.065, '#4f4943')
  for (const x of [-0.075, 0.075]) panel(k, x, 2.91, 0.039, 0.05, 0.056, cream)
  panel(k, 0, 2.82, 0.039, 0.048, 0.06, cream)
}

function passage(k: Kit) {
  for (const s of sides) {
    k.box((s * (half + 2.2)) / 2, 4.86, -0.31, half - 2.2, 10.08, 0.62, brick)
    k.box(s * (half - 0.13), 4.86, -(depth + 0.62) / 2, 0.26, 10.08, depth - 0.62, brick)
    // The glass is parked beside the opening so that the existing route stays clear.
    const side = 2.2 - opening
    k.box(s * (opening + side / 2), 1.24, -0.43, side, 2.65, 0.048, 'glass:#536064')
    for (const u of [opening, 2.174]) k.box(s * u, 1.245, -0.395, 0.047, 2.67, 0.087, dark)
    for (const y of [0.16, 1.43, 2.485]) k.box(s * (opening + side / 2), y, -0.39, side, 0.047, 0.053, dark)
    k.box(s * 2.296, 1.05, 0.027, 0.131, 0.24, 0.066, dark)
    k.box(s * 2.296, 1.092, 0.065, 0.086, 0.053, 0.014, '#718c85')
    // Open sides onto the courtyard at the back of the ground floor.
    k.box((s * (shaft + half)) / 2, 2.87, centre, half - shaft, 0.39, depth, '#dac9b5')
    k.box((s * (shaft + half)) / 2, 8.01, centre, half - shaft, 3.6, depth - 1.3, brick)
    k.box((s * (shaft + half)) / 2, 6.16, centre, half - shaft, 0.16, depth - 1.3, '#c8b7a4')
    for (const t of sides) k.box(s * shaft, 2.99, centre + t * shaft, 0.237, 6.3, 0.237, oak)
  }
  // The west cheek returns into the angled gable of No. 22.
  k.box(-half - 0.034, 4.86, -0.056, 0.19, 10.08, 0.116, brick)
  // The open landing wraps the central light well.
  for (let side = 0; side < 4; side++) {
    const angle = (side * Math.PI) / 2
    k.at(shaft * Math.sin(angle), 0, centre + shaft * Math.cos(angle), angle, () => {
      k.box(0, 2.87, 0, 4.15, 0.39, 0.27, oak)
      k.box(0, 4.02, 0, 4.15, 0.078, 0.095, lightOak)
      for (let i = -15; i <= 15; i++) panel(k, i * 0.12, 3.52, 0, 0.039, 0.94, lightOak)
    })
  }
  k.box(0, 6.42, -depth + 0.13, 2 * half, 6.98, 0.26, brick)
  k.box(0, 2.796, -depth + 0.43, 2 * half, 0.27, 0.86, '#d4bda2')
  for (const s of sides) k.box((s * (half + shaft)) / 2, 9.9, -depth / 2, half - shaft, 0.105, depth, dark)
  inscription(k)
}

// The taller storey is glazed on all four sides, with a square oak ceiling.
function glazing(k: Kit, w: number, base: number, top: number) {
  const y = (base + top) / 2,
    h = top - base
  panel(k, 0, y, -0.31, w, h, 'plateGlass:#7d9daa')
  for (let i = -2; i <= 2; i++)
    k.box((i * w) / 4, y, -0.153, Math.abs(i) === 2 ? 0.16 : 0.093, h, 0.34, lightOak)
  k.box(0, base + 0.054, -0.153, w + 0.16, 0.11, 0.34, oak)
}

function lantern(k: Kit) {
  glazing(k, 4.32, 3.29, 6.42)
  glazing(k, 4.32, 6.42, 9.86)
  const w = 4.47,
    d = 5.38
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2
    k.at((w / 2) * Math.sin(a), 0, centre + (d / 2) * Math.cos(a), a, () =>
      glazing(k, i % 2 ? d : w, 9.86, 15.21)
    )
  }
  k.box(0, 15.355, centre, w + 0.24, 0.31, d + 0.24, oak)
  k.box(0, 15.555, centre, w + 0.31, 0.09, d + 0.31, dark)
  for (const y of [9.85, 15.15]) {
    for (const s of sides) {
      k.box(0, y, centre + (s * d) / 2, w + 0.18, 0.21, 0.24, oak)
      k.box((s * w) / 2, y, centre, 0.24, 0.21, d + 0.18, oak)
    }
  }
  for (let j = -1; j <= 1; j++) {
    k.box((j * w) / 4, 15.138, centre, 0.13, 0.147, d, lightOak)
    k.box(0, 15.137, centre + (j * d) / 4, w, 0.15, 0.13, lightOak)
  }
  // Eight staggered pendants with an open space between them.
  for (let i = 0; i < 8; i++) {
    const angle = Math.PI * ((i + 0.5) / 4),
      x = 1.06 * Math.cos(angle),
      z = centre + 1.06 * Math.sin(angle),
      bottom = [5.54, 6.78, 4.98, 6.35, 5.94, 4.72, 7.22, 6.2][i]
    k.cyl(x, (bottom + 16.4) / 2, z, 0.01, 0.01, 13.96 - bottom, dark, 5)
    k.cyl(x, bottom + 0.61, z, 0.104, 0.104, 1.22, lamp, 9)
    k.cyl(x, bottom, z, 0.045, 0.045, 0.024, dark, 8)
  }
}

// The stepped desk is ahead and to the left. These two heights and the
// approximate distance from the main doors are from the college guide.
// https://www.jesus.cam.ac.uk/college/life-jesus/accessibility/west-court
function reception(k: Kit) {
  k.at(desk.x, 0, desk.z, Math.PI / 2, () => {
    k.box(0, 1.35, -0.64, desk.d + 0.32, 2.85, 0.08, '#e0d0bd')
    k.sign(0, 1.83, -0.587, 1.49, 0.266, 'Reception', 'transparent', '#594839', 0, {
      font: 'Georgia,serif',
      height: 0.79,
      weight: 500,
      border: false,
    })
    for (const [x, w, y] of [
      [-0.41, 1.68, 1.22],
      [0.84, 0.82, 0.75],
    ]) {
      k.box(x, y / 2 - 0.08, 0, w - 0.05, y + 0.08, desk.w - 0.09, '#a6774b')
      k.box(x, y - 0.032, 0, w, 0.064, desk.w, lightOak)
      for (let i = 1; i < 6; i++)
        panel(k, x + w * (i / 6 - 0.5), y / 2 - 0.03, 0.332, 0.009, y - 0.09, '#855d36')
    }
    k.box(-0.58, 1.385, -0.17, 0.028, 0.33, 0.054, dark)
    k.box(-0.58, 1.49, -0.16, 0.54, 0.319, 0.053, dark)
    k.box(0.82, 0.77, 0.03, 0.21, 0.04, 0.3, '#eff0dd')
  })
  // Wall lights and their short metal hoods.
  for (const s of sides)
    k.at(half - 0.26, 0, centre + 1.17 * s, -Math.PI / 2, () => {
      k.box(0, 1.83, 0.082, 0.15, 0.165, 0.127, dark)
      for (const t of sides) k.box(0, 1.83 + 0.097 * t, 0.082, 0.142, 0.028, 0.119, lamp)
    })
}

// Carry the brick pavers into the entrance, keeping the drive slabs and the
// accessible approach. The tile pattern is a coarser suggestion of the inlay.
function floor(k: Kit) {
  terrain(k, () =>
    k.at(entrance[0], 0, entrance[1], yaw, () => {
      const rectangle = (w: number, near: number, far: number, y: number, colour: string) =>
        k.convexGround(
          [
            [-w, near],
            [w, near],
            [w, far],
            [-w, far],
          ],
          y,
          colour
        )
      // Continue to the back wall of the little yard beyond the lantern.
      rectangle(half, 1.78, -depth - 2.51, 0.002, 'pavers:#ab765f')
      rectangle(2.03, centre + 2.03, centre - 2.03, 0.009, 'flags:#e7d5ae')
      rectangle(1.74, -0.01, -0.695, 0.011, '#443d36')
      rectangle(1.778, centre + 1.778, centre - 1.778, 0.014, '#924132')
      rectangle(1.745, centre + 1.745, centre - 1.745, 0.018, '#e5c59e')
      const step = 3.46 / 12
      for (let i = 0; i < 12; i++)
        for (let j = 0; j < 12; j++) {
          const x = (i - 5.5) * step,
            z = centre + (j - 5.5) * step
          for (const s of sides) {
            const a = 0.119,
              b = 0.037
            k.convexGround(
              [
                [x - a, z - s * a],
                [x - s * b, z + b],
                [x + a, z + s * a],
                [x + s * b, z - b],
              ],
              0.021,
              '#9b4e37'
            )
          }
        }
    })
  )
}

function lawn(k: Kit) {
  // Paving along the edge of the lawn follows the two surveyed returns.
  const walk = 'flags:#cbc0ae'
  pave(
    k,
    [
      [269.6, -533.34],
      [301, -530.8],
      [301.12, -531.99],
      [269.6, -534.54],
    ],
    0.012,
    walk
  )
  pave(
    k,
    [
      [268.4, -533.68],
      [269.6, -534.54],
      [269.27, -558.75],
      [267.05, -558.89],
    ],
    0.012,
    walk
  )
  pave(
    k,
    [
      [267.05, -558.89],
      [267.9, -561.5],
      [301.09, -558.97],
      [300.95, -556.47],
    ],
    0.012,
    walk
  )
  terrain(k, () => {
    const left = (u: number): Vec2 => [269.6 - u * 0.33, -534.54 - u * 24.21],
      right = (u: number): Vec2 => [301.12 - u * 0.17, -531.99 - u * 24.48]
    for (let i = 0; i < 22; i++) {
      const a = i / 22,
        b = (i + 1) / 22
      k.convexGround([left(a), right(a), right(b), left(b)], 0.006, i % 2 ? 'grass:#89b361' : 'grass:#7da858')
    }
  })
}

const place: Place = {
  *paint(k) {
    floor(k)
    yield
    rigid(k, k.ground(...entrance), () =>
      k.at(entrance[0], 0, entrance[1], yaw, () => {
        passage(k)
        reception(k)
        lantern(k)
      })
    )
    yield
    lawn(k)
    yield
    // EA first returns locate the low weeping crown. The foliage resembles
    // the hanging branches at Lutyens, but the species is unverified.
    weepingWillow(k, lowTree)
  },
}
export default place
