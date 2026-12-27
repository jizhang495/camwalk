import { coat } from '../regional/homeFinish'
import { elevation } from './botolphMasonry'
import type { BuildingDetail } from './types'

// On the south side of the Bounds drive. The 2022 composite has ground
// returns across this mapped solid. Keep the roofline of the Bounds clear.
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
const brick = coat('brick:#915446').tint,
  coping = 'stone:#b2a696',
  timber = '#73583d',
  metal = 'enamel:#393b38'
const top = 1.24

export default {
  id: 'w147987667',
  partOf: 'w147987668',
  name: 'Westminster College Bounds, enclosure by the drive',
  view: [-441.61, -804.184, -433.747, -799.972, 1.18],
  eaves: top,
  roofRise: 0,
  wall: brick,
  mass(k, site) {
    const p = site.points
    p.forEach((a, i) =>
      elevation(k, site, a, p[(i + 1) % 4], (w, base, grade) => {
        const pier = (x: number) => {
          k.box(x, (top + base) / 2, -0.12, 0.33, top - base + 0.14, 0.37, brick)
          k.box(x, top + 0.114, -0.12, 0.405, 0.095, 0.44, coping)
        }
        const screen = (x: number, len: number) => {
          k.box(x, (top + base - 0.076) / 2, -0.123, len, top - base - 0.076, 0.24, brick)
          k.box(x, top - 0.039, -0.125, len, 0.08, 0.298, coping)
        }
        pier(-w / 2 + 0.13)
        if (i !== 1) {
          screen(0, w - 0.12)
          if (i % 2 === 0) pier(0)
          return
        }
        // A low pair of leaves towards the drive, with no new way through.
        const span = 1.55
        for (const s of [-1, 1]) {
          const side = (w - 2 * span) / 2
          screen(s * (span + side / 2), side - 0.1)
          pier(s * (span + 0.162))
          const x = (s * span) / 2,
            floor = grade(x) + 0.045
          for (let j = 0; j < 9; j++)
            k.box(
              x + (j - 4) * 0.17,
              (top + floor) / 2,
              -0.055,
              0.164,
              top - floor,
              0.08,
              j % 2 ? timber : '#796248'
            )
          for (const y of [floor + 0.2, top - 0.15]) k.box(x, y, -0.118, span - 0.018, 0.112, 0.073, timber)
          k.box(x, top, -0.055, span - 0.015, 0.056, 0.125, timber)
          for (const y of [floor + 0.13, top - 0.19])
            k.box(s * (span - 0.24), y, 0.018, 0.51, 0.056, 0.052, metal)
        }
        k.box(0, top - 0.14, 0.016, 0.21, 0.054, 0.04, metal)
      })
    )
    return true
  },
} satisfies BuildingDetail
