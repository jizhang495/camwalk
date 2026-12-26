import { ShapeUtils, Vector2 } from 'three'
import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { walls, pave, threshold } from '../placeParts'
import { pane, panel, reveal, slats, wall } from '../eddingtonElevations'

// Swirles Court, four ranges around three gardens. R H Partnership and
// GRAHAM describe the projecting common rooms, perforated window screens
// and 3–5 storeys. The University report shows the 2017 completion.
// https://rhpartnership.co.uk/projects/swirles-court-eddington
// https://www.graham.co.uk/projects/swirles-court-north-west-cambridge/
// https://www.admin.cam.ac.uk/reporter/documents/em/em-annual-report-2017.pdf#page=10
// Grey masonry on D only, photographed on 18 April 2018:
// https://www.cambridge2000.com/cambridge2000/html/2018/P41819696.html
// EA 11 Dec 2019 gives ranges of 12.5–15.4 on C, 10–12.3 south
// of the garden and 10.6–13.5 north. Model the rise as a set-back
// storey on the long western block, a stair head on the southern one.
// D lacks a reliable fit. Use the four mapped floors. Window rhythms,
// metal tones and the individual house entrances are estimates. Glazed
// doors mark the ends of the internal walks without opening private rooms.
const ink = 'metal:#343f46'
const grey = 'metal:#797f7e'
const blue = 'metal:#54636e'
const glass = ['glass:#48616c', 'glass:#687c83', 'glass:#536970', 'glass:#626f71']

/** A stack of ventilated rooms shares one wide sun hood on each floor. */
function bedroom(k: Kit, x: number, y: number, reverse: boolean, seed: number) {
  const s = reverse ? -1 : 1
  panel(k, x, y, 0.033, 1.97, 2.04, ink)
  pane(k, x + 0.25 * s, y, 0.052, 1.31, 1.88, glass[seed % 4])
  panel(k, x + 0.25 * s, y + 0.43, 0.071, 1.33, 0.046, ink)
  // Dark backing behind the slots, lighter metal over the opening light.
  const l = x - 0.67 * s - 0.225
  slats(
    k,
    [l, y - 0.94, 0.089],
    [l + 0.45, y - 0.94, 0.089],
    [l + 0.45, y + 0.94, 0.089],
    [l, y + 0.94, 0.089],
    10,
    '#b3b2a4'
  )
  reveal(k, x, y, 1.97, 2.04, 0.014, 0.19, grey)
  k.box(x, y + 1.04, 0.121, 2.075, 0.066, 0.325, grey)
  panel(k, x, y - 1.03, 0.205, 2.06, 0.079, ink)
}

/** Projecting kitchens, with deep blue-grey cheeks and continuous fins. */
function lounge(k: Kit, x: number, w: number, n: number, step: number) {
  const low = step + 0.03,
    top = step * n - 0.17
  k.box(x, (low + top) / 2, 0.295, w, top - low, 0.66, blue)
  for (let i = 1; i < n; i++) {
    const y = (i + 0.52) * step
    const width = w - 0.4
    pane(k, x, y, 0.64, width, step - 0.66, glass[(i + 1) % 4])
    for (let j = -1; j <= 1; j++) panel(k, x + (width * j) / 4, y, 0.663, 0.067, step - 0.58, ink)
    panel(k, x, y + 0.45, 0.671, width, 0.049, ink)
    k.box(x, y + step / 2 - 0.196, 0.66, w + 0.035, 0.089, 0.17, grey)
  }
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.09), (low + top) / 2, 0.65, 0.145, top - low, 0.23, ink)
}

function porch(k: Kit, x: number, y: number) {
  const height = 2.53
  panel(k, x, y + height / 2, 0.025, 2.51, height, ink)
  pane(k, x - 0.41, y + 1.2, 0.054, 1.29, 2.21, 'glass:#314850')
  pane(k, x + 0.705, y + 1.2, 0.054, 0.75, 2.21, 'glass:#617578')
  reveal(k, x, y + height / 2, 2.51, height, 0.016, 0.217, ink)
  k.box(x + 0.105, y + 1.17, 0.118, 0.045, 0.76, 0.083, grey)
  k.box(x, y + height + 0.068, 0.52, 2.76, 0.137, 1.13, blue)
}

