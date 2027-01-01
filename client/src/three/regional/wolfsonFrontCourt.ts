import type { Kit } from '../kit'
import { chair, table } from './girtonReading'
import { sheet, type P3 } from './placeParts'
import { brick, frame, lead, stone } from './wolfsonParts'
import { glass, hole, pierced, type Hole } from './wychfieldParts'

type Front = 'alborada' | 'king'
const metal = 'metal:#282421',
  oak = 'wood:#93613c',
  bronze = 'matte:#43362b'
const glazing = 'plateGlass:#7b8a89'

// Both fronts have bronze joinery between tall brick piers. The sign
// above each entrance is incised on a small dark stone. The doors differ.
// https://www.geograph.org.uk/photo/8138691
// https://www.wolfson.cam.ac.uk/news/naming-ceremony-alborada-building-wolfson-college
// https://www.wolfson.cam.ac.uk/sites/default/files/2026-11/accommodation_guide_2026-2027_new_version_0.pdf#page=13
function window(k: Kit, pane: Hole, dorm: boolean, triplet = false) {
  const { l, r, y, Y } = pane
  const m = (l + r) / 2
  glass(k, pane, -0.172, { frame: bronze, bar: 0.057, lights: triplet ? 3 : 2, tint: glazing })
  k.box(m, y - 0.057, -0.025, r - l + 0.178, 0.113, 0.397, lead)
  if (dorm) {
    // The accommodation photograph shows drawn curtains on the rooms
    // facing across the court, both downstairs and in the visitors’ flats.
    k.box(m, (y + Y) / 2, -0.327, r - l + 0.182, Y - y + 0.209, 0.032, '#b8b4aa')
    for (let i = 0; i < 11; i++)
      k.box(
        l + ((i + 0.5) * (r - l)) / 11,
        (y + Y) / 2,
        -0.282,
        0.056,
        Y - y + 0.115,
        0.045,
        i % 3 ? '#c8c1b6' : '#d6cbb8'
      )
  }
}

function entry(k: Kit, kind: Front) {
  const a = kind === 'alborada'
  const door = a ? 'matte:#7b232d' : bronze
  const kick = 'metal:#b8bab7'
  const half = a ? 0.84 : 0.81
  const z = -0.466
  for (const s of [-1, 1]) {
    const x = s * (half / 2 + 0.018)
    const u = s * (a ? 0.216 : 0.354),
      w = a ? 0.243 : 0.406
    const pane = hole(u, w, 0.694, 1.419)
    k.box(x, 0.384, z, half, 0.62, 0.094, door)
    k.box(x, 2.223, z, half, 0.22, 0.094, door)
    for (const [l, r] of [
      [x - half / 2, pane.l],
      [pane.r, x + half / 2],
    ])
      k.box((l + r) / 2, 1.403, z, r - l, 1.419, 0.094, door)
    glass(k, pane, z, { frame: metal, bar: 0.027, tint: glazing })
    k.box(x, 0.216, z + 0.062, half, 0.256, 0.052, kick)
    const edge = half + 0.018
    k.box((s * (edge + 0.973)) / 2, 1.211, z, 0.973 - edge, 2.334, 0.144, frame)
    k.box(s * 0.074, 1.159, z + 0.119, 0.033, 0.353, 0.076, kick)
    const t = s * 1.244
    k.box(t, 2.128, 0.058, 0.124, 0.276, 0.087, metal)
    k.rod(t, 2.218, 0.083, t, 2.151, 0.216, 0.027, metal, 5)
    k.ball(t, 2.161, 0.218, 0.093, 0.112, 0.093, 'glass:#c5ba99')
  }
  k.box(0, 2.372, z, 1.946, 0.094, 0.161, frame)
  k.box(0, 1.205, z, 0.034, 2.268, 0.104, frame)
  k.box(0, 0.022, -0.243, 1.925, 0.111, 0.518, 'portland:#b9ae9e')
  k.box(a ? -0.17 : 0, -0.018, 1.036, 2.741, 0.123, 2.152, 'portland:#b9ab97', 0.038)
  if (a) {
    k.cyl(-1.253, 1.676, 0.103, 0.174, 0.174, 0.058, '#631f26', 12, Math.PI / 2)
    k.sign(-1.253, 1.676, 0.145, 0.198, 0.19, 'A', '#631f26', '#e8ddc3', 0, { border: false })
  }
  const words = a ? 'THE ALBORADA BUILDING' : 'JACK KING BUILDING'
  const y = a ? 2.829 : 3.083
  k.box(0, y, 0.029, 1.213, 0.268, 0.086, '#6c7471')
  k.sign(0, y, 0.077, 1.113, 0.166, words, '#6c7471', '#d8d5c5', 0, { tracking: 0.025, border: false })
}

