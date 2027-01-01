import type { Feature } from '../../geo'
import { panel } from '../blocks/botolphMasonry'
import { edge } from '../blocks/kestrelRiseFlats'
import { flatRoof } from '../blocks/sidneyCourts'
import type { Kit } from '../kit'
import { coat, type Coat } from './homeFinish'
import type { Hole } from './homeFronts'
import { links } from './places/plans/railwayGreen'
import { metal, store, wall } from './railwayLights'
import { opening, pipe, rail } from './renardLights'

const stock = coat('gault:#dfbf8f:#e8d4b0:0.605')
const mushroom = coat('brick:#aa907c:#c5a992:0.38')
const blue = 'metal:#44494c'
const cream = 'castConcrete:#f3dcb8'
const top = 9.048

// The stone heads just meet the sills above. The little lights on the
// long elevations sit higher, with no stone trim.
function windows(k: Kit, x: number, w: number, small = false) {
  return [0, 1].map((f) => {
    const y = 2.851 + f * 2.754
    if (small) return opening(x, w, y + 1.243, y + 2.39)
    k.box(x, y - 0.014, -0.047, w + 0.067, 0.117, 0.237, cream)
    k.box(x, y + 2.529, -0.063, w + 0.016, 0.334, 0.158, cream)
    return opening(x, w, y + 0.039, y + 2.356)
  })
}

// The warmer stack-bond panels are confined to the doorway and the
// short ground floor panels between lights on the end houses.
export function stack(k: Kit, x: number, w: number) {
  const h = 2.401
  panel(k, x, 1.161, 0.009, w, h, '#c8a074', 0.976, 0.875)
  const joint = '#98764f'
  const n = Math.round(w / 0.219)
  for (let i = 1; i < n; i++) panel(k, x + (i / n - 0.5) * w, 1.161, 0.013, 0.012, h, joint)
  for (let i = 1; i < 31; i++) panel(k, x, i * 0.076, 0.017, w, 0.011, joint)
}

function door(k: Kit, o: Hole, label: number, hood: number, span: number) {
  const { x, w, low, top, deep } = o
  const y = (top + low) / 2
  const h = top - low
  panel(k, x, y, -deep, w, h, metal)
  const side = x < hood ? 1 : -1
  const leaf = x - side * 0.117
  panel(k, leaf, y, 0.018 - deep, w - 0.371, h - 0.135, 'metal:#36434c', 0.94, 0.711)
  panel(k, x + side * (w / 2 - 0.181), y, 0.021 - deep, 0.219, h - 0.134, 'glass:#607079', 0.89, 0.529)
  k.box(leaf, low + 0.838, 0.048 - deep, 0.29, 0.072, 0.047, 'metal:#b8b5a3')
  panel(k, leaf, low + 0.838, 0.077 - deep, 0.24, 0.03, '#3f4141')
  k.box(leaf + side * 0.292, low + 0.944, 0.061 - deep, 0.113, 0.043, 0.089, 'metal:#bfc1b5')
  k.sign(leaf, low + 1.802, 0.031 - deep, 0.163, 0.111, String(label), 'transparent', '#d6d5cb')
  k.box(x, low - 0.029, -0.034, w + 0.073, 0.122, 0.329, cream)
  const lantern = label === 23 || label === 8 ? x - w / 2 - 0.279 : x - side * (w / 2 + 0.178)
  k.cyl(lantern, 1.913, 0.073, 0.076, 0.078, 0.267, metal, 8)
  k.cyl(lantern, 1.917, 0.077, 0.082, 0.082, 0.184, 'light:#fff0d7', 8)
  k.box(hood, 2.507, 0.527, span, 0.23, 1.107, blue)
  k.box(hood, 2.643, 0.55, span + 0.034, 0.052, 1.156, 'metal:#64696a')
  for (const s of [-1, 1]) k.box(hood + s * span * 0.425, 2.382, 0.319, 0.072, 0.115, 0.642, metal)
}

function principal(k: Kit, w: number, brick: Coat, i: number, label: number, corner: boolean) {
  const reverse = [0, 1, 2, 5, 6].includes(i)
  const wide = reverse ? w * 0.323 : w * 0.692
  const narrow = reverse ? w * 0.762 : w * 0.243
  const holes = [...windows(k, wide, 1.277), ...windows(k, narrow, 0.557)]
  const low = 0.131
  if (corner) {
    holes.push(opening(wide, 1.277, low, 2.357), opening(narrow, 0.557, low, 2.357))
    const width = Math.abs(wide - narrow) - 0.926
    stack(k, (wide + narrow) / 2 + (reverse ? 0.179 : -0.179), width)
  } else {
    const x = reverse ? w * 0.314 : w * 0.686
    const o = opening(x, 1.148, low, 2.357, 'door')
    const light = reverse ? w * 0.771 : w * 0.228
    holes.push(o, opening(light, 0.583, 0.728, 2.357))
    door(k, o, label, w / 2, w * 0.743)
  }
  wall(k, w, top, brick, holes, i === 4 ? 3 : i * 11)
}

