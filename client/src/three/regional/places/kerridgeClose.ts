import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { length, yawOf } from '../../streetPlan'
import { closeBoards } from '../closeBoards'
import { parkedCar, streetParking } from '../parking'
import type { Place } from '../placePainters'
import { along, boardFence, lampColumn, pave } from '../placeParts'
import {
  beds,
  boards,
  cars,
  gardens,
  lamp,
  parties,
  paving,
  slabs,
  store,
  yards,
  type Yard,
} from './plans/kerridgeClose'

// Seen in the undated photographs of one house offered at
// https://www.carterjonas.co.uk/house/for-sale/cambridge/cah260229 (online on
// 25 December 2026): the dark brown pales, the slatted bin stores with felt lids beside
// each gate, trellis on the fences between two yards, slabs behind them, buff and pink
// block paving with bays, and a large cherry tree beside a parked car.
// The Environment Agency 1 m height survey of 11 December 2019 has the shrubs at the
// foot of the west block, three cars on the east side, the low bed along the lane, the
// small trees before the terrace and the fence at the north end.
// Estimated: which side of a door has the gate, the yards of 21 to 40, the gardens
// behind 33 to 40, the shape of the beds, all plants but the cherry, and the lamp.
const timber = ['#5f4536', '#543b2f', '#694d3d', '#4b352a'],
  rail = '#3b2a22',
  felt = '#7d7a74'
const blocks = 'herringbone:#e6d6c4',
  course = 'pavers:#9c8375',
  slab = 'flags:#c3bcae',
  soil = 'soil:#5b4a3c'
const leaf = ['#5c7a40', '#6d8747', '#4c6a3c', '#7d8f4c']

/** Upright pales with gaps between them, on two rails and square posts. */
function pales(k: Kit, line: Vec2[], high: number, trellis = 0) {
  along(k, line, 1.6, (size, i, last) => {
    const top = high + trellis
    for (const x of last ? [-size / 2, size / 2] : [-size / 2])
      k.box(x, top / 2, 0, 0.075, top + 0.12, 0.075, rail)
    for (const y of [0.28, high - 0.22]) k.box(0, y, 0, size, 0.07, 0.035, rail)
    const n = Math.max(1, Math.round(size / 0.135))
    for (let j = 0; j < n; j++)
      k.box(
        ((j + 0.5) / n - 0.5) * size,
        high / 2 + 0.04,
        0.028,
        0.092,
        high - 0.08,
        0.018,
        timber[(i * 3 + j * 5 + (j >> 1)) % 4]
      )
    if (!trellis) return
    for (const y of [high + 0.05, high + trellis / 2, top - 0.02]) k.box(0, y, 0, size, 0.03, 0.022, rail)
    const m = Math.round(size / 0.26)
    for (let j = 1; j < m; j++)
      k.box((j / m - 0.5) * size, high + trellis / 2, 0.012, 0.022, trellis, 0.018, rail)
  })
}
/** Slatted box for two bins, under a lid of felt that falls to the street. */
function binStore(k: Kit, { store: [a, b, c] }: Yard, n: number) {
  const w = length(a, b),
    d = length(b, c),
    high = store.high - 0.06
  const [x, z] = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]
  // Local +Z looks at the street.
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yawOf(a, b), () => {
      k.box(0, high / 2, 0, w - 0.09, high, d - 0.09, '#231a16')
      for (const s of [-1, 1]) {
        const m = Math.round(w / 0.125)
        for (let j = 0; j < m; j++)
          k.box(
            ((j + 0.5) / m - 0.5) * w,
            high / 2,
            s * (d / 2 - 0.02),
            0.095,
            high - 0.06,
            0.022,
            timber[(n + j * 3 + (j >> 1)) % 4]
          )
        for (let j = 0; j < 5; j++)
          k.box(
            s * (w / 2 - 0.02),
            high / 2,
            ((j + 0.5) / 5 - 0.5) * d,
            0.022,
            high - 0.06,
            0.13,
            timber[(n + j) % 4]
          )
      }
      // Hinges and a bolt on the doors towards the yard
      for (const s of [-1, 1])
        for (const y of [0.25, high - 0.2])
          k.box(s * (w / 4), y, -d / 2 - 0.004, w / 2 - 0.12, 0.05, 0.02, rail)
      k.box(0.08, high * 0.55, -d / 2 - 0.02, 0.16, 0.03, 0.02, '#8f9294')
      k.box(0, high + 0.035, 0.01, w + 0.08, 0.05, d + 0.12, felt, 0, 0.05)
      k.box(0, high - 0.005, d / 2 + 0.03, w + 0.06, 0.07, 0.03, rail)
    })
  )
}
/** The gate, open against the fence. */
function gate(k: Kit, [a, b]: Yard['gate']) {
  const w = length(a, b)
  rigid(k, k.ground(...a), () =>
    k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
      const n = Math.round(w / 0.13)
      for (let j = 0; j < n; j++)
        k.box(((j + 0.5) / n - 0.5) * w, 0.6, 0.02, 0.09, 1.04, 0.018, timber[(j * 3) % 4])
      for (const y of [0.26, 0.92]) k.box(0, y, 0, w, 0.07, 0.03, rail)
      k.box(0, 0.59, -0.002, Math.hypot(w, 0.66) - 0.08, 0.07, 0.028, rail, 0, 0, Math.atan2(0.66, w))
    })
  )
}
/** Bricks on edge round a bed or along the paving. */
const kerb = (k: Kit, ring: Vec2[], closed = true) =>
  along(k, closed ? [...ring, ring[0]] : ring, 2, (size) => k.box(0, 0.02, 0, size + 0.04, 0.12, 0.1, course))
