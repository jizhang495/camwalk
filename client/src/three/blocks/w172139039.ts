import { coat } from '../regional/homeFinish'
import { casement } from '../regional/homeFronts'
import type { BuildingDetail } from './types'
import { luardForm, luardRoad, bay, chimney, hood } from './luardRoad'

const form = { eaves: 3.1, roofRise: 4.1, wall: 'render:#e8dcca', roof: 'plain:#73483e' }

export default {
  id: 'w172139039',
  name: 'Luard Road dormer roof',
  partOf: 'w172138970',
  view: [1327.9, 2248.9, 1320.85, 2233.15, 2.95],
  ...luardForm(form),
  mass(k, b) {
    const { wall, crest, roof, ridge, point: p } = luardRoad(k, b, form)
    const clay = 'tile:#885442'
    // The 2014 roof plan shows dormers either side of a central ridge
    // at both ends of the house, then a lower cross wing on the east.
    const dormer = (w: number) => {
      k.at(w / 2, 0, -1.15, 0, () => {
        // Side cheeks sink into the main pitch, leaving the slates
        // visible between the two smaller gabled dormers.
        const width = 1.135,
          rise = 0.97,
          run = Math.hypot(width, rise)
        k.box(0, 4.575, -1.73, width * 2, 1.77, 3.46, coat(clay).tint)
        k.tri([-width, 5.46, 0], [width, 5.46, 0], [0, 6.43, 0], coat(clay).tint)
        for (const side of [-1, 1]) {
          const a = -side * Math.atan2(rise, width)
          k.box((side * width) / 2, 5.945, -1.73, run + 0.1, 0.086, 3.53, coat(form.roof).tint, 0, 0, a)
          k.box((side * width) / 2, 5.945, 0.05, run + 0.16, 0.14, 0.18, '#473a34', 0, 0, a)
        }
        k.rod(0, 6.43, 0, 0, 6.43, -3.49, 0.063, '#965642', 6)
        casement(k, 0, 4.05, 1.89, 1.29, 0.015, 3, 'plain')
        k.box(0, 4.01, 0.045, 2.16, 0.11, 0.19, '#efe3d4')
      })
    }
    wall(0, 0.26, { pipe: 0.28, windows: [[2.33, 0.81, 2.85, 1.65, 4]], more: dormer })
    const front = wall(0.26, 0.52, {
      gable: 6.94,
      gableFinish: clay,
      windows: [[2.31, 3.5, 2.19, 1.39, 3]],
      more(w) {
        bay(k, w / 2, 3.51, 0.75, 2.56, 'brick:#bb7259', 3)
        hood(k, w / 2, 2.72, 3.72, form.roof, 0.32)
      },
    })
    wall(0.52, 0.78, {
      pipe: 4.36,
      door: [1.03, 0.044, '#42534c'],
      windows: [[3.08, 1.05, 1.86, 1.42, 3]],
      more(w) {
        hood(k, 1.03, 2.59, 1.9, form.roof)
        dormer(w)
      },
    })
    const east = wall(0.78, 2.22, { gable: crest, from: 2.85, windows: [[5.08, 4.58, 1.62, 1.43, 2]] })
    const west = wall(3, 4, {
      gable: crest,
      windows: [
        [2.52, 0.89, 2.2, 1.62, 3],
        [5.29, 1.32, 0.9, 1.18, 1],
        [7.88, 0.89, 1.87, 1.62, 3],
        [5.12, 3.94, 2.23, 1.58, 3],
      ],
    })
    wall(2.22, 2.48, { windows: [[2.32, 0.86, 2.98, 1.56, 4]], more: dormer })
    const rear = wall(2.48, 2.74, {
      gable: 6.94,
      windows: [
        [1.01, 0.61, 1.14, 1.89, 2],
        [3.63, 0.61, 1.14, 1.89, 2],
        [2.32, 3.67, 2.36, 1.56, 3],
      ],
      door: [2.32, -0.05, '#544939'],
    })
    wall(2.74, 3, { pipe: 4.37, windows: [[2.26, 1.05, 2.59, 1.46, 3]], more: dormer })
    roof(0, 0.78, east, west)
    roof(2.22, 3, west, east)
    ridge(west, east)
    for (const [i, top] of [
      [0.39, front],
      [2.61, rear],
    ] as const) {
      const valley = p(i, top[1], 4.79)
      roof(i - 0.13, top, valley)
      roof(top, i + 0.13, valley)
      ridge(top, valley)
    }
    const wing = { h: 2.88, finish: 'brick:#a8664c' }
    const small = wall(0.78, 1, { ...wing, gable: 4.62, windows: [[1.95, 1.14, 2.18, 1.25, 3]] })
    wall(1, 2, {
      ...wing,
      pipe: 9.83,
      windows: [
        [2.36, 1.39, 1.32, 0.92, 2],
        [7.44, 1.16, 2.27, 1.14, 3],
      ],
    })
    const back = wall(2, 2.22, { ...wing, gable: 4.62, windows: [[1.9, 0.79, 2.33, 1.68, 3]] })
    roof(p(0.78, 2.88), small, back, p(2.22, 2.88))
    roof(p(1, 2.88), p(2, 2.88), back, small)
    ridge(small, back)
    chimney(k, 1313.41, 2229.92, 4.5, 7.57)

    return true
  },
} satisfies BuildingDetail
