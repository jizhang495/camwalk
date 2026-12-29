import type { Feature, Vec2 } from '../../../geo'
import type { Elevation } from '../../blocks/types'
import type { Kit } from '../../kit'
import { skip } from '../graftonFittingsParts'
import { coat, face, flat, shaded, sheet, type Point } from '../homeFinish'
import { paintWall, type Hole } from '../homeFronts'
import type { Place } from '../placePainters'
import { along, glazed, pave, shrub, threshold, walls } from '../placeParts'
import { along as ridgeLine, cover, strip } from '../wallFrame'
import { stand } from '../yardParts'
import plan, { bin, cone, leanTo } from './plans/stanleyWorks'

// Hugh Venables, 25 September 2023, https://www.geograph.org.uk/photo/7607482
// Two gables per mapped trade unit. EA eaves and ridges, estimates for
// opening widths, ridge vents, the side yard and the obscured far bays.
// Both names are on the boards as well as the December 2026 map.
const eaves = 4.5,
  ridge = 5.8,
  split = 2.42
const brick = coat('brick:#a98271:#8c7d74:0.83'),
  skin = flat('ribbedMetal:#d5d5d1'),
  roof = flat('castConcrete:#706c65'),
  iron = 'enamel:#39393b',
  white = '#eeefe9',
  blue = '#0e2d5b'

// The Stanley Road elevation shows deep folds under the projecting roof.
// Keep the real 200 mm shoulders on this wall only. Shade the top where
// it tucks under the eaves and vary the lower lip by sheet.
function returnWall(k: Kit, w: number, base: number) {
  const plinth = shaded(brick, 0.65)
  paintWall(k, {
    base,
    w,
    tops: [
      [0, split],
      [w, split],
    ],
    paint: () => plinth,
  })
  const folds = Math.round(w / 0.2),
    pitch = w / folds,
    paint = flat('enamel:#bbbfc1')
  const profile = [
    [0, 0],
    [0.18, 0.058],
    [0.43, 0.058],
    [0.63, 0],
    [1, 0],
  ]
  for (let i = 0; i < folds; i++) {
    const wash = [1, 0.93, 0.96, 1.04][Math.floor(i / 5) % 4]
    for (let j = 1; j < profile.length; j++) {
      const x = (i + profile[j - 1][0]) * pitch,
        u = (i + profile[j][0]) * pitch,
        z = profile[j - 1][1],
        v = profile[j][1]
      const gain = wash * [0, 0.64, 1, 0.76, 0.61][j]
      face(
        k,
        [
          [x, split, z],
          [u, split, v],
          [u, eaves, v],
          [x, eaves, z],
        ],
        paint,
        [
          [x, split],
          [u, split],
          [u, eaves],
          [x, eaves],
        ],
        [gain, gain, gain * 0.43, gain * 0.43]
      )
    }
  }
  k.box(w / 2, split, 0.036, w, 0.046, 0.11, iron)
  k.box(w / 2, eaves - 0.087, 0.23, w + 0.18, 0.118, 0.51, roof.tint, 0.29)
  k.box(w / 2, eaves - 0.19, 0.45, w + 0.2, 0.14, 0.13, iron)
}

// Follow each end of the slightly tapering survey. The sheet folds run
// down each pitch and the long boxed ventilators straddle the ridge.
function foldedRoof(k: Kit, [a, b, c, d]: Vec2[], anglia: boolean) {
  const span = (p: Vec2, q: Vec2, i: number): Point => [
    p[0] + ((q[0] - p[0]) * i) / 4,
    i % 2 ? ridge : eaves,
    p[1] + ((q[1] - p[1]) * i) / 4,
  ]
  for (let i = 0; i < 4; i++) {
    const front = span(a, b, i),
      back = span(d, c, i)
    cover(k, [back, front, span(a, b, i + 1), span(d, c, i + 1)], roof)
    if (!(i % 2)) continue
    strip(k, front, back, 0.095, 0.29, 'metal:#85817b')
    ridgeLine(k, [front[0], front[2]], [back[0], back[2]], (run) => {
      for (const x of [run * 0.19, run * 0.81]) {
        k.box(x, ridge + 0.115, 0, 3.86, 0.42, 0.61, 'ribbedMetal:#484646')
        k.box(x, ridge + 0.33, 0, 3.94, 0.072, 0.7, 'metal:#716f6a')
        k.box(x, ridge + 0.015, 0, 3.96, 0.075, 0.74, iron)
      }
      if (anglia && i === 1) {
        k.cyl(run - 1.34, ridge + 0.31, 0.23, 0.06, 0.06, 0.86, iron, 8)
        k.cyl(run - 1.34, ridge + 0.74, 0.23, 0.19, 0.19, 0.04, iron, 8)
      }
    })
  }
}

