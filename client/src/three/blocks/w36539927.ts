import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { front140, lobby } from '../regional/places/plans/sciencePark140'
import { panel } from '../wallPanel'
import { revolving } from './scienceParkGatewayParts'
import { clear, ribbon } from './scienceParkOfficeParts'
import { along } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const trim = 'metal:#878d90',
  wall = 'metal:#e7e6e2',
  top = 7.72
const [left, right, out] = lobby
const perimeter: Vec2[] = [
  [-12.712, 8.833],
  [0.076, 8.736],
  [0, 0],
  [left, 0],
  [right, 0],
  [31.539, 0],
  [31.513, -31.443],
  [17.515, -31.472],
  [17.434, -28.174],
  [-12.869, -28.144],
]

function range(k: Kit, w: number) {
  const n = Math.max(2, Math.round(w / 1.914))
  k.box(w / 2, -0.133, 0, w, 0.587, 0.151, 'castConcrete:#717275')
  panel(k, w / 2, 3.86, -0.044, w, top, wall)
  ribbon(k, 0, w, 0.122, 2.817, n, trim)
  ribbon(k, 0, w, 4.73, 6.252, n, trim)
  for (const y of [3.786, 6.986, 7.654]) panel(k, w / 2, y, 0, w, 0.021, trim)
  for (let j = 1; j < n; j += 2) {
    const x = (j * w) / n
    panel(k, x, 3.785, 0, 0.024, 1.896, trim)
    panel(k, x, 6.996, 0, 0.021, 1.484, trim)
  }
  k.box(w / 2, top, 0, w, 0.096, 0.168, trim)
}

function reception(k: Kit) {
  const w = right - left,
    frame = 'metal:#434953',
    sky = 'glass:#465e70'
  k.box(w / 2, 0.041, -3.8, w, 0.228, 7.62, 'flags:#d5cebe')
  k.box(w / 2, 7.63, -3.8, w, 0.203, 7.62, 'matte:#ddddcf')
  k.box(w / 2, 8.014, -6.212, w, 0.971, 12.36, 'ribbedMetal:#656868')
  k.box(w / 2, 3.781, -7.626, w, 7.55, 0.144, 'matte:#767975')
  for (const s of [0, w]) {
    k.box(s, 3.834, -4.47, 0.142, 7.52, 6.189, 'render:#c8c2b8')
    k.box(s, 4.218, -0.698, 0.123, 8.632, 1.401, sky)
  }
  // The roof works in December 2025 prepared for possible solar panels.
  // Keep the measured plant screen. There is no confirmed panel layout.
  k.box(w / 2, 9.061, -8.667, 8.319, 2.512, 6.416, 'ribbedMetal:#747b7e')
  const bay = w / 7
  for (let i = 0; i < 7; i++) {
    panel(k, (i + 0.5) * bay, 5.744, 0, bay, 5.566, i % 2 ? 'glass:#455563' : sky)
    const base = i === 3 ? 2.956 : 0
    k.box(i * bay, (8.533 + base) / 2, 0.016, 0.044, 8.533 - base, 0.067, frame)
  }
  for (const [x, span] of [
    [bay, 2 * bay],
    [5.5 * bay, 3 * bay],
  ]) {
    panel(k, x, 1.535, 0, span, 2.904, clear)
    k.box(x, 1.533, -1.53, span, 2.838, 0.093, 'glass:#334955')
  }
  for (const y of [0.138, 2.956, 4.358, 5.79, 7.194, 8.521]) k.box(w / 2, y, 0, w, 0.052, 0.083, frame)
  k.at(3 * bay, -0.026, 0.052, 0, () => revolving(k, 0))
  k.cyl(3 * bay, 2.756, -1.37, 1.482, 1.482, 0.188, 'metal:#bbc1c2', 16)
  k.box(w * 0.423, 0.162, -1.884, 3.236, 0.017, 3.723, 'matte:#384046')
  k.box(w * 0.76, 0.682, -4.97, 3.257, 1.027, 0.881, 'render:#b6aa99')
  k.box(w * 0.76, 1.211, -4.97, 3.442, 0.054, 1.016, 'matte:#e0decf')
  for (let i = 0; i < 3; i++) k.box(w * 0.76, 2.917, -4.148 - i * 1.262, 2.954, 0.065, 0.294, 'light:#eee8de')
}

export default {
  id: 'w36539927',
  name: '140 Cambridge Science Park',
  aliases: ['Featurespace'],
  view: [2102.07, -3218.72, 2090.005, -3234.571, 3.701],
  wall,
  roof: '#8a8d8b',
  eaves: top,
  roofRise: 0,
  mass(k) {
    k.at(...front140, () => {
      deck(k, perimeter, top, '#888a8c')
      for (let i = 0; i < perimeter.length; i++)
        if (i !== 3) along(k, perimeter[i], perimeter[(i + 1) % perimeter.length], (w) => range(k, w))
      k.at(left, 0, out, 0, () => reception(k))
    })
    return true
  },
} satisfies BuildingDetail
