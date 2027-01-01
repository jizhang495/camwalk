import { rng } from '../../../art/pixel'
import { rigid, type Kit } from '../../kit'
import { foliage, leafSprays, leafyShrub } from '../../plants'
import { coat } from '../homeFinish'
import type { Place } from '../placePainters'
import { along, gardenWall, houseDoor, pitched, shrub, stack, type P3 } from '../placeParts'
import { thicket } from '../ruralParts'
import { glass, hole, pierced, quad, type Hole } from '../wychfieldParts'
import { at, east, flowers, wall, west, yaw } from './plans/wychfieldLodge'

// Lodge Cottage, Trinity Hall, w103374553. N Chadwick's view from the north
// pavement (3 June 2016) shows the two roofs, tile hanging and garden front.
// https://www.geograph.org.uk/photo/5151181
// The council study, p. 22, places the lodge and stables behind trees and
// a fence on Huntingdon Road. The 2025 college plan identifies the cottage.
// https://democracy.cambridge.gov.uk/Data/West%20Central%20Area%20Committee/20090430/Agenda/Item%208%20-%20PRO-ACTIVE%20CONSERVATION_1.pdf#page=23
// EA 1 m last returns in TL4055 give the high ridge at about 7.7 m and
// confirm a much lower wing. Side and rear openings, stack heights, pots,
// ironwork and the length of the garden wall are estimates.
const brick = coat('brick:#ac6752:#bca796:0.47'),
  roof = coat('agedClay:#685746').tint,
  wing = coat('mossyClay:#635137').tint,
  frame = '#e4e4dd',
  iron = 'metal:#28282b'
const eaves = 4.84,
  high = 7.74,
  low = 2.49

/** Three timber casements. Fine glazing bars divide each pair of panes. */
function window(k: Kit, opening: Hole, lights = 3) {
  const { l, r, y, Y } = opening
  const wide = r - l
  glass(k, opening, -0.122, { lights, frame, tint: 'glass:#354043', bar: 0.054 })
  for (let i = 0; i < lights; i++) {
    const x = l + ((i + 0.5) * wide) / lights
    quad(k, x - 0.011, x + 0.011, y, Y, -0.095, frame)
  }
  for (let i = 1; i < 4; i++) {
    const h = y + ((Y - y) * i) / 4
    quad(k, l, r, h - 0.01, h + 0.01, -0.093, frame)
  }
  k.box((l + r) / 2, y - 0.037, 0, wide + 0.12, 0.078, 0.28, frame)
}

/** A shallow segmental arch over the flat casement heads. */
function arch(k: Kit, { l, r, Y }: Hole) {
  const ring = (t: number, rise: number, z: number): P3 => [
    l + (r - l) * t + rise * 0.5 * (t - 0.5),
    Y + 0.035 + rise + 0.097 * 4 * t * (1 - t),
    z,
  ]
  for (let i = 0; i < 14; i++) {
    const a = i / 14,
      b = (i + 1) / 14
    const p = ring(a, 0, 0.017),
      q = ring(b, 0, 0.017)
    k.tri([p[0], Y, 0.017], [q[0], Y, 0.017], q, frame)
    k.tri([p[0], Y, 0.017], q, p, frame)
    const v = ring(a, 0.171, 0.008),
      w = ring(b, 0.171, 0.008),
      tint = i % 3 === 1 ? 'matte:#96503e' : 'matte:#894537'
    k.tri(p, q, w, tint)
    k.tri(p, w, v, tint)
    k.tri(p, ring(a + 0.008, 0.171, 0.01), v, '#ad8069')
  }
}

/** The tile skirt kicks out over a pair of brick courses. Six rows of
 * round-ended tiles lap the plainer courses above and below. */
