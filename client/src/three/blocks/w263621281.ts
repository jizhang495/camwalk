import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import { outline, pierced, type Hole } from '../regional/quaysideParts'
import { along, strip } from '../regional/wallFrame'
import { panel } from '../wallPanel'
import { boarded, iron, lintel, pipe, pots, sash, stone, tile, white } from './corfieldCourt'
import type { BuildingDetail } from './types'

// Nos 68–69, Bridge Street. Photos of both fronts, 14 August 2022.
// https://commons.wikimedia.org/wiki/File:69_Bridge_Street,_Cambridge.jpg
// https://commons.wikimedia.org/wiki/File:68_Bridge_Street,_Cambridge.jpg
// Corfield Court is a quite different, two-storey elevation.
// https://vhh.co.uk/project/corfield-court/ (N341, N345 and section N307).
const fired = 'brick:#b59d92',
  red = 'brick:#eebfaa'
const soot = 'brick:#a58d80'
const pair = [-1, 1]

function entrance(k: Kit, door: Hole, top: number) {
  const { x, sill, w, h } = door
  boarded(k, { ...door, h: top - sill }, 'enamel:#333337', '#171619')
  panel(k, x, (top + sill + h) / 2, -0.107, w, sill + h - top, 'glass:#273038')
  k.box(x, top, -0.035, w, 0.08, 0.17, white)
  for (const s of pair) {
    k.box(x + s * (w / 2 + 0.086), (sill + h) / 2, 0.026, 0.19, sill + h, 0.104, white)
    k.box(x + s * (w / 2 + 0.168), (sill + h) / 2, 0.062, 0.042, sill + h, 0.088, white)
    k.box(x + s * (w / 2 + 0.088), sill + 0.13, 0.065, 0.23, 0.28, 0.15, stone)
    panel(k, x + s * w * 0.173, (top + sill + h) / 2, -0.075, 0.038, sill + h - top, white)
  }
  k.box(x, sill + h + 0.08, 0.04, w + 0.39, 0.16, 0.1, white)
  k.box(x, sill + h + 0.17, 0.087, w + 0.5, 0.05, 0.19, white)
  k.box(x, sill - 0.07, 0.02, w + 0.14, 0.145, 0.4, stone)
}

function number69(k: Kit, width: number, bays: number[], pipeX: number, door?: number) {
  const cuts: Hole[] = []
  for (const x of bays) {
    const lower = { x, w: 1.116, h: 2.04, sill: 0.83 }
    if (x === door) {
      const d = { x, w: 1.02, h: 2.74, sill: 0.13 }
      cuts.push(d)
      entrance(k, d, 2.42)
      k.box(x, 3.31, 0.116, 1.674, 0.503, 0.171, 'enamel:#1f2024')
      k.sign(x, 3.343, 0.208, 1.252, 0.29, 'Scruffs', 'transparent', '#ebe8e3', 0, {
        font: 'Georgia',
        weight: 400,
        border: false,
      })
      k.box(x + 0.89, 1.42, 0.04, 0.21, 0.36, 0.07, iron)
      panel(k, x + 0.89, 1.43, 0.08, 0.154, 0.282, 'metal:#b7b1a5')
    } else {
      cuts.push(lower)
      sash(k, lower, 3, 6)
      lintel(k, lower, soot)
      const right = door === undefined || x > 9.7
      if (right) {
        panel(k, x, 0.217, 0.015, 0.93, 0.52, '#191916')
        for (let i = -3; i <= 3; i++) k.box(x + i * 0.129, 0.217, 0.054, 0.026, 0.53, 0.035, 'metal:#545250')
        k.box(x, 0.481, 0.047, 1.04, 0.056, 0.11, iron)
      } else panel(k, x, 0.228, 0.014, 0.29, 0.178, iron)
    }
    const first = { x, w: 1.14, h: 2.065, sill: 3.93 },
      attic = { x, w: 1.13, h: 1.47, sill: 7.18 }
    for (const opening of [first, attic]) {
      cuts.push(opening)
      sash(k, opening, 3, opening === first ? 5 : 4)
      lintel(k, opening, soot)
    }
    if (door === undefined) {
      for (let j = 0; j <= 3; j++) k.box(x, 3.96 + j * 0.112, 0.146, 1.2, 0.025, 0.02, white)
      for (const s of pair) k.box(x + s * 0.55, 4.1, 0.144, 0.024, 0.4, 0.024, white)
    }
    // Six shallow panels in the parapet, one per bay.
    panel(k, x, 9.638, 0.008, 2.13, 0.56, 'brick:#ad8b78')
    panel(k, x, 9.636, 0.016, 2.07, 0.49, fired)
  }
  pierced(k, rect(0, -0.65, width, 10.07), cuts, fired)
  for (const y of [3.34, 6.63, 9.22]) {
    k.box(width / 2, y, 0.018, width, 0.164, 0.084, fired)
    k.box(width / 2, y + 0.106, 0.034, width, 0.06, 0.114, soot)
  }
  k.box(width / 2, 10.072, -0.056, width + 0.035, 0.077, 0.28, 'stone:#b7a08c')
  pipe(k, pipeX, 9.69)
  if (door === undefined) {
    // The small projecting board hangs over the return to No. 68.
    const x = width - 0.134
    k.box(x, 3.771, 0.52, 0.042, 0.047, 1.061, iron)
    k.box(x, 3.454, 0.581, 0.056, 0.382, 0.847, 'enamel:#202124')
    for (const s of pair) {
      k.box(x, 3.707, 0.581 + s * 0.319, 0.023, 0.128, 0.027, iron)
      k.sign(x + s * 0.035, 3.47, 0.581, 0.733, 0.267, 'Scruffs', 'transparent', '#ebe8e3', (s * Math.PI) / 2, {
        font: 'Georgia',
        weight: 400,
        border: false,
      })
    }
  }
}

