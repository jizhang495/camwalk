import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { onFront, opening, slope, wall, type Site } from '../regional/gwydirParts'
import { hardwickB } from '../regional/hardwickPlan'
import { coat, face } from '../regional/homeFinish'
import {
  courses as bands,
  entrance,
  iron,
  joinery,
  roof,
  slate,
  stacks,
  windows,
  yellow,
} from './hardwickHouse'
import type { BuildingDetail } from './types'

// Andrej Bugaski, The Darwinian, February 2018, p. 14.
// https://www.darwin.cam.ac.uk/wp-content/uploads/2023/09/Darwinian-ONLINE-Feb-2018.pdf#page=14
const eaves = 5.84,
  peak = 8.03
const at = (v: number) => eaves + ((peak - eaves) * v) / 3.55

// Stepped brick courses turn the cut-off corner back to a square above
// head height. The underside of each corbel is visible from the pavement.
function corner(k: Kit, s: Site, a: Vec2, b: Vec2) {
  const w = b[0],
    cut = w - a[0],
    step = cut / 9
  let y = 2.489
  wall(k, s, a, b, { tops: y, bands })
  for (let i = 1; i <= 9; i++) {
    const next = cut - i * step,
      low = y
    y += 0.085
    k.tri([w - next, low, 0], [w - next - step, low, 0], [w, low, -next - step], '#937358')
    if (i !== 9) {
      k.tri([w - next, low, 0], [w, low, -next - step], [w, low, -next], '#937358')
      wall(k, s, [w - next, 0], [w, -next], { base: low, tops: y, bands })
    }
    wall(k, s, [w - next - step, 0], [w - next, 0], { base: low, tops: eaves, bands })
    wall(k, s, [w, -next], [w, -next - step], {
      base: low,
      tops: [
        [0, at(next)],
        [step, at(next + step)],
      ],
      bands,
    })
  }
}

function gable(k: Kit, s: Site, p: Vec2, q: Vec2) {
  const cut = -p[1]
  const tops: Vec2[] = [
    [0, at(cut)],
    [3.55 - cut, peak],
    [7.1 - cut, eaves],
    [12.92 - cut, eaves],
  ]
  // Only the last of the three stacks of openings is glazed. There are
  // small vents adjoining the blind heads on both floors.
  const ops = [2.83, 8.137, 10.729].flatMap((x) => windows(x, 1.059))
  const leaf = opening(5.835, 1.063, 0.214, 2.604, 0.163)
  wall(k, s, p, q, { tops, bands, ops: [...ops, leaf] }, () => {
    ops.forEach((o, i) => {
      joinery(k, o, i + 11, i < 4)
      if (i < 2)
        for (const side of [-1, 1]) k.box(o.x + side * 0.84, o.top + 0.188, 0.012, 0.097, 0.101, 0.026, iron)
    })
    entrance(k, leaf)
    for (const y of [2.684, 5.438]) k.box(4.684, y, 0.079, 0.174, 0.09, 0.189, 'metal:#aaa699')
  })
}

// The survey shows a second, lower ridge perpendicular to Hardwick Street.
// Continue it into the main roof as far as the two valleys.
function returnRoof(k: Kit, s: Site, d: Vec2, e: Vec2) {
  const mid = (d[0] + e[0]) / 2,
    run = d[0] - mid,
    high = 7.51
  const valley = -7.1 + ((high - eaves) * 3.55) / (peak - eaves)
  face(
    k,
    [
      [d[0], eaves, d[1]],
      [e[0], eaves, e[1]],
      [mid, high, e[1]],
    ],
    coat(yellow),
    [
      [0, eaves],
      [2 * run, eaves],
      [run, high],
    ]
  )
  for (const x of [e[0], d[0]]) {
    slope(
      k,
      s,
      [
        [mid, high, valley],
        [mid, high, e[1]],
        [x, eaves, e[1]],
        [x, eaves, -7.1],
      ],
      coat(slate),
      eaves
    )
    k.box(x, eaves - 0.06, (e[1] - 7.1) / 2, 0.114, 0.132, -e[1] - 7.1, iron)
  }
  k.box(mid, high + 0.026, (e[1] + valley) / 2, 0.131, 0.086, valley - e[1], '#814833')
  stacks(k, [mid], high, 8.636, e[1] + 1.05)
}

export default {
  id: 'w1020857675',
  name: 'Hardwick House Block B',
  partOf: 'w1020857676',
  view: [-586.3, 883.87, -578.5, 876.07, 3.52],
  wall: yellow,
  roof: slate,
  eaves,
  roofRise: peak - eaves,
  mass(k, building) {
    if (building.points.length !== 6) return false
    onFront(k, { ...building, points: hardwickB }, 0, (s) => {
      const [a, b, c, d, e, f, g] = s.ring,
        w = c[0]
      const ops = [1.76, 4.55, 7.653, 11.613, 14.778].flatMap((x) => windows(x))
      wall(k, s, a, b, { bands, tops: eaves, ops }, () => ops.forEach((o, i) => joinery(k, o, i + 1)))
      corner(k, s, b, c)
      // The asphalt continues behind the raised pavement to the chamfer.
      if (k.scope === 'district')
        terrain(k, () =>
          k.convexGround(
            [
              [w - 1.1, 1.06],
              [w + 1, 1.06],
              [w + 1, -1.05],
              [w - 1.1, -1.05],
            ],
            0.009,
            'asphalt:#77736c'
          )
        )
      gable(k, s, c, d)
      for (const [p, q, xs] of [
        [d, e, [1.684, 4.328]],
        [e, f, [1.736, 4.332]],
        [f, g, [1.928, 5.067, 8.597]],
      ] as const) {
        const lights = xs.flatMap((x) => windows(x))
        wall(k, s, p, q, { bands, tops: eaves, ops: lights }, () =>
          lights.forEach((o, i) => joinery(k, o, i + 13))
        )
      }
      wall(k, s, g, a, {
        bands,
        tops: [
          [0, eaves],
          [3.55, peak],
          [7.1, eaves],
        ],
      })
      roof(k, s, w, eaves, peak, 0, w, 7.1)
      returnRoof(k, s, d, e)
      stacks(k, [0.644, 7.026, 9.53, w - 0.39], peak, 9.369)
      // Grille below the red cap, visible from Newnham Croft Street in 2024.
      for (let i = 0; i < 5; i++) k.box(w - 0.006, 8.81 + i * 0.031, -3.55, 0.019, 0.019, 0.163, '#6b5a4a')
    })
    return true
  },
} satisfies BuildingDetail
