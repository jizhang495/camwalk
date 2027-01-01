import type { Kit } from '../kit'
import { chair, table } from '../regional/girtonReading'
import { offices } from './scienceParkGatewayParts'
import { charcoal } from './scienceParkOfficeParts'
import type { BuildingDetail } from './types'

// Create Interior Design's June 2022 photographs. A timber ceiling and
// trestles by the glass, a pair of fluted blue islands along the back.
function kitchen(k: Kit, w: number) {
  const bay = w / 22,
    l = 2 * bay,
    r = 18 * bay,
    mid = (l + r) / 2
  k.box(mid, 0.047, -4.234, r - l, 0.244, 8.468, 'matte:#716866')
  k.box(mid, 3.88, -4.234, r - l, 0.13, 8.468, 'render:#ece8db')
  k.box(mid, 1.951, -8.427, r - l, 3.867, 0.163, 'render:#dedad2')
  for (const x of [l, r]) k.box(x, 1.95, -4.222, 0.146, 3.873, 8.45, 'render:#c9c7bc')
  for (let j = 0; j < 16; j++) {
    k.box(mid, 3.768, -0.144 - 0.236 * j, r - l, 0.134, 0.124, 'matte:#bc926a')
  }
  for (let i = 0; i < 4; i++) k.box(l + 2.99 + i * 5.937, 3.739, -1.902, 2.785, 0.057, 0.065, 'light:#fdf8df')
  for (const d of [-1, 1]) {
    const x = mid + d * 3.713
    k.box(x, 1.461, -7.934, 6.336, 2.583, 0.771, 'matte:#56585c')
    k.box(x, 1.408, -7.535, 3.132, 1.881, 0.176, 'glass:#343737')
    k.box(x, 1.251, -7.285, 3.128, 0.085, 0.682, 'matte:#dcd8cc')
    k.box(x, 0.702, -5.64, 5.881, 1.063, 1.042, 'ribbedMetal:#356181')
    k.box(x, 1.257, -5.64, 6.126, 0.069, 1.241, 'matte:#eae8df')
    k.box(x - d * 2.963, 0.708, -5.64, 0.096, 1.074, 1.241, 'matte:#eae8df')
    for (let j = -2; j <= 2; j++) {
      const u = x + 1.106 * j
      k.box(u, 3.284, -5.635, 0.022, 1.041, 0.022, charcoal)
      k.box(u, 2.663, -5.635, 0.296, 0.291, 0.282, 'matte:#3c3b3b')
      k.box(u, 2.506, -5.635, 0.281, 0.034, 0.279, 'light:#fcf3d5')
    }
  }
  for (const x of [l + 2.825, l + 8.928, l + 15.03, l + 21.133]) {
    k.at(x, 0.169, -1.933, 0, () => {
      table(k, 3.953, 1.014, '#d2ae87', charcoal)
      for (const dx of [-1.373, 0, 1.373])
        for (const s of [-1, 1])
          k.at(dx, 0, 0.762 * s, s === 1 ? Math.PI : 0, () =>
            chair(k, x < mid ? '#376286' : '#36424c', charcoal)
          )
    })
  }
}

const top = 18.194
export default {
  id: 'w860340587',
  name: '1 Cambridge Science Park',
  aliases: ['MathWorks'],
  view: [2113.485, -3055.289, 2126.274, -3040.075, 5.79],
  wall: charcoal,
  roof: '#8d8e8a',
  eaves: top,
  roofRise: 0,
  mass(k) {
    offices(k, 1, top, kitchen)
    return true
  },
} satisfies BuildingDetail
