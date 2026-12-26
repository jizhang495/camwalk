import type { Kit } from '../kit'
import { absolute, terrain } from '../kit'
import { clump, foliage, leafCard, leafyShrub } from '../plants'

// The border on the Backs below the cloister, in late summer: yellow daisies
// and heleniums, Russian sage, asters and grasses with low edging in front.
const green = foliage('#5d7a3f'),
  grey = foliage('#8b9a83'),
  dark = foliage('#3f5a33'),
  yellow = foliage('#e3b52f'),
  rose = foliage('#b9809c'),
  lilac = foliage('#9a93c4'),
  sage = foliage('#8d82b0'),
  cream = foliage('#dcdcc4')
type Look = typeof green
const noise = (i: number) => {
  const f = Math.sin(i * 127.1 + 311.7) * 43758.5453
  return f - Math.floor(f)
}

/** A leafy clump with its flowers scattered over the top. */
export function flowering(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  leaves: Look,
  bloom: Look,
  heads: number,
  seed: number
) {
  leafyShrub(k, [x, y, z], w, h * 0.86, leaves, { seed, sides: 5, cards: 14 })
  const { tints, light = 1 } = bloom
  for (let i = 0; i < heads; i++) {
    const a = seed + i * 2.4,
      r = w * 0.5 * Math.sqrt((i + 0.4) / heads),
      [c, s] = [Math.cos(a), Math.sin(a)],
      size = 0.24 + 0.09 * noise(seed + i),
      px = x + r * c,
      pz = z + r * s,
      py = y + h * (0.98 - 0.34 * (r / (w * 0.5)) ** 2)
    leafCard(
      k,
      (u, v) => [
        px + (c * (v - 0.4) * 0.6 - s * u * 0.5) * size,
        py + (v - 0.1) * 0.8 * size,
        pz + (s * (v - 0.4) * 0.6 + c * u * 0.5) * size,
      ],
      tints[i % tints.length],
      [light * 0.9, light * 1.15]
    )
  }
}

/** Plant a bed that runs along +X between two depths in front of a wall. */
export function* border(k: Kit, from: number, to: number, back: number, front: number, seed: number) {
  terrain(k, () => {
    for (let x = from; x < to - 0.01; x += 4) {
      const e = Math.min(to, x + 4)
      k.convexGround(
        [
          [x, back],
          [x, front],
          [e, front],
          [e, back],
        ],
        0.012,
        'aggregate:#5d4c3b'
      )
    }
  })
  const place = (x: number, z: number, paint: (y: number) => void) => absolute(k, () => paint(k.ground(x, z)))
  const row = (
    step: number,
    z: number,
    spread: number,
    paint: (x: number, y: number, z: number, i: number, r: number) => void
  ) => {
    const n = Math.round((to - from) / step)
    for (let i = 0; i < n; i++) {
      const r = noise(seed + i * 3.7 + z * 11),
        x = from + ((i + 0.5 + (r - 0.5) * 0.5) * (to - from)) / n,
        v = z + (noise(seed + i * 9.1 + z) - 0.5) * spread
      place(x, v, (y) => paint(x, y, v, i, r))
    }
  }
  const deep = front - back
  row(1.35, back + 0.24 * deep, 0.5, (x, y, z, i, r) => {
    const kind = Math.floor(noise(seed + i * 1.31) * 5)
    if (kind === 0) flowering(k, x, y, z, 1.1, 1.0 + 0.2 * r, grey, sage, 30, i + seed)
    else if (kind === 1) leafyShrub(k, [x, y, z], 1.2, 1.05 + 0.3 * r, dark, { seed: i, cards: 30 })
    else flowering(k, x, y, z, 1.45, 1.25 + 0.3 * r, green, yellow, 34, i + seed)
  })
  yield
  row(1.15, back + 0.52 * deep, 0.7, (x, y, z, i, r) => {
    const kind = Math.floor(noise(seed + 40 + i * 2.17) * 6)
    if (kind === 0) clump(k, [x, y, z], 0.95, 1.0, '#a8b06c', { seed: i, cards: 14, light: 1.1 })
    else if (kind === 1) flowering(k, x, y, z, 0.95, 0.72, green, sage, 20, i + seed)
    else if (kind === 2) flowering(k, x, y, z, 1.05, 0.75, green, rose, 14, i + seed)
    else if (kind === 3) leafyShrub(k, [x, y, z], 1.1, 0.7 + 0.2 * r, grey, { seed: i, cards: 26 })
    else flowering(k, x, y, z, 1.05, 0.8 + 0.2 * r, green, kind === 4 ? yellow : cream, 14, i + seed)
  })
  yield
  row(0.92, back + 0.84 * deep, 0.35, (x, y, z, i, r) => {
    const kind = Math.floor(noise(seed + 90 + i * 1.77) * 5)
    if (kind === 0) flowering(k, x, y, z, 0.85, 0.42, grey, lilac, 12, i + seed)
    else if (kind === 1) clump(k, [x, y, z], 0.55, 0.75, '#93a878', { seed: i, cards: 10, light: 1.1 })
    else
      leafyShrub(k, [x, y, z], 0.8, 0.34 + 0.16 * r, kind === 2 ? grey : green, {
        seed: i,
        sides: 5,
        cards: 16,
      })
  })
}

/** Middle of the shrubs before each pavilion: along the front, out from it, width and height. */
const west = [-50.9, -49.2, -47.3, -45.6, -43.8, -42.1, -40.4, -38.7, -37.2],
  east = [35.3, 37.1, 39, 40.8, 42.6, 44.3]
const beside: [x: number, z: number, w: number, h: number][] = [
  // Low and clipped by the path before the west pavilion, and round its corner.
  ...west.map((x, i): [number, number, number, number] => [
    x,
    5.45 + 0.2 * noise(i),
    2.7 + 0.5 * noise(i + 5),
    1 + 0.3 * noise(i + 9),
  ]),
  [-51.2, 3.6, 1.9, 1],
  [-51.2, 1.9, 1.7, 0.85],
  // Taller laurels stand from the cloister to the oriel of the east pavilion.
  ...east.map((x, i): [number, number, number, number] => [
    x,
    5.75 + 0.3 * noise(i + 20),
    3.3 + 0.5 * noise(i + 25),
    2.1 + 0.6 * noise(i + 29),
  ]),
  [46.4, 5.6, 2.4, 1.3],
]

/**
 * Evergreens in front of both pavilions, on 12 December 2011 in the west and on
 * 30 July 2016 in the east. The kinds and the spacing are estimates.
 * https://www.geograph.org.uk/photo/2731248 and https://www.geograph.org.uk/photo/7110312
 */
export function evergreens(k: Kit) {
  terrain(k, () => {
    for (const [from, to] of [
      [-51.9, -36.3],
      [34.6, 47],
    ])
      for (let x = from; x < to - 0.01; x += (to - from) / 4)
        k.convexGround(
          [
            [x, 4.2],
            [x, 6.5],
            [x + (to - from) / 4, 6.5],
            [x + (to - from) / 4, 4.2],
          ],
          0.011,
          'aggregate:#5d4c3b'
        )
  })
  beside.forEach(([x, z, w, h], i) =>
    absolute(k, () =>
      leafyShrub(k, [x, k.ground(x, z), z], w, h, [dark, dark, green, dark, grey][i % 5], {
        seed: i,
        cards: Math.round(24 * w * Math.max(0.7, h)),
        size: 0.42,
      })
    )
  )
}
