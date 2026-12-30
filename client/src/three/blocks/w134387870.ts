import type { Kit } from '../kit'
import { counter } from './displayJoinery'
import { clothesRail, paradeRoom, plate } from './paradeDisplays'
import type { BuildingDetail } from './types'

// Kiltane lists two Cambridge shops, at Nos 9 and 20. Cenu Cacao closed.
// https://www.kiltane.com/pages/visit-us
// https://www.happycow.net/reviews/cenu-cacao-cambridge-263210
// https://historicengland.org.uk/listing/the-list/list-entry/1126178
const pine = '#12372c'
const moulding = '#245040'
const gold = '#ead198'
const white = '#f7efdc'
const sides = [-1, 1]

function tartan(k: Kit, x: number, width: number, side: number) {
  const wool = side < 0 ? ['#983345', '#ada893', '#364958'] : ['#5b7460', '#7a3440', '#c99b76']
  k.rod(x - width / 2, 2.117, 0.211, x + width / 2, 2.117, 0.211, 0.021, 'metal:#d6b073')
  for (let i = 0; i < 3; i++) {
    const u = x + (i - 1) * width * 0.289
    const base = 0.91 + (side < 0 ? i : 2 - i) * 0.094
    const h = 2.131 - base
    const check = i === 1 ? '#342634' : '#1b3239'
    k.box(u, base + h / 2, 0.219, 0.287, h, 0.062, wool[i])
    for (const s of sides) {
      k.box(u + s * 0.086, base + h / 2, 0.258, 0.051, h, 0.012, check)
      k.box(u + s * 0.051, base + h / 2, 0.271, 0.011, h, 0.012, gold)
    }
    for (let y = base + 0.089; y < 2.1; y += 0.207) {
      k.box(u, y, 0.258, 0.29, 0.052, 0.015, check)
      k.box(u, y + 0.047, 0.269, 0.29, 0.012, 0.01, white)
    }
    for (let j = -3; j <= 3; j++) k.box(u + j * 0.043, base - 0.032, 0.222, 0.024, 0.08, 0.02, wool[i])
    // The squares on the sill are folded scarves held with ribbon.
    for (let j = 0; j < 3; j++)
      k.box(u, 0.533 + 0.059 * j, 0.23, 0.326 - j * 0.011, 0.055, 0.203, wool[(i + 2) % 3])
    k.box(u, 0.685, 0.23, 0.048, 0.012, 0.209, gold)
    k.box(u, 0.59, 0.339, 0.048, 0.178, 0.017, gold)
  }
}

function knitwear(k: Kit, w: number) {
  paradeRoom(k, w, 2.699, 5.77, 0.052, '#e1d4b8', 'weatheredOak:#a47550')
  const yarn = ['#685260', '#75958a', '#d5a971', '#354763', '#d6cbbb', '#863c41']
  k.at(-1.846, 0, -2.28, Math.PI / 2 + 0.052, () => clothesRail(k, 2.853, yarn, 0.746))
  k.at(0.178, 0, -4.329, 0, () => counter(k, 2.31, pine, '#c59961'))
  // Open pigeonholes of folded knitwear, each sorted by shade.
  k.box(-0.296, 1.083, -5.726, 3.559, 2.166, 0.062, pine)
  for (let i = -3; i <= 3; i++) k.box(-0.296 + i * 0.586, 1.083, -5.509, 0.045, 2.166, 0.373, moulding)
  for (let j = 0; j <= 4; j++) {
    const y = 0.101 + j * 0.512
    k.box(-0.296, y, -5.503, 3.558, 0.042, 0.393, pine)
    if (j === 4) break
    for (let i = 0; i < 6; i++) {
      const x = -0.296 + (i - 2.5) * 0.586
      for (let n = 0; n < 3 + ((i + j) % 2); n++)
        k.box(x, y + 0.067 + n * 0.094, -5.483 + 0.016 * (n % 2), 0.467, 0.091, 0.314, yarn[(i + j) % 6])
    }
  }
  // Two folded throws drape over the end of the island.
  for (const s of sides) {
    const x = 1.094 + 0.175 * s
    const fabric = s < 0 ? '#904a4b' : '#315450'
    k.box(x, 0.512, -1.085, 0.311, 0.536, 0.065, fabric)
    for (let i = 0; i < 3; i++)
      k.box(x, 0.301 + 0.06 * i, -1.045, 0.316, i % 2 ? 0.04 : 0.022, 0.013, i % 2 ? white : gold)
  }
  k.box(1.094, 0.357, -1.926, 0.786, 0.714, 1.565, pine)
  k.box(1.094, 0.744, -1.926, 0.837, 0.06, 1.639, '#bd9364')
  for (let i = 0; i < 6; i++) {
    const x = 0.906 + (i % 2) * 0.366
    const z = -1.435 - Math.floor(i / 2) * 0.492
    k.cyl(x, 0.914, z, 0.14, 0.14, 0.341, yarn[i], 10, Math.PI / 2)
    k.cyl(x, 0.914, z, 0.143, 0.143, 0.075, gold, 10, Math.PI / 2)
  }
}

