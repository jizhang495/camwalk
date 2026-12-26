import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { buildingLevel } from '../foundations'
import { panel } from '../wallPanel'
import { drain, fired, iron, stone } from './garretWindows'
import { along } from './trinityGreatHall'

// D is the small west range, between the end of New Court and the
// older A–C hostel. The classical entrance across the lawn is on B.
// https://prod5.assets-cdn.io/event/11717/assets/8283092110-e69ba9e937.pdf
// Dressings and basement proportions inferred from the adjacent range.
// https://www.geograph.org.uk/photo/6103733
// https://www.greatercambridgeplanning.org/media/k14fr2v5/garret-hostel-lane.pdf#page=5
const id = 'w166155933'
const dress = 'stone:#ead4b2'
const arch = 'brick:#ca9c80'

function casement(k: Kit, x: number, y: number, width: number, h: number, grille = false) {
  const trim = '#f5e8d4'
  k.box(x, y, 0.043, width + 0.164, h + 0.163, 0.111, 'brick:#825c43')
  panel(k, x, y, 0.108, width + 0.104, h + 0.087, trim)
  panel(k, x, y, 0.113, width, h, 'leaded:#73797b')
  k.box(x, y, 0.12, 0.061, h, 0.078, trim)
  k.box(x, y + 0.181 * h, 0.114, width, 0.067, 0.069, trim)
  k.box(x, y + h / 2 + 0.183, 0.027, width + 0.366, 0.235, 0.118, arch)
  k.box(x, y - h / 2 - 0.107, 0.094, width + 0.296, 0.128, 0.249, dress, 0.138)
  if (!grille) return
  for (let i = -2; i <= 2; ++i)
    k.box(x + i * width * 0.178, y - h * 0.129, 0.179, 0.027, h * 0.738, 0.036, iron)
  k.box(x, y + h * 0.123, 0.178, width, 0.043, 0.039, iron)
}

function cellar(k: Kit, x: number, pair: boolean) {
  const w = pair ? 0.419 : 0.743
  for (const i of pair ? [-1, 1] : [0]) {
    const u = x + i * 0.382
    k.box(u, 0.648, 0.082, w + 0.129, 0.727, 0.09, arch)
    panel(k, u, 0.644, 0.139, w, 0.584, '#302d28')
    for (const s of [-1, 1]) panel(k, u + s * w * 0.182, 0.642, 0.149, 0.031, 0.602, iron)
    k.box(u, 0.294, 0.073, w + 0.173, 0.12, 0.196, stone)
  }
}

function downpipe(k: Kit, x: number, h: number) {
  const foot = k.scope === 'district' ? k.ground(x, 0.148) - buildingLevel(id) - 0.089 : 0
  k.at(0, foot, 0, 0, () => drain(k, x, h - foot))
}

function bands(k: Kit, w: number, h: number) {
  k.box(0, 0.405, 0.018, w, 1.462, 0.089, 'brick:#ae886c')
  k.box(0, 1.177, 0.043, w + 0.026, 0.14, 0.162, stone)
  k.box(0, 4.938, 0.025, w + 0.018, 0.153, 0.116, arch)
  k.box(0, h - 0.386, 0.046, w + 0.132, 0.244, 0.204, stone)
  k.box(0, h - 0.216, 0.074, w + 0.258, 0.139, 0.319, dress)
  k.box(0, h - 0.079, 0.109, w + 0.316, 0.163, 0.37, iron)
}

