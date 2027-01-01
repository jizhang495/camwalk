import type { Kit } from '../kit'
import { sheet } from '../regional/placeParts'
import { allia } from '../regional/places/plans/alliaCourt'
import { panel, windowGlass } from '../wallPanel'
import { atrium } from './alliaAtrium'
import { strip } from './alliaParts'
import { doors } from './scienceParkNorthParts'
import { charcoal, clear, silver } from './scienceParkOfficeParts'
import { along, glazing, guard } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const gold = 'ribbedMetal:#d9ad4e',
  grey = 'metal:#6e7175',
  concrete = 'castConcrete:#b1a696'
const soffit = 6.022,
  top = 14.637,
  left = 16.672,
  right = 28.258,
  end = 63.549

// Two skins of fluted metal with deep, square aluminium reveals.
// A single continuous glazed corner turns from the end to the street.
function hood(k: Kit, x: number, y: number) {
  const w = 1.982,
    h = 1.965,
    d = 0.487
  windowGlass(k, x, y, 0, w, h, 4, false, y > 10 ? 'glass:#467ea4' : 'glass:#436184')
  k.box(x - 0.436, y, 0.033, 0.047, h, 0.066, grey)
  for (const s of [-1, 1]) {
    k.box(x + (s * (w + 0.081)) / 2, y, d / 2, 0.086, h + 0.144, d, 'metal:#dadad6')
    k.box(x, y + (s * (h + 0.081)) / 2, d / 2, w + 0.111, 0.085, d, 'metal:#d5d5d2')
  }
}

function screen(k: Kit, w: number, centres: number[], high = top) {
  k.box(w / 2, (high + soffit) / 2, -0.256, w, high - soffit, 0.488, gold)
  k.box(w / 2, high - 0.037, -0.211, w + 0.044, 0.107, 0.559, grey)
  k.box(w / 2, soffit + 0.036, -0.495, w, 0.082, 1.024, grey)
  for (const x of centres) for (const y of [8.483, 11.824]) hood(k, x, y)
}

function corner(k: Kit, l: number, r: number, jamb: number) {
  const mid = (l + r) / 2,
    w = r - l
  windowGlass(k, mid, 10.139, 0.014, w, 5.455, 3, false, 'glass:#367fab')
  panel(k, mid, 9.596, 0.039, w, 1.021, 'metal:#d1e0df')
  for (const y of [8.328, 9.122, 10.07, 11.578]) panel(k, mid, y, 0.055, w, 0.05, silver)
  for (let i = 0; i <= Math.ceil(w); i++)
    k.box(l + (w * i) / Math.ceil(w), 10.14, 0.065, 0.048, 5.427, 0.117, grey)
  for (const y of [7.352, 12.892]) k.box(mid, y, 0.268, w + 0.081, 0.113, 0.58, silver)
  k.box(jamb, 10.117, 0.276, 0.102, 5.641, 0.592, silver)
}

function plinth(k: Kit, w: number, n: number) {
  const bay = w / n
  k.box(w / 2, -0.086, -0.138, w, 0.35, 0.274, concrete)
  for (const [bottom, h] of [
    [0.084, 2.846],
    [3.266, soffit - 3.266],
  ]) {
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * bay
      const finish = i % 6 === 3 ? 'metal:#c5d3d0' : bottom < 1 ? 'glass:#567375' : 'glass:#77a0ac'
      windowGlass(k, x, bottom + h / 2, 0, bay, h, 3, bottom < 1, finish)
      if (i % 3 === 1) panel(k, x, bottom + 1.128, 0.024, bay, 0.071, silver)
    }
  }
  k.box(w / 2, 3.096, -0.014, w, 0.338, 0.127, 'metal:#b3cacd')
  for (let j = 0; j <= n; j++) k.box(j * bay, 3.047, 0.035, 0.071, 5.968, 0.134, silver)
}

function west(k: Kit, w: number) {
  screen(k, w, [2.861, 6.312, 10.661])
  corner(k, w - 3.573, w, w - 3.573)
  // The open-looking end is recessed below the upper storeys.
  // Keep the posts and glazed wall within the mapped footprint.
  k.box(w / 2, 5.968, -3.061, w, 0.113, 6.293, grey)
  k.at(0, 0, -2.807, 0, () => plinth(k, 8.541, 7))
  for (const x of [2.487, 7.651]) k.box(x, 2.864, -0.338, 0.37, 6.262, 0.383, concrete)
  k.at(8.541, 0, -2.773, -Math.PI / 2, () => plinth(k, 2.767, 3))
  k.at(8.541, 0, -0.041, 0, () => plinth(k, w - 8.541, 6))
  k.at(w - 2.795, 0.087, 0.083, 0, () => doors(k, 0, silver, 2.175))
  k.box(w - 0.92, 1.431, -0.071, 0.427, 3.047, 0.323, concrete)
}

