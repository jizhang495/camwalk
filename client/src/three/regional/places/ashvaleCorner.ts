import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import {
  lights,
  onFront,
  opening,
  pitch,
  ridge,
  sill,
  slope,
  verge,
  wall,
  type Opening,
  type Site,
} from '../gwydirParts'
import { coat } from '../homeFinish'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { boardFence, lampColumn, pave, shrub } from '../placeParts'
import { thicket } from '../ruralParts'
import { wallIvy } from '../wallIvy'
import { at, fence, gate, hedge, lamp, low, post, screen, strip, turn } from './plans/ashvaleCorner'

// 27 Ashvale faces the cut-through. The Arbury Road side is a blank gable.
// August–October 2025 particulars, three exterior views, date unknown.
// https://www.rightmove.co.uk/house-prices/details/d80ca8e6-e28d-42ff-80ce-dd374474ab70
// EA 1 m last returns, TL4060 and TL4560. Ridges about 7.2 m and
// eaves about 5.2 m, with a lower glazed roof beyond the end fence.
// The rear and the far end of the semi-detached pair are estimates.
const brick = coat('brick:#bd916c:#b29574:0.63')
const bands: [number, typeof brick][] = [[8, brick]]
const roof = { tint: 'concreteTile:#6b625c', gain: 1, scale: 1 }
const white = '#e9e9e2'
const eaves = 5.176,
  top = 7.234

function porch(k: Kit, s: Site, l: number, r: number, d: number) {
  const x = (l + r) / 2
  const y = 2.349,
    h = 3.161
  const a: Vec2 = [l, d],
    b: Vec2 = [r, d]
  const door = opening(x - l + 0.14, 1.39, 0.101, 2.159, 0.098)
  const roofline: Vec2[] = [
    [0, y],
    [x - l, h],
    [r - l, y],
  ]
  wall(k, s, [l, 0], a, { tops: y, bands })
  wall(k, s, b, [r, 0], { tops: y, bands })
  wall(
    k,
    s,
    a,
    b,
    {
      tops: roofline,
      bands: [
        [2.22, brick],
        [4, coat('board:#eeeae3')],
      ],
      ops: [door],
    },
    () => {
      const u = door.x + 0.201
      lights(k, door, { parts: 1, frame: white, glass: 'glass:#686854' })
      k.box(u, 1.121, -0.019, 0.87, 1.968, 0.071, white)
      k.box(u - 0.676, 0.487, -0.004, 0.42, 0.77, 0.064, white)
      k.box(u, 0.99, 0.035, 0.282, 0.048, 0.025, 'metal:#b19f70')
      k.box(u - 0.359, 1.12, 0.041, 0.041, 0.139, 0.053, 'metal:#c7b578')
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 8,
          b = ((i + 1) * Math.PI) / 8
        k.tri(
          [u, 1.693, 0.021],
          [u + 0.218 * Math.cos(a), 1.693 + 0.171 * Math.sin(a), 0.021],
          [u + 0.218 * Math.cos(b), 1.693 + 0.171 * Math.sin(b), 0.021],
          'glass:#4a5050'
        )
      }
      k.box(0.33, 1.955, 0.057, 0.15, 0.23, 0.102, 'metal:#5c5446')
      k.box(0.33, 1.952, 0.118, 0.107, 0.174, 0.044, '#eee1bc')
      k.box(door.x, 0.044, 0.059, 1.489, 0.107, 0.357, '#a6937f')
      verge(k, roofline, 0.149, white, 0.113, 0.081)
    }
  )
  for (const edge of [l - 0.134, r + 0.134])
    slope(
      k,
      s,
      [
        [edge, 2.299, -0.017],
        [edge, 2.299, d + 0.184],
        [x, h, d + 0.184],
        [x, h, -0.017],
      ],
      { ...roof, tint: 'concreteTile:#4f4844' },
      y
    )
  ridge(k, [x, h, -0.024], [x, h, d + 0.189], '#59524b', 0.069)
}