const lettering = { border: false, height: 0.92, pixelsPerMetre: 185, weight: 800 }
function board(k: Kit, x: number, anglia: boolean) {
  const base = anglia ? white : '#202830'
  k.box(x, 3.61, 0.052, 2.51, 1.09, 0.13, 'metal:#989796')
  k.box(x, 3.61, 0.125, 2.45, 1.03, 0.038, base)
  for (const [i, name] of (anglia ? ['ANGLIA', 'RADIATORS'] : ['CROWN', 'DECORATING CENTRES']).entries())
    k.sign(x, 3.8 - i * 0.38, 0.154, 2.33, 0.365, name, base, anglia ? blue : white, 0, lettering)
}

function loadingDoor(k: Kit, x: number, low: number, anglia: boolean): Hole {
  const w = 3.78,
    top = 3.55,
    z = -0.19
  const finish = anglia ? 'ribbedMetal:#98a5a8' : 'ribbedMetal:#963e36'
  const l = x - w / 2
  sheet(k, l, l + w, low, top, z, finish)
  // Vertical hinged leaves with narrow meeting stiles and a steel head track.
  for (let i = 0; i <= 8; i++) {
    const u = l + (i * w) / 8
    k.box(u, (low + top) / 2, z + 0.012, i % 4 ? 0.023 : 0.042, top - low, 0.031, 'enamel:#7c8889')
  }
  k.box(x, top - 0.048, -0.064, w, 0.096, 0.27, iron)
  k.box(x, top + 0.053, 0.04, w + 0.18, 0.108, 0.16, '#a69e90')
  for (const dx of [-0.112, 0.112]) k.box(x + dx, low + 1.15, z + 0.056, 0.033, 0.43, 0.11, 'metal:#d8d5ce')
  return { kind: 'door', x, low, top, w, deep: -z, lights: 0 }
}

function openings(k: Kit, site: Feature, face: Elevation, anglia: boolean, front: boolean) {
  const span = face.w / 2
  const at = (x: number) => threshold(k, site, face, x - span)
  const holes: Hole[] = []
  function light(x: number, w: number, low: number, lights: number, frame: string) {
    const top = 2.27
    holes.push({ kind: 'window', x, w, low, top, lights, deep: 0.108 })
    k.at(x, low, -0.108, 0, () =>
      glazed(k, 0, 0, w, top - low, { frame, lights, transom: 0.67, glass: 'glass:#354349', sill: frame })
    )
  }
  if (!front) {
    // Retain the estimated high rear lights, away from the street-facing return.
    for (const t of [0.36, 0.63, 1.37, 1.64]) light(t * span, 1.52, 1.54, 2, '#b8b7ad')
    return holes
  }
  const dock = span * 0.73
  holes.push(loadingDoor(k, dock, Math.min(at(dock - 1.9), at(dock + 1.9)) - 0.04, anglia))
  board(k, span * 0.26, anglia)
  if (anglia) {
    board(k, span * 1.53, true)
    k.box(dock - 2.57, 1.71, 0.035, 1.12, 0.73, 0.075, '#ead78e')
    for (let i = 0; i < 6; i++)
      sheet(k, dock - 3.03, dock - 2.11, 1.94 - i * 0.09, 1.961 - i * 0.09, 0.08, '#957c4d')
  }
  const door = span + 4.92,
    low = at(door) - 0.035,
    wood = anglia ? '#623f34' : '#36404a'
  light(span + 1.99, 3.03, 0.92, anglia ? 1 : 3, wood)
  light(span + 7.19, 3.06, 1.33, 4, white)
  holes.push({ kind: 'door', x: door, w: 1.03, low, top: 2.29, deep: 0.14, lights: 1 })
  sheet(k, door - 0.515, door + 0.515, low, 2.29, -0.14, wood)
  for (const s of [-1, 1]) {
    const u = door + s * 0.213
    sheet(k, u - 0.165, u + 0.165, 1.07, 2.13, -0.124, 'glass:#353d41')
    k.box(u, 0.55, -0.121, 0.31, 0.76, 0.042, wood)
  }
  k.box(door + 0.405, 1.04, -0.074, 0.042, 0.26, 0.126, 'metal:#c1b7aa')
  return holes
}