// Per wall, number bays from the left as seen from outside. Each kitchen
// starts on its listed bay and covers this bay and the one to its right.
type Row = [bays: number, stairs?: number[], kitchens?: number[], blind?: number[]]
function range(n: number, height: number, rows: Row[], dark = false) {
  return (k: Kit, site: Feature) => {
    const step = (height - 0.25) / n
    const brick = dark ? 'stock:#989799' : 'stock:#eddebf'
    walls(k, site, height, (face, base, i) => {
      const { w } = face
      const [count, stairs = [], kitchens = [], blind = []] = rows[i]
      const pitch = w / count
      wall(k, -w / 2, 0, w / 2, 0, base, height, brick)
      k.box(0, height - 0.046, 0, w + 0.11, 0.101, 0.211, grey)
      panel(k, 0, (base + 0.24) / 2, 0.017, w, 0.24 - base, dark ? '#545658' : '#a5987c')
      for (let j = 0; j < count; j++) {
        const x = -w / 2 + pitch * (j + 0.5)
        if (blind.includes(j)) continue
        if (kitchens.includes(j)) lounge(k, x + pitch / 2, 2 * pitch - 0.37, n, step)
        const glazed = kitchens.includes(j) || kitchens.includes(j - 1)
        const stair = stairs.includes(j)
        if (stair) porch(k, x, threshold(k, site, face, x))
        else bedroom(k, x, step * 0.52, j % 2 === 1, i + j)
        if (glazed) continue
        if (stair) {
          const y = (step * n + step) / 2
          panel(k, x, y, 0.025, 2.46, step * (n - 1), blue)
          for (let f = 1; f < n; f++) {
            pane(k, x, (f + 0.5) * step, 0.056, 2.14, step - 0.16, 'glass:#546a73')
            panel(k, x, (f + 0.5) * step, 0.074, 0.06, step - 0.16, ink)
          }
        } else for (let f = 1; f < n; f++) bedroom(k, x, (f + 0.52) * step, j % 2 === 1, i + j + f)
      }
    })
    const ring = site.points.map(([x, z]) => new Vector2(x, z))
    const at = (i: number): [number, number, number] => [ring[i].x, height - 0.045, ring[i].y]
    for (const [a, b, c] of ShapeUtils.triangulateShape(ring, [])) k.tri(at(a), at(c), at(b), 'grass:#85815b')
  }
}

const west = range(4, 12.5, [
  [4, [], [1]],
  [23, [4, 12, 19], [0, 7, 15, 21]],
  [4, [], [0]],
  [23, [11], [2, 8, 13, 19]],
])
export default {
  homes: {
    w501347168(k, site) {
      west(k, site)
      // A shorter upper storey, set in from Turing Way on the west.
      k.at(-2253.73, 12.45, -1693.1, 0.0578, () => {
        k.box(0, 1.45, 0, 9.4, 2.9, 49.5, 'stock:#e2d3b6')
        for (const s of [-1, 1])
          k.at(s * 4.7, 0, 0, (s * Math.PI) / 2, () => {
            for (let j = -7; j <= 7; j++) bedroom(k, j * 3.22, 1.36, j % 2 === 0, j + 7)
          })
        k.box(0, 2.944, 0, 9.66, 0.096, 49.74, grey)
      })
    },
    w501347169(k, site) {
      range(3, 10, [
        [4, [], [0]],
        [7, [5]],
        [10, [7], [1]],
        [8, [3], [6]],
        [3, [], [1]],
        [13, [], [1, 8]],
        [3],
        [13, [1], [9]],
        [10, [4], [0]],
      ])(k, site)
      k.at(-2197.1, 9.98, -1677.5, 0.057, () => {
        k.box(0, 1.1, 0, 6, 2.25, 5.7, blue)
        k.box(0, 2.26, 0, 6.2, 0.14, 5.9, grey)
      })
    },
    w501347170: range(4, 13.5, [
      [4, [], [1]],
      [9, [4]],
      [6, [1], [4]],
      [10, [4], [0]],
      [2],
      [1],
      [10, [], [1, 8]],
      [3],
      [13, [7], [0, 10]],
      [13, [6], [2, 11]],
    ]),
    w501347171: range(4, 12.75, [[6, [], [1]], [2], [1, [], [], [0]], [1, [0]], [5, [], [2]], [4]], true),
  },
  *paint(k) {
    // Shallow entrance aprons abut the existing paths. Keep the timber
    // crossings, steps, gardens and private footways on their mapped lines.
    const flags = 'flags:#c1b5a4'
    pave(
      k,
      [
        [-2259.7, -1689],
        [-2243, -1689.9],
        [-2242.8, -1683.7],
        [-2259.3, -1683],
      ],
      -0.032,
      flags
    )
    pave(
      k,
      [
        [-2246.2, -1665.4],
        [-2242, -1665.7],
        [-2241.8, -1659.8],
        [-2245.8, -1659.6],
      ],
      -0.032,
      flags
    )
    pave(
      k,
      [
        [-2248.9, -1715.1],
        [-2245.2, -1715.3],
        [-2245, -1709.7],
        [-2248.6, -1709.5],
      ],
      -0.032,
      flags
    )
    yield
    pave(
      k,
      [
        [-2204, -1671.7],
        [-2190.6, -1672.4],
        [-2190.3, -1664.4],
        [-2203.4, -1663.8],
      ],
      -0.031,
      flags
    )
    pave(
      k,
      [
        [-2170.8, -1686.1],
        [-2163, -1686.6],
        [-2162.2, -1675],
        [-2170, -1674.5],
      ],
      -0.031,
      flags
    )
    pave(
      k,
      [
        [-2204, -1742.3],
        [-2200.5, -1742.5],
        [-2199.8, -1728.4],
        [-2203.5, -1728],
      ],
      -0.031,
      flags
    )
  },
} satisfies Place
