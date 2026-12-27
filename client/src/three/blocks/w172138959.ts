import type { BuildingDetail } from './types'
import { luardForm, luardRoad, chimney, hood } from './luardRoad'

const form = { eaves: 6.14, roofRise: 3.08, wall: 'brick:#9f513e', roof: 'slate:#636775' }

export default {
  id: 'w172138959',
  name: 'Luard Road timbered gable',
  partOf: 'w172138970',
  view: [1305, 2258.67, 1298.2, 2242.85, 3.6],
  ...luardForm(form),
  mass(k, b) {
    const { point: p, wall, roof, crest, ridge } = luardRoad(k, b, form)
    const timber = '#42312b'
    const wing = 'render:#f4e5cd'
    const front = wall(0.015, 0.392, {
      gable: 8.58,
      gableFinish: wing,
      windows: [
        [2.16, 0.78, 2.96, 1.92, 4],
        [2.16, 3.81, 2.95, 1.97, 4],
      ],
      more(w) {
        // The entrance side is sheltered by the tall bay. Timber braces
        // frame a small central light above its group of four casements.
        const x = w / 2
        k.box(x, 6.15, 0.028, w, 0.16, 0.144, timber)
        k.box(x, 7.33, 0.02, 0.115, 2.33, 0.117, timber)
        for (const side of [-1, 1]) {
          k.box(x + side * 0.55, 6.83, 0.047, 0.1, 1.35, 0.124, timber)
          k.box(x + side * 1.07, 6.68, 0.033, 0.087, 1.39, 0.12, timber, 0, 0, -side * 0.71)
          k.box(x + side * 0.265, 6.79, 0.065, 0.4, 0.89, 0.052, 'glass:#516368')
        }
        k.box(x, 7.3, 0.06, 1.23, 0.1, 0.13, timber)
        k.box(x, 3.15, 0.027, w - 0.11, 0.23, 0.11, 'brick:#893f31')
      },
    })
    wall(0, 0.015)
    wall(0.392, 1, {
      door: [1.49, 0.09, '#e7e4d4'],
      windows: [
        [0.48, 1.02, 0.6, 1.34, 1],
        [2.5, 1.02, 0.6, 1.34, 1],
        [5.02, 0.83, 2.51, 1.75, 3],
        [1.5, 3.94, 1.47, 1.8, 2],
        [5.02, 3.94, 1.69, 1.8, 2],
      ],
      pipe: 6.67,
      more() {
        hood(k, 1.49, 2.69, 3.22, form.roof)
        k.box(5.02, 2.76, 0.14, 3.23, 0.22, 0.45, '#545557')
        for (const s of [-1, 1]) k.box(5.02 + s * 1.45, 1.53, 0.075, 0.28, 2.31, 0.15, 'brick:#c07661')
      },
    })
    const east = wall(1, 2, {
      gable: crest,
      windows: [
        [1.5, 1.1, 1.49, 1.47, 2],
        [5.21, 1.65, 0.91, 0.98, 1],
        [8.24, 0.93, 1.97, 1.71, 3],
        [3.43, 3.85, 1.45, 1.82, 2],
        [8.24, 3.85, 1.97, 1.82, 3],
        [5.37, 6.6, 1.31, 1.2, 2],
      ],
    })
    const west = wall(3, 4, {
      gable: crest,
      windows: [
        [2.26, 1.16, 1.39, 1.51, 2],
        [4.9, 2.25, 0.96, 2.61, 1],
        [9.1, 3.89, 0.94, 1.8, 1],
      ],
      more() {
        // Blind brick arch at the stair.
        for (let i = 0; i < 11; i++) {
          const a = ((i + 0.5) * Math.PI) / 11
          k.box(
            4.9 + 1.27 * Math.cos(a),
            4.64 + 1.27 * Math.sin(a),
            0.065,
            0.37,
            0.2,
            0.13,
            'brick:#d6825e',
            0,
            0,
            a - Math.PI / 2
          )
        }
        for (const s of [-1, 1]) k.box(4.9 + s * 1.27, 3.26, 0.075, 0.19, 2.82, 0.16, 'brick:#d6825e')
      },
    })
    wall(2, 2.599, {
      pipe: 0.31,
      door: [4.9, -0.08, '#4f4839'],
      windows: [
        [2.22, 0.94, 2.44, 1.67, 3],
        [2.22, 3.93, 2.44, 1.8, 3],
        [4.9, 4.16, 1.38, 1.5, 2],
      ],
    })
    const rear = wall(2.599, 2.97, {
      gable: 8.67,
      windows: [
        [2.13, 0.77, 2.89, 1.82, 4],
        [2.13, 3.82, 2.39, 1.89, 3],
      ],
    })
    wall(2.97, 3)
    roof(0, 1, east, west)
    roof(2, 3, west, east)
    ridge(west, east)
    for (const [a, b, tip] of [
      [0.015, 0.392, front],
      [2.599, 2.97, rear],
    ] as const) {
      const valley = p((a + b) / 2, tip[1], 4.38)
      roof(a, tip, valley)
      roof(tip, b, valley)
      ridge(tip, valley)
    }
    chimney(k, 1292.12, 2239.21, 6, 9.78)
    chimney(k, 1300.89, 2236.49, 6, 9.59)

    return true
  },
} satisfies BuildingDetail