function street(k: Kit) {
  along(k, [0.553, -16.268], [0, 0], (w) => west(k, w))
  screen(k, left, [4.987, 8.531, 12.808])
  corner(k, 0, 2.395, 2.395)
  plinth(k, left, 13)
  k.box(0.003, 10.139, 0.009, 0.107, 5.658, 0.102, silver)
  k.box(0.088, soffit - 0.041, -0.117, 0.57, 0.146, 0.32, grey)
  k.at(right, 0, 0, 0, () => {
    screen(
      k,
      end - right - 3.664,
      Array.from({ length: 9 }, (_, i) => 1.889 + 3.477 * i),
      14.235
    )
    plinth(k, end - right - 5.692, 22)
  })
  // Solar glass over the lobby. The narrow central lights remain clear.
  const w = right - left
  k.at(left, 0, -0.169, 0, () => {
    glazing(k, w, 14.08, 8, clear, silver)
    k.at(0, 0.128, 0.126, 0, () => doors(k, w / 2, charcoal))
    for (let j = 0; j < 4; j++) {
      const y = 2.948 + j * 2.79
      for (let i = 0; i < 8; i++) {
        if (i === 2 || i === 3) continue
        const tint =
          i < 2 && j > 1 ? 'glass:#467598' : (j + Math.floor(i / 4)) % 2 ? 'glass:#683d40' : 'metal:#becbc9'
        panel(k, ((i + 0.5) * w) / 8, y + 1.398, 0.016, w / 8 - 0.064, 2.731, tint)
      }
      k.box(w / 2, y, 0.049, w, 0.12, 0.129, grey)
    }
    k.box(w / 2, 14.083, -0.062, w, 0.122, 0.349, silver)
    guard(
      k,
      [
        [0, -0.266],
        [w, -0.266],
      ],
      14.08
    )
  })
  k.at(19.862, 0.132, -15.234, 0, () => atrium(k))
}

// Exposed concrete at the step in the cladding, with a small glass
// balcony overlooking the service court. Only the centre name remains.
function east(k: Kit, w: number) {
  k.at(0, 0, 0, -Math.atan2(15.598, 0.328), () => {
    k.box(-1.842, 7.024, -0.194, 3.711, 14.326, 0.366, concrete)
    k.box(-4.678, 2.967, -0.164, 2.064, 6.201, 0.302, concrete)
    k.box(-1.856, 14.156, -0.042, 3.742, 0.151, 0.353, silver)
    k.box(-1.914, 13.363, 0.042, 2.603, 1.246, 0.114, 'enamel:#08709a')
    k.sign(-2.647, 13.352, 0.118, 0.874, 0.464, 'Allia', '#6eb8cf', '#fffbf5', 0, {
      font: 'Arial,sans-serif',
      height: 1.084,
      border: false,
    })
    for (const [j, t] of ['FUTURE', 'BUSINESS', 'CENTRE'].entries())
      k.sign(-1.413, 13.679 - j * 0.31, 0.109, 1.269, 0.297, t, 'transparent', '#faf9ee', 0, {
        font: 'Arial,sans-serif',
        height: 1.104,
      })
    panel(k, -0.593, 11.123, 0.03, 1.202, 2.832, 'glass:#303d4b')
    k.box(-0.609, 9.693, 0.184, 1.343, 0.276, 0.458, silver)
    panel(k, -0.607, 10.371, 0.379, 1.237, 1.095, clear)
    k.box(-0.596, 10.94, 0.379, 1.334, 0.056, 0.071, grey)
    for (const [j, t] of ['glass:#8a4d71', 'glass:#cb954b', 'glass:#994669'].entries())
      panel(k, -1.54, 4.969 + j * 1.065, 0.031, 0.235, 0.732, t)
  })
  k.box(w / 2, 6.96, -0.172, w, 14.511, 0.333, concrete)
  k.box(w / 2, 14.213, -0.053, w + 0.139, 0.154, 0.46, grey)
  for (const y of [1.069, 4.266, 7.779, 10.921]) strip(k, 4.642, w - 1.825, y, 1.87, 5, silver)
}