function workshop(k: Kit, site: Feature) {
  const anglia = site.id === 'w137339607'
  foldedRoof(k, site.points, anglia)
  walls(k, site, eaves, (face, base, i) => {
    // The two rectangular units share the full party wall.
    const party = i === (anglia ? 1 : 3)
    if (party && !anglia && k.scope !== 'building') return
    const { w } = face,
      gabled = i % 2 === 0
    const tops: Vec2[] = gabled
      ? [
          [0, eaves],
          [w / 4, ridge],
          [w / 2, eaves],
          [(3 * w) / 4, ridge],
          [w, eaves],
        ]
      : [
          [0, eaves],
          [w, eaves],
        ]
    k.at(-w / 2, 0, 0, 0, () => {
      if (i === 3 && anglia) return returnWall(k, w, base)
      const holes = gabled ? openings(k, site, face, anglia, i === 0) : []
      paintWall(k, { base, w, tops, holes, paint: (y) => (y < split ? brick : skin), sills: 'street' })
      if (party) return
      for (let j = 1; j < tops.length; j++) {
        const [x, y] = tops[j - 1],
          [u, v] = tops[j]
        strip(k, [x, y - 0.055, 0.024], [u, v - 0.055, 0.024], 0.16, 0.19, gabled ? '#c1c1bb' : iron)
      }
      const dock = holes.find((h) => h.top > split)
      if (dock) {
        for (const s of [-1, 1]) {
          const a = s < 0 ? 0 : dock.x + dock.w / 2,
            b = s < 0 ? dock.x - dock.w / 2 : w
          k.box((a + b) / 2, split, 0.031, b - a, 0.046, 0.087, '#6d6660')
        }
      } else k.box(w / 2, split, 0.031, w, 0.046, 0.087, '#6d6660')
      if (!gabled) return
      for (const x of [w / 2, w - 0.055]) {
        k.cyl(x, (base + eaves) / 2, 0.085, 0.058, 0.058, eaves - base, iron, 8)
        k.box(x, eaves - 0.15, 0.098, 0.244, 0.284, 0.224, iron)
      }
      if (i !== 0) return
      for (const x of [0.12, w / 4, w * 0.75]) {
        const y = x < 1 ? 4.21 : 4.89
        k.box(x, y, 0.159, 0.064, 0.067, 0.34, iron)
        k.box(x, y, 0.34, 0.268, 0.177, 0.128, iron, 0.38)
        k.box(x, y - 0.026, 0.404, 0.212, 0.13, 0.014, '#c7cac8', 0.38)
      }
      k.box(w / 4, 4.55, 0.072, 0.204, 0.219, 0.149, 'enamel:#31578a')
    })
  })
}

