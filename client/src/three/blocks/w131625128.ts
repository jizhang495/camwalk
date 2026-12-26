import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { iron, panel, pipe } from './pathologyCourt'

const stock = 'stock:#ae9d95'
const kerb = 'stone:#948977'
const zinc = 'metal:#85857c'

function grille(k: Kit, x: number, y: number, w: number, h: number) {
  k.box(x, y, 0.017, w + 0.078, h + 0.091, 0.07, '#473a31')
  panel(k, x, y, 0.067, w, h, '#272421')
  for (let i = 0; i < Math.floor(h / 0.065); i++)
    panel(k, x, y + h / 2 - 0.042 - i * 0.065, 0.081, w - 0.03, 0.032, '#82786c')
  k.box(x, y + h / 2 + 0.099, 0.03, w + 0.144, 0.128, 0.115, stock)
}

// The real timber enclosure continues past the north wall. Keep it on the
// solid outline so the lane and the rear Microbiology door stay accessible.
function screen(k: Kit, w: number, front: boolean) {
  const n = 2 * Math.round(w / 0.29)
  const pitch = (w - 0.13) / n
  const boards = ['#554339', '#483a32', '#3e342e', '#51433a', '#473933']
  k.box(0, 0.945, 0.052, w, 1.96, 0.126, '#211f1d')
  for (let i = 0; i < n; i++)
    panel(k, (i - (n - 1) / 2) * pitch, 0.967, 0.13, pitch - 0.009, 1.829, boards[i % boards.length])
  k.box(0, 0.012, 0.093, w + 0.026, 0.16, 0.188, kerb)
  k.box(0, 2.269, 0.118, w + 0.063, 0.064, 0.072, zinc)
  for (const s of [-1, 1]) {
    k.box(s * (w / 2 - 0.05), 1.13, 0.119, 0.073, 2.294, 0.081, zinc)
    k.box(s * 0.021, 1.011, 0.14, 0.026, 1.872, 0.028, '#2f2824')
    for (const y of [0.577, 1.538]) k.box(s * (w / 2 - 0.164), y, 0.142, 0.205, 0.046, 0.033, iron)
  }
  k.box(0, 1.087, 0.166, 0.163, 0.083, 0.067, '#302a26')
  k.box(0.034, 1.024, 0.21, 0.067, 0.094, 0.048, zinc)
  if (front) {
    const x = -0.372
    panel(k, x, 1.528, 0.164, 0.254, 0.29, '#d6ac39')
    k.tri([x - 0.097, 1.471, 0.175], [x + 0.097, 1.471, 0.175], [x, 1.661, 0.175], '#372f28')
    k.tri([x - 0.064, 1.491, 0.185], [x + 0.064, 1.491, 0.185], [x, 1.62, 0.185], '#efc94b')
    panel(k, x, 1.411, 0.18, 0.217, 0.038, '#463e31')
  }
}

export default {
  id: 'w131625128',
  name: 'D028 service enclosure by Molteno',
  view: [345.65, 300.37, 347.28, 304.28, 1.71],
  wall: stock,
  roof: 'metal:#645e59',
  roofRise: 0,
  eaves: 3.214,
  facade(k, { x, z, w, h }) {
    k.box(0, h, 0.031, w + 0.089, 0.105, 0.215, kerb)
    k.box(0, h - 0.115, 0.049, w + 0.042, 0.064, 0.13, 'stock:#8b7971')
    if (w < 4 && z < 305) {
      screen(k, w, true)
      grille(k, -0.018, 2.346, 0.396, 0.612)
      for (const s of [-1, 1]) k.box(s * (w / 2 - 0.276), 2.55, 0.022, 0.528, 0.148, 0.11, stock)
    } else if (w > 4 && x < 348) {
      k.at(1.44 - w / 2, 0, 0, 0, () => screen(k, 2.88, false))
      pipe(k, w / 2 - 0.214, h - 0.09)
      k.box(1.746, 2.426, 0.037, 1.599, 0.137, 0.107, stock)
    } else {
      k.box(0, 0.25, 0.025, w, 0.144, 0.122, 'stock:#918279')
      if (w > 4) {
        grille(k, -1.599, 2.491, 0.548, 0.34)
        grille(k, 1.433, 0.622, 0.421, 0.312)
      } else pipe(k, w / 2 - 0.241, h - 0.098)
    }
    return true
  },
} satisfies BuildingDetail