function conservatory(k: Kit, d: number) {
  const x = 5.142,
    w = 3.539
  const end = -d - 3.067
  k.box(x, 0.304, end + 1.55, w, 0.804, 3.104, brick.tint)
  for (const side of [-1, 1])
    k.at(x + (side * w) / 2, 0, end + 1.53, (side * Math.PI) / 2, () => {
      lights(k, opening(0, 3.061, 0.681, 2.175, 0.012), { parts: 4, transom: 1.813, frame: white })
      k.tri([-1.53, 2.17, 0], [1.53, 2.17, 0], [-1.53 * side, 3.021, 0], 'glass:#858986')
      k.rod(-1.53 * side, 3.018, 0, 1.53 * side, 2.163, 0, 0.047, white, 6)
      k.box(0, 2.36, 0, 0.061, 0.443, 0.073, white)
    })
  k.at(x, 0, end, Math.PI, () =>
    lights(k, opening(0, w, 0.68, 2.175, 0.014), { parts: 5, transom: 1.813, frame: white })
  )
  const pitch = Math.atan2(0.86, 3.07)
  k.box(x, 2.591, end + 1.529, w + 0.139, 0.064, 3.335, 'glass:#ccdadc', -pitch)
  for (let i = 0; i <= 5; i++)
    k.box(x + w * (i / 5 - 0.5), 2.633, end + 1.529, 0.05, 0.083, 3.321, white, -pitch)
}

function finish(k: Kit, o: Opening, parts = 2) {
  lights(k, o, { parts, frame: white })
  sill(k, o, white, 0.067, 0.043)
}

function facade(k: Kit, s: Site, kind: 'corner' | 'near' | 'far') {
  const w = s.width
  const lower = opening(kind === 'corner' ? 5.021 : w - 1.94, 2.292, 0.895, 2.217, 0.064)
  const bays = [lower, opening(2.092, 1.749, 3.61, 4.83, 0.081), opening(w - 2.135, 2.198, 3.61, 4.83, 0.081)]
  if (kind === 'near') {
    bays[1] = opening(1.93, 2.207, 3.61, 4.83, 0.081)
    bays[2] = opening(w - 1.958, 2.526, 3.61, 4.83, 0.081)
    bays.push(opening(1.791, 1.569, 0.096, 2.209, 0.197))
  }
  if (kind === 'far') {
    bays[1] = opening(1.573, 1.421, 3.61, 4.83, 0.081)
    bays[2] = opening(w - 1.676, 2.052, 3.61, 4.83, 0.081)
    bays.push(opening(3.277, 0.791, 3.66, 4.632, 0.081))
  }
  wall(k, s, [0, 0], [w, 0], { tops: eaves, bands, ops: bays }, () => {
    for (const o of bays) finish(k, o, o.w > 2.18 ? 3 : 2)
    if (kind === 'corner') {
      k.box(lower.x + 0.748, 1.788, -0.016, 0.743, 0.06, 0.081, white)
      k.box(lower.x, 0.504, 0.023, lower.w, 0.762, 0.063, white)
    } else {
      const l = kind === 'near' ? 0.655 : w - 3.215,
        r = w - 0.605
      for (let i = 0; i < 10; i++)
        k.box((l + r) / 2, 2.288 + 0.139 * i, 0.066, r - l, 0.147, 0.054, 'matte:' + white, -0.104)
      if (kind === 'near') {
        k.box(2.13, 1.155, -0.127, 0.82, 2.016, 0.072, '#403e37')
        k.box(2.13, 1.482, -0.079, 0.71, 1.271, 0.042, 'glass:#3d4749')
        k.box(1.793, 0.051, 0.072, 1.607, 0.109, 0.453, '#a99f91')
        k.box(3.335, 4.211, 0.022, 0.585, 1.192, 0.05, white)
      }
    }
    const pipe = kind === 'corner' ? 0.32 : w - 0.151
    k.cyl(pipe, 2.541, 0.104, 0.047, 0.047, 5.128, '#bbb6a7', 8)
    k.rod(pipe, 5.009, 0.103, pipe, 5.067, 0.334, 0.047, '#bbb6a7', 7)
  })
}

