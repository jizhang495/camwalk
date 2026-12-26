import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { outline } from '../regional/jesusLaneHouses'
import { gault, sooty } from '../regional/littleTrinityGarden'
import { ballFinial } from '../regional/turnedStone'
import { laneApron, slope } from '../regional/wesleyCourt'
import { elevation, masonry, opening, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 18 Jesus Lane, a single storey of the 20th century on the site of the Crown,
// later Marshall’s garage and from 2013 the Cambridge Science Centre. Four
// piers with stone balls carry on the line of the garden next door. Both wide
// openings were behind roller shutters in 2023 and 2025, with no name on them.
// https://www.geograph.org.uk/photo/4154846 (21 June 2014, frontal, as the Science Centre)
// https://www.geograph.org.uk/photo/8224259 (26 December 2025, west shutter)
// https://www.geograph.org.uk/photo/7438441 (23 March 2023, both shutters)
// https://www.geograph.org.uk/photo/5777125 (10 February 2018, roof lantern)
const cap = 'portland:#b5b0a4',
  ball = 'portland:#bcb7aa',
  steel = 'metal:#a3a8aa',
  slat = '#83898c',
  lead = '#868d92',
  felt = '#6c6d6e',
  glass = 'glass:#7f9197',
  bar = '#d9d8d2'
const both = [-1, 1]
const top = 3.12,
  flat = 2.72

/** Piers and openings from the west corner, in metres. */
const piers: [number, number][] = [
  [0.3, 1.05],
  [4.35, 5],
  [9.2, 9.9],
  [10.8, 11.36],
]
const doors: [number, number][] = [
  [1.05, 4.35],
  [5, 9.2],
]

/** Roller shutter below its box. The slats overlap downwards. */
function shutter(k: Kit, x: number, w: number, foot: number) {
  const head = 2.42,
    pitch = 0.115,
    n = Math.floor((head - foot) / pitch)
  k.box(x, (head + foot) / 2, -0.19, w, head - foot, 0.05, slat)
  for (let i = 0; i < n; i++)
    k.box(x, foot + (i + 0.55) * pitch, -0.152, w - 0.12, pitch * 0.82, 0.02, slat, -0.17)
  k.box(x, foot + 0.05, -0.145, w - 0.08, 0.1, 0.05, steel)
  for (const s of both) k.box(x + s * (w / 2 - 0.04), (head + foot) / 2, -0.12, 0.08, head - foot, 0.13, steel)
  // The box leans forward and stands proud of the piers.
  k.box(x, 2.6, 0.02, w + 0.04, 0.36, 0.4, steel)
  k.box(x, 2.795, 0.01, w + 0.08, 0.035, 0.46, lead)
}

function front(k: Kit, w: number, base: number, grade: (x: number) => number) {
  const at = (u: number) => u - w / 2
  masonry(
    k,
    w,
    base,
    top,
    gault,
    doors.map(([a, b]) => opening(at((a + b) / 2), b - a, base, 2.78, 0.2)),
    '#6f6a61'
  )
  for (const [a, b] of doors) {
    const x = at((a + b) / 2)
    shutter(k, x, b - a, grade(x) + 0.01)
    // Concrete threshold across the full depth of the opening.
    k.box(x, grade(x) - 0.09, -0.2, b - a, 0.2, 0.42, 'pavement:#b5afa4')
    // A stone lintel and darker brick above each opening.
    k.box(x, 2.89, 0.012, b - a, 0.17, 0.05, 'portland:#b9ab95')
  }
  k.box(0, top + 0.025, -0.09, w, 0.075, 0.4, lead)
  for (const [a, b] of piers) {
    const x = at((a + b) / 2),
      wide = b - a,
      g = grade(x)
    // A hair wider than the opening, whose brick reveals stand in its sides.
    k.box(x, (3.32 + base) / 2, -0.13, wide + 0.016, 3.32 - base, 0.56, gault)
    k.box(x, (g + 0.42 + base) / 2, -0.12, wide + 0.05, g + 0.42 - base, 0.6, sooty)
    for (const [y, h, out] of [
      [3.33, 0.06, 0.08],
      [3.4, 0.08, 0.17],
    ])
      k.box(x, y, -0.13, wide + out, h, 0.56 + out, cap)
    k.cyl(x, 3.5, -0.13, 0.2, 0.44, 0.13, cap, 4, 0, Math.PI / 4)
    ballFinial(k, x, 3.54, -0.13, 0.225, ball)
  }
}

const model: BuildingDetail = {
  id: 'w103654295',
  name: '18 Jesus Lane',
  view: [221.1, -493.8, 216.2, -502.25, 2],
  wall: gault,
  roof: felt,
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    elevation(k, site, p[0], p[1], (w, base, grade) => front(k, w, base, grade))
    // The garden wall of Little Trinity hides the west side, and No. 19 the
    // east. A plain wall inside the outline closes each of them.
    elevation(k, site, p[2], p[3], (w, base) =>
      outline(
        k,
        w,
        base,
        [
          [0, 2.86],
          [w, 2.86],
        ],
        gault,
        '#5f5b54'
      )
    )
    elevation(k, site, p[5], p[0], (w, base) => k.box(0, (flat + base) / 2, -0.12, w, flat - base, 0.2, gault))
    elevation(k, site, p[3], p[4], (w, base) => k.box(0, (flat + base) / 2, -0.1, w, flat - base, 0.2, gault))
    elevation(k, site, p[4], p[5], (w, base) => k.box(0, (flat + base) / 2, -0.1, w, flat - base, 0.2, gault))
    const roof = p.map(([x, z]): Point => [x, flat, z])
    // The outline is hollow at the third point from the corner, so fan from there.
    slope(k, felt, roof[0], roof[1], roof[2], roof[4], roof[5])
    slope(k, felt, roof[2], roof[3], roof[4])
    // Long glazed lantern over the middle of the room, hipped at both ends.
    elevation(k, site, p[0], p[1], () => {
      const l = -2.75,
        r = 2.95,
        near = -2.5,
        far = -10.6,
        low = flat + 0.16,
        high = 3.42,
        mid = 0.1,
        run = 2.4
      k.box(mid, flat + 0.08, (near + far) / 2, r - l + 0.12, 0.2, near - far + 0.12, lead)
      const a: Point = [l, low, near],
        b: Point = [r, low, near],
        c: Point = [r, low, far],
        d: Point = [l, low, far],
        e: Point = [mid, high, near - run],
        f: Point = [mid, high, far + run]
      slope(k, glass, a, b, e)
      slope(k, glass, b, c, f, e)
      slope(k, glass, c, d, f)
      slope(k, glass, d, a, e, f)
      const rib = (u: Point, v: Point, t = 0.022) =>
        k.rod(u[0], u[1] + 0.012, u[2], v[0], v[1] + 0.012, v[2], t, bar, 4)
      for (const [u, v] of [
        [a, e],
        [b, e],
        [c, f],
        [d, f],
        [e, f],
      ])
        rib(u, v, 0.035)
      const n = 9
      for (let i = 1; i < n; i++) {
        const z = near + ((far - near) * i) / n,
          t = Math.min(1, (near - z) / run, (z - far) / run)
        for (const x of [l, r]) rib([x, low, z], [x + (mid - x) * t, low + (high - low) * t, z])
      }
      for (let i = 1; i < 5; i++) {
        const x = l + ((r - l) * i) / 5,
          t = x < mid ? (x - l) / (mid - l) : (r - x) / (r - mid)
        rib([x, low, near], [x, low + (high - low) * t, near - run * t])
        rib([x, low, far], [x, low + (high - low) * t, far + run * t])
      }
    })
    const [a, b]: Vec2[] = p
    laneApron(k, a, b)
    return true
  },
}
export default model