/** Shrubs at even steps over a four-sided bed. */
function planting(k: Kit, [a, b, c, d]: Vec2[], [n, m]: Vec2, wide: number, high: number, seed: number) {
  const mix = (p: Vec2, q: Vec2, t: number): Vec2 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const s = (i + 0.5 + (j % 2 ? 0.12 : -0.08)) / n,
        t = (j + 0.5) / m
      const [x, z] = mix(mix(a, b, s), mix(d, c, s), t)
      const size = 1 + (((i * 7 + j * 3 + seed) % 5) - 2) * 0.09
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.04, z], wide * size, high * size, foliage(leaf[(i + j * 2 + seed) % 4]), {
          seed: seed + i * 1.7 + j,
          cards: Math.round(70 * Math.max(1, wide * high * 0.7)),
          size: 0.32 * Math.max(1, Math.sqrt(high)),
        })
      )
    }
}

export default {
  ribbon(k, f, index, { point, half, d }) {
    streetParking(k, f.id, index)
    const lane = f.id === 'w3987059'
    const y = lane ? -0.009 : -0.0165 - index * 0.0004,
      finish = lane ? blocks : slab
    const n = Math.max(1, Math.ceil(d / 6))
    for (let i = 0; i < n; i++) {
      const [t, u] = [i / n, (i + 1) / n]
      const a = point(t, -half, y),
        b = point(u, half, y)
      k.tri(a, point(t, half, y), b, finish)
      k.tri(a, b, point(u, -half, y), finish)
    }
  },
  *paint(k) {
    for (const ring of paving) pave(k, ring, -0.013, blocks)
    for (const ring of slabs) pave(k, ring, -0.013, slab)
    for (const { floor } of yards) pave(k, floor, -0.006, slab)
    yield
    // Lines of dark bricks between the bays
    for (const [a, b] of [
      [
        [1630, 202.9],
        [1626.6, 202.5],
      ],
      [
        [1629.7, 206.2],
        [1626.3, 205.9],
      ],
      [
        [1629.4, 208.7],
        [1626, 208.4],
      ],
      [
        [1628.9, 216.3],
        [1625.4, 216],
      ],
      [
        [1628.6, 219.6],
        [1625.1, 219.2],
      ],
      [
        [1615.4, 196.9],
        [1620, 197.4],
      ],
      [
        [1615.1, 200.1],
        [1619.7, 200.6],
      ],
    ] as [Vec2, Vec2][])
      along(k, [a, b], 2, (size) => k.box(0, -0.048, 0, size + 0.02, 0.1, 0.11, course))
    yield
    for (const [i, yard] of yards.entries()) {
      binStore(k, yard, i * 3)
      gate(k, yard.gate)
      if (yard.rest) pales(k, yard.rest, 1.12)
      if (i % 4 === 3) yield
    }
    for (const [i, [, a, b]] of parties.entries()) {
      // Every third fence has lost its trellis.
      pales(k, [a, b], 1.2, i % 3 === 1 ? 0 : 0.5)
      if (i % 4 === 3) yield
    }
    yield
    for (const ring of Object.values(beds)) {
      pave(k, ring, 0.012, soil)
      kerb(k, ring)
    }
    planting(k, beds.laurel, [3, 2], 1.75, 2.1, 1)
    yield
    planting(k, beds.north, [3, 2], 1.15, 1.15, 4)
    planting(k, beds.lane, [11, 1], 1.15, 0.75, 2)
    yield
    planting(k, beds.cherry, [4, 1], 0.75, 0.5, 3)
    planting(
      k,
      [
        [1599.8, 221.1],
        [1620, 223],
        [1619.8, 224.1],
        [1599.8, 222.6],
      ],
      [12, 1],
      1.1,
      0.7,
      5
    )
    yield
    closeBoards(k, boards, 1.8, ['#7d6a55', '#8a7660', '#736250'])
    for (const line of gardens) boardFence(k, line, 1.65, '#8b7760')
    yield
    for (const car of cars) {
      parkedCar(k, car)
      yield
    }
    lampColumn(k, ...lamp, 0.1, 5, 'metal:#5d6466')
  },
} satisfies Place
