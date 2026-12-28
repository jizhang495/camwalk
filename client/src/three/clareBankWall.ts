import { rng } from '../art/pixel'
import type { Vec2 } from '../geo'
import { bankSpans, clareBank } from './clareBankPlan'
import { absolute, type Kit } from './kit'
import { leafCard } from './plants'
import { coat, face, type Coat } from './regional/homeFinish'

export { clareBank }

// Trinity Hall's west wall from Garret Hostel Bridge, 22 February 2008.
// https://www.geograph.org.uk/photo/712555
// Mixed reused bricks, drainage holes and the more recent vegetation clearance
// https://www.trinhall.cam.ac.uk/news/historic-toilet-remains-may-lurk-behind-iconic-cambridge-river-walls/
// Portland stone on the terrace. Colours and the extent of repairs are estimates.
// https://historicengland.org.uk/listing/the-list/list-entry/1000634
const buff = coat('gault:#c1b78f:#969171:1'),
  grey = coat('gault:#ada68e:#8b866b:1'),
  aged = coat('gault:#aa9e74:#8b8064:1'),
  rose = coat('brick:#ad936b:#958e6e:0.94'),
  red = coat('brick:#9c7149:#827853:1'),
  leached = coat('brick:#9d917a:#8c846c:0.95')

type Kind = ReturnType<typeof bankSpans>[number]['kind']
const half = 0.148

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
    panel(0, w, -0.26, 0.15, base, 0.12, 0.67)
    panel(0, w, 0.15, 0.6, base, 0.67, 0.98)
    if (opening && sign > 0) {
      // The two small lights face north and west. Their exact reveals and
      // present-day glazing behind the repair work are uncertain.
      const x = w / 2,
        y = 3.36
      panel(0, w, 0.6, y - 0.6, rose, 0.98, 1)
      panel(0, x - 0.32, y - 0.6, y + 0.6, rose, 1, 1)
      panel(x + 0.32, w, y - 0.6, y + 0.6, rose, 1, 1)
      panel(0, w, y + 0.6, top - 0.42, rose, 1, 0.82)
      panel(0, w, top - 0.42, top - 0.12, leached, 1, 0.82)
      k.box(x, y, 0.024, 0.64, 1.2, 0.058, '#383532')
      for (const side of [-1, 1]) {
        k.box(x + side * 0.31, y, 0.12, 0.074, 1.2, 0.15, '#886248')
        k.box(x, y + side * 0.59, 0.13, 0.86, 0.108, 0.21, '#cab18b')
      }
      k.box(x, y, 0.089, 0.045, 1.12, 0.06, '#926a49')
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
    // Follow the tapering outlines of the repairs in the bridge view.
    // Break two or three courses at a time, keeping the brick UVs continuous.
    const cap = top - 0.12
    for (let y = 0.6; y < cap; ) {
      const up = Math.min(cap, y + (rand(1) < 0.5 ? 0.15 : 0.225))
      let x = 0
      const run = (end: number, finish: Coat) => {
        const to = Math.min(w, Math.max(x, end))
        if (to > x) panel(x, to, y, up, finish, 0.98, up === cap ? 0.78 : 1)
        x = to
      }
      if (terrace) {
        run(2.05 + y * 0.6 + rand(0.62), y < 2.13 ? buff : grey)
        run(4.4 + rand(0.55), grey)
        run(6.4 + rand(0.9), y > 1.4 && y < 2.35 ? buff : aged)
        run(7.8 + rand(0.46), y < 1.2 ? buff : grey)
        run(9.5 + rand(0.69), y > 1.97 ? buff : aged)
        run(w, grey)
      } else {
        while (x < w) run(x + 0.82 + rand(2.1), rand(1) < y / 4 ? rose : aged)
      }
      y = up
    }
  }
  // Close the ends at the corners and leave narrow joints between coping stones.
  for (const x of [0, w]) k.box(x, top / 2 - 0.15, 0, 0.024, top + 0.06, 0.29, terrace ? '#998a6c' : '#9c6c53')
  const n = Math.ceil(w / 1.32)
  for (let i = 0; i < n; i++)
    k.box(((i + 0.5) * w) / n, top - 0.06, 0, w / n - 0.006, 0.12, 0.375, high ? '#a5907c' : 'portland:#e2ded1')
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
          k.box(2.6, 0.047, 0.153, 0.42, 0.21, 0.018, '#322f25')
          ivy(k, 10.3, 2.5, 0.68)
        }
        if (kind === 'garden') ivy(k, 1.3, 1.2, 0.93)
        if (kind === 'bank') {
          ivy(k, 10.7, 1.36, 2.06)
          ivy(k, 15.7, 0.83, 1.46)
        }
      })
    }
  })
}
