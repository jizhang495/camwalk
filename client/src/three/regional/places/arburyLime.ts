import type { Kit } from '../../kit'
import { glassRail } from '../cranmerParts'

import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { glazed, pitched, sheet } from '../placeParts'
import { paintYard } from '../yardParts'
import { court, front, lockup, store, yaw } from './plans/arburyLime'

// Alan Murray-Rust, 23 December 2019, https://www.geograph.org.uk/photo/6351290
// A narrow white range with a barrel roof and two shelves of clear glass.
// David Howard, 12 September 2021, https://www.geograph.org.uk/photo/7053179
// confirms the profile from the east. The height and the lower roof at
// the rear follow the EA TL4560 surface. Unseen side openings are estimates.
const wall = 'render:#e7e2cf',
  frame = '#f4f1e5',
  zinc = 'metal:#606469'

// A shallow metal roof with a wide pale fascia and a shadow under its lip.
// Both ends close against the arc, with no flat roof through the overhang.
function barrel(k: Kit) {
  const rise = (x: number) => 8.86 - 0.058 * x * x
  const width = 4.27
  for (let i = 0; i < 18; i++) {
    const a = width * (i / 9 - 1),
      b = width * ((i + 1) / 9 - 1),
      l = rise(a),
      r = rise(b)
    sheet(
      k,
      [
        [a, l, 0.29],
        [b, r, 0.29],
        [b, r, -15.63],
        [a, l, -15.63],
      ],
      zinc
    )
    sheet(
      k,
      [
        [a, l - 0.26, -15.63],
        [b, r - 0.26, -15.63],
        [b, r - 0.26, 0.29],
        [a, l - 0.26, 0.29],
      ],
      '#c8bcaa'
    )
    for (const z of [0.29, -15.63]) {
      const x = z > 0 ? a : b,
        y = z > 0 ? b : a
      sheet(
        k,
        [
          [x, rise(x) - 0.26, z],
          [y, rise(y) - 0.26, z],
          [y, rise(y), z],
          [x, rise(x), z],
        ],
        frame
      )
    }
    const x = Math.max(a, -3.94),
      u = Math.min(b, 3.94)
    for (const z of [-1.39, -15.42]) {
      const t = z > -2 ? x : u,
        p = z > -2 ? u : x
      sheet(
        k,
        [
          [t, 7.65, z],
          [p, 7.65, z],
          [p, rise(p) - 0.24, z],
          [t, rise(t) - 0.24, z],
        ],
        wall
      )
    }
  }
  for (const side of [-1, 1]) {
    k.box(side * width, 7.7, -7.67, 0.095, 0.29, 15.94, zinc)
    k.box(side * 4.03, 7.61, -7.54, 0.17, 0.15, 15.79, '#424844')
    for (const z of [-3.28, -14.17]) k.cyl(side * 3.99, 3.79, z, 0.046, 0.046, 7.74, '#53595b', 7)
  }
}

function balcony(k: Kit, y: number) {
  k.box(-0.31, y - 0.105, -0.56, 6.85, 0.21, 1.77, '#c8beae')
  k.box(-0.31, y - 0.045, 0.341, 6.89, 0.09, 0.053, zinc)
  glassRail(
    k,
    [
      [-3.66, -1.33],
      [-3.66, 0.28],
      [3.02, 0.28],
      [3.02, -1.33],
    ],
    y
  )
  for (let i = 1; i < 5; i++) k.box(-3.66 + i * 1.336, y + 0.52, 0.28, 0.016, 1.04, 0.035, zinc)
  k.at(0, 0, -1.39, 0, () => glazed(k, -0.93, y + 0.031, 3.32, 2.08, { lights: 4, frame, sill: '' }))
  k.at(0, 0, -1.39, 0, () => glazed(k, 2.67, y + 1.13, 0.81, 0.95, { lights: 1, frame }))
  for (const x of [-3.06, 1.08]) k.cyl(x, y + 1.86, -1.29, 0.055, 0.055, 0.37, '#d3cbbb', 8)
}

