import type { Kit } from '../kit'
import {
  door,
  onFront,
  opening,
  pipe,
  sill,
  stack,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, sheet, type Point } from '../regional/homeFinish'
import { casement } from '../regional/homeFronts'
import { cover, strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 201A, Milton Road. The later exterior has a grey finish and a mint
// door, in the same surround visible in the 2018 entrance photograph.
// https://www.thecambridgeguesthouse.co.uk/
export const guestWall = 'render:#656e7b'
const white = 'enamel:#f4f3ed'
const metal = 'metal:#303134'
const plinth = coat('brick:#684a3c:#8b8077:0.783')
export const guestBands: Bands = [
  [0.109, plinth],
  [8.2, coat(guestWall)],
]
const tiles = coat('agedClay:#615144')
const eaves = 5.424
const ridge = 7.894

// The transom runs across all three lights. A cloth blind, a gauze or
// the gathering at each edge of a curtain shows behind the glass.
export function guestLight(k: Kit, o: Opening, mode: 'curtain' | 'screen' | 'blind' | 'pale') {
  const { x, w, low, top, deep } = o
  const a = x - w / 2,
    b = x + w / 2,
    z = -deep,
    h = top - low
  const transom = top - 0.368
  sheet(k, a, b, low, top, z, mode === 'blind' ? 'plateGlass:#517586' : 'plateGlass:#71858a')
  k.box(
    x,
    (low + top) / 2,
    z - 0.182,
    w + 0.341,
    h + 0.31,
    0.043,
    mode === 'pale' ? 'matte:#bfbbaf' : 'matte:#353d42'
  )
  for (const u of [a + 0.039, b - 0.039, x - w * 0.167, x + w * 0.167])
    k.box(u, (low + top) / 2, z + 0.042, 0.078, h, 0.085, white)
  for (const y of [low + 0.039, transom, top - 0.039]) k.box(x, y, z + 0.044, w - 0.059, 0.078, 0.082, white)
  const inner = w / 3 - 0.084
  for (let i = -1; i <= 1; i++) {
    const u = x + (i * w) / 3
    const c = mode === 'blind' ? '#428293' : mode === 'screen' ? '#b3b3ac' : '#cbc8b9'
    if (mode === 'blind' || mode === 'screen') {
      const y = mode === 'blind' ? low + h * 0.391 : low + 0.049
      sheet(k, u - inner / 2, u + inner / 2, y, transom, z - 0.077, 'matte:' + c)
      k.box(u, y, z - 0.068, inner, 0.029, 0.022, 'matte:' + c)
    } else if (i !== 0) {
      for (let j = 0; j < 5; j++) {
        const q = u + i * (inner * 0.45 - j * 0.069)
        sheet(
          k,
          q - 0.036,
          q + 0.036,
          low,
          transom,
          z - 0.074 - (j % 2) * 0.006,
          j % 2 ? 'matte:#999784' : 'matte:#c3bcac'
        )
      }
    }
  }
  sill(k, o, white, 0.068, 0.069, 0.079)
  k.box(x, top + 0.041, 0.001, w + 0.105, 0.056, 0.061, 'render:#686971')
}

function porch(k: Kit) {
  // A red-tiled step, a short return in the same render as the wall
  // and one square buff pier carry the little tiled canopy.
  k.box(5.387, 0.006, 0.526, 3.009, 0.299, 1.228, 'matte:#8c4631')
  for (let i = 0; i < 10; i++)
    for (let j = 0; j < 4; j++)
      k.box(
        4.036 + i * 0.301,
        0.167,
        0.14 + j * 0.282,
        0.294,
        0.022,
        0.276,
        (i + 3 * j) % 6 ? 'matte:#a65c48' : 'matte:#9f4e3b'
      )
  const pier = coat('gault:#bf9f77:#c5b194:0.84').tint
  k.box(4.077, 1.286, 0.915, 0.303, 2.322, 0.306, pier)
  k.box(4.077, 2.033, 0.915, 0.306, 0.077, 0.309, plinth.tint)
  k.box(5.411, 2.516, 0.587, 3.05, 0.171, 1.292, white)
  cover(
    k,
    [
      [3.824, 2.609, 1.302],
      [6.937, 2.609, 1.302],
      [6.937, 3.359, -0.02],
      [3.824, 3.359, -0.02],
    ],
    coat('plain:#6a4632')
  )
  k.box(5.402, 3.347, 0.027, 3.136, 0.127, 0.118, 'metal:#61676a')
  k.box(5.401, 2.609, 1.275, 3.086, 0.092, 0.112, metal)
  strip(k, [3.868, 2.575, 1.269], [3.868, 3.326, 0], 0.102, 0.084, 'matte:#704733')
  k.cyl(5.744, 2.401, 0.414, 0.084, 0.094, 0.072, 'light:#fbefcf', 10)

  const mint = 'enamel:#518d7c'
  const z = -0.116
  for (const x of [4.766, 5.292, 6.163, 6.638]) k.box(x, 1.292, z + 0.06, 0.084, 2.268, 0.122, white)
  for (const y of [0.214, 2.373]) k.box(5.702, y, z + 0.062, 1.898, 0.078, 0.116, white)
  for (const x of [5.031, 6.396]) {
    sheet(k, x - 0.236, x + 0.236, 0.199, 2.389, z, 'plateGlass:#738483')
    sheet(k, x - 0.258, x + 0.258, 0.142, 2.453, z - 0.086, 'matte:#485854')
    for (let j = 0; j < 6; j++) {
      const u = x - 0.209 + j * 0.076
      sheet(k, u - 0.039, u + 0.039, 0.225, 2.331, z - 0.078, j % 2 ? 'matte:#bcb7aa' : 'matte:#d5d0bd')
    }
  }
  k.box(5.727, 1.279, z + 0.037, 0.788, 2.144, 0.073, mint)
  sheet(k, 5.612, 5.786, 0.641, 2.083, z + 0.076, 'glass:#34504c')
  for (const x of [5.615, 5.778]) k.box(x, 1.361, z + 0.079, 0.023, 1.483, 0.027, mint)
  for (const y of [1.014, 1.687]) k.box(5.696, y, z + 0.086, 0.163, 0.019, 0.026, 'metal:#899392')
  k.box(5.394, 1.157, -0.029, 0.044, 0.193, 0.031, 'metal:#ced1c8')
  k.box(5.451, 1.164, 0.024, 0.144, 0.033, 0.091, 'metal:#bcae96')
  k.box(5.294, 1.547, 0.016, 0.041, 0.082, 0.032, 'matte:#eae2d0')
  k.box(4.442, 1.622, 0.072, 0.278, 0.427, 0.143, 'metal:#2b3031')
  k.box(4.442, 1.741, 0.151, 0.296, 0.062, 0.028, 'metal:#3c4244')
  k.box(4.442, 1.534, 0.148, 0.028, 0.027, 0.019, 'metal:#aba990')
}

function front(k: Kit, s: Site) {
  const leaf = opening(5.702, 1.961, 0.157, 2.422, 0.122)
  const lower = opening(1.967, 2.124, 0.836, 2.501, 0.147)
  const first = opening(1.945, 2.086, 4.027, 5.277, 0.131)
  const second = opening(5.191, 2.089, 4.027, 5.277, 0.132)
  wall(k, s, [0, 0], [6.89, 0], { tops: eaves, bands: guestBands, ops: [leaf, lower, first, second] }, () => {
    guestLight(k, lower, 'screen')
    guestLight(k, first, 'curtain')
    guestLight(k, second, 'pale')
    porch(k)
  })
  wall(k, s, [6.89, 0], [6.853, 1.141], {
    tops: [
      [0, 5.526],
      [Math.hypot(0.037, 1.141), 5.764],
    ],
    bands: guestBands,
  })
  const near = opening(2.169, 2.169, 0.831, 2.506, 0.135)
  const high = opening(2.165, 2.143, 4.071, 5.428, 0.132)
  wall(k, s, [6.853, 1.141], [11.317, 1.078], { tops: 5.682, bands: guestBands, ops: [near, high] }, () => {
    guestLight(k, near, 'blind')
    guestLight(k, high, 'screen')
    pipe(k, 4.412, -0.144, 5.747, 0.047, 'metal:#4d4e56')
  })
}

function returns(k: Kit, s: Site) {
  // The survey picks up a long rear projection under its own ridge and
  // a shorter ground-floor range on each side of it.
  const side = [opening(1.785, 1.552, 1.036, 2.384), opening(4.473, 1.413, 3.697, 5.013)]
  wall(k, s, [0.033, -5.834], [0, 0], { tops: eaves, bands: guestBands, ops: side }, () => {
    for (const o of side) {
      casement(k, o.x, o.low, o.w, o.top - o.low, -o.deep, 2, 'top', white, 58)
      sill(k, o, white)
    }
    pipe(k, 0.27, -0.164, eaves, 0.091, metal)
  })
  const end = opening(1.855, 1.667, 1.162, 2.493)
  const leaf = opening(4.086, 0.911, 0.12, 2.329)
  wall(k, s, [8.104, -6.791], [8.104, -11.472], { tops: 4.675, bands: guestBands })
  wall(
    k,
    s,
    [8.104, -11.472],
    [3.045, -11.489],
    {
      tops: [
        [0, 4.675],
        [2.551, 6.234],
        [Math.hypot(5.059, 0.017), 4.675],
      ],
      bands: guestBands,
      ops: [end, leaf],
    },
    () => {
      casement(k, end.x, end.low, end.w, end.top - end.low, -end.deep, 2, 'top', white, 41)
      sill(k, end, white)
      door(k, leaf, { kind: 'glazed', glass: 'glass:#536163', paint: '#6e8180', frame: white })
    }
  )
  wall(k, s, [3.045, -11.489], [3.045, -5.652], { tops: 4.675, bands: guestBands, base: 2.751 })
  const low = opening(1.652, 1.548, 1.107, 2.31)
  wall(k, s, [3.045, -11.489], [0.068, -11.509], { tops: 2.795, bands: guestBands, ops: [low] }, () => {
    casement(k, low.x, low.low, low.w, low.top - low.low, -low.deep, 2, 'mixed', white, 17)
    sill(k, low, white)
  })
  wall(k, s, [0.068, -11.509], [0.033, -5.834], { tops: 2.795, bands: guestBands })
  k.box(1.556, 2.795, -8.52, 3.167, 0.132, 6.147, 'matte:#615652')
  wall(k, s, [8.104, -5.834], [3.065, -5.834], { tops: 5.436, bands: guestBands, base: 4.621 })
  const west = opening(1.543, 1.382, 3.77, 4.952)
  wall(
    k,
    s,
    [3.065, -5.834],
    [0.033, -5.834],
    { tops: 5.436, bands: guestBands, ops: [west], base: 2.714 },
    () => {
      casement(k, west.x, west.low, west.w, west.top - west.low, -west.deep, 2, 'top', white, 31)
      sill(k, west, white)
    }
  )
  // Behind the junction with the lower part of w176781671.
  wall(k, s, [11.314, -4.168], [11.314, -6.746], { tops: 5.44, bands: guestBands })
  wall(k, s, [11.314, -6.746], [8.104, -6.791], { tops: 5.44, bands: guestBands })
}

function roof(k: Kit) {
  const a: Point = [3.193, ridge, -2.582],
    b: Point = [8.983, ridge, -2.589]
  const l: Point = [-0.239, eaves, 0.256]
  const back: Point = [-0.239, eaves, -6.084]
  // The hipped roof turns at the projecting front. A short valley joins
  // the roof over the door to the right hip below the stack.
  const valley: Point = [6.241, eaves, 0.251],
    forward: Point = [6.478, 5.676, 1.426]
  const g: Point = [11.568, 5.676, 1.347]
  const turn: Point = [11.509, eaves, -6.976]
  cover(k, [l, valley, b, a], tiles)
  cover(k, [valley, forward, b], tiles)
  cover(k, [forward, g, b], tiles)
  cover(k, [g, turn, b], tiles)
  cover(k, [turn, back, a, b], tiles)
  cover(k, [back, l, a], tiles)
  strip(k, a, b, 0.117, 0.149, 'matte:#7b5b45')
  for (const [u, v] of [
    [l, a],
    [forward, b],
    [g, b],
    [turn, b],
    [back, a],
  ])
    strip(k, u, v, 0.093, 0.127, 'matte:#886547')
  for (const [u, v] of [
    [l, [6.673, eaves, 0.25] as Point],
    [forward, g],
    [g, turn],
    [turn, back],
    [back, l],
  ]) {
    const p: Point = [u[0], u[1] - 0.073, u[2]],
      q: Point = [v[0], v[1] - 0.073, v[2]]
    strip(k, p, q, 0.137, 0.164, white)
    strip(k, u, v, 0.091, 0.114, metal, 0.079)
  }
  for (const x of [2.842, 8.312]) {
    cover(
      k,
      [
        [x, 4.636, -11.683],
        [x, 4.636, -5.423],
        [5.568, 6.267, -5.423],
        [5.568, 6.267, -11.683],
      ],
      tiles
    )
    strip(k, [x, 4.637, -11.655], [5.568, 6.264, -11.655], 0.123, 0.145, white)
    k.box(x, 4.615, -8.533, 0.139, 0.116, 6.351, white)
  }
  stack(k, {
    x: 9.257,
    z: -2.341,
    wide: 0.689,
    long: 0.763,
    low: 6.038,
    top: 8.589,
    pots: 1,
    tall: 0.139,
    brick: plinth,
  })
}

export default {
  id: 'w176781676',
  name: 'The Cambridge Guest House by Tas',
  aliases: ['The Cambridge Guesthouse', '201A Milton Road'],
  view: [1273.761, -2035.59, 1262.933, -2047.395, 2.675],
  wall: guestWall,
  roof: 'agedClay:#615144',
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    onFront(k, site, 0, (s) => {
      front(k, s)
      returns(k, s)
      roof(k)
    })
    return true
  },
} satisfies BuildingDetail