// Only the small lobby is visible through the red leaves. The 2017
// unveiling shows cream walls, overhead panels and a green-framed print.
function alboradaLobby(k: Kit) {
  k.box(0, 0.028, -2.022, 2.154, 0.073, 3.395, '#786e61')
  k.box(0, 2.612, -2.022, 2.154, 0.092, 3.395, '#ded8cb')
  for (const s of [-1, 1]) k.box(s * 1.048, 1.296, -2.023, 0.085, 2.671, 3.387, '#d4c5ae')
  k.box(0, 1.308, -3.666, 2.157, 2.658, 0.114, '#cabbaa')
  k.box(0, 1.166, -3.55, 1.044, 2.207, 0.116, '#746651')
  k.box(0.381, 1.149, -3.461, 0.19, 0.04, 0.088, metal)
  k.box(0, 1.621, -3.478, 0.702, 0.993, 0.042, 'glass:#444644')
  k.box(0, 2.548, -2.226, 0.613, 0.069, 1.227, '#fcf4de')
  k.box(-0.981, 1.51, -2.022, 0.053, 0.883, 1.153, '#315233')
  k.box(-0.952, 1.51, -2.022, 0.019, 0.793, 1.058, '#dad7c8')
  k.box(-0.941, 1.568, -2.022, 0.016, 0.55, 0.932, '#6c7846')
}

// Seventeen steps on the right with a half landing. The stair, double
// doors and the small meeting space are seen through the front glazing.
// https://www.wolfson.cam.ac.uk/wolfson-accessibility-guide-main-buildings
function kingLobby(k: Kit) {
  const floor = 3.193
  k.box(0, 0.027, -2.616, 10.31, 0.077, 5.058, '#836a56')
  k.box(-2.056, floor - 0.076, -2.572, 6.187, 0.151, 5.069, '#c1b6a3')
  k.box(0, 6.321, -2.629, 10.328, 0.145, 5.176, '#bda990')
  k.box(0, 3.216, -5.118, 10.349, 6.514, 0.124, '#b79a7c')
  for (const s of [-1, 1]) {
    k.box(s * 5.113, 3.156, -2.589, 0.084, 6.461, 5.096, '#c7bba7')
    k.box(s * 2.893, 1.476, -2.631, 4.458, 2.913, 0.163, '#bfb09c')
    k.box(s * 0.414, 1.151, -2.521, 0.793, 2.166, 0.083, oak)
    k.box(s * 0.09, 1.2, -2.427, 0.04, 0.321, 0.093, 'metal:#958a77')
    k.box(s * 2.214, 6.2, -2.393, 1.328, 0.076, 0.572, '#f4e7d0')
    k.box(s * 3.34, 5.293, -0.276, 1.747, 0.242, 0.069, '#a69d82')
  }
  k.box(0, 2.681, -2.632, 1.692, 0.902, 0.16, '#bfb09c')
  // A framed board and reading lights behind the meeting table.
  k.box(-3.139, 1.69, -2.541, 1.831, 0.877, 0.086, oak)
  k.box(-3.139, 1.69, -2.493, 1.718, 0.765, 0.029, '#9faba6')
  for (const x of [-3.862, -2.411]) k.box(x, 2.707, -1.542, 0.406, 0.091, 0.79, '#f5e9c7')
  k.sign(-0.398, 1.671, -2.462, 0.476, 0.119, 'Seminar Room', '#e0d8c9', '#43362b', 0, { border: false })
  k.at(-3.116, 0.069, -1.4, 0, () => {
    table(k, 1.831, 0.862, oak, metal)
    for (const x of [-0.477, 0.477]) k.at(x, 0, -0.718, 0, () => chair(k, '#415b64', metal))
  })
  const rise = (floor - 0.063) / 17
  k.box(4.221, 0.063 + rise * 9 - 0.078, -1.459, 1.171, 0.156, 2.183, oak)
  for (const [n, d] of [
    [9, 1],
    [8, -1],
  ]) {
    const z = d > 0 ? -1.973 : -0.924
    const x = d > 0 ? 1.386 : 3.634
    const y = d > 0 ? 0.063 : 0.063 + rise * 9
    const run = d * 0.25
    for (let i = 0; i < n; i++) k.box(x + run * (i + 0.5), y + rise * (i + 0.5), z, 0.253, rise, 1.024, oak)
    k.box(
      x + (run * n) / 2,
      y + (rise * n) / 2 - 0.102,
      z,
      n * Math.hypot(run, rise),
      0.215,
      1.027,
      'wood:#694830',
      0,
      0,
      Math.atan(rise / run)
    )
    for (const s of [-1, 1]) {
      const at = z + s * 0.464
      k.rod(x, y + 0.951, at, x + n * run, y + 0.951 + n * rise, at, 0.027, metal, 6)
      for (const i of [0, n]) k.cyl(x + run * i, y + rise * i + 0.472, at, 0.023, 0.023, 0.957, metal, 6)
    }
  }
  k.box(1.332, floor - 0.076, -0.937, 0.605, 0.151, 1.065, '#c1b6a3')
  k.box(3.082, floor - 0.076, -3.747, 4.11, 0.151, 2.396, '#c1b6a3')
  // Only the upper walls and lights of the Lee Room are visible from below.
  k.box(0, 4.793, -4.036, 10.244, 3.214, 0.114, '#aa927c')
  k.box(0, 4.312, -3.935, 1.756, 2.252, 0.122, oak)
  for (const x of [-0.43, 0.43]) k.box(x, 4.51, -3.841, 0.236, 1.532, 0.087, 'glass:#425256')
}