export default {
  id: 'w134387870',
  shopOpenings: [{ from: [22.71, -107.28], to: [22.19, -102.55], head: 2.82 }],
  name: '20 King’s Parade · Kiltane',
  view: [16.47, -105.58, 22.45, -104.92, 3.54],
  wall: 'stock:#d6c7a9',
  roof: 'slate:#88898c',
  facade(k, { w, h, yaw }) {
    if (Math.sin(yaw) > -0.9) return false
    for (const s of sides) {
      const x = s * w * 0.241
      for (const [base, height] of [
        [3.97, 2.054],
        [7.19, 1.802],
        [10.165, 1.454],
      ]) {
        const y = base + height / 2
        k.box(x, y, 0.048, 1.273, height, 0.072, '#574c40')
        k.box(x, y, 0.095, 1.142, height - 0.102, 0.049, 'glass:#687176')
        for (const d of sides) k.box(x + d * 0.563, y, 0.128, 0.073, height, 0.045, white)
        for (const f of [-0.48, 0, 0.48]) k.box(x, y + f * height, 0.139, 1.172, 0.068, 0.067, white)
        k.box(x, base - 0.057, 0.131, 1.478, 0.114, 0.267, '#ddd1b9')
        for (let j = -4; j <= 4; j++)
          k.box(x + j * 0.154, base + height + 0.146, 0.052, 0.146, 0.28, 0.074, '#b59f7d', 0, 0, -j * 0.066)
      }
    }
    k.box(0, h - 0.55, 0.072, w, 0.098, 0.164, '#c3b496')
    k.box(0, h - 0.03, 0.066, w, 0.121, 0.281, '#b7ad9a')

    k.at(0, 0.121, 0, 0, () => knitwear(k, w))
    k.box(0, 1.518, 0.126, 1.159, 2.565, 0.009, plate)
    k.box(0, 0.167, 0.148, 1.159, 0.114, 0.087, pine)
    // The April 2026 photo of No. 19 also shows No. 20's pale
    // fascia, black lettering and Harris Tweed mark at the right.
    // https://commons.wikimedia.org/wiki/File:19_King%27s_Parade_Cambridge_CB2_1SP.jpg
    const paint = '#f1e9d8'
    k.box(0, 3.17, 0.176, w, 0.694, 0.375, paint)
    k.sign(0, 3.19, 0.375, 2.837, 0.376, 'KILTANE', 'transparent', '#333536', 0, {
      border: false,
      weight: 400,
      tracking: 0.172,
      height: 0.934,
      font: 'Georgia, serif',
    })
    for (const y of [2.82, 3.506]) k.box(0, y, 0.22, w, 0.089, 0.457, '#dccdb6')
    for (const [i, text] of ['HARRIS', 'TWEED'].entries())
      k.sign(w / 2 - 0.567, 3.237 - i * 0.108, 0.379, 0.382, 0.108, text, 'transparent', '#423d37', 0, {
        border: false,
        height: 0.918,
      })
    k.box(0, 3.606, 0.228, w + 0.03, 0.116, 0.514, paint)
    k.box(0, 0.06, 0.23, w, 0.121, 0.478, '#aaa191')
    for (const s of sides) {
      const outer = w / 2 - 0.098
      for (const u of [outer, 0.647]) {
        k.box(s * u, 1.453, 0.228, 0.164, 2.706, 0.394, paint)
        k.box(s * u, 1.494, 0.439, 0.096, 2.051, 0.047, '#deceb5')
        for (const y of [0.265, 2.647]) k.box(s * u, y, 0.253, 0.19, 0.292, 0.44, '#deceb5')
      }
      const span = outer - 0.795
      const x = (s * (outer + 0.647)) / 2
      k.box(x, 0.29, 0.201, span, 0.351, 0.39, paint)
      k.box(x, 0.471, 0.239, span, 0.069, 0.463, '#deceb5')
      k.box(x, 2.347, 0.33, span, 0.067, 0.116, paint)
      k.box(x, 2.709, 0.191, span, 0.038, 0.103, '!#ffe5ac')
      tartan(k, x, span, s)
      k.box(x, 1.633, 0.367, span, 2.307, 0.009, plate)
    }
    for (const y of [0.234, 2.347]) k.box(0, y, 0.154, 1.169, 0.13, 0.083, paint)
    k.rod(-0.465, 0.813, 0.198, -0.465, 1.56, 0.198, 0.022, 'metal:#dab567')
    for (const y of [0.839, 1.532]) k.box(-0.465, y, 0.162, 0.031, 0.031, 0.094, 'metal:#dab567')
    return true
  },
} satisfies BuildingDetail
