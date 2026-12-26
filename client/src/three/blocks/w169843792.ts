import { foundationLevel } from '../foundations'
import { bulstrodeDoor, bulstrodeHip, bulstrodeLight, bulstrodeWall } from './bulstrodeGardens'
import type { BuildingDetail } from './types'

const brick = 'brick:#c58369',
  hood = 'stone:#dfd2b6',
  trim = '#ede8d9'
const roof = 'slate:#915f51',
  eave = 6.3,
  metal = 'metal:#51483f'

// East corner, opposite the two-storey end of Churchill Court. The small
// projections on the 2024 street plan are compressed at walking height.
export default {
  id: 'w169843792',
  partOf: 'w169843785',
  name: 'Hipped roof on the east corner of Bulstrode Gardens',
  view: [-1222.9, -872.8, -1226.017, -855.193, 3.2],
  eaves: eave,
  roofRise: 2.2,
  wall: brick,
  roof,
  mass(k, b) {
    const p = b.points,
      level = foundationLevel(b)
    bulstrodeHip(k, [p[1], p[2], p[3], p[0]], eave, 8.5, 0.29, roof)
    for (let i = 0; i < 4; i++) {
      bulstrodeWall(k, p, i, eave, brick, (cut, w) => {
        k.box(0, eave - 0.085, 0.098, w + 0.344, 0.213, 0.273, trim)
        k.box(0, eave - 0.037, 0.258, w + 0.557, 0.111, 0.114, metal)
        if (i % 2) for (const dx of [-1, 1]) k.box(dx * (w / 2 - 0.22), 2.945, 0.094, 0.095, 6.52, 0.127, metal)

        function casement(x: number, y: number, width: number, lights: number, height = 1.61) {
          bulstrodeLight(k, cut, x, y, width, height, trim, lights, height - 0.395)
          k.box(x, y + height + 0.103, 0.014, width + 0.155, 0.195, 0.075, 'brick:#b66f55')
          k.box(x, y - 0.032, 0.039, width + 0.172, 0.103, 0.201, hood)
        }
        if (i === 1) {
          const x = -6.51,
            step = k.ground(x, 0.12) - level + 0.09
          bulstrodeDoor(k, cut, x, step, 'enamel:#344a41')
          for (const s of [-1, 1]) {
            casement(x + s * 1.02, step + 0.89, 0.526, 1, 1.31)
            k.box(x + s * 1.533, step + 1.136, 0.085, 0.263, 2.59, 0.284, brick)
          }
          k.box(x, step + 2.485, 0.316, 3.682, 0.154, 0.887, hood)
          k.box(x, step + 2.589, 0.311, 3.796, 0.071, 0.937, metal)
          casement(x, 4.054, 1.56, 2, 1.46)
          casement(-2.592, 1.277, 1.726, 2, 1.302)
          casement(-2.592, 4.054, 1.726, 2, 1.46)
          for (const centre of [1.23, 5.702]) {
            casement(centre, 0.844, 2.655, 4, 1.735)
            casement(centre, 3.946, 2.34, 3, 1.57)
          }
        } else if (i === 2) {
          // Broad masonry stack facing the junction, with a narrower
          // breast between the casements below the line of the gutter.
          k.box(-1.236, 2.953, 0.082, 1.91, 6.486, 0.266, brick)
          k.box(-1.236, 7.516, -0.285, 1.487, 3.167, 0.995, brick)
          k.box(-1.236, 9.102, -0.285, 1.64, 0.18, 1.106, 'brick:#a9604a')
          for (const dx of [-0.385, 0, 0.385])
            k.cyl(-1.236 + dx, 9.416, -0.285, 0.121, 0.139, 0.486, '#99533a', 8)
          casement(-3.494, 1.255, 1.048, 2, 1.338)
          casement(-3.494, 4.226, 1.048, 2, 1.293)
          casement(2.298, 0.863, 2.515, 3)
          casement(2.298, 3.972, 1.92, 3)
        } else if (i === 3) {
          casement(-5.66, 0.615, 3.09, 4, 1.836)
          casement(-1.535, 0.72, 1.856, 3, 1.735)
          const step = k.ground(2.12, 0.086) - level + 0.084
          bulstrodeLight(k, cut, 2.12, step, 2.664, 2.407, trim, 4, 1.967)
          k.box(2.12, step - 0.075, 0.03, 2.77, 0.168, 0.34, hood)
          casement(6.142, 1.117, 2.143, 3, 1.327)
          for (const x of [-5.66, -1.535, 2.12, 6.142]) casement(x, 3.827, 2.04, 3)
        } else {
          casement(-2.353, 1.13, 1.681, 2, 1.332)
          casement(2.069, 1.548, 1.162, 2, 0.92)
          casement(-2.353, 3.931, 1.681, 2)
          casement(1.774, 3.267, 1.262, 2, 1.886)
        }
      })
    }
    return true
  },
} satisfies BuildingDetail