function rear(k: Kit) {
  const h = 6.846
  // The lower two-storey wing turns in line with the path to the other
  // building. The side entrance remains shut across the mapped edge.
  along(k, [31.938, -16.086], [21.131, -27.531], (w) => {
    glazing(k, w, h, 11, clear, charcoal)
    k.at(0, 0.114, 0.136, 0, () => doors(k, 7.769, silver))
    k.box(w / 2, 3.318, 0.059, w, 0.272, 0.177, grey)
    k.box(5.48, 1.561, 0.013, 1.956, 3.221, 0.167, 'brick:#607685')
    for (const x of [2.721, 4.314]) k.box(x, 1.476, 0.134, 0.163, 2.97, 0.247, silver)
    k.box(3.534, 2.952, 0.154, 1.719, 0.163, 0.396, silver)
    k.box(3.551, 1.351, 0.074, 1.428, 2.761, 0.067, 'glass:#465659')
    k.box(4.116, 1.092, 0.17, 0.155, 0.336, 0.116, charcoal)
    k.cyl(4.116, 1.084, 0.246, 0.054, 0.054, 0.045, silver, 8, Math.PI / 2)
    for (let i = 0; i < 4; i++) k.box(0.361 + i * 0.637, 2.918, 0.092, 0.041, 5.754, 0.093, silver)
    for (const y of [2.023, 4.765, 6.082]) k.box(w / 2, y, 0.081, w, 0.073, 0.074, silver)
  })
  along(k, [21.131, -27.531], [8.263, -16.172], (w) => {
    glazing(k, w, h, 12, clear, charcoal)
    k.box(w / 2, 3.318, 0.039, w, 0.272, 0.178, grey)
  })
  for (const [a, b] of [
    [
      [31.938, -16.086],
      [21.131, -27.531],
    ],
    [
      [21.131, -27.531],
      [8.263, -16.172],
    ],
  ] as const)
    along(k, [...a], [...b], (w) => {
      k.box(w / 2, h, 0, w, 0.247, 0.211, grey)
      panel(k, w / 2, h + 0.618, -0.066, w, 1.054, clear)
      k.box(w / 2, h + 1.146, -0.054, w, 0.061, 0.072, silver)
      for (let j = 0; j < 10; j++) k.box((w * j) / 10, h + 0.6, -0.074, 0.041, 1.088, 0.053, silver)
    })
  sheet(
    k,
    [
      [31.938, h, -16.086],
      [21.131, h, -27.531],
      [8.263, h, -16.172],
    ],
    grey
  )
  sheet(
    k,
    [
      [31.938, 0.117, -16.086],
      [21.131, 0.117, -27.531],
      [8.263, 0.117, -16.172],
    ],
    'stone:#a69988'
  )
}

function court(k: Kit) {
  along(k, [63.877, -15.598], [0.553, -16.268], (w) => {
    k.box(w / 2, 10.465, -0.128, w, 7.338, 0.233, 'metal:#c0c2bf')
    for (const y of [7.638, 10.927])
      for (let j = 0; j < 8; j++) strip(k, 1.226 + j * 7.853, 7.017 + j * 7.853, y, 1.927, 4, charcoal)
    for (const [l, r] of [
      [0, 31.938],
      [55.606, w],
    ])
      k.box((l + r) / 2, 3.262, -0.09, r - l, 7.137, 0.166, concrete)
    for (const y of [0.881, 4.217]) strip(k, 56.328, w - 0.748, y, 1.848, 4)
    // Coloured folding doors with a narrow band of openers above.
    for (let i = 0; i < 5; i++) {
      const x = 28.64 - 5.677 * i
      strip(k, x - 2.161, x + 2.161, 2.342, 3.686, 4)
      k.box(x, 1.135, 0.021, 4.306, 2.278, 0.102, ['enamel:#efb838', 'enamel:#3aa6b9', grey][i % 3])
      k.box(x, 3.347, 0.044, 4.321, 0.541, 0.076, silver)
      for (let j = -2; j < 3; j++) {
        k.box(x + j * 0.849, 1.143, 0.09, 0.028, 2.274, 0.037, grey)
        k.box(x + j * 0.849, 2.721, 0.053, 0.828, 0.604, 0.075, 'glass:#677376')
      }
      k.cyl(x + 2.72, 2.089, 0.077, 0.162, 0.163, 0.115, charcoal, 8, Math.PI / 2)
      k.cyl(x + 2.72, 2.089, 0.149, 0.132, 0.123, 0.047, 'light:#ebe6df', 8, Math.PI / 2)
    }
  })
  rear(k)
}

export default {
  id: 'w262729747',
  name: 'Allia Future Business Centre, Building 1',
  view: [770.187, -3392.127, 804.443, -3424.152, 5.93],
  wall: gold,
  roof: '#777a78',
  eaves: 14.04,
  roofRise: 1.198,
  mass(k) {
    k.at(...allia, () => {
      street(k)
      along(k, [end, 0], [63.877, -15.598], (w) => east(k, w))
      court(k)
      sheet(
        k,
        [
          [0, 14.032, 0],
          [end, 14.032, 0],
          [63.877, 14.032, -15.598],
          [0.553, 14.032, -16.268],
        ],
        'metal:#898687'
      )
    })
    return true
  },
} satisfies BuildingDetail
