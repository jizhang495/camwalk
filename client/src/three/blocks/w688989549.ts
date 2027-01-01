import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { level, origin, turn } from '../regional/places/plans/sciencePark22'
import { panel } from '../wallPanel'
import { lantern, reception } from './scienceParkAtrium'
import { charcoal, clear, ribbon, silver } from './scienceParkOfficeParts'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

// Scott Brownrigg, plot 22. The deep metal returns open onto two slots
// of glass. The projecting floors stand over a recessed colonnade.
// https://www.scottbrownrigg.com/work/projects/cambridge-science-park-bio-hub-plots-22-25/
const wall = 'metal:#606f80',
  roof = 'metal:#8c9497',
  trim = 'metal:#9ca8b2',
  blue = 'glass:#465a6d'
const top = 12.62,
  low = 3.825
const p: Vec2[] = [
  [5.551, -53.456],
  [1.724, -20.547],
  [0, 0],
  [24.039, 0.484],
  [45.723, 0],
  [49.953, -48.571],
]

function curtain(k: Kit) {
  const l = 7.23,
    r = 39.79
  for (const [base, high] of [
    [low, 4.352],
    [7.528, 8.346],
    [11.513, top],
  ]) {
    panel(k, (l + r) / 2, (base + high) / 2, 0.019, r - l, high - base, blue)
    k.box((l + r) / 2, base, 0.042, r - l, 0.063, 0.144, trim)
  }
  for (const [base, high] of [
    [4.352, 7.528],
    [8.346, 11.513],
  ]) {
    panel(k, (l + r) / 2, (base + high) / 2, 0.016, r - l, high - base, clear)
    k.box((l + r) / 2, high, 0.059, r - l, 0.053, 0.132, charcoal)
  }
  // Four fine lights over the left corner, ten intermediate bays and
  // sixteen broad ones. Keep the ribs continuous over the floor edges.
  for (const [a, b, n] of [
    [l, 8.865, 4],
    [8.865, 16.632, 10],
    [16.632, r, 16],
  ]) {
    for (let i = 0; i < n; i++)
      k.box(a + (i * (b - a)) / n, (top + low) / 2, 0.098, 0.073, top - low, 0.193, trim)
  }
  k.box(r, (top + low) / 2, 0.098, 0.073, top - low, 0.193, trim)

  for (const [a, b, c, d] of [
    [0, 4.56, 6.232, l],
    [r, 42.978, 45.023, 45.723],
  ]) {
    const back = -2.184
    for (const [start, end, u, v] of [
      [a, 0, b, back],
      [c, back, d, 0],
    ]) {
      along(k, [start, end], [u, v], (w) => {
        k.box(w / 2, (low + top) / 2, -0.051, w, top - low, 0.112, wall)
        if (w > 3)
          for (const f of [0.281, 0.646]) panel(k, w * f, (low + top) / 2, 0.011, 0.022, top - low, charcoal)
      })
    }
    const mid = (b + c) / 2
    k.at(0, 0, back, 0, () => {
      for (const [y, h] of [
        [4.104, 3.535],
        [8.288, 3.962],
      ]) {
        k.at(b, y, 0, 0, () => glazing(k, c - b, h, 1, clear, trim))
        k.box(mid, y + h / 2, -3.276, c - b + 0.187, h, 0.161, '#cfcabd')
        k.box(mid, y + h - 0.227, -1.033, c - b - 0.381, 0.047, 0.191, 'light:#fff4db')
      }
      for (const [y, h] of [
        [3.967, 0.294],
        [7.967, 0.665],
        [12.431, 0.374],
      ])
        k.box(mid, y, -0.045, c - b, h, 0.114, blue)
    })
  }
  k.box(22.856, top, 0.002, 45.742, 0.075, 0.201, silver)
  k.box(22.856, low, -1.436, 45.715, 0.113, 3.121, wall)
}

function side(k: Kit, w: number, i: number) {
  const n = Math.ceil(w / 1.692)
  for (const [base, high] of [
    [low, 7.97],
    [7.97, top],
  ]) {
    ribbon(k, 0, w, base, high - 0.823, n, trim)
    panel(k, w / 2, high - 0.411, 0, w, 0.827, blue)
    k.box(w / 2, high, 0.039, w, 0.087, 0.151, trim)
  }
  // Leave the first structural bay open below the cantilever.
  const a = i === 4 ? 2.95 : 0,
    b = i === 1 ? w - 2.95 : w
  ribbon(k, a, b, 0.065, low, Math.ceil((b - a) / 1.699), charcoal)
  k.box(w / 2, -1.602, -0.112, w, 3.372, 0.229, 'concreteBlock:#64686d')
  if (i === 0) {
    // The mapped approach w1254005622 ends at a closed undercroft.
    k.box(w - 2.212, -1.337, 0.035, 4.38, 2.391, 0.058, charcoal)
    for (let j = 0; j < 13; j++) k.box(w - 2.212, -0.268 - 0.173 * j, 0.068, 4.357, 0.084, 0.034, wall)
    k.box(w - 2.219, -0.183, 0.109, 1.392, 0.037, 0.084, 'light:#eee8db')
  }
}

const model: BuildingDetail = {
  id: 'w688989549',
  name: '22 Cambridge Science Park',
  view: [2050.23, -3035.67, 2002.3, -3003, 6.4],
  wall,
  roof,
  eaves: level + top,
  roofRise: 0,
  mass(k) {
    k.at(origin[0], level, origin[1], turn, () => {
      lantern(k, p, top, roof)
      deck(k, p, 0, 'flags:#bfbcb3')
      for (const i of [0, 1, 4, 5]) along(k, p[i], p[(i + 1) % p.length], (w) => side(k, w, i))
      curtain(k)
      reception(k)
      for (const x of [1.518, 9.011, 16.51, 24.013, 31.518, 39.015])
        k.box(x, 1.923, -0.322, 0.391, 3.865, 0.418, 'castConcrete:#c8c4ba')
      for (const [x, w] of [
        [3.035, 5.77],
        [45.32, 1.406],
      ])
        k.box(x, 1.918, -2.948, w, 3.864, 0.147, wall)
      // Set the plant, PV arrays and small planted terrace back from the
      // parapet. Their locations use 2022 TL4560 heights and are estimates.
      for (const x of [21.93, 33.45]) {
        k.box(x, 13.661, -33.86, 9.224, 2.112, 12.84, 'ribbedMetal:#717d87')
        for (const z of [-39.214, -33.197]) k.box(x, 15.029, z, 7.531, 0.762, 2.981, trim)
      }
      for (let i = 0; i < 4; i++)
        k.box(10.531, top + 0.23, -31.224 - 2.44 * i, 7.956, 0.08, 1.984, 'glass:#364755', 0.157)
      for (let i = 0; i < 4; i++) {
        k.box(43.129, top + 0.278, -21.114 - 2.542 * i, 1.455, 0.563, 2.354, 'wood:#95816b')
        k.box(43.129, top + 0.659, -21.114 - 2.542 * i, 1.384, 0.253, 2.303, 'foliage:#536849')
      }
    })
    return true
  },
}
export default model
