import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck, panel, roof } from './cloughHall'
import { red, ribbon, side, sides, tile, wall } from './newnhamLibrary'

// Kitchens behind the buttery. R H Partnership, 2005-06. Two steep gables
// of orange brick with raised courses stand over a long dark window.
// Heights and ridges follow the 1 m surface model, the rest the views of
// 14 June 2007, 20 May 2017 and 15 December 2026.
// https://cambridge2000.com/cambridge2000/html/2007/P61417674.html
// https://www.geograph.org.uk/photo/5525361
// https://www.geograph.org.uk/photo/8467382
const orange = 'brick:#f0c8b1',
  raised = 'brick:#dca588',
  zinc = 'metal:#8b9498',
  dark = 'enamel:#262a2e',
  dusk = 'glass:#26313c'
const half = 3.86,
  foot = 5.62,
  eave = 7.6,
  peak = 12.85,
  low = 7.35

function steepGable(k: Kit, x: number) {
  k.at(x, 0, 0, 0, () => {
    // The face overhangs the window below it.
    panel(
      k,
      [
        [-half, foot, 0],
        [half, foot, 0],
        [half, eave, 0],
        [0, peak, 0],
        [-half, eave, 0],
      ],
      orange,
      [0, 0, 1]
    )
    k.box(0, foot + 0.04, -0.22, 2 * half, 0.1, 0.46, dark)
    for (const s of sides) k.box(s * (half - 0.1), (foot + eave) / 2, -0.21, 0.2, eave - foot, 0.4, orange)
    for (let y = foot + 0.42; y < peak - 0.5; y += 0.45) {
      const w = y < eave ? half : (half * (peak - y)) / (peak - eave)
      k.box(0, y, 0.015, 2 * w - 0.06, 0.085, 0.05, raised)
      k.box(0, y - 0.055, 0.004, 2 * w - 0.06, 0.028, 0.02, 'brick:#7c5a4a')
    }
    // Two slots and a bar under the apex.
    for (const s of sides) k.box(s * 0.22, 11, 0.02, 0.09, 0.75, 0.03, '#2b2622')
    k.box(0, 11.05, 0.02, 0.4, 0.07, 0.03, '#2b2622')
    // Pale metal verge.
    for (const s of sides)
      ribbon(
        k,
        [
          [s * (half + 0.06), eave - 0.02],
          [0, peak + 0.08],
        ],
        -0.1,
        0.09,
        0.36,
        zinc
      )
    // Ribbon window, set back under the brick.
    k.box(0, (4.05 + foot) / 2, -0.5, 2 * half - 0.3, foot - 4.05, 0.04, dusk)
    const lights = 8
    for (let i = 0; i <= lights; i++)
      k.box((2 * half - 0.4) * (i / lights - 0.5), (4.05 + foot) / 2, -0.44, 0.07, foot - 4.05, 0.12, dark)
    for (const y of [4.5, foot - 0.08]) k.box(0, y, -0.44, 2 * half - 0.3, 0.09, 0.13, dark)
    k.box(0, 4.22, -0.47, 2 * half - 0.3, 0.5, 0.1, dark)
  })
}