function yard(k: Kit) {
  // The small store and the load behind the palings are partly hidden.
  // Leave the front open and pitch the lean-to back towards the wall.
  stand(k, leanTo, 0, () => {
    k.box(0, 2.45, 0, 4.05, 0.098, 3.24, 'ribbedMetal:#757470', -0.072)
    k.box(0, 2.52, 1.61, 4.08, 0.17, 0.09, 'metal:#77766f')
    k.box(0, 1.05, -1.43, 3.87, 2.59, 0.13, '#514f49')
    for (const s of [-1, 1]) k.box(s * 1.81, 1.2, 1.41, 0.13, 2.7, 0.13, 'metal:#666664')
    k.box(-0.37, 0.87, 0.58, 2.23, 1.8, 1.77, '#724737')
    for (let i = 0; i < 8; i++) k.box(-0.37, 0.21 * i + 0.14, 1.47, 2.26, 0.18, 0.052, '#a26449')
    for (const x of [-1.12, 0.36]) k.box(x, 0.87, 1.51, 0.048, 1.8, 0.028, 'metal:#aaa59e')
  })
  stand(k, cone, 0.14, () => {
    // A stack of worn black bases raises the cone above the verge.
    for (let i = 0; i < 4; i++)
      k.box(0, 0.108 * i + 0.008, 0, 0.493, 0.117, 0.493, i % 2 ? '#3e3630' : '#514538', 0, 0.29 * i)
    k.cyl(0, 0.51, 0, 0.102, 0.15, 0.256, '#c43a29', 10)
    k.cyl(0, 0.76, 0, 0.061, 0.102, 0.244, '#efede5', 10)
    k.cyl(0, 0.98, 0, 0.034, 0.061, 0.196, '#bf3729', 10)
  })
  stand(k, bin, 0.85, () => {
    skip(k, '#126394')
    k.box(0.21, 0.83, 0.446, 0.44, 0.225, 0.016, '#d4d9cd')
    k.box(-0.626, 0.67, 0, 0.016, 0.33, 0.32, '#2b4657')
  })
  for (const [x, z, size] of [
    [2075.1, -962.32, 0.29],
    [2075.44, -962.16, 0.41],
    [2075.78, -961.95, 0.34],
    [2076.09, -961.87, 0.24],
    [2076.75, -964.13, 0.37],
    [2072.45, -968.1, 0.29],
  ])
    shrub(k, x, z, size, '#607142')
}

export default {
  homes: { w137339607: workshop, w137340961: workshop },
  *paint(k) {
    // Carry the apron under the existing service lane and up to the
    // pavement without changing either walking surface.
    pave(
      k,
      [
        [2065.9, -974.78],
        [2077.43, -964.49],
        [2102.36, -992.5],
        [2109.3, -986.55],
        [2080.04, -951.26],
        [2063.28, -966.68],
        [2063.22, -972.5],
      ],
      -0.033,
      'asphalt:#c6c1b7'
    )
    pave(
      k,
      [
        [2063.55, -967.3],
        [2063.52, -970.24],
        [2067.98, -972.65],
        [2077.48, -964.14],
        [2075.25, -960.96],
        [2072.46, -963.13],
        [2068.7, -964.32],
      ],
      -0.029,
      'asphalt:#93867a'
    )
    yield
    yard(k)
    yield
    const [[, gate], [, sign]] = plan.walls
    along(k, gate, 2, (w) => {
      const n = Math.round(w / 0.144)
      for (let i = 0; i < n; i++) k.box(((i + 0.5) / n - 0.5) * w, 0.96, 0, 0.06, 1.81, 0.064, 'metal:#746963')
      for (const y of [0.24, 1.73]) k.box(0, y, -0.024, w, 0.068, 0.064, iron)
      k.box(-w / 2, 0.89, 0, 0.089, 1.98, 0.09, iron)
    })
    yield
    along(k, sign, Infinity, (w) => {
      k.box(0, 0.07, 0, w, 0.42, 0.59, 'brick:#bcb3a7:#8b8176:0.86')
      k.box(0, 0.28, 0, w + 0.024, 0.046, 0.61, 'brick:#d4c4b2')
      k.box(0, 0.3, 0, w - 0.23, 0.02, 0.39, '#574a3f')
      for (const x of [-0.91, 0.91]) k.box(x, 1.61, 0, 0.072, 2.96, 0.087, 'metal:#90918e')
      k.box(0, 2.54, 0.071, w - 0.21, 1.18, 0.085, white)
      k.sign(0, 2.82, 0.125, w - 0.21, 0.61, 'CROWN DECORATING CENTRES', '#0e151d', white, 0, {
        ...lettering,
        height: 0.237,
        font: 'Arial,sans-serif',
      })
      k.sign(0, 2.36, 0.125, w - 0.23, 0.28, 'ANGLIA RADIATORS', white, blue, 0, lettering)
      k.box(0, 2.195, 0.124, w - 0.33, 0.02, 0.019, blue)
    })
  },
} satisfies Place
