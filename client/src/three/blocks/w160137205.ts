import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  door,
  onFront,
  opening,
  pipe,
  sill,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, face, sheet, type Point } from '../regional/homeFinish'
import { casement } from '../regional/homeFronts'
import { cover, strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Woodlands Care Centre. The brick returns flank an inset entrance at
// the back of the open court, facing the approach from Hawkins Road.
// https://rchcarehomes.co.uk/cambridgeshire/woodlands-care-centre/
const brick = 'brick:#bc603c:#d6b296:0.887'
const bands: Bands = [[16.51, coat(brick)]]
const frame = 'enamel:#804423'
const stone = 'honedStone:#d4b386'
const iron = 'metal:#493a32'
const tile = coat('concrete:#635b57')
const eaves = 9.467
const ridge = 15.072

function lamp(k: Kit, x: number, y: number) {
  const black = 'metal:#2b2527'
  k.cyl(x, y, 0.082, 0.176, 0.176, 0.16, black, 12, Math.PI / 2)
  const at = (i: number): Point => [
    x + Math.cos((i * Math.PI) / 7) * 0.132,
    y - Math.sin((i * Math.PI) / 7) * 0.132,
    0.169,
  ]
  for (let i = 0; i < 7; i++) k.tri([x, y, 0.169], at(i + 1), at(i), 'light:#fff7e5')
  k.box(x, y, 0.166, 0.316, 0.035, 0.045, black)
}

function reception(k: Kit) {
  const x = 9.296
  const white = 'enamel:#f8f1de'
  const glass = 'plateGlass:#847061'
  sheet(k, 8.336, 10.234, 0.08, 2.262, -0.194, glass)
  for (const u of [8.385, 9.325, 10.205]) k.box(u, 1.182, -0.134, 0.081, 2.19, 0.145, frame)
  for (const y of [0.122, 2.211]) k.box(x, y, -0.143, 1.898, 0.087, 0.121, frame)
  k.box(x, 2.357, 0.015, 2.129, 0.162, 0.161, stone)
  k.box(x, 0.016, -0.017, 2.011, 0.142, 0.381, stone)
  k.box(x, 2.541, 0.064, 0.306, 0.123, 0.161, 'light:#fff5d9')
  k.box(11.299, 2.135, 0.033, 1.361, 0.192, 0.059, white)
  k.sign(11.299, 2.139, 0.069, 0.872, 0.147, 'RECEPTION', 'transparent', '#382823', 0, {
    font: 'Georgia,serif',
    weight: 600,
    height: 0.731,
    border: false,
  })
  for (const [u, y] of [
    [6.932, 2.652],
    [11.797, 2.712],
  ])
    lamp(k, u, y)
  for (const u of [8.962, 9.838]) {
    k.box(u, 1.141, -0.178, 0.141, 0.141, 0.022, white)
    sheet(k, u - 0.046, u + 0.046, 1.149, 1.174, -0.158, 'matte:#56747b')
    k.box(u, 1.168, -0.255, 0.377, 0.044, 0.085, 'metal:#926842')
  }
  k.box(9.064, 1.568, -0.174, 0.266, 0.207, 0.029, 'matte:#d4b83e')
  k.tri([9.407, 1.606, -0.149], [9.572, 1.606, -0.149], [9.489, 1.774, -0.149], 'matte:#d3bb4c')

  // The visitor counter, lobby floor and inner screen give the glazed
  // threshold depth. Keep all accommodation beyond the screen private.
  k.box(x, 0.017, -2.314, 4.561, 0.144, 4.387, 'matte:#bd7751')
  k.box(x, 2.763, -2.307, 4.569, 0.109, 4.441, 'matte:#ccbda3')
  for (const u of [7.017, 11.567]) k.box(u, 1.371, -2.335, 0.148, 2.741, 4.499, 'render:#ceb48f')
  k.box(x, 1.391, -4.489, 4.522, 2.797, 0.133, 'render:#ba946c')
  for (const u of [8.242, 9.362, 10.491]) {
    k.box(u, 1.203, -4.374, 1.067, 2.225, 0.094, 'matte:#80533b')
    sheet(k, u - 0.457, u + 0.457, 1.022, 2.202, -4.317, 'glass:#655e51')
  }
  k.box(8.411, 0.582, -2.682, 2.603, 0.972, 0.632, 'matte:#a16d49')
  k.box(8.411, 0.593, -2.344, 2.286, 0.766, 0.041, 'matte:#cfad84')
  k.box(8.412, 1.103, -2.682, 2.746, 0.112, 0.746, 'matte:#6c4932')
  k.box(8.655, 1.348, -2.776, 0.496, 0.37, 0.079, 'matte:#333230')
  k.box(9.295, 1.24, -2.514, 0.22, 0.187, 0.091, 'enamel:#ece3c5')
  k.box(9.298, 0.094, -1.118, 1.828, 0.017, 1.245, 'matte:#604943')
  k.box(9.36, 2.686, -1.306, 0.626, 0.052, 0.596, 'light:#ffdd95')
}

function closeLight(k: Kit, o: Opening) {
  const { x, low, w, top, deep } = o
  const sky = low > 3.6 && low < 4 && x > 7 && x < 12 ? 'glass:#b4c9d4' : undefined
  casement(k, x, low, w, top - low, -deep, w > 1.02 ? 2 : 1, 'plain', frame, Math.round(x * 7), 0.061, sky)
  k.box(x, low + (top - low) * 0.547, -deep + 0.042, w, 0.069, 0.092, frame)
  sill(k, o, stone, 0.068, 0.082, 0.078)
  k.box(x, top + 0.084, 0.018, w + 0.213, 0.143, 0.121, stone)
}

function court(k: Kit, s: Site) {
  const leaf = opening(5.568, 0.707, 0.134, 2.134, 0.126)
  const entries = [opening(9.289, 1.895, 0.082, 2.267, 0.194), leaf]
  const lights = [
    opening(1.675, 1.384, 0.903, 2.201),
    opening(13.583, 0.814, 0.783, 2.171),
    opening(1.675, 1.361, 3.521, 4.852),
    opening(5.359, 1.081, 3.318, 4.424),
    opening(8.008, 1.298, 3.814, 5.287),
    opening(10.756, 1.376, 3.884, 5.431),
    opening(13.583, 0.802, 3.492, 4.781),
    ...[1.737, 5.388, 7.991, 10.748, 13.561].map((x) => opening(x, 1.289, 6.665, 8.072)),
  ]
  wall(k, s, [0, 0], [14.874, 0], { tops: eaves, bands, ops: [...entries, ...lights] }, () => {
    for (const o of lights) closeLight(k, o)
    door(k, leaf, { paint: '#94502a', frame, step: stone })
    k.box(5.573, 2.186, 0.028, 0.978, 0.091, 0.115, stone)
    k.box(5.574, 2.334, 0.077, 0.263, 0.081, 0.127, 'light:#fff5d9')
    k.cyl(5.982, 1.887, 0.047, 0.071, 0.071, 0.065, 'enamel:#397ea4', 9, Math.PI / 2)
    pipe(k, 0.188, -0.175, eaves, 0.061, iron)
    reception(k)
  })
}

const colours = ['#46575f', '#88857d', '#687279', '#a4a192', '#5d5951']
function distantLight(k: Kit, { x, w, low, top, deep }: Opening) {
  const l = x - w / 2,
    r = x + w / 2,
    z = -deep
  const tint = colours[Math.floor(x * 8 + low * 3) % colours.length]
  sheet(k, l, r, low, top, z, frame)
  const y = low + (top - low) * 0.548
  for (const [a, b] of [
    [l + 0.068, x - 0.033],
    [x + 0.033, r - 0.068],
  ]) {
    sheet(k, a, b, low + 0.066, y - 0.033, z + 0.011, 'glass:' + tint)
    sheet(k, a, b, y + 0.033, top - 0.067, z + 0.011, 'glass:' + tint)
  }
  sheet(k, l - 0.094, r + 0.094, top, top + 0.133, 0.014, stone)
  sheet(k, l - 0.066, r + 0.066, low - 0.076, low, 0.016, stone)
}

// Use one upright triangular face per peak. A wall can have two or
// three gables along it, with open sky between them.
function gable(k: Kit, l: number, x: number, r: number, e: number, h: number) {
  face(
    k,
    [
      [l, e, 0],
      [r, e, 0],
      [x, h, 0],
    ],
    coat(brick),
    [
      [l, e],
      [r, e],
      [x, h],
    ]
  )
  for (const end of [l, r]) strip(k, [end, e + 0.018, 0.088], [x, h + 0.016, 0.088], 0.125, 0.173, iron)
}

// A pair of pitches in wall space. The first edge runs along the gutter.
function pitches(k: Kit, l: number, x: number, r: number, e: number, h: number, from: number, to: number) {
  const a: Point = [x, h, from],
    b: Point = [x, h, to]
  for (const end of [l, r]) {
    cover(k, [[end, e, from], [end, e, to], b, a], tile)
    strip(k, [end, e - 0.046, from], [end, e - 0.046, to], 0.152, 0.138, iron)
  }
  strip(k, a, b, 0.129, 0.145, 'matte:#614f42')
}

type Cross = [centre: number, half: number, top: number]
function cross(k: Kit, [x, w, high]: Cross, e: number) {
  gable(k, x - w, x, x + w, e, high)
  pitches(k, x - w - 0.143, x, x + w + 0.143, e - 0.04, high + 0.073, 0.177, -((high - e) * 2.159 + 0.652))
}

function range(
  k: Kit,
  s: Site,
  a: Vec2,
  b: Vec2,
  e: number,
  cols: number,
  {
    near = false,
    peak,
    wings = [],
  }: {
    near?: boolean
    peak?: Vec2
    wings?: Cross[]
  } = {}
) {
  const width = Math.hypot(a[0] - b[0], a[1] - b[1])
  const ops: Opening[] = []
  for (let i = 0; i < cols; i++) {
    const x = ((i + 0.5) * width) / cols
    for (let j = 0; j < 3; j++) {
      const low = 0.872 + j * 2.739
      ops.push(opening(x, 1.432, low, low + 1.343, 0.117))
    }
  }
  wall(k, s, a, b, { tops: e, bands, ops }, (w) => {
    for (const o of ops) {
      if (near && (o.low < 2 || (o.low < 4 && o.x < 6))) closeLight(k, o)
      else distantLight(k, o)
    }
    k.box(w / 2, 2.789, 0.019, w, 0.115, 0.065, 'brick:#ac5437')
    pipe(k, 0.143, -0.171, e, 0.069, iron)
    if (w > 32) pipe(k, w - 0.166, -0.158, e, 0.068, iron)
    if (peak) gable(k, 0, peak[0], w, e, peak[1])
    for (const g of wings) cross(k, g, e)
  })
}

// The garden side facing south-east has two raised returns. The lower one
// steps out again into a small pitched entrance to the terrace.
function gardenBay(k: Kit, s: Site, a: Vec2, b: Vec2, x: number, e: number, h: number, terrace = false) {
  const left: Vec2 = [x, a[1]],
    right: Vec2 = [x, b[1]]
  wall(k, s, a, left, { tops: e, bands })
  wall(k, s, right, b, { tops: e, bands })
  const w = b[1] - a[1],
    ops: Opening[] = []
  const gardenLeaf = opening(w / 2, 1.395, 0.084, 2.183, 0.126)
  for (let j = 0; j < 3; j++) {
    for (let i = 0; i < 3; i++) {
      if (j === 0 && i === 1) {
        if (!terrace) ops.push(gardenLeaf)
        continue
      }
      const low = 0.844 + j * 2.749
      if (terrace && j === 0 && i === 0) ops.push(opening(0.822, 0.829, low, low + 1.325))
      else ops.push(opening(((i + 0.5) * w) / 3, 1.265, low, low + 1.325))
    }
  }
  wall(k, s, left, right, { tops: e, bands, ops }, () => {
    for (const o of ops) {
      if (o !== gardenLeaf) distantLight(k, o)
      else {
        closeLight(k, o)
        k.box(o.x + 0.097, 1.071, -0.034, 0.027, 0.296, 0.054, iron)
        k.box(o.x, 0.05, 0.091, 1.525, 0.086, 0.255, stone)
      }
    }
    gable(k, 0, w / 2, w, e, h)
    pitches(k, -0.114, w / 2, w + 0.114, e, h + 0.076, 0.181, terrace ? -10.661 : -9.137)
    pipe(k, 0.092, -0.15, e, 0.065, iron)
    k.box(w / 2, 5.489, 0.046, w, 0.097, 0.096, 'brick:#934935')
  })
}

function gardenDoor(k: Kit, s: Site) {
  const e = 2.914
  const left: Vec2 = [-22.461, 17.426],
    right: Vec2 = [-22.461, 22.507]
  wall(k, s, [-19.661, 17.426], left, { tops: e, bands })
  wall(k, s, right, [-19.661, 22.507], { tops: e, bands })
  const leaf = opening(2.541, 1.654, 0.076, 2.221, 0.164)
  const ops = [leaf, opening(0.783, 0.773, 0.709, 2.221), opening(4.302, 0.773, 0.709, 2.221)]
  wall(k, s, left, right, { tops: e, bands, ops }, (w) => {
    for (const o of ops) closeLight(k, o)
    k.box(2.541, 0.068, 0.009, 1.734, 0.065, 0.292, stone)
    for (const x of [2.466, 2.613]) k.box(x, 1.133, -0.057, 0.031, 0.327, 0.063, 'metal:#c7b595')
    lamp(k, 1.409, 2.565)
    lamp(k, 3.676, 2.565)
    k.box(2.542, 2.497, 0.056, 0.307, 0.093, 0.136, 'light:#fff4d7')
    gable(k, 0, w / 2, w, e, 4.643)
    pitches(k, -0.144, w / 2, w + 0.144, e, 4.699, 0.189, -2.885)
  })
}

function wings(k: Kit, s: Site) {
  const [backLeft, left, inner, start, end, right, outer, backRight] = s.ring
  const low = 7.969
  const outerStep: Vec2 = [-17.344, 14.349],
    courtStep: Vec2 = [-0.016, 14.349]
  // The longer wing steps down just past the first courtyard.
  range(k, s, backLeft, [-17.317, 0], eaves, 4, { peak: [8.612, ridge] })
  range(k, s, [-17.317, 0], [-17.322, 3.521], eaves, 1)
  gardenBay(k, s, [-17.322, 3.521], [-17.337, 11.967], -18.585, eaves, 12.593)
  range(k, s, [-17.337, 11.967], outerStep, eaves, 1)
  wall(k, s, outerStep, [-17.347, 15.862], { tops: low, bands })
  gardenBay(k, s, [-17.347, 15.862], [-17.361, 25.029], -19.661, low, 11.936, true)
  gardenDoor(k, s)
  range(k, s, [-17.361, 25.029], left, low, 5)
  range(k, s, left, inner, low, 5, { near: true, peak: [8.379, 12.256] })
  range(k, s, inner, courtStep, low, 8, { near: true })
  range(k, s, courtStep, start, eaves, 4, { near: true })
  wall(k, s, outerStep, courtStep, { tops: eaves, bands, base: low - 0.049 }, (w) =>
    gable(k, 0, 8.326, w, eaves, ridge)
  )

  // The shorter wing carries a cross gable towards both gardens.
  range(k, s, end, right, low, 8, { near: true, wings: [[16.114, 4.365, 10.526]] })
  range(k, s, right, outer, low, 5, { near: true, peak: [7.937, 11.729] })
  range(k, s, outer, [30.867, 0], low, 7, { wings: [[9.676, 4.365, 10.526]] })
  wall(k, s, end, [30.867, 0], { tops: eaves, bands, base: low - 0.056 })
  range(k, s, [30.867, 0], backRight, eaves, 4, { peak: [6.413, ridge] })
  range(k, s, backRight, backLeft, eaves, 13, {
    wings: [
      [9.446, 4.193, 12.097],
      [23.542, 5.268, 13.656],
      [39.765, 4.501, 12.184],
    ],
  })
}

function roofs(k: Kit) {
  k.at(30.867, 0, 0, Math.PI / 2, () => {
    pitches(k, -0.216, 6.413, 15.297, eaves, ridge, 0.192, -48.458)
  })
  pitches(k, -17.573, -9.018, 0.194, eaves, ridge, 14.528, -6.413)
  pitches(k, -17.602, -9.018, 0.167, 7.969, 12.256, 44.023, 14.301)
  pitches(k, 14.598, 22.725, 31.077, 7.969, 11.729, 26.022, -2.805)
}

export default {
  id: 'w160137205',
  name: 'Woodlands Care Centre',
  view: [1136.247, -2415.319, 1130.435, -2407.904, 1.94],
  wall: brick,
  roof: 'slate:#635b57',
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    onFront(k, site, 3, (s) => {
      court(k, s)
      wings(k, s)
      roofs(k)
    })
    return true
  },
} satisfies BuildingDetail
