import { rng } from '../art/pixel'
import type { Vec2 } from '../geo'
import { bankSpans, clareBank } from './clareBankPlan'
import { absolute, type Kit } from './kit'
import { foliage, leafCard } from './plants'
import { coat, face, type Coat } from './regional/homeFinish'

export { clareBank }

// Trinity Hall's west wall from Garret Hostel Bridge, 22 February 2008.
// https://www.geograph.org.uk/photo/712555
// Mixed reused bricks, drainage holes and the more recent vegetation clearance
// https://www.trinhall.cam.ac.uk/news/historic-toilet-remains-may-lurk-behind-iconic-cambridge-river-walls/
// Portland stone on the terrace. Colours and the extent of repairs are estimates.
// https://historicengland.org.uk/listing/the-list/list-entry/1000634
// The pale terrace repairs and the dark bricks below persist from winter
// through midsummer. Keep the same stock bond across the river wall.
// https://www.geograph.org.uk/photo/7790512 (16 July 2023)
// https://www.geograph.org.uk/photo/7734769 (24 March 2024)
const buff = coat('gault:#dcd0a6:#b8b197:1'),
  grey = coat('gault:#aea99a:#969384:1'),
  dark = coat('gault:#8e8e7f:#a29d8a:1'),
  aged = coat('gault:#b2a881:#9d947e:1'),
  mended = coat('gault:#c6bf9e:#afac96:1'),
  salmon = coat('gault:#b49980:#a4907a:1'),
  rose = coat('brick:#ad936b:#958e6e:0.94'),
  red = coat('brick:#9c7149:#827853:1'),
  leached = coat('brick:#9d917a:#8c846c:0.95')

type Kind = ReturnType<typeof bankSpans>[number]['kind']
const half = 0.148

// The lighter patch rises past the drain and ends over several runs of
// darker brick. The boundary is broken up by surviving old bricks.
function terraceRepair(x: number, y: number, variation: number) {
  if (x > 11.8 || y > 1.88 + 0.045 * x) return variation < 0.24 ? aged : grey
  if (y < 0.54 + 0.105 * x) return x > 4.6 && variation < 0.72 ? dark : grey
  return variation < 0.16 ? grey : variation < 0.51 ? mended : buff
}

// Mostly worn stock between the plants on the longer southern stretch.
// A few patches retain their red colour.
function bankRepair(y: number, variation: number) {
  if (variation < 0.12) return mended
  if (variation < 0.31) return grey
  return variation < 0.49 && y > 1.18 ? salmon : aged
}

// Keep the bond in metres and the damp band at a fixed level above the Cam.
// The stretches of buff patching become shorter towards the Clare boundary.
function masonry(k: Kit, w: number, top: number, kind: Kind) {
  const terrace = kind === 'terrace' || kind === 'gate'
  const high = top === clareBank.high
  const opening = kind === 'windows' || kind === 'north-window'
  const rand = rng(Math.round(w * 100))
  for (const sign of [1, -1]) {
    const d = sign * half
    const panel = (x: number, end: number, y: number, up: number, brick: Coat, lo: number, hi: number) => {
      const [a, b] = sign === 1 ? [x, end] : [end, x]
      face(
        k,
        [
          [a, y, d],
          [b, y, d],
          [b, up, d],
          [a, up, d],
        ],
        brick,
        [
          [a, y],
          [b, y],
          [b, up],
          [a, up],
        ],
        [lo, lo, hi, hi]
      )
    }
    const base = high ? red : terrace ? grey : aged
    // The narrow wet edge follows the level of the river through the
    // changes in bond. Above it the masonry dries over several courses.
    panel(0, w, -0.26, 0.025, base, 0.1, 0.22)
    panel(0, w, 0.025, 0.15, base, 0.22, 0.63)
    panel(0, w, 0.15, 0.6, base, 0.63, 0.98)
    if (opening && sign > 0) {
      // The timber lights on the square return rise clear of the low
      // garden coping. Estimate the reveals from the March 2024 view.
      const x = w / 2,
        y = 3.91
      panel(0, w, 0.6, y - 0.87, rose, 0.98, 1)
      panel(0, x - 0.48, y - 0.87, y + 0.87, rose, 1, 1)
      panel(x + 0.48, w, y - 0.87, y + 0.87, rose, 1, 1)
      panel(0, w, y + 0.87, top - 0.42, rose, 1, 0.82)
      panel(0, w, top - 0.42, top - 0.12, leached, 1, 0.82)
      k.box(x, y, 0.024, 0.96, 1.74, 0.058, 'glass:#514536')
      for (const side of [-1, 1]) {
        k.box(x + side * 0.47, y, 0.12, 0.074, 1.74, 0.15, '#a07850')
        k.box(x, y + side * 0.86, 0.13, 1.18, 0.108, 0.21, 'portland:#e5d3b7')
      }
      k.box(x, y, 0.089, 0.062, 1.66, 0.06, '#ae8458')
      k.box(x, top - 0.44, 0.16, w, 0.06, 0.08, '#b38e70')
      continue
    }
    if (high) {
      panel(0, w, 0.6, 2.2, base, 0.57, 0.72)
      panel(0, w, 2.2, 4.8, base, 0.72, 1)
      // A grey, weathered band runs just below the coping into the return.
      panel(0, w, 4.8, top - 0.42, base, 0.9, 0.76)
      panel(0, w, top - 0.42, top - 0.12, leached, 1, 0.82)
      continue
    }
    if (sign < 0 || kind === 'gate') {
      panel(0, w, 0.6, top - 0.12, base, 0.98, 0.84)
      continue
    }
    // The stock bake has 26 courses per 2 m. Step the ragged edges at
    // mortar beds and retain continuous UVs even where the colour changes.
    const cap = top - 0.12
    for (let y = 0.6; y < cap; ) {
      const up = Math.min(cap, (Math.round(y * 13) + (rand() < 0.5 ? 2 : 3)) / 13)
      for (let x = 0; x < w; ) {
        const to = Math.min(w, x + (terrace ? 0.36 + rand(1.02) : 0.65 + rand(1.7)))
        const mix = rand()
        const finish = terrace ? terraceRepair((x + to) / 2, y + rand(0.61) - 0.22, mix) : bankRepair(y, mix)
        panel(x, to, y, up, finish, 0.86 + rand(0.21), up === cap ? 0.78 : 1)
        x = to
      }
      y = up
    }
  }
  // Close the ends at the corners and leave narrow joints between coping stones.
  for (const x of [0, w]) k.box(x, top / 2 - 0.15, 0, 0.024, top + 0.06, 0.29, terrace ? '#998a6c' : '#9c6c53')
  const n = Math.ceil(w / 1.32)
  const coping = ['portland:#e2ded1', 'portland:#d1cfc3', 'portland:#c7c5b7']
  for (let i = 0; i < n; i++) {
    const tint = high ? '#a5907c' : coping[Math.floor(rand(coping.length))]
    k.box(((i + 0.5) * w) / n, top - 0.06, 0, w / n - 0.006, 0.12, 0.375, tint)
  }
}