function house(k: Kit, site: Feature) {
  const kind = site.id === 'w146483048' ? 'corner' : site.id === 'w146483056' ? 'near' : 'far'
  onFront(k, site, 2, (s) => {
    const w = s.width,
      d = kind === 'corner' ? 7.85 : 7.46
    const a: Vec2 = [0, 0],
      b: Vec2 = [w, 0],
      c: Vec2 = [w, -d],
      e: Vec2 = [0, -d]
    facade(k, s, kind)
    const gable: Vec2[] = [
      [0, eaves],
      [d / 2, top],
      [d, eaves],
    ]
    if (kind !== 'far') wall(k, s, b, c, { tops: gable, bands }, () => verge(k, gable, 0.092, white))
    if (kind !== 'near') {
      const side =
        kind === 'corner' ? [opening(d - 1.171, 1.138, 1.71, 2.096), opening(d - 3.44, 1.231, 2.59, 4.198)] : []
      wall(k, s, e, a, { tops: gable, bands, ops: side }, () => {
        verge(k, gable, 0.092, white)
        for (const o of side) lights(k, o, { parts: 1, transom: o.low > 2 ? 3.349 : undefined, frame: white })
      })
    }
    const rear = [
      opening(1.69, 2.262, 3.541, 4.76),
      opening(w - 1.67, 1.988, 3.61, 4.76),
      opening(1.947, 2.447, 0.132, 2.148),
      opening(w - 1.617, 1.831, 0.945, 2.148),
    ]
    wall(k, s, c, e, { tops: eaves, bands, ops: rear }, () => {
      for (const o of rear) finish(k, o)
    })
    const pitchSpec = { eaves, run: d / 2, rise: top - eaves, paint: roof, out: 0.283, trim: white }
    pitch(k, s, a, b, { ...pitchSpec, ends: [0.101, 0.101] })
    pitch(k, s, c, e, { ...pitchSpec, ends: [0.111, 0.111] })
    ridge(k, [0, top, -d / 2], [w, top, -d / 2], '#71665d')
    if (kind === 'far') porch(k, s, 0.752, 3.127, 1.577)
    if (kind === 'corner') {
      porch(k, s, 0.755, 3.38, 1.634)
      conservatory(k, d)
      k.box(w + 0.106, 2.588, -0.28, 0.212, 0.08, 0.044, 'metal:#54585a')
      k.ball(w + 0.219, 2.717, -0.28, 0.035, 0.194, 0.246, 'metal:#767b79')
      k.rod(w + 0.219, 2.55, -0.28, w + 0.561, 2.669, -0.28, 0.015, 'metal:#585957', 5)
    }
  })
}

export default {
  homes: { w146483048: house, w146483056: house, w430051680: house },
  *paint(k) {
    const path = (a: number, b: number, s: number, e: number) =>
      pave(k, [at(a, s), at(b, s), at(b, e), at(a, e)], -0.008, 'pavement:#aca18f')
    path(-0.64, 0.39, 0.036, 7.33)
    path(0.386, 3.239, 1.639, 2.487)
    path(-2.35, -1.341, -0.43, 7.367)
    path(-8.726, -2.348, 0.69, 1.598)
    path(-7.996, -6.38, -0.39, 0.69)
    path(-14.566, -13.531, 1.461, 7.368)
    boardFence(k, gate, 1.772, '#644231')
    boardFence(k, fence, 1.851, '#63564a')
    // Two climbing plants just above the Arbury Road fence.
    stand(k, at(7.144, 0), turn + Math.PI / 2, () => {
      wallIvy(
        k,
        27,
        [
          [0.67, 1.7],
          [1.54, 1.69],
          [1.65, 4.93],
          [1.3, 4.78],
        ],
        '#677d3c',
        { size: 0.24, each: 5 }
      )
      wallIvy(
        k,
        61,
        [
          [5.2, 1.74],
          [5.95, 1.74],
          [6.31, 3.17],
          [5.15, 2.82],
          [4.99, 2.28],
        ],
        '#496437',
        { size: 0.26 }
      )
    })
    yield
    thicket(k, hedge, 1.04, 2.26, { rough: 0.093, sprays: 5, core: ['#6f7f38', '#657430'] })
    thicket(k, screen, 0.49, 1.04, { rough: 0.081, sprays: 4 })
    // Leave an opening through the low hedge at the far porch.
    thicket(k, low, 0.67, 0.92, { rough: 0.055, sprays: 4 })
    yield
    thicket(k, strip, 1.22, 1.29, { sprays: 6, rough: 0.084, core: ['#617d3c', '#70893e'] })
    lampColumn(k, ...lamp, turn + Math.PI / 2, 6.43)
    lampColumn(k, ...post, turn + Math.PI / 2, 3.91)
    yield
    for (const [x, z, h] of [
      [4.253, 1.42, 2.381],
      [4.759, 1.079, 2.831],
      [5.291, 1.599, 1.426],
      [-6.412, 0.151, 1.191],
      [-5.381, 0.32, 1.09],
      [-3.733, 0.162, 1.059],
    ])
      shrub(k, ...at(x, z), h, x > 0 ? '#989634' : '#596e3c')
    for (const z of [0.526, 1.191])
      stand(k, at(0.34, z), turn, () => {
        k.box(0, 0.473, 0, 0.46, 0.906, 0.572, 'matte:#293e69')
        k.box(0, 0.965, 0, 0.503, 0.078, 0.597, 'matte:#364e78')
        for (const side of [-1, 1])
          k.cyl(side * 0.228, 0.079, -0.244, 0.099, 0.099, 0.049, '#252425', 7, 0, 0, Math.PI / 2)
      })
  },
} satisfies Place
