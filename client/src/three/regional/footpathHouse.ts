import type { Feature } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { glazed, houseDoor, pitched, stack } from './placeParts'

// D04 B804 w108883385. From the lawn of the Green Man, a small
// casement gable cuts the long tiled roof below the southern stack.
// https://www.thegrantchestergreenman.com/events-and-parties/
// 2022 EA TL4055 first and last returns separate a second stack and
// a much lower rear pitch. The painted joinery on hidden sides is
// estimated. Fit the measured parts to the mapped T.
export function footpathHouse(k: Kit, site: Feature) {
  const [x, z] = site.points[6]
  const [a, b] = site.points[7]
  const yaw = Math.atan2(z - b, a - x)
  const level = k.scope === 'district' ? foundationLevel(site) : 0
  const wall = 'plaster:#c1b49a'
  const finish = 'plainClay:#6c5c50'
  const trim = '#82776b'

  k.at(x, 0, z, yaw, () => {
    const span = (wide: number, deep: number, eaves: number, ridge: number) => {
      k.box(0, eaves / 2 - 0.204, 0, wide, eaves + 0.408, deep, wall)
      k.box(0, 0.044, 0, wide + 0.042, 0.59, deep + 0.042, 'mixedStock:#896752:#b89b7c:0.82')
      pitched(k, { w: wide / 2, d: deep / 2, eaves, ridge, wall, finish, over: 0.166, verge: 0.102, trim })
    }
    k.at(6.28, 0, -3.924, 0, () => span(12.56, 7.848, 4.42, 7.79))
    k.at(6.34, 0, -11.48, Math.PI / 2, () => span(8.09, 5.34, 2.52, 4.13))
    for (const [u, top] of [
      [0.32, 9.07],
      [12.13, 8.81],
    ]) {
      stack(k, u, -3.92, 6.93, top, 'plaster:#b6a383')
      k.box(u, top - 0.266, -3.92, 1.11, 0.074, 0.771, 'castConcrete:#a18f75')
      k.box(u, top + 0.005, -3.92, 1.037, 0.057, 0.809, 'stone:#8b8070')
    }

    const light = (u: number, y: number, w: number, n = 2) =>
      glazed(k, u, y, w, 1.17, { lights: n, frame: '#eceadf', glass: 'glass:#4a554f', transom: 0.78 })
    for (const u of [2.09, 10.24]) {
      k.at(u, 0, -0.985, Math.PI / 2, () => {
        k.box(0, 3.904, 0, 2.276, 2.058, 2.126, wall)
        pitched(k, {
          w: 1.138,
          d: 1.063,
          eaves: 4.933,
          ridge: 5.945,
          wall,
          finish,
          trim,
          verge: 0.107,
          over: 0.128,
        })
      })
      k.at(u, 0, 0.153, 0, () => light(0, 3.39, 1.63, 3))
      light(u, 0.89, 1.762, 3)
    }
    const base = k.scope === 'building' ? 0 : k.ground(6.03, 0.21) - level
    houseDoor(k, 6.03, base + 0.03, 'enamel:#56594b')
    light(4.17, 0.89, 1.07)
    light(7.98, 0.89, 1.04)
    light(6.03, 3.01, 1.31)
    for (const end of [-1, 1]) {
      k.at(6.28 + end * 6.28, 0, -3.924, (end * Math.PI) / 2, () => {
        light(-1.94, 0.88, 1.46)
        light(1.94, 3.04, 1.27)
      })
      k.at(6.34 + end * 2.67, 0, -11.48, (end * Math.PI) / 2, () => {
        for (const u of [-2.14, 1.74]) light(u, 0.83, 1.56)
      })
    }
    k.at(6.34, 0, -15.525, Math.PI, () => light(0, 0.91, 1.94, 3))
    k.at(6.28, 0, -7.848, Math.PI, () => {
      for (const u of [-4.51, 4.51]) for (const y of [0.89, 2.89]) light(u, y, 1.43)
    })
  })
}
