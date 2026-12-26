import type { Kit } from '../kit'
import { sheet, walls, type P3 } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// N Chadwick, 25 June 2021. Tall round-headed lights, red brick,
// stone shoulders and the low street gable. The plan and roof heights
// are in w338966910. The details of the fanlights are estimates.
const dress = 'stone:#dbc7a7'
const arch = 'brick:#8d4835'
const lead = 'metal:#494440'
const glass = 'glass:#4b585d'

function light(k: Kit, x: number, y: number, width: number, straight: number) {
  const r = width / 2,
    head = y + straight
  k.box(x, y + straight / 2, 0.024, width, straight, 0.04, glass)
  k.box(x, y - 0.08, 0.085, width + 0.42, 0.17, 0.23, dress)
  for (const s of [-1, 1]) {
    k.box(x + s * (r + 0.082), y + straight / 2, 0.06, 0.164, straight, 0.12, arch)
    k.box(x + s * (r + 0.082), head - 0.08, 0.091, 0.28, 0.144, 0.21, dress)
    k.box(x + (s * r) / 3, y + straight / 2, 0.057, 0.046, straight, 0.045, lead)
  }
  for (const t of [0.45, 1]) k.box(x, y + t * straight, 0.06, width, 0.05, 0.05, lead)
  const point = (i: number, radius: number, z: number): P3 => [
    x + Math.cos((i * Math.PI) / 12) * radius,
    head + Math.sin((i * Math.PI) / 12) * radius,
    z,
  ]
  for (let i = 0; i < 12; i++) {
    sheet(k, [[x, head, 0.044], point(i, r, 0.044), point(i + 1, r, 0.044)], glass)
    sheet(
      k,
      [point(i, r, 0.115), point(i, r + 0.18, 0.115), point(i + 1, r + 0.18, 0.115), point(i + 1, r, 0.115)],
      i === 5 || i === 6 ? dress : arch
    )
    if (i % 3 === 0 && i) k.rod(x, head, 0.071, ...point(i, r, 0.071), 0.023, lead, 5)
  }
}

export default {
  id: 'w143733426',
  name: 'Greek Orthodox Church of St Athanasios',
  aliases: ['St Athanasios'],
  view: [1851.6, 1780.9, 1848.3, 1791.8, 3.92],
  extra(k, site, h) {
    walls(k, site, h, ({ w }, base, i) => {
      k.box(0, 0.26 + base / 2, 0.018, w, 0.52 - base, 0.09, arch)
      if (i === 7) {
        light(k, 0, 3.04, 1.68, 1.05)
        for (const s of [-1, 1]) {
          light(k, s * 2.65, 1.28, 1.03, 1.48)
          k.box(s * 1.2, 1.29, 0.13, 0.22, 2.64, 0.33, dress)
        }
        k.box(0, 2.65, 0.16, 2.91, 0.2, 0.4, dress)
        k.box(0, 6.77, -0.11, 0.104, 1.17, 0.104, lead)
        k.box(0, 6.96, -0.11, 0.7, 0.098, 0.103, lead)
        k.box(-2.7, 0.78, 0.075, 1.52, 0.58, 0.11, 'enamel:#25466a')
        k.sign(-2.7, 0.8, 0.14, 1.34, 0.23, 'ST ATHANASIOS', 'transparent', '#f4ebdc', 0)
        return
      }
      if (w < 6) return
      const count = i === 15 ? 3 : 2
      for (let j = 0; j < count; j++) light(k, w * ((j + 0.5) / count - 0.5), 1.53, 1.54, 2.61)
      for (let j = 0; j <= count; j++) {
        const x = (w - 0.62) * (j / count - 0.5)
        k.box(x, 2.25 + base / 2, 0.112, 0.49, 4.5 - base, 0.28, 'brick:#a96046')
        k.box(x, 4.53, 0.15, 0.56, 0.158, 0.34, dress, 0.24)
        k.box(x, 0.62, 0.154, 0.56, 0.18, 0.37, dress)
      }
    })
  },
} satisfies BuildingDetail