function stair(k: Kit, w: number, h: number) {
  bands(k, w, h)
  const sill = k.scope === 'district' ? k.ground(0, 0.219) - buildingLevel(id) + 0.159 : 0.159
  const y = (sill + 2.916) / 2
  k.box(0, sill - 0.164, 0.078, 2.23, 0.328, 0.343, dress)
  k.box(0, y, 0.105, 1.734, 2.916 - sill, 0.139, '#372920')
  for (const s of [-1, 1]) {
    const u = s * 0.377
    k.box(s * 0.938, y, 0.1, 0.277, 2.983 - sill, 0.269, stone)
    k.box(s * 0.938, 2.934, 0.112, 0.363, 0.145, 0.307, dress)
    panel(k, u, y - 0.655, 0.177, 0.549, 0.834, '#67452d')
    panel(k, u, y + 0.339, 0.179, 0.549, 0.863, '#67452d')
    panel(k, u, 2.668, 0.191, 0.665, 0.327, 'glass:#4f5b5f')
  }
  k.box(0, y, 0.186, 0.074, 2.916 - sill, 0.043, '#67452d')
  k.box(0.147, sill + 1.095, 0.217, 0.175, 0.067, 0.061, 'metal:#b29152')
  k.box(0, 3.118, 0.072, 2.183, 0.301, 0.245, stone)
  k.box(0, 3.301, 0.142, 2.446, 0.142, 0.413, dress)
  casement(k, 0, 6.588, 1.142, 2.319)
}

export default {
  id,
  name: 'Trinity College · Bishop’s Hostel D',
  view: [-111.471, -273.329, -112.432, -265.125, 4.23],
  wall: fired,
  roof: 'slate:#b39886',
  facade: () => true,
  extra(k, { points: p }, h) {
    // North end across the service yard, south end in the narrow slot
    // behind E and F, then the longer wall facing New Court.
    along(k, p[8], p[7], (w) => {
      bands(k, w, h)
      for (const x of [-1.912, 1.912]) {
        cellar(k, x, true)
        casement(k, x, 3.184, 1.302, 1.99, true)
        casement(k, x, 7.156, 1.284, 1.779)
      }
      downpipe(k, w / 2 - 0.247, h)
    })
    along(k, p[6], p[5], (w) => {
      bands(k, w, h)
      for (const x of [-1.478, 1.478]) casement(k, x, 6.901, 0.984, 1.653)
      downpipe(k, -w / 2 + 0.316, h)
    })
    along(k, p[7], p[6], (w) => {
      bands(k, w, h)
      for (const i of [-2, -1, 0, 1, 2]) {
        const x = (i * w) / 5
        if (i % 2) cellar(k, x, true)
        casement(k, x, 3.186, i ? 1.265 : 0.912, 1.867)
        casement(k, x, 7.153, i ? 1.259 : 0.927, 1.735)
      }
      for (const s of [-1, 1]) {
        downpipe(k, s * 5.996, h)
        k.box(s * 5.802, h + 1.946, -3.622, 1.316, 4.104, 0.669, fired)
        for (const y of [h + 3.687, h + 4.028]) k.box(s * 5.802, y, -3.622, 1.479, 0.153, 0.809, arch)
        for (const dx of [-0.362, 0, 0.362])
          k.cyl(s * 5.802 + dx, h + 4.261, -3.622, 0.1, 0.126, 0.373, 'brick:#c69378', 7)
      }
    })

    // A separate stair projects towards the back of A–C. Return the
    // stone bands and fit the unequal wings to their own corners.
    along(k, p[2], p[1], (w) => stair(k, w, h))
    for (const south of [true, false]) {
      along(k, south ? p[4] : p[1], south ? p[2] : p[0], (w) => {
        bands(k, w, h)
        casement(k, 0, 3.891, 0.716, 1.389)
      })
      along(k, south ? p[5] : p[0], south ? p[4] : p[8], (w) => {
        bands(k, w, h)
        for (const s of [-1, 1]) {
          const x = s * w * 0.239
          cellar(k, x, false)
          casement(k, x, 3.166, south ? 1.434 : 1.218, 1.92)
          casement(k, x, 7.134, south ? 1.391 : 1.199, 1.712)
        }
        downpipe(k, (south ? -1 : 1) * (w / 2 - 0.246), h)
      })
    }
  },
} satisfies BuildingDetail
