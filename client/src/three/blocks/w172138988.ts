import type { BuildingDetail } from './types'
import { luardForm, luardRoad, bay, chimney, hood, linkDoor } from './luardRoad'

const form = { eaves: 5.44, roofRise: 3.08, wall: 'render:#e7e3d5', roof: 'plain:#745045' }

export default {
  id: 'w172138988',
  name: 'Luard Road recessed entrance and cross gable',
  partOf: 'w172138970',
  view: [1254.8, 2269.12, 1255.55, 2249.2, 3.55],
  ...luardForm(form),
  mass(k, b) {
    const { wall, point: p, crest, roof, ridge } = luardRoad(k, b, form)
    // The low west link follows the survey line to the adjacent house.
    const link = { h: 2.92, finish: 'brick:#9b624e' }
    wall(0, 1, {
      ...link,
      more(w) {
        linkDoor(k, w)
      },
    })
    wall(8.53, 9, { ...link, windows: [[1.45, 1.16, 1.82, 1.04, 3]] })
    roof(...[0, 1, 8.53, 9].map((i) => p(i, link.h)))
    wall(8.53, 1, { from: link.h - 0.02 })
    wall(1, 2, { pipe: 3.19, windows: [[1.53, 3.55, 1.34, 1.43, 2]] })
    const gable = wall(2, 3, {
      gable: 8.2,
      trim: '#59443a',
      more(w) {
        bay(k, w / 2, 3.48, 0.74, 2.53, 'paintedStock:#e1ded3', 3)
        bay(k, w / 2, 3.48, 3.53, 5.24, 'paintedStock:#e1ded3', 3)
        k.box(w / 2, 3.03, 0.022, 3.12, 0.93, 0.25, 'paintedStock:#e7e5d9')
        hood(k, w / 2, 5.39, 3.76, form.roof, 0.37)
      },
    })
    wall(3, 4, { windows: [[1.51, 0.96, 1.54, 1.64, 2]] })
    wall(4, 5, {
      pipe: 6.37,
      door: [1.37, 0.007, '#4c5657'],
      windows: [
        [4.48, 0.85, 2.82, 1.59, 4],
        [1.66, 3.76, 2.82, 1.41, 4, 'plain'],
        [4.74, 3.76, 2.36, 1.41, 3, 'plain'],
      ],
      more(w) {
        hood(k, w / 2, 2.63, w + 0.16, form.roof, 0.68)
        k.box(w / 2, 5.29, 0.09, w, 0.19, 0.25, '#efebe2')
        chimney(k, 1.91, -4.97, 5.36, 9.13)
      },
    })
    wall(5, 6, {
      pipe: 13.61,
      windows: [
        [3.33, 1.27, 1.31, 1.07, 2],
        [7.6, 1.16, 2.15, 1.39, 3],
        [11.75, 0.93, 1.68, 1.69, 2],
        [2.75, 3.74, 1.41, 1.45, 2],
        [8.37, 3.77, 1.64, 1.39, 2],
        [11.75, 3.77, 1.64, 1.39, 2],
      ],
    })
    wall(6, 7, {
      windows: [
        [1.7, 0.84, 2.17, 1.68, 3],
        [4.23, 0.96, 1.43, 1.48, 2],
        [1.7, 3.57, 2.17, 1.58, 3],
        [5.45, 3.57, 2.03, 1.58, 3],
      ],
      door: [6.04, -0.19, '#eee8db'],
    })
    wall(7, 8, {
      pipe: 8.41,
      windows: [
        [2.15, 0.94, 2.03, 1.6, 3],
        [5.93, 1.23, 1.62, 1.18, 2],
        [2.15, 3.55, 2.21, 1.58, 3],
        [5.95, 3.55, 1.83, 1.58, 2],
      ],
    })
    wall(8, 8.53, { windows: [[1.71, 3.55, 1.6, 1.57, 2]] })
    const end = p(2.5, 8.2, 5.16),
      centre = p(4.45, crest, 4.37),
      back = p(6.5, crest, 3.34)
    roof(1, 2, gable, end)
    roof(3, 4, end, gable)
    roof(4, 5, centre, end)
    roof(5, 6, back, centre)
    roof(6, 7, back)
    roof(7, 8, centre, back)
    roof(8, 8.53, end, centre)
    roof(8.53, 1, end)
    ridge(gable, end)
    ridge(end, centre)
    ridge(centre, back)
    ridge(5, centre)
    ridge(6, back)
    ridge(7, back)

    return true
  },
} satisfies BuildingDetail
