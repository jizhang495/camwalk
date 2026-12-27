import type { Kit } from '../kit'
import type { BuildingDetail } from './types'

// Brook Leys, south shore. Photo A5.8 in the September 2025 environmental
// statement shows a shallow grey cap above the pale end wall and piers.
// https://www.robinleearchitecture.com/projects/eddington
const concrete = 'portland:#f1eee6',
  steel = 'metal:#9a9e9d',
  shadow = '#343b3d'
const eaves = 4.06,
  darkSteel = 'metal:#646966'

function grille(k: Kit, w: number) {
  k.box(0, 2.115, 0.023, w, 3.12, 0.035, shadow)
  for (let i = 0; i < 20; i++) {
    k.box(0, 0.629 + i * 0.156, 0.082, w - 0.042, 0.118, 0.062, steel, 0.43)
  }
  for (const x of [-w / 2, 0, w / 2]) k.box(x, 2.115, 0.094, 0.044, 3.13, 0.089, 'metal:#bcbebb')
  k.box(0, 0.52, 0.091, w + 0.06, 0.091, 0.18, concrete)
}

function doors(k: Kit, w: number, level: number) {
  const h = eaves - 0.37 - level
  k.at(0, level, 0, 0, () => {
    k.box(0, h / 2, 0.034, w, h, 0.06, shadow)
    for (const s of [-1, 1]) {
      k.box((s * w) / 4, h / 2, 0.07, w / 2 - 0.027, h - 0.042, 0.048, 'metal:#aeb1ae')
      k.box(s * (w / 2 - 0.026), h / 2, 0.115, 0.067, h, 0.098, steel)
      k.box(s * 0.083, 1.06, 0.12, 0.049, 0.23, 0.07, darkSteel)
      for (const y of [0.38, h - 0.38]) k.box(s * (w / 2 - 0.082), y, 0.12, 0.143, 0.078, 0.047, darkSteel)
    }
    k.box(0, -0.048, 0.123, w, 0.185, 0.216, concrete)
  })
}

export default {
  id: 'w501347176',
  name: 'Brook Leys pumping station',
  view: [-2475.582, -1621.833, -2468.52, -1634.152, 2.08],
  eaves,
  roofRise: 0,
  wall: 'stock:#f7eddc',
  roof: 'metal:#858684',
  extra(k, { points: [a, b, c] }) {
    const width = Math.hypot(b[0] - a[0], b[1] - a[1])
    const length = Math.hypot(c[0] - b[0], c[1] - b[1])
    k.at((a[0] + c[0]) / 2, eaves, (a[1] + c[1]) / 2, Math.atan2(b[1] - c[1], c[0] - b[0]), () => {
      for (let i = -8; i <= 8; i++) k.box((i * length) / 18, 0.019, 0, 0.038, 0.049, width - 0.23, steel)
    })
  },
  facade(k, { w, x }) {
    // The higher west end is solid brick. Louvres flank the service doors.
    const bays = w < 11 ? (x > -2460 ? 'bDb' : 'bbb') : x > -2466 ? 'bvbbvb' : 'vbvDbv'
    const pitch = (w - 0.31) / bays.length
    for (let i = 0; i <= bays.length; i++) {
      const u = pitch * (i - bays.length / 2)
      k.box(u, 1.51, 0.069, 0.326, 4.36, 0.298, concrete)
      if (i === bays.length) continue
      k.at(u + pitch / 2, 0, 0, 0, () => {
        if (bays[i] === 'v') grille(k, pitch - 0.366)
        if (bays[i] === 'D') doors(k, pitch - 0.35, w < 11 ? -0.32 : -0.21)
      })
    }
    k.box(0, eaves - 0.18, 0.072, w - 0.015, 0.37, 0.305, concrete)
    k.box(0, eaves + 0.052, 0.042, w, 0.102, 0.354, darkSteel)
    return true
  },
} satisfies BuildingDetail