function number68(k: Kit, w: number) {
  // The carriage gates and the blue door continue on w1288738599.
  const d = { x: 0.665, sill: 0.064, w: 0.805, h: 2.512 }
  const lights: Hole[] = [d]
  for (const x of [2.234, w - 1.085]) {
    const o = { x, w: 1.175, sill: 0.826, h: 2.146, arch: 0.197 }
    lights.push(o)
    plate(k, outline({ ...o, w: o.w + 0.295, h: o.h + 0.165, arch: 0.231 }), [outline(o)], stone, 0.034)
    plate(k, outline(o), [], '#393736', -0.114)
    sash(k, { ...o, h: o.h - o.arch }, 1, 2)
    panel(k, x, 1.288, -0.089, 0.996, 0.716, '#a2a59f')
  }
  for (const x of [1.056, w - 1.293]) {
    const o = { x, sill: 4.02, w: 1.04, h: 1.62 }
    lights.push(o)
    k.box(x, 5.736, 0.04, 1.443, 0.192, 0.139, stone)
    for (const s of pair) k.box(x + s * 0.604, 4.83, 0.035, 0.17, 1.62, 0.119, stone)
    k.box(x, 3.973, 0.033, 1.481, 0.124, 0.148, stone)
    sash(k, o, 1, 2)
  }
  pierced(k, rect(0, -0.65, w, 6.57), lights, red)
  entrance(k, d, 2.09)
  k.box((1.296 + w) / 2, 0.014, 0.023, w - 1.296, 0.52, 0.08, '#584f49')
  k.box(w / 2, 6.13, 0.03, w, 0.075, 0.09, red)
  for (let x = 0.08; x < w - 0.04; x += 0.225) k.box(x, 6.22, 0.06, 0.11, 0.11, 0.14, red)
  k.box(w / 2, 6.35, 0.06, w, 0.15, 0.16, red)
  k.box(w / 2, 6.53, 0.18, w, 0.05, 0.38, '#2b2826')
  k.box(w / 2, 6.61, 0.33, w, 0.13, 0.12, iron)
  // One hipped dormer here. The next belongs over the regional gate.
  k.at(0, 0, -0.567, 0, () => {
    const c = 3.515
    k.box(c, 7.563, -1.51, 1.264, 1.143, 1.81, 'metal:#979493')
    sash(k, { x: c, sill: 7.123, w: 1.112, h: 0.923 }, 2, 2)
    k.box(c, 7.552, -0.325, 1.17, 1.04, 0.401, white)
    k.box(c, 7.555, -0.557, 1.205, 1.04, 0.068, white)
    const h = 8.109,
      t = 8.599
    const A: Point = [c - 0.82, h, -0.064],
      B: Point = [c + 0.82, h, -0.064],
      C: Point = [c, t, -0.76],
      D: Point = [c, t, -2.875]
    pitch(k, [A, B, C], tile)
    pitch(k, [A, C, D, [c - 0.82, h, -2.875]], tile)
    pitch(k, [C, B, [c + 0.82, h, -2.875], D], tile)
    strip(k, A, C, 0.08, 0.08, tile)
    strip(k, B, C, 0.08, 0.08, tile)
  })
}

