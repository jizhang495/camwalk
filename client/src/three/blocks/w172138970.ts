import type { BuildingDetail } from './types'
import { luardForm, luardRoad, chimney, hood } from './luardRoad'

const form = { eaves: 6.2, roofRise: 3.4, wall: 'render:#e8e2d3', roof: 'plain:#9c533f' }

export default {
  id: 'w172138970',
  name: 'Luard Road gables and bays',
  view: [1349.6, 2239.66, 1346.35, 2227, 3.75],
  ...luardForm(form),
  mass(k, b) {
    const { point: p, wall, roof, ridge, crest } = luardRoad(k, b, form)

    const flank = { finish: 'brick:#934c3e', h: 3.24 }
    // Two hanging-tile gables interrupt each long pitch. The lozenges are
    // inside a pale border, repeated in the lower gable of the east wing.
    function lozenge(x: number, y: number) {
      k.box(x, y, 0.06, 0.72, 0.72, 0.13, '#ded7c4', 0, 0, Math.PI / 4)
      k.box(x, y, 0.13, 0.57, 0.57, 0.046, 'glass:#52656c', 0, 0, Math.PI / 4)
      for (const s of [-1, 1]) k.box(x, y, 0.156, 0.56, 0.028, 0.024, '#cfc7b5', 0, 0, (s * Math.PI) / 4)
    }
    function longFace(start: number, end: number, front: boolean) {
      const first = start + 0.21,
        second = start + 0.81
      const a = p(first, crest - 0.65, 5.95),
        d = p(second, crest - 0.65, 5.95)
      const l = p(first, crest - 0.65),
        r = p(second, crest - 0.65)
      // Each little roof meets the slope in a pair of straight valleys.
      for (const [at, top, back] of [
        [first, l, a],
        [second, r, d],
      ] as const) {
        const half = 0.127
        roof(at - half, back, top)
        roof(at + half, top, back)
        ridge(top, back)
        wall(at - half, at + half, {
          gableFinish: 'tile:#a35d44',
          lower: [3.05, 'brick:#a95a47'],
          gable: top[1],
          trim: '#7d4032',
          windows: [
            [2.72, 0.78, 3.58, 1.77, 5],
            [2.72, 3.78, 1.68, 1.76, 2],
          ],
          more(w) {
            lozenge(w / 2, 7.21)
            k.box(w / 2, 3.01, 0.057, w, 0.56, 0.14, 'slate:#ec8b64')
            hood(k, w / 2, 2.73, w - 0.04, form.roof, 0.42)
          },
        })
      }
      const middle = second - 0.127
      wall(start, first - 0.127, {
        pipe: 0.35,
        windows: [
          [1.06, 1.16, 0.76, 1.38, 1],
          [1.06, 4.03, 0.76, 1.5, 1],
        ],
      })
      wall(second + 0.127, end, {
        pipe: 0.98,
        windows: [
          [0.47, 1.2, 0.54, 1.34, 1],
          [0.47, 4, 0.54, 1.5, 1],
        ],
      })
      wall(first + 0.127, middle, {
        lower: [2.8, 'brick:#92503d'],
        door: [3.64, front ? 0.11 : -0.105, front ? '#294345' : '#5b4737'],
        windows: [
          [1.43, 0.89, 1.92, 1.63, 3],
          [5.95, 0.89, 1.92, 1.63, 3],
          [1.43, 4.06, 1.85, 1.45, 3],
          [3.65, 4.26, 1.14, 1.23, 2],
          [5.95, 4.06, 1.85, 1.45, 3],
        ],
        more(w) {
          if (front) hood(k, w / 2, 2.64, w, form.roof, 0.43)
          else hood(k, 3.64, 2.46, 2.04, form.roof)
          k.box(w / 2, 3.24, 0.042, w, 0.29, 0.11, 'slate:#e58165')
        },
      })
    }
    longFace(2, 3, true)
    longFace(8, 9, false)
    wall(1, 2)
    wall(7, 8)
    wall(9, 10)
    const west = wall(10, 1, {
      from: 3.18,
      gable: crest,
      windows: [
        [2.8, 3.78, 1.7, 1.71, 2],
        [6.53, 6.57, 1.44, 1.46, 2],
        [10.19, 3.78, 1.7, 1.71, 2],
      ],
    })
    const east = wall(3, 7, { from: 3.18, gable: crest, windows: [[6.78, 6.36, 1.92, 1.5, 3]] })
    roof(1, 2, west)
    roof(2, 3, east, west)
    roof(7, 8, east)
    roof(8, 9, west, east)
    roof(9, 10, west)
    ridge(west, east)
    wall(0, 1, flank)
    wall(10, 11, flank)
    wall(11, 0, {
      ...flank,
      windows: [
        [1.8, 1.1, 2.06, 1.32, 3],
        [5.39, 1.1, 2.06, 1.32, 3],
        [10.59, 1.1, 2.06, 1.32, 3],
      ],
      door: [7.81, 0.06, '#415445'],
    })
    roof(...[0, 1, 10, 11].map((i) => p(i, flank.h)))
    wall(3, 4, flank)
    const garage = wall(4, 5, {
      ...flank,
      gable: 5.95,
      more(w) {
        lozenge(w / 2, 4.27)
        for (const x of [1.94, 5.23]) {
          k.box(x, 1.32, 0.035, 2.82, 2.43, 0.11, '#43342f')
          for (const s of [-1, 1]) k.box(x + s * 0.659, 1.32, 0.094, 1.29, 2.19, 0.07, '#725041')
          k.box(x, 2.02, 0.137, 2.42, 0.41, 0.026, 'glass:#3d4e56')
          for (const s of [-1, 0, 1]) k.box(x + s * 0.61, 2.02, 0.163, 0.055, 0.41, 0.037, '#695044')
        }
      },
    })
    wall(5, 6, {
      ...flank,
      pipe: 0.44,
      windows: [
        [4.12, 1.31, 1.54, 1.15, 2],
        [10.17, 1.31, 1.57, 1.15, 2],
        [13.75, 1.31, 1.51, 1.15, 2],
      ],
    })
    const rear = wall(6, 7, { ...flank, gable: 5.95, windows: [[3, 0.92, 3.09, 1.6, 4]] })
    const low = (i: number) => p(i, flank.h)
    roof(low(5), low(6), rear, garage)
    roof(low(7), low(3), garage, rear)
    roof(low(3), low(4), garage) // Slight kink at the front corner.
    ridge(garage, rear)
    chimney(k, 1335.01, 2222.88, 6, 10.09, 'stock:#e7c8ac')
    chimney(k, 1354.61, 2215.86, 6, 10.32, 'stock:#dfbea0')

    return true
  },
} satisfies BuildingDetail