export function cornerEnd(k: Kit, w: number, brick: Coat, label: number, left: boolean) {
  const x = (u: number) => w * (left ? 1 - u : u)
  const l = x(0.226),
    r = x(0.82)
  const doorBay = opening(x(0.547), 1.164, 0.14, 2.362, 'door')
  const holes = [
    ...windows(k, l, 1.286),
    ...windows(k, r, 1.271),
    ...windows(k, x(0.538), 0.481, true),
    opening(l, 1.286, 0.953, 2.342),
    doorBay,
    opening(r, 1.264, 0.848, 2.352),
  ]
  const width = Math.abs(r - doorBay.x) - 1.224
  stack(k, (r + doorBay.x) / 2 + (left ? 0.025 : -0.025), width)
  wall(k, w, top, brick, holes, label === 23 ? 0 : label + 1)
  door(k, doorBay, label, x(0.69), w * 0.392)
  pipe(k, x(0.069), top)
  for (const y of [5.201, 7.97]) {
    k.box(x(0.578), y, 0.027, 0.137, 0.139, 0.078, cream)
    for (const j of [-1, 0, 1]) panel(k, x(0.578), y + 0.025 * j, 0.069, 0.091, 0.012, '#6e6659')
  }
}

// The open terrace is above the roller doors. Each lower link sits
// behind the front of the narrow part of the house, leaving its drive.
function garage(k: Kit, { ring, depth }: (typeof links)[number], seed: number) {
  const [a, b, c, d] = ring
  const high = 5.93
  flatRoof(k, ring, high - 0.013, 'flags:#b1a99c')
  edge(k, a, b, (w) => {
    const bays = w > 6 ? 2 : 1
    const lights: Hole[] = []
    const doors: Hole[] = []
    for (let i = 0; i < bays; i++) {
      const x = ((i + 0.5) * w) / bays
      const wide = (w / bays) * 0.68
      doors.push(opening(x, Math.min(wide, 2.731), 0.134, 2.451, 'door'))
      lights.push(opening(x - 0.799, 0.635, 2.951, 5.234), opening(x + 0.643, 0.957, 2.951, 5.234))
    }
    wall(k, w, high, stock, [...doors, ...lights], seed)
    doors.forEach((o) => store(k, o, true))
    k.at(w / 2, high, -0.132, 0, () => rail(k, w - 0.145, 0, metal))
    if (bays === 2) k.at(w / 2, high, -depth / 2, Math.PI / 2, () => rail(k, depth - 0.296, 0, metal))
  })
  edge(k, c, d, (w) => {
    const holes = [opening(w * 0.331, 1.323, 0.188, 2.44), opening(w * 0.593, 1.566, 3.21, 5.211)]
    wall(k, w, high, stock, holes, seed + 4)
    k.at(w / 2, high, -0.132, 0, () => rail(k, w - 0.145, 0, metal))
  })
  for (const [p, q] of [
    [b, c],
    [d, a],
  ])
    edge(k, p, q, (w) => wall(k, w, high, stock, [], seed))
}

export function avocetVilla(k: Kit, { points: p, id }: Feature, i: number) {
  const label = [15, 17, 19, 21, 23, 9, 14, 12, 10, 8][i]
  const flank = i % 5 === 0 ? 2 : i % 5 === 4 ? 0 : undefined
  const brick = i % 5 === 1 || i % 5 === 3 ? stock : mushroom
  flatRoof(k, p, top - 0.034, 'metal:#77736f')
  for (const [j, a] of p.entries())
    edge(k, a, p[(j + 1) % 4], (w) => {
      if (j === 3) principal(k, w, brick, i, label, flank !== undefined)
      else if (j === flank) cornerEnd(k, w, brick, label, j === 2)
      else if (j === 1) {
        const holes = [0, 1, 2].map((f) => opening(w * 0.488, 1.789, f * 2.756 + 0.422, f * 2.756 + 2.351))
        wall(k, w, top, brick, holes, 10 + i)
      } else {
        const terrace = (j === 0 && i % 5 !== 4) || (j === 2 && i % 5 === 4)
        const holes = terrace ? [opening(w * (j === 0 ? 0.662 : 0.336), 1.428, 6.036, 8.086)] : []
        wall(k, w, top, brick, holes, i * 5)
        if (j === 0) pipe(k, 0.412, top)
      }
    })
  const lower = links.find((link) => link.id === id)
  if (lower) garage(k, lower, i * 3)
}