function hanging(k: Kit) {
  const left = -0.042,
    right = 8.882,
    bottom = 2.86
  quad(k, left, right, bottom, eaves, 0.054, '#694236')
  const reds = ['#ad6954', '#b1775c', '#a4644c', '#a86c55', '#935a47']
  const random = rng(1177),
    pitch = (right - left) / 44
  for (let j = 0; j < 13; j++) {
    const y = bottom + j * 0.139
    for (let i = 0; i < 44 + (j % 2); i++) {
      const x = left + (i - (j % 2) * 0.5) * pitch,
        a = Math.max(left, x) + 0.004,
        b = Math.min(right, x + pitch) - 0.004
      const tile = reds[Math.floor(random(reds.length))]
      if (j < 4 || j > 9) {
        const z = 0.087 + Math.max(0, 4 - j) * 0.017
        quad(k, a, b, y, y + 0.132, z, tile)
        continue
      }
      const p: P3 = [a, y + 0.061, 0.119],
        q: P3 = [b, y + 0.061, 0.119],
        t: P3 = [(a + b) / 2, y, 0.127]
      k.tri(p, [a + (b - a) * 0.19, y + 0.016, 0.124], t, tile)
      k.tri(p, t, q, tile)
      k.tri(t, [b - (b - a) * 0.19, y + 0.016, 0.124], q, tile)
      k.tri(p, q, [b, y + 0.187, 0.091], tile)
      k.tri(p, [b, y + 0.187, 0.091], [a, y + 0.187, 0.091], tile)
      k.tri([a, y + 0.034, 0.101], [t[0], y - 0.026, 0.102], [b, y + 0.034, 0.101], '#704939')
    }
  }
  for (const h of [bottom - 0.109, bottom - 0.02]) k.box(4.42, h, 0.042, 8.94, 0.065, 0.113, brick.tint)
  // Pale alarm box below the tile band. The label cannot be read.
  k.box(2.41, 3.56, 0.152, 0.283, 0.451, 0.12, '#cdcec9')
  k.box(2.41, 3.47, 0.215, 0.186, 0.058, 0.012, '#555a62')
  k.box(2.41, 3.64, 0.215, 0.091, 0.147, 0.012, '#78919a')
  k.cyl(4.61, 2.28, 0.24, 0.05, 0.05, 4.85, iron, 9)
  for (const h of [0.27, 2.66, 4.42]) k.box(4.61, h, 0.132, 0.131, 0.054, 0.256, iron)
}

function cottage(k: Kit) {
  const facade = (left: number, right: number, top: number, openings: Hole[]) =>
    pierced(k, [left, right], [-0.59, top], openings, brick.tint, 0.124, brick.gain)
  const [x, z] = at(0, 0)
  k.at(x, 0, z, yaw, () => {
    const front = [hole(2.47, 1.55, 0.91, 1.45), hole(6.75, 1.6, 0.91, 1.45)]
    facade(0, 8.84, eaves, front)
    for (const opening of front) {
      window(k, opening)
      arch(k, opening)
    }
    hanging(k)
    const casements = [hole(9.97, 1.54, 0.88, 1.27), hole(11.93, 0.55, 0.88, 1.27)]
    facade(8.84, 14.81, low, casements)
    for (const [i, opening] of casements.entries()) {
      window(k, opening, i ? 1 : 3)
      k.box((opening.l + opening.r) / 2, opening.Y + 0.047, 0, opening.r - opening.l + 0.16, 0.092, 0.08, frame)
    }
    k.at(0, 0, -6.06, -Math.PI / 2, () => {
      const side = [hole(2.01, 0.95, 1.01, 1.3), hole(4.25, 1.2, 3.11, 1.16)]
      facade(0, 6.06, eaves, side)
      for (const h of side) window(k, h, 2)
    })
    k.at(8.84, 0, -6.06, Math.PI, () => {
      const rear = [1.74, 7.05].flatMap((u) => [hole(u, 1.43, 0.87, 1.41), hole(u, 1.32, 3.08, 1.26)])
      facade(0, 8.84, eaves, [...rear, hole(4.42, 1.04, 0.04, 2.1)])
      for (const h of rear) window(k, h, 2)
      // Keep the existing single entrance at the rear, away from the road.
      k.at(0, 0, -0.12, 0, () => houseDoor(k, 4.42, 0.04, '#4a574b', frame))
    })
    k.at(8.84, 0, 0, Math.PI / 2, () => {
      const side = hole(4.54, 0.86, 3.14, 1.16)
      facade(2.94, 6.06, eaves, [side])
      quad(k, 0, 2.94, 2.28, eaves, 0, brick.tint, brick.gain)
      window(k, side, 2)
    })
    k.at(14.81, 0, -2.94, Math.PI, () => {
      const back = hole(2.88, 1.24, 0.97, 1.04)
      facade(0, 5.97, low, [back])
      window(k, back, 2)
    })
    k.at(14.81, 0, 0, Math.PI / 2, () => facade(0, 2.94, low, []))
    k.at(4.42, 0, -3.03, 0, () => {
      pitched(k, {
        w: 4.42,
        d: 3.03,
        eaves,
        ridge: high,
        finish: roof,
        wall: brick.tint,
        hips: [1.97, 1.97],
        over: 0.16,
        trim: '#4d4037',
      })
      k.box(0, high + 0.018, 0, 4.98, 0.092, 0.16, '#6d4436')
      // The short hips are steeper than the front roof. Close the two
      // narrow soffits above the side paths.
      for (const side of [-1, 1]) k.box(side * 4.495, eaves - 0.174, 0, 0.19, 0.035, 6.32, '#4d4037')
    })
    k.at(11.825, 0, -1.47, 0, () => {
      pitched(k, {
        w: 2.985,
        d: 1.47,
        eaves: low,
        ridge: 3.63,
        finish: wing,
        wall: brick.tint,
        over: 0.133,
        verge: 0.09,
        trim: '#584639',
      })
      k.box(0, 3.64, 0, 6.16, 0.076, 0.143, '#755245')
    })
    stack(k, 4.47, -2.57, 6.49, 8.96, brick.tint, 1)
    k.box(4.47, 7.06, -2.21, 0.73, 0.18, 0.12, 'matte:#b8b8b2')
    k.box(4.47, 8.69, -2.57, 0.74, 0.074, 0.72, brick.tint)
    stack(k, 7.88, -3.43, 5.78, 7.45, brick.tint, 1)
  })
}

