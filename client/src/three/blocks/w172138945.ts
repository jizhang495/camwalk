import type { BuildingDetail } from './types'
import { luardForm, luardRoad, bay, chimney, hood, linkDoor } from './luardRoad'

const form = { eaves: 5.59, roofRise: 2.91, wall: 'render:#efede5', roof: 'plain:#62504b' }

export default {
  id: 'w172138945',
  name: 'Luard Road western bay by the close',
  partOf: 'w172138970',
  view: [1240, 2271.1, 1240.35, 2254.4, 3.55],
  ...luardForm(form),
  mass(k, b) {
    const { wall, point: p, crest, roof, ridge } = luardRoad(k, b, form)
    // The long hood and the dormer behind it flank the projecting
    // two-storey bay seen in the architects' street photograph.
    wall(0, 1, {
      pipe: 0.29,
      door: [4.88, 0.06, '#454d56'],
      windows: [
        [2.12, 0.88, 2.97, 1.65, 4],
        [2.83, 3.63, 3.8, 1.52, 5, 'plain'],
      ],
      more(w) {
        hood(k, w / 2, 2.73, w + 0.12, form.roof, 0.65)
        k.box(2.83, 5.29, 0.1, 4.18, 0.17, 0.43, '#dcd9ce')
        for (const s of [-1, 1]) k.box(2.83 + 2 * s, 4.33, 0.077, 0.13, 1.77, 0.19, '#e7e3d8')
      },
    })
    wall(1, 2)
    const gable = wall(2, 3, {
      gable: crest,
      trim: '#554744',
      more(w) {
        for (const base of [0.76, 3.53]) bay(k, w / 2, 3.52, base, base + 1.7, 'paintedStock:#eae8e0', 3)
        k.box(w / 2, 3, 0.013, 3.16, 0.96, 0.246, 'paintedStock:#ebe9df')
        hood(k, w / 2, 5.38, 3.97, form.roof, 0.38)
        k.cyl(w / 2, 6.57, 0.012, 0.18, 0.18, 0.106, '#4c4a42', 8, Math.PI / 2)
        chimney(k, w - 0.56, -5.44, 5.43, 9.06)
      },
    })
    wall(3, 4, { pipe: 0.31, windows: [[2.6, 3.83, 1.21, 1.28, 2]] })
    const link = { h: 2.901, finish: 'brick:#9d634d' }
    wall(4, 5, {
      ...link,
      more(w) {
        linkDoor(k, w)
      },
    })
    wall(6, 7, { ...link, windows: [[1.47, 1.24, 1.44, 0.96, 2]] })
    roof(...[4, 5, 6, 7].map((i) => p(i, link.h)))
    wall(4, 7, { from: link.h - 0.02, windows: [[2.38, 3.86, 1.45, 1.21, 2]] })
    wall(7, 8)
    wall(8, 9, {
      pipe: 0.28,
      door: [5.33, -0.11, '#4c5657'],
      windows: [
        [2.42, 0.77, 3.04, 1.79, 4],
        [8.56, 0.91, 3.02, 1.61, 4],
        [2.42, 3.57, 2.42, 1.58, 3],
        [5.29, 3.81, 1.16, 1.32, 2],
        [8.56, 3.57, 2.46, 1.58, 3],
      ],
    })
    wall(9, 0, {
      pipe: 0.39,
      windows: [
        [2.12, 1.31, 1.67, 1.13, 2],
        [4.78, 1.73, 0.92, 1.9, 1],
        [6.93, 3.82, 1.4, 1.18, 2],
      ],
    })
    const right = p(2.5, crest, 5.92),
      left = p(0.45, crest, 4.17)
    roof(0, 1, right, left)
    roof(1, 2, gable, right)
    roof(3, 4, right, gable)
    roof(4, 7, right)
    roof(7, 8, right)
    roof(8, 9, left, right)
    roof(9, 0, left)
    ridge(gable, right)
    ridge(right, left)
    ridge(8, right)
    ridge(9, left)
    ridge(0, left)

    return true
  },
} satisfies BuildingDetail