// Small tufts rooted in the joints, distinct from the garden growth
// over the parapet. Stay within the existing trailing ivy's projection.
function wallLeaves(k: Kit, x: number, y: number, width: number) {
  const rand = rng(Math.round(x * 100))
  const { tints, light = 1 } = foliage(y < 2 ? '#809943' : '#72893f')
  for (let i = 0; i < 16; i++) {
    const side = rand() - 0.5
    const rise = (0.61 - rand()) * width
    leafCard(
      k,
      (u, v) => [x + width * (0.14 * u + side * v), y + rise * v, half + 0.014 + 0.1 * v],
      tints[i % tints.length],
      [0.52 * light, 1.2 * light]
    )
  }
}

function ivy(k: Kit, x: number, drop: number, spread: number) {
  const rand = rng(Math.round(x * 100))
  for (let i = 0; i < 13; i++) {
    const offset = rand(2) - 1
    const length = drop * (1 - 0.65 * Math.abs(offset)) * (0.5 + rand(0.5))
    const start = x + offset * spread
    const z = 0.213 + rand(0.057)
    const dx = rand(0.24) - 0.12
    const y = clareBank.low + 0.035
    // A short shoot crosses the coping before the branch trails down.
    leafCard(k, (u, v) => [start + 0.19 * u, y - 0.04 * v, -0.06 + 0.36 * v], '#92a378')
    k.tri([start - 0.018, y, z], [start + dx, y - length, z], [start + 0.018, y, z], '#544532')
    for (let j = 0; j < length / 0.28; j++) {
      const t = (j * 0.28) / length
      const side = (i + j) % 2 ? 1 : -1
      leafCard(
        k,
        (u, v) => [start + dx * t + 0.14 * u + side * 0.14 * v, y - length * t - 0.36 * v, z + 0.04 * v],
        i % 2 ? '#99b680' : '#869766'
      )
    }
  }
}

export function clareBankWall(k: Kit, points: Vec2[]) {
  absolute(k, () => {
    for (const { a, b, kind, top } of bankSpans(points)) {
      const w = Math.hypot(b[0] - a[0], b[1] - a[1])
      k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
        masonry(k, w, top, kind)
        if (kind === 'windows') k.box(w / 2, top - 0.14, -w / 2, w - 0.16, 0.13, w - 0.16, '#675f55')
        if (kind === 'terrace') {
          // Two exposed lengths of pale footing north of the outlet.
          for (const x of [0.64, 1.8]) k.box(x, 0.043, 0.15, 1.147, 0.19, 0.054, 'portland:#aba28c')
          k.box(2.6, 0.047, 0.153, 0.42, 0.21, 0.018, '#322f25')
          wallLeaves(k, 8.24, 2.68, 0.46)
          wallLeaves(k, 12.08, 1.62, 0.65)
          ivy(k, 10.3, 2.5, 0.68)
        }
        if (kind === 'garden') ivy(k, 1.3, 1.2, 0.93)
        if (kind === 'bank') {
          wallLeaves(k, 1.32, 1.43, 0.84)
          wallLeaves(k, 3.18, 1.76, 0.76)
          wallLeaves(k, 6.94, 1.91, 0.92)
          wallLeaves(k, 13.6, 2.25, 0.63)
          wallLeaves(k, 17.93, 1.39, 0.86)
          ivy(k, 10.7, 1.36, 2.06)
          ivy(k, 15.7, 0.83, 1.46)
        }
      })
    }
  })
}