function court(k: Kit, w: number) {
  const door = { x: 8.823, sill: 0.088, w: 1.816, h: 3.16, arch: 0.908 }
  const cuts: Hole[] = [door]
  const middle = { x: door.x, sill: 4.82, w: 1.23, h: 2.384 }
  cuts.push(middle)
  sash(k, middle, 3, 6)
  for (const x of [3.568, 13.341]) {
    for (const sill of [x < 8 ? 0.867 : 0.457, 4.79]) {
      const h = sill < 0.8 ? 2.553 : sill < 1 ? 2.033 : 2.417
      const light = { x, w: 2.161, h, sill }
      cuts.push(light)
      sash(k, light, 5, sill < 1 ? 4 : 6)
      for (const s of pair) k.box(x + s * 0.625, sill + h / 2, -0.035, 0.107, h, 0.13, white)
      k.box(x, sill + h + 0.071, 0.035, 2.421, 0.121, 0.16, 'metal:#747777')
    }
    for (const s of pair) k.cyl(x + s * 1.392, 3.35, 0.038, 0.12, 0.12, 0.07, iron, 8, Math.PI / 2)
  }
  pierced(k, rect(0, -0.65, w, 8.8), cuts, 'brick:#ad8c73')
  const center = door.x
  plate(k, outline(door), [], white, -0.023)
  plate(k, outline({ ...door, w: 1.684, h: 3.088, arch: 0.842 }), [], 'glass:#343b40', -0.006)
  k.box(center, 1.176, 0.018, 1.028, 2.236, 0.083, 'enamel:#888267')
  panel(k, center, 1.516, 0.066, 0.845, 1.303, 'glass:#343938')
  k.box(center, 2.341, 0.035, 1.73, 0.084, 0.089, white)
  for (const s of pair) {
    k.box(center + s * 0.713, 0.467, 0.022, 0.34, 0.831, 0.077, white)
    k.box(center + s * 0.527, 1.224, 0.031, 0.052, 2.262, 0.11, white)
    k.box(center + s * 0.207, 2.72, 0.013, 0.027, 0.836, 0.033, white, 0, 0, -s * 0.52)
    k.box(center + s * 0.889, 1.168, 0.012, 0.082, 2.365, 0.101, white)
  }
  k.box(center, 0.032, 0.03, 2.016, 0.104, 0.362, stone)
  k.box(center + 0.376, 1.043, 0.087, 0.112, 0.049, 0.078, 'metal:#b39962')
  // The bricked-up narrow arch beside the fanlight is still legible.
  const ghost = { x: 6.911, sill: 0.1, w: 1.184, h: 2.802, arch: 0.592 }
  plate(k, outline(ghost), [], soot, 0.007)
  plate(k, outline({ ...ghost, w: 1.075, h: 2.716, arch: 0.537 }), [], fired, 0.015)
  for (const y of [8.126, 8.805]) k.box(w / 2, y, -0.041, w, 0.1, 0.24, 'brick:#bc957b')
  k.box(w / 2, 0.056, 0.008, w, 0.4, 0.079, 'stone:#c5b59f')
  pipe(k, w - 1.058, 8.526)
  for (const x of [1.517, 10.31, 16.946]) k.box(x, 2.166, 0.066, 0.221, 0.166, 0.154, iron)
  for (let i = 0; i < 18; i++) k.box(11.812 + i * 0.18, 0.487, 0.209, 0.022, 0.957, 0.025, iron)
  k.box(13.342, 0.965, 0.209, 3.127, 0.028, 0.031, iron)
}

const mix = ([x, z]: Vec2, [u, v]: Vec2, t: number): Vec2 => [x + (u - x) * t, z + (v - z) * t]
const high = ([x, z]: Vec2, y: number): Point => [x, y, z]

