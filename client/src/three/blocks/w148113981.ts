import type { BuildingDetail } from './types'
import { buttress, light, masonry, opening, stone } from '../regional/barnabasChurch'
import { yawOf } from '../streetPlan'

// The range has a small, roughly square projection at its eastern end.
// Keep the estimated tower within this bay and let the street study carry
// all walls below it, including the court and the return to Queen's Wing.
const brick = 'brick:#a55c49'
const model: BuildingDetail = {
  id: 'w148113981',
  name: 'Homerton College Cavendish Building',
  partOf: 'w148113995',
  view: [1315.4, 2013.8, 1309.6, 2002.1, 6.65],
  extra(k, { points }) {
    const a = points[18],
      b = points[19]
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
      k.at(0, 0, -4.21, 0, () => {
        const half = 4.14
        k.box(0, 21.58, 0, 2 * half, 0.19, 2 * half, 'metal:#666869')
        for (let i = 0; i < 4; i++) {
          k.at(0, 0, 0, (i * Math.PI) / 2, () => {
            k.at(0, 0, half, 0, () => {
              const lights = [-1.73, 0, 1.73].map((x) => ({
                x,
                sill: 17.31,
                spring: 19.27,
                w: 1.08,
                splay: 0.13,
                lights: 2,
              }))
              masonry(
                k,
                [
                  [-half, 12.8],
                  [half, 12.8],
                  [half, 22.08],
                  [-half, 22.08],
                ],
                lights.map(opening),
                brick
              )
              lights.forEach((o) => light(k, o))
              for (const y of [16.85, 20.99, 21.28, 22.08]) k.box(0, y, 0, 8.55, 0.16, 0.41, stone)
              for (let j = -2; j <= 2; j++) {
                k.box(j * 1.55, 22.46, 0, 0.94, 0.74, 0.35, brick)
                k.box(j * 1.55, 22.86, 0, 1, 0.12, 0.42, stone)
              }
              k.box(-half, 18.4, 0, 0.71, 9.28, 0.71, brick)
              k.box(-half, 23.04, 0, 0.85, 0.21, 0.85, stone)
            })
          })
        }
      })
    })
    // The mapped steps on w148114015 line up with this southern gable.
    const p = points[5],
      q = points[6]
    k.at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, yawOf(p, q), () => {
      const door = { x: 0, sill: 0.09, spring: 2.41, w: 2.09, splay: 0.2, door: 'matte:#63402a' }
      k.at(0, 0, 0.36, 0, () => {
        masonry(
          k,
          [
            [-1.74, 0],
            [1.74, 0],
            [1.74, 4.96],
            [-1.74, 4.96],
          ],
          [opening(door)],
          brick
        )
        light(k, door)
        k.box(0, 4.91, -0.15, 3.78, 0.21, 0.58, stone)
        k.box(0, 1.12, -0.205, 0.046, 2.14, 0.1, 'metal:#2c2926')
        for (const s of [-1, 1]) {
          buttress(k, 1.58 * s, 0.51, 0.19, 1.73, 4.13, brick)
          k.box(1.59 * s, 2.38, -0.21, 0.31, 4.97, 0.42, brick)
          k.box(0.15 * s, 1.18, -0.15, 0.071, 0.29, 0.09, 'metal:#b39152')
        }
      })
    })
  },
}
export default model