// Small folding chairs and table behind the lower glass rail.
function bistro(k: Kit) {
  const steel = 'metal:#3f4647'
  k.cyl(1.79, 0.74, 0, 0.36, 0.36, 0.044, steel, 12)
  k.cyl(1.79, 0.37, 0, 0.026, 0.026, 0.73, steel, 6)
  k.cyl(1.79, 0.025, 0, 0.21, 0.21, 0.032, steel, 10)
  for (const side of [-1, 1]) {
    const x = 1.79 + 0.63 * side
    for (const z of [-0.18, 0.18]) {
      k.rod(x - 0.23, 0, z, x + 0.2, 0.46, z, 0.015, steel, 5)
      k.rod(x + 0.23, 0, z, x - 0.2, 0.46, z, 0.015, steel, 5)
      k.rod(x + 0.2 * side, 0.45, z, x + 0.27 * side, 0.85, z, 0.014, steel, 5)
    }
    k.box(x, 0.46, 0, 0.44, 0.031, 0.41, steel)
    k.box(x + 0.25 * side, 0.76, 0, 0.03, 0.14, 0.41, steel)
  }
}

function flats(k: Kit) {
  k.at(front[0], 0, front[1], yaw, () => {
    k.box(0, 3.675, -8.405, 7.88, 7.95, 14.03, wall)
    k.box(0, 1.22, -0.74, 7.88, 3.04, 1.302, wall)
    k.box(0, 3.02, -18.88, 7.87, 6.64, 6.94, wall)
    k.box(0, 6.41, -18.88, 8.25, 0.19, 7.14, zinc)
    barrel(k)
    for (const y of [2.97, 5.73]) balcony(k, y)
    k.at(0, 2.97, -0.53, 0, () => bistro(k))
    k.at(0, 0, -0.089, 0, () => glazed(k, 2.715, 0.08, 1.17, 2.31, { transom: 0.7, lights: 1, frame }))
    k.box(2.23, 1.04, -0.009, 0.047, 0.42, 0.058, zinc)
    for (let i = 0; i < 3; i++) k.box(3.46, 0.78 + i * 0.22, 0.018, 0.46, 0.199, 0.23, 'metal:#414748')
    for (const s of [-1, 1])
      k.at(s * 3.94, 0, 0, (s * Math.PI) / 2, () => {
        for (const z of [5.6, 10.9, 17.36, 20.89])
          for (const y of [0.96, 3.74]) {
            glazed(k, z * s, y, 0.92, 1.27, { transom: 0.7, lights: 1, frame })
          }
      })
  })
}

export default {
  homes: { w129890471: flats },
  *paint(k) {
    yield* paintYard(k, court)
    // Pale store, dark name plate and the shallow roof with its long lip.
    stand(k, store, yaw, () => {
      k.box(0, 1.08, 0, 5.65, 2.61, 3.65, 'paintedStock:#dedbcf')
      k.box(0, 2.44, 0, 6.21, 0.16, 4.1, '#494c45')
      k.box(0, 2.55, 0, 6.29, 0.076, 4.18, zinc)
      k.box(-0.19, 1.09, 1.854, 1.08, 2.23, 0.066, frame)
      k.box(-0.66, 1.13, 1.912, 0.043, 0.155, 0.062, zinc)
      k.box(2.013, 1.793, 1.855, 1.13, 0.27, 0.06, '#434747')
      k.sign(2.013, 1.793, 1.891, 1.07, 0.232, 'The Limehouse', '#434747', frame, 0, {
        border: false,
        height: 0.66,
        font: 'Georgia,serif',
        pixelsPerMetre: 180,
      })
    })
    yield
    stand(k, lockup, yaw, () => {
      k.box(0, 0.906, 0, 2.63, 2.3, 4.06, 'render:#aeaa94')
      k.at(0, 0, 0, Math.PI / 2, () =>
        pitched(k, {
          w: 2.03,
          d: 1.315,
          eaves: 2.056,
          ridge: 2.61,
          wall: 'render:#aeaa94',
          finish: 'slate:#686e64',
          trim: '#607362',
          over: 0.08,
        })
      )
      k.box(0, 0.971, 2.054, 2.34, 2.03, 0.054, '#252929')
      for (let i = 1; i < 6; i++) k.box(0, 0.329 * i, 2.088, 2.34, 0.019, 0.018, '#434747')
    })
  },
} satisfies Place