export default {
  id: 'w263621281',
  name: '69 Bridge Street and the southern bays of 68',
  view: [93.784, -462.374, 95.446, -451.098, 4.817],
  wall: fired,
  roof: tile,
  eaves: 8.8,
  roofRise: 3.4,
  mass(k, { points: p }) {
    const split = mix(p[1], p[2], 0.473)
    along(k, p[0], p[1], (w) => number69(k, w, [1.216, 3.831, 6.378, 8.992], 2.523, 6.378))
    along(k, p[1], split, (w) => number69(k, w, [0.938, 3.421], 2.227))
    along(k, split, p[2], (w) => number68(k, w))
    along(k, p[6], p[8], (w) => court(k, w))

    // Two parallel tiled ridges behind the parapet. The yard is wider at
    // the rear than the brick front and is one storey lower.
    const folds = [
      [0, 10.01],
      [0.237, 12.2],
      [0.493, 9.348],
      [0.662, 9.56],
      [0.807, 11.257],
      [1, 8.78],
    ]
    const profile = (a: Vec2, b: Vec2) => folds.map(([t, h]) => high(mix(a, b, t), h))
    const left = profile(p[0], p[8]),
      right = profile(split, p[6])
    for (let i = 1; i < folds.length; i++) pitch(k, [left[i - 1], right[i - 1], right[i], left[i]], tile)
    // Flash the small change of angle in the street line.
    pitch(k, [left[0], high(p[1], 10.01), right[0]], tile)
    for (const i of [1, 4]) strip(k, left[i], right[i], 0.14, 0.2, tile)
    along(k, p[8], p[0], (w) => {
      const lights = [2.25, 5.51, 11.49].map((x) => ({ x, sill: 4.681, h: 1.703, w: 0.938 }))
      pierced(k, [[0, -0.65], [w, -0.65], ...folds.map(([t, h]): Vec2 => [(1 - t) * w, h])], lights, soot)
      for (const o of lights) sash(k, o)
    })
    along(k, split, p[6], (w) =>
      plate(k, [[0, -0.65], [w, -0.65], ...folds.map(([t, h]): Vec2 => [t * w, h]).reverse()], [], fired)
    )
    along(k, p[0], p[1], () => {
      pots(k, 1.196, -11.286, 9.425, 12.037, fired)
      pots(k, 13.888, -11.512, 9.225, 12.274, fired, 2)
      pots(k, 1.928, -3.368, 10.26, 12.588, soot, 2)
    })
    // No. 68 continues on the lower carriage-house pitches to the north.
    const rake = [
      [0, 6.57],
      [3.5, 9.8],
      [6.1, 7.122],
    ]
    const side = (a: Vec2, b: Vec2) =>
      rake.map(([d, h]) => high(mix(a, b, d / Math.hypot(a[0] - b[0], a[1] - b[1])), h))
    const near = side(split, p[6]),
      far = side(p[2], p[4])
    for (let i = 1; i < rake.length; i++) pitch(k, [near[i - 1], far[i - 1], far[i], near[i]], tile)
    strip(k, near[1], far[1], 0.13, 0.21, tile)
    along(k, p[2], p[4], (w) =>
      plate(
        k,
        [
          [0, -0.65],
          [w, -0.65],
          [w, 3.2],
          [6.1, 3.2],
          [6.1, 7.122],
          [3.5, 9.8],
          [0, 6.57],
        ],
        [],
        red
      )
    )
    const a: Vec2 = [near[2][0], near[2][2]],
      b: Vec2 = [far[2][0], far[2][2]]
    along(k, b, a, (w) => {
      const o = { x: w / 2, sill: 4.264, w: 1.033, h: 1.596 }
      pierced(k, rect(0, 3.1, w, 7.122), [o], fired)
      sash(k, o)
    })
    pitch(
      k,
      [b, p[4], p[5], p[6], a].map((v) => high(v, 3.2)),
      'metal:#757a7c'
    )
    for (const i of [4, 5]) along(k, p[i], p[i + 1], (w) => plate(k, rect(0, -0.65, w, 3.2), [], fired))
    return true
  },
} satisfies BuildingDetail