function railing(k: Kit) {
  gardenWall(k, wall, 0.516, brick.tint, 'brick:#c98d74', 0.24)
  along(k, wall, 2.34, (d, _, last) => {
    k.box(0, 1.15, 0, d + 0.01, 0.037, 0.041, iron)
    k.box(0, 0.622, 0, d + 0.01, 0.038, 0.04, iron)
    k.box(-d / 2, 0.91, 0, 0.069, 0.771, 0.069, iron)
    if (last) k.box(d / 2, 0.91, 0, 0.069, 0.771, 0.069, iron)
    const n = Math.round(d / 0.159)
    for (let j = 1; j < n; j++) k.box((j / n - 0.5) * d, 0.892, 0, 0.019, 0.685, 0.022, iron)
  })
}

function blossom(k: Kit, x: number, out: number, high: number, wide: number) {
  const [u, v] = at(x, out)
  const leaves = foliage('#799448'),
    cream = foliage('#eee3b8'),
    random = rng(Math.round(x * 2027))
  rigid(k, k.ground(u, v), () =>
    k.at(u, 0, v, yaw, () => {
      leafyShrub(k, [0, -0.04, 0], wide, high, leaves, { seed: x })
      // Light sprays drape over the top and through the railings.
      for (let i = 0; i < 9; i++) {
        const start = random(0.62) - 0.31,
          drop = 0.4 + random(0.75),
          y = high - 0.12 - random(0.56),
          reach = (i % 2 ? 1 : -1) * (0.14 + random(0.22))
        for (let j = 0; j < 5; j++) {
          const t = j / 4
          leafSprays(
            k,
            [wide * (start + t * reach), y - t * t * drop, 0.25 + t * 0.47],
            0.17 + random(0.11),
            cream,
            random,
            9
          )
        }
      }
    })
  )
}

export default {
  homes: { w103374553: cottage },
  *paint(k) {
    railing(k)
    yield
    thicket(k, east, 1.42, 1.81, { sprays: 2.4 })
    thicket(k, west, 1.28, 1.67, { sprays: 2.4 })
    thicket(k, flowers, 0.75, 1.08, { sprays: 4, size: 0.49, rough: 0.23 })
    yield
    for (const [x, out, size] of [
      [0.74, 1.86, 2.67],
      [2.14, 2.61, 2.58],
      [3.12, 3.41, 1.68],
      [5.91, 2.13, 2.04],
      [7.52, 2.03, 2.84],
      [8.37, 3.18, 1.69],
    ]) {
      shrub(k, ...at(x, out), size, '#658346')
      yield
    }
    blossom(k, 4.68, 2.41, 2.72, 1.57)
    blossom(k, 4.09, 3.52, 1.49, 1.62)
    yield
    blossom(k, 9.86, 3.28, 1.89, 2.19)
    yield
  },
} satisfies Place