export function kitchens(k: Kit, p: Vec2[], base: number) {
  const n = p[48][1],
    south = p[45][1],
    east = p[46][0],
    west = p[52][0]
  const front = n + 0.12,
    ranges = [
      [52.2, -9.6],
      [62.25, -9.7],
    ]
  const a = p[48],
    b = p[49]
  // Lower storey behind the buttery, which hides most of it.
  wall(k, [a[0], a[1] + 0.02], [b[0], b[1] + 0.02], base, 4.02, red)
  side(k, a, b, (w) => {
    k.box(0, 4.05, -0.3, w, 0.08, 0.6, zinc)
  })
  k.at((a[0] + b[0]) / 2, 0, front, Math.PI, () => {
    for (const [x] of ranges) steepGable(k, (a[0] + b[0]) / 2 - x)
  })
  for (const [x, end] of ranges) {
    roof(
      k,
      'z',
      front + 0.15,
      end,
      [
        [x - half - 0.12, eave - 0.1],
        [x, peak],
        [x + half + 0.12, eave - 0.1],
      ],
      { floor: low - 0.05, caps: [undefined, orange] }
    )
    for (const s of sides)
      wall(
        k,
        s > 0 ? [x + half, end] : [x - half, front + 0.41],
        s > 0 ? [x + half, front + 0.41] : [x - half, end],
        4,
        eave - 0.05,
        s > 0 === x > 60 || s < 0 === x < 60 ? orange : zinc
      )
    // Louvred vent along the ridge.
    const from = front + 0.5,
      to = end - 0.5,
      l = to - from
    k.box(x, peak + 0.22, (from + to) / 2, 0.62, 0.5, l, dark)
    k.box(x, peak + 0.5, (from + to) / 2 - 0.15, 1.05, 0.08, l + 0.5, 'enamel:#4a5054')
    for (const s of sides)
      for (let i = 0; i < 3; i++)
        k.box(x + s * 0.32, peak + 0.08 + i * 0.14, (from + to) / 2, 0.05, 0.05, l, zinc)
    // Pairs of rooflights in the outer slopes.
    for (const s of sides)
      for (let i = 0; i < 3; i++) {
        const slope = Math.atan2(peak - eave, half)
        k.box(
          x + s * 2.1,
          peak - (2.1 * (peak - eave)) / half + 0.06,
          front + 4 + i * 3.6,
          1.3,
          0.06,
          0.8,
          dusk,
          0,
          0,
          -s * slope
        )
      }
  }
  // Zinc link between the two ranges, with plant on it.
  const l = ranges[0][0] + half,
    r = ranges[1][0] - half
  wall(k, [r + 0.1, front + 1.6], [l - 0.1, front + 1.6], 4, 7.2, zinc, (w) => {
    for (let y = 4.5; y < 7.2; y += 0.45) k.box(0, y, 0, w, 0.03, 0.03, '#6f787c')
  })
  deck(k, l - 0.2, r + 0.2, front, front + 1.7, 4.12)
  deck(k, l - 0.2, r + 0.2, front + 1.5, -9.6, 7.25)
  roof(
    k,
    'z',
    -18.6,
    -10.6,
    [
      [l - 2.6, 11.1],
      [r + 2.6, 11.1],
    ],
    { floor: 7.2, caps: ['metal:#7d868a', 'metal:#7d868a'] }
  )
  k.box((l + r) / 2, 11.8, -17.2, 2.4, 1.5, 2.6, zinc)
  // Flat roofs round the gabled ranges up to the hall and the library.
  const notch = p[50][1]
  wall(k, p[49], p[50], base, low + 0.1, red)
  wall(k, p[50], p[51], base, low + 0.1, red)
  wall(k, p[51], p[52], base, low + 0.1, red)
  wall(k, p[46], p[47], base, low + 0.1, red)
  wall(k, p[47], p[48], base, low + 0.1, zinc)
  // Party wall with the library. No openings.
  wall(k, p[45], p[46], base, low + 0.1, red)
  for (const line of [
    [p[45], p[46], p[47], p[48]],
    [p[49], p[50], p[51]],
  ])
    for (let i = 1; i < line.length; i++)
      side(k, line[i - 1], line[i], (w) => k.box(0, low + 0.14, -0.12, w + 0.1, 0.1, 0.42, zinc))
  deck(k, west - 0.1, ranges[0][0] - half + 0.1, notch, south + 0.05, low)
  deck(k, p[49][0], ranges[0][0] - half + 0.1, n + 0.1, notch, low - 0.02)
  deck(k, ranges[1][0] + half - 0.1, p[47][0], n + 0.05, p[46][1], low - 0.02)
  deck(k, ranges[1][0] + half - 0.1, east, p[46][1], south + 0.05, low)
  deck(k, ranges[0][0] - half, ranges[1][0] + half, -9.8, south + 0.05, low)
  for (const [x, z, w, d, h] of [
    [55, -7.8, 2.2, 1.2, 0.9],
    [60.5, -7.7, 1.4, 1.4, 1.2],
    [47.4, -14, 1, 2.6, 0.7],
  ])
    k.box(x, low + h / 2, z, w, h, d, zinc)
  void tile
}
