import type { Kit } from '../kit'
import { counter, lining, shelves } from './displayJoinery'
import { hairStation } from './luisBarbershop'
import { bar, pendant, roundTable } from './petersfieldBars'
import type { ShopOpening } from './shopBacking'
import { framedPrint } from './shopDisplays'
import { brassPendant } from './stAndrewBar'
import { splayedRoom } from './sussexRooms'

const head = 2.74
export const kingWestOpenings: Record<string, ShopOpening[]> = {
  w1038002873: [
    { from: [263.75, -352.85], to: [269.26, -332.45], head, span: [0.018, 0.494] },
    { from: [263.75, -352.85], to: [269.26, -332.45], head, span: [0.503, 0.987] },
  ],
  w1038002874: [{ from: [280.71, -360.03], to: [275.66, -357.7], head, span: [0.018, 0.982] }],
  w1037990957: [
    { from: [297.3, -366.48], to: [286.85, -364.28], head, span: [0.01, 0.99] },
    { from: [286.85, -364.28], to: [281.62, -362.22], head, span: [0.018, 0.982] },
  ],
}

const black = '#2d2e31'
const cream = '#f5eada'
const walnut = '#59382a'
const brass = 'metal:#bd9453'
const top = 2.575

// Tinted shampoo bottles on three recessed shelves.
export function hairCare(k: Kit, wood: string) {
  const stock = [cream, '#637b6a', '#c29868', '#7e5046', '#a6b8c0']
  k.box(0, 0.286, 0, 1.346, 0.572, 0.376, wood)
  k.box(0, 1.23, -0.167, 1.346, 1.365, 0.04, wood)
  for (const [i, y] of [0.593, 1.026, 1.459, 1.892].entries()) {
    k.box(0, y, 0.016, 1.346, 0.042, 0.366, wood)
    if (i) k.box(0, y - 0.03, 0.102, 1.312, 0.015, 0.066, 'light:#fff3db')
    if (i === 3) continue
    for (let j = 0; j < 7; j++) {
      const x = (j - 3) * 0.179
      const h = 0.169 + ((i + j) % 3) * 0.04
      k.cyl(x, y + 0.021 + h / 2, 0.079, 0.06, 0.055, h, stock[(i + Math.floor(j / 2)) % 5], 7)
      k.cyl(x, y + 0.051 + h, 0.079, 0.026, 0.029, 0.061, black, 7)
      k.box(x, y + h / 2, 0.136, 0.064, 0.067, 0.008, '#f4dbb4')
    }
  }
}

export function reedsHair(k: Kit, w: number) {
  lining(k, w, top, 6.632, '#e6dacf', '#b39c85')
  for (const s of [-1, 1]) {
    const x = s * (w / 2 - 0.082)
    for (const z of [-1.118, -3.074, -5.113])
      k.at(x, 0, z, (-s * Math.PI) / 2, () => {
        hairStation(k, s * (z > -2 ? 0.375 : -0.131))
        for (const side of [-1, 1]) k.box(side * 0.56, 1.537, 0.081, 0.026, 1.158, 0.018, 'light:#fff8e9')
      })
    k.at(s * 2.105, 0, -6.354, 0, () => hairCare(k, black))
  }
  k.at(1.981, 0, -1.136, 0, () => {
    counter(k, 1.952, '#434144', cream)
    for (const x of [-0.526, 0.526]) k.at(x, 0, 0, 0, () => brassPendant(k, top, brass))
  })
  k.at(-1.994, 0, -0.881, 0.218, () => hairCare(k, '#815342'))
  k.box(0, 1.568, -6.543, 2.202, 0.758, 0.057, black)
  k.sign(0, 1.568, -6.509, 1.926, 0.464, 'REEDS', black, cream, 0, { tracking: 0.186, border: false })
}

