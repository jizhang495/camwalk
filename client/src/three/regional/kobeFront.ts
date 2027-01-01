import type { Kit } from '../kit'
import type { Point } from './magdaleneRiver'
import { sides } from './bridgeLaneParts'

// The window rails bow out over the grey stall riser. The top and foot
// of every bar stay on the same line.
// https://commons.wikimedia.org/wiki/File:1331842_II_25_AND_26,_BRIDGE_STREET_Cambridge_20250614_0001.jpg
const iron = 'enamel:#1b201f',
  brass = 'metal:#b4965b',
  orange = 'matte:#b83e15'
const sign = { height: 0.84, border: false, weight: 600, pixelsPerMetre: 370 }

function rail(k: Kit, a: number, b: number) {
  const n = Math.round((b - a) / 0.128)
  for (let i = 1; i < n; i++) {
    const x = a + ((b - a) * i) / n
    k.box(x, 1.32, 0.053, 0.014, 0.464, 0.014, iron)
    for (const [h, y, z, d] of [
      [1.089, 0.846, 0.053, 0.172],
      [0.846, 0.736, 0.172, 0.192],
      [0.736, 0.558, 0.192, 0.139],
      [0.558, 0.427, 0.139, 0.053],
    ])
      k.rod(x, h, z, x, y, d, 0.008, iron, 4)
  }
  for (const y of [0.427, 1.552]) k.box((a + b) / 2, y, 0.053, b - a, 0.025, 0.031, iron)
  k.box((a + b) / 2, 0.167, 0.038, b - a + 0.086, 0.476, 0.093, 'stock:#706962')
  k.box((a + b) / 2, 0.401, 0.057, b - a + 0.096, 0.038, 0.137, '#3a3936')
}

function blind(k: Kit, a: number, b: number) {
  const q: Point[] = [
    [a, 2.43, 1.084],
    [b, 2.43, 1.084],
    [b, 2.788, 0.143],
    [a, 2.788, 0.143],
  ]
  for (const [u, v, w] of [
    [0, 1, 2],
    [0, 2, 3],
    [0, 2, 1],
    [0, 3, 2],
  ])
    k.tri(q[u], q[v], q[w], orange)
  k.box((a + b) / 2, 2.318, 1.084, b - a, 0.205, 0.019, orange)
  k.box((a + b) / 2, 2.43, 1.084, b - a + 0.067, 0.041, 0.048, iron)
  for (const end of [a, b]) {
    k.box(end, 2.815, 0.143, 0.086, 0.132, 0.142, iron)
    k.rod(end, 2.536, 0.129, end, 2.421, 1.085, 0.016, iron, 5)
  }
}

export function kobeFront(k: Kit, paint: string) {
  for (const [a, b] of [
    [2.95, 5.35],
    [7.5, 10.3],
  ]) {
    rail(k, a, b)
    blind(k, a - 0.116, b + 0.101)
    k.sign(a + 0.471, 3.28, 0.157, 0.89, 0.479, 'kobe', 'transparent', '#e4bb80', 0, {
      ...sign,
      font: 'Georgia, serif',
    })
    k.sign(
      (a + b + 0.914) / 2,
      3.177,
      0.157,
      b - a - 0.987,
      0.221,
      'STEAKHOUSE',
      'transparent',
      '#e8c692',
      0,
      sign
    )
  }
  // Shallow menu boxes fixed to the end pilasters.
  for (const x of [2.561, 10.55]) {
    k.box(x, 1.653, 0.181, 0.369, 0.955, 0.159, iron)
    k.box(x, 1.65, 0.263, 0.284, 0.859, 0.016, '#efe9d7')
    for (let i = 0; i < 9; i++)
      k.box(x, 1.93 - i * 0.063, 0.274, 0.193 - (i % 4) * 0.025, 0.008, 0.005, '#655f57')
  }
  k.sign(10.55, 2.385, 0.128, 0.191, 0.113, '24', 'transparent', brass, 0, sign)
  // Wrought-iron scrolls and square projecting board.
  for (const side of sides) {
    const x = 6.6 + side * 0.033
    k.at(x, 5.348, 0.637, (side * Math.PI) / 2, () => {
      k.sign(0, 0.014, 0.006, 0.426, 0.652, 'k', 'transparent', '#e8c794', 0, {
        ...sign,
        font: 'Georgia, serif',
      })
      for (const s of sides) {
        k.box(0, s * 0.483, 0.001, 0.962, 0.026, 0.018, iron)
        k.box(s * 0.478, 0, 0.001, 0.023, 0.962, 0.022, iron)
      }
    })
  }
  k.box(6.6, 5.348, 0.637, 0.061, 0.974, 0.962, paint)
  k.box(6.6, 5.944, 0.615, 0.068, 0.068, 1.229, iron)
  for (const t of [0.261, 0.471, 0.714, 0.92]) {
    const r = t > 0.47 && t < 0.8 ? 0.102 : 0.074
    k.rod(6.6, 5.826, t, 6.6, 5.967, t, 0.014, iron, 5)
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4,
        b = a + Math.PI / 4
      k.rod(
        6.6,
        5.971 + r * (1 + Math.sin(a)),
        t + r * Math.cos(a),
        6.6,
        5.971 + r * (1 + Math.sin(b)),
        t + r * Math.cos(b),
        0.009,
        iron,
        4
      )
    }
  }
}