export function courtEnd(k: Kit, w: number, h: number, kind: Front) {
  const a = kind === 'alborada',
    c = w / 2
  const locations = [0.161, 0.5, 0.839].map((p) => p * w)
  const upstairs = locations.map((x) => hole(x, 1.812, a ? 3.464 : 3.964, 1.472))
  const downstairs = [locations[0], locations[2]].map((x) =>
    hole(x, 1.779, a ? 0.946 : 1.211, a ? 1.513 : 1.357)
  )
  pierced(
    k,
    [0, w],
    [-0.333, h],
    [...upstairs, ...downstairs, hole(c, 1.945, 0.068, 2.351, 0.523)],
    brick,
    0.173
  )
  for (const h of [...upstairs, ...downstairs]) window(k, h, a, !a && h === upstairs[1])
  for (const p of [0.039, 0.309, 0.691, 0.961]) {
    k.box(p * w, h / 2 - 0.041, 0.093, 0.549, h + 0.121, 0.234, brick)
    k.box(p * w, h + 0.023, 0.098, 0.617, 0.061, 0.314, lead)
  }
  k.box(w / 2, h, 0, w + 0.046, 0.069, 0.401, lead)
  k.at(c, 0, 0, 0, () => {
    entry(k, kind)
    if (a) alboradaLobby(k)
    else kingLobby(k)
  })
}