// d'Arry's and The Cheesemonger share the corner. Carry the same room
// past the change in bearing at [286.85, -364.28]. The east run owns the
// lining and deli, and the shorter west run supplies the dining furniture.
export function cheesemonger(k: Kit, w: number) {
  splayedRoom(
    k,
    [
      [-w / 2 + 0.04, 0],
      [5.34, 0],
      [10.814, -0.927],
      [11.27, -6.864],
      [-3.765, -6.864],
    ],
    2,
    top,
    '#e2d7c5',
    '#926745'
  )
  const green = '#334645'
  const cheeses = ['#efe4bc', '#ebaf55', '#eae4d9', '#c99354', '#f6d993']
  k.at(-2.518, 0, -1.169, 0, () => {
    k.box(0, 0.326, 0, 3.28, 0.652, 0.81, green)
    k.box(0, 0.677, 0, 3.339, 0.05, 0.839, '#d7ccb3')
    k.box(0, 0.997, 0.409, 3.224, 0.602, 0.012, 'plateGlass:#e1eae9')
    k.box(0, 1.312, 0, 3.339, 0.062, 0.841, walnut)
    k.box(0, 1.27, 0.162, 3.214, 0.022, 0.057, 'light:#ffe9ad')
    for (const s of [-1, 1]) k.box(s * 1.618, 0.995, 0, 0.044, 0.596, 0.807, green)
    for (let i = 0; i < 7; i++) {
      const x = (i - 3) * 0.437
      k.cyl(x, 0.796, -0.146, 0.189, 0.189, 0.188, cheeses[i % 5], 12)
      k.cyl(x, 0.935, -0.146, 0.159, 0.159, 0.09, cheeses[(i + 1) % 5], 12)
      k.cyl(x, 0.796, -0.146, 0.193, 0.193, 0.037, i % 2 ? '#812b27' : green, 12)
      k.cyl(x, 0.769, 0.218, 0.137, 0.137, 0.134, cheeses[(i + 2) % 5], 3, 0, 0.437)
      k.box(x, 0.764, 0.362, 0.159, 0.076, 0.01, cream, -0.196)
    }
  })
  k.at(-0.45, 0, -4.553, 0, () => counter(k, 4.51, green, '#b9956f'))
  k.at(1.878, 0, -6.633, 0, () => shelves(k, 2.451, walnut, ['#a2532b', '#6c2824', '#e5c682', '#677945']))
  k.box(-1.486, 1.183, -6.753, 3.564, 2.366, 0.093, walnut)
  for (const y of [0.803, 1.357, 1.911]) {
    k.box(-1.486, y, -6.55, 3.564, 0.049, 0.329, '#956d44')
    if (y < 1.9)
      for (let i = 0; i < 12; i++) {
        const x = -2.966 + 0.267 * i
        const tint = i % 2 ? '#334433' : '#603129'
        k.cyl(x, y + 0.168, -6.498, 0.061, 0.065, 0.291, tint, 7)
        k.cyl(x, y + 0.375, -6.498, 0.018, 0.024, 0.126, tint, 7)
        k.box(x, y + 0.134, -6.437, 0.087, 0.094, 0.012, cream)
      }
  }
  k.sign(-1.486, 2.12, -6.694, 3.202, 0.293, 'THE CHEESEMONGER', walnut, cream, 0, { border: false })
  for (const x of [-3.463, -1.579, 2.38]) pendant(k, x, -1.17, top, brass)
  for (const z of [-1.246, -3.572]) k.at(2.756, 0, z, -0.24, () => roundTable(k, '#495355'))
  for (const z of [-1.395, -5.537]) {
    k.box(4.816, top / 2, z, 0.175, top, 2.557, '#d6c6ae')
    k.at(4.905, 0, z, Math.PI / 2, () => framedPrint(k, 0, 1.474, 0, 0.81, 1.128, z < -3 ? 1 : 0))
  }
  k.box(4.816, 2.35, -3.468, 0.181, 0.45, 1.602, '#d6c6ae')
}

export function darrys(k: Kit) {
  k.at(-0.158, 0, -5.761, 0, () => bar(k, 4.34, walnut, 3, 'd’Arry’s'))
  for (const x of [-1.416, 1.962]) {
    k.at(x, 0, -1.093, x > 0 ? Math.PI / 2 : 0.21, () => roundTable(k, '#495355'))
    pendant(k, x, -1.093, top, '#495355')
  }
}