// The static marble in the centre of the foyer. Wolfson dates the
// installation of the restored Prince Albert statue to 2004.
// https://www.wolfson.cam.ac.uk/about/college-timeline
function marble(k: Kit) {
  const pale = '#ded9cc',
    shadow = '#c1bcaf'
  k.box(0, 0.097, 0, 1.168, 0.116, 1.109, shadow)
  k.box(0, 0.211, 0, 1.036, 0.121, 0.971, pale)
  // Pleats in the long robe widen towards the base. Its hem, waist
  // and shoulders are offset from one another.
  const profiles = [
    [0.258, 0.01, 0.468, 0.374, 0.011],
    [0.888, 0.013, 0.41, 0.327, 0.089],
    [1.494, -0.036, 0.364, 0.33, 0.176],
    [1.931, -0.054, 0.326, 0.289, 0.058],
    [2.325, -0.078, 0.448, 0.267, -0.098],
    [2.503, -0.066, 0.326, 0.212, -0.034],
    [2.609, -0.073, 0.097, 0.102, 0.008],
  ]
  const rings = profiles.map(([y, x, w, d, v]) =>
    Array.from({ length: 16 }, (_, i): P3 => {
      const a = (i * Math.PI) / 8 + v
      const fold = i % 2 ? 1.04 : 0.897
      return [x + w * Math.sin(a) * fold, y + v * Math.sin(a), d * Math.cos(a) * fold]
    })
  )
  for (let f = 1; f < rings.length; f++)
    for (let i = 0; i < 16; i++) {
      const j = (i + 1) % 16,
        lo = rings[f - 1],
        hi = rings[f]
      sheet(k, [lo[i], lo[j], hi[j], hi[i]], i % 3 ? pale : '#d1cbbe')
    }
  k.ball(-0.091, 2.747, 0.057, 0.163, 0.218, 0.173, pale)
  k.ball(-0.104, 2.84, 0.024, 0.183, 0.15, 0.184, shadow)
  k.box(-0.121, 2.738, 0.22, 0.043, 0.071, 0.062, pale, -0.209)
  for (const s of [-1, 1]) {
    const x = s * 0.409 - 0.061
    k.rod(s * 0.283 - 0.06, 2.377, 0.006, x, 1.995, 0.057, 0.142, pale, 7)
    k.rod(x, 1.995, 0.057, x - 0.077 * s, 1.818 - 0.099 * s, 0.324, 0.108, pale, 7)
    k.ball(x - 0.077 * s, 1.812 - 0.099 * s, 0.336, 0.089, 0.095, 0.102, pale)
    k.rod(x * 0.622, 2.429, 0.172, -0.066, 2.156, 0.29, 0.052, shadow, 6)
  }
  for (let i = 0; i < 3; i++)
    k.rod(-0.314, 1.67 - i * 0.183, 0.207, 0.239, 1.971 - i * 0.163, 0.243, 0.038, pale, 6)
}

// Wolfson's paired photographs show a tiled circle, four columns, the
// stair and a second view from the round opening above.
// https://www.wolfson.cam.ac.uk/about/conferences/chancellors-centre
export function atrium(k: Kit) {
  const oak = 'wood:#73472c',
    rail = 'metal:#9d9687'
  k.box(0, 0.008, -3.843, 8.027, 0.062, 7.912, 'flags:#9f8a6f')
  k.box(0, 2.154, -7.756, 8.058, 4.474, 0.124, '#806d5c')
  k.box(0, 4.314, -3.879, 8.093, 0.144, 7.937, '#a79580')
  for (const s of [-1, 1]) {
    k.box(s * 3.96, 2.151, -3.829, 0.132, 4.478, 7.934, '#cabba6')
    k.box(s * 2.531, 1.535, -5.671, 2.779, 3.157, 0.116, '#bdae99')
    k.box(s * 2.944, 1.198, -5.571, 1.051, 2.328, 0.142, frame)
    k.box(s * 2.944, 1.157, -5.472, 0.938, 2.181, 0.091, oak)
    k.box(s * 2.589, 1.171, -5.401, 0.109, 0.027, 0.062, rail)
    for (const z of [-0.734, -4.186]) {
      k.cyl(s * 1.407, 1.596, z, 0.205, 0.22, 3.092, stone, 12)
      k.cyl(s * 1.407, 0.147, z, 0.243, 0.243, 0.216, '#b19b72', 12)
      k.cyl(s * 2.894, 3.091, z, 0.166, 0.166, 0.068, '#fff3d7', 8)
    }
    k.box(s * 3.017, 3.234, -2.451, 2.049, 0.249, 5.102, '#ccb99e')
    k.rod(s * 1.132, 0.994, -4.961, s * 1.132, 2.561, -7.351, 0.032, rail, 7)
    for (let i = 0; i <= 3; i++)
      k.cyl(s * 1.132, 0.515 + 0.522 * i, -4.961 - 0.797 * i, 0.022, 0.022, 0.967, rail, 6)
  }
  k.box(0, 3.234, -6.264, 4.041, 0.249, 3.033, '#ccb99e')
  for (let i = 0; i < 9; i++) {
    const y = 0.134 + 0.174 * i,
      z = -5.092 - 0.265 * i
    k.box(0, y, z, 2.317, 0.175, 0.271, '#433933')
    k.box(0, y + 0.074, z + 0.114, 2.307, 0.023, 0.059, '#b4ac9d')
  }
  k.at(0, 0, -2.452, 0, () => {
    for (let i = 0; i < 20; i++)
      k.at(0, 0, 0, (i * Math.PI) / 10, () => {
        k.box(0, 0.048, 2.471, 0.788, 0.011, 0.159, '#654d3d')
        k.box(0, 3.176, 2.241, 0.76, 0.276, 0.466, stone)
      })
    marble(k)
  })
}
