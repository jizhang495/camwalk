import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { kerb } from '../graftonFittingsParts'
import type { Place } from '../placePainters'
import { along, lampColumn, pave } from '../placeParts'
import { at, yaw } from '../timberWorksPlan'
import { masonry, noWaiting, palings, rails } from '../yardParts'
import { offset } from '../yardPlan'
import {
  bank,
  beds,
  benches,
  bin,
  board,
  bollards,
  courts,
  dish,
  eastStreet,
  gardenFences,
  goals,
  green,
  hoops,
  kneeRails,
  littleSlide,
  logs,
  mound,
  nurseryFences,
  parkLamps,
  planters,
  play,
  railStreet,
  railWalk,
  rampWall,
  rods,
  saplings,
  southStreet,
  spinner,
  swings,
  tables,
  terraceDeep,
  terraces,
  tower,
} from './plans/timberWorks'

// The park before the flats of Timber Works: play areas with a timber tower, swings and
// a mound, seats, staked trees, the courts with their planters, beds and terraces along the
// walls, and the knee rail to the street. From photographs with offers of flats listed from
// April 2024 to October 2025. Places are estimates to 2 to 4 m, sizes are estimates.
const log = 'wood:#8f8069',
  logDark = 'wood:#776a56',
  steel = 'metal:#b9bec0',
  iron = '#24282b',
  white = 'matte:#e4e4de',
  soil = 'aggregate:#5f4f41'
const finishes = {
  green: 'aggregate:#93c3a4',
  sand: 'aggregate:#d6c7a2',
  grey: 'aggregate:#b9c0bd',
  dark: 'aggregate:#587a68',
}
const onMap = (line: Vec2[]): Vec2[] => line.map(([u, v]) => at(u, v))

/** One piece of furniture, level on the ground, with +X to the north and +Z towards the street. */
function piece(k: Kit, u: number, v: number, turn: number, paint: () => void) {
  const [x, z] = at(u, v)
  rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw + turn, paint))
}

function bench(k: Kit) {
  for (const x of [-0.75, 0.75]) {
    k.box(x, 0.21, 0, 0.09, 0.44, 0.42, white)
    k.box(x, 0.62, -0.23, 0.08, 0.5, 0.06, white, -0.18)
  }
  for (let i = 0; i < 4; i++) k.box(0, 0.45, 0.17 - i * 0.115, 1.85, 0.045, 0.095, white)
  for (let i = 0; i < 3; i++) k.box(0, 0.6 + i * 0.12, -0.215 - i * 0.022, 1.85, 0.095, 0.04, white, -0.18)
}
function table(k: Kit) {
  for (let i = 0; i < 6; i++) k.box(0, 0.74, (i - 2.5) * 0.125, 1.85, 0.045, 0.115, white)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 2; i++) k.box(0, 0.44, s * (0.64 + i * 0.135), 1.85, 0.045, 0.125, white)
    k.box(s * 0.65, 0.36, 0, 0.09, 0.72, 0.5, white)
    k.box(s * 0.65, 0.1, 0, 0.09, 0.09, 1.5, white)
    for (const t of [-1, 1]) k.box(s * 0.65, 0.22, t * 0.7, 0.08, 0.42, 0.2, white)
  }
}
/** A peeled trunk on the ground with its cut ends. */
function trunk(k: Kit) {
  k.cyl(0, 0.27, 0, 0.27, 0.3, 1.55, 'wood:#77705f', 12, 0, 0, Math.PI / 2)
  for (const s of [-1, 1]) k.cyl(s * 0.78, 0.27, 0, 0.23, 0.23, 0.02, 'wood:#a5977b', 12, 0, 0, Math.PI / 2)
}

const pole = (k: Kit, a: [number, number, number], b: [number, number, number], r = 0.085, paint = log) =>
  k.rod(...a, ...b, r, paint, 8)

function swing(k: Kit, long: number, basket: boolean) {
  const top = 2.55
  for (const s of [-1, 1])
    for (const t of [-1, 1])
      pole(
        k,
        [(s * long) / 2 + s * 0.12 * t, -0.1, t * 1.08],
        [(s * long) / 2 - s * 0.1, top + 0.22, -t * 0.12],
        0.095,
        t < 0 ? log : logDark
      )
  pole(k, [-long / 2 - 0.35, top, 0], [long / 2 + 0.35, top + 0.06, 0], 0.1)
  if (basket) {
    const r = 0.52,
      n = 14,
      y = 0.52
    const p = (i: number): [number, number, number] => [
      r * Math.cos((i / n) * 2 * Math.PI),
      y,
      r * Math.sin((i / n) * 2 * Math.PI),
    ]
    for (let i = 0; i < n; i++) k.rod(...p(i), ...p(i + 1), 0.05, '#2b3f63', 6)
    for (let i = -3; i <= 3; i++) {
      const w = Math.sqrt(r * r - (i * 0.14) ** 2)
      k.rod(i * 0.14, y - 0.03, -w, i * 0.14, y - 0.03, w, 0.01, '#3a4f74', 4)
      k.rod(-w, y - 0.03, i * 0.14, w, y - 0.03, i * 0.14, 0.01, '#3a4f74', 4)
    }
    for (const s of [-1, 1])
      for (const t of [-1, 1]) k.rod(s * 0.36, y, t * 0.38, s * 0.5, top, 0, 0.012, '#6d7376', 4)
  } else
    for (const s of [-1, 1]) {
      const x = s * long * 0.22
      k.box(x, 0.5, 0, 0.46, 0.05, 0.2, '#24282b')
      for (const t of [-1, 1]) k.rod(x + t * 0.21, 0.5, 0, x + t * 0.21, top, 0, 0.011, '#8b9194', 4)
    }
}

/** Leaning logs round a boarded cabin under a pitched roof, with steps on one side. */
function cabin(k: Kit) {
  const deckHigh = 1.35
  for (const [x, z, X, Z, high] of [
    [-1.05, -1.05, -0.85, -0.8, 3.3],
    [1.05, -1, 0.8, -0.85, 3.5],
    [-1, 1.05, -0.8, 0.85, 3.6],
    [1.05, 1.05, 0.85, 0.8, 3.2],
  ])
    pole(k, [x, -0.1, z], [X, high, Z], 0.095)
  for (const z of [-0.95, 0.95]) pole(k, [-1.05, deckHigh - 0.1, z], [1.05, deckHigh - 0.1, z], 0.07, logDark)
  for (let i = 0; i < 9; i++) k.box(0, deckHigh, (i - 4) * 0.215, 1.9, 0.05, 0.195, i % 2 ? log : logDark)
  // Boards of uneven height on three sides.
  for (let i = 0; i < 8; i++) {
    const p = (i - 3.5) * 0.225,
      high = 0.75 + ((i * 5) % 4) * 0.09
    k.box(p, deckHigh + high / 2, -0.96, 0.205, high, 0.03, i % 3 ? log : logDark)
    k.box(p, deckHigh + high / 2, 0.96, 0.205, high, 0.03, i % 3 ? logDark : log)
    k.box(-0.96, deckHigh + high / 2, p, 0.03, high, 0.205, i % 2 ? log : logDark)
  }
  // Roof with gables to both ends.
  for (const s of [-1, 1])
    for (let i = 0; i < 6; i++) {
      const t = (i + 0.5) / 6
      k.box(0, 3.45 - t * 0.85, s * t * 1.15, 2.3, 0.035, 0.27, i % 2 ? log : logDark, s * 0.636)
    }
  // Steps and a rail up to the opening.
  for (let i = 0; i < 5; i++) k.box(3.35 - i * 0.48, 0.2 + i * 0.27, 0, 0.34, 0.06, 0.95, i % 2 ? log : logDark)
  for (const s of [-1, 1]) {
    pole(k, [3.6, -0.05, s * 0.5], [1, deckHigh, s * 0.5], 0.06, logDark)
    pole(k, [3.5, -0.1, s * 0.52], [3.4, 1.05, s * 0.52], 0.06)
    pole(k, [3.4, 1, s * 0.52], [1, 2.25, s * 0.52], 0.05)
  }
  // Net on the other side.
  for (let i = -3; i <= 3; i++) k.rod(-1.35, 0, i * 0.27, -1, deckHigh, i * 0.27, 0.012, '#9b8a5f', 4)
  for (let i = 1; i < 5; i++)
    k.rod(-1.35 + i * 0.07, i * 0.27, -0.85, -1.35 + i * 0.07, i * 0.27, 0.85, 0.012, '#9b8a5f', 4)
}

function hill(k: Kit) {
  const { radius, high } = mound,
    rings = 5,
    sides = 18
  const p = (i: number, j: number): [number, number, number] => {
    const t = i / rings,
      a = (j / sides) * 2 * Math.PI
    return [
      radius * t * Math.cos(a),
      high * (0.5 + 0.5 * Math.cos(Math.PI * t)) - 0.05,
      radius * t * Math.sin(a),
    ]
  }
  const paint = 'grass:#86ab5e'
  for (let i = 0; i < rings; i++)
    for (let j = 0; j < sides; j++) {
      const [a, b, c, d] = [p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1)]
      const map = ([x, , z]: number[]): Vec2 => [x / 4, z / 4]
      k.tri(a, c, b, paint, [map(a), map(c), map(b)])
      if (i) k.tri(a, d, c, paint, [map(a), map(d), map(c)])
    }
}
/** Steel chute that falls along -Z from the top of the mound. */
function chute(k: Kit, long: number, high: number) {
  const tilt = Math.atan2(high, long),
    run = Math.hypot(high, long)
  k.box(0, high / 2 + 0.12, -long / 2, 0.52, 0.03, run, steel, tilt * -1)
  for (const s of [-1, 1]) k.box(s * 0.27, high / 2 + 0.22, -long / 2, 0.035, 0.24, run, steel, tilt * -1)
  k.box(0, 0.13, -long - 0.35, 0.52, 0.03, 0.75, steel)
  for (const s of [-1, 1]) k.box(s * 0.27, 0.22, -long - 0.35, 0.035, 0.22, 0.75, steel)
  for (const z of [-long * 0.55, -long - 0.5]) k.box(0, 0.1, z, 0.08, 0.3, 0.08, steel)
}

function hoop(k: Kit) {
  const r = 0.33,
    y = 0.48
  for (const s of [-1, 1]) k.rod(0, -0.05, s * r, 0, y, s * r, 0.026, steel, 6)
  for (let i = 0; i < 6; i++) {
    const [a, b] = [i, i + 1].map((n) => (n / 6) * Math.PI)
    k.rod(0, y + r * Math.sin(a), r * Math.cos(a), 0, y + r * Math.sin(b), r * Math.cos(b), 0.026, steel, 6)
  }
}
function goal(k: Kit) {
  for (const s of [-1, 1]) {
    k.rod(s * 1.2, -0.05, 0, s * 1.2, 1.25, 0, 0.035, white, 6)
    k.rod(s * 1.2, 1.25, 0, s * 1.2, 0.03, -0.85, 0.02, white, 6)
  }
  k.rod(-1.2, 1.25, 0, 1.2, 1.25, 0, 0.035, white, 6)
  k.rod(-1.2, 0.03, -0.85, 1.2, 0.03, -0.85, 0.02, white, 6)
  for (let i = 1; i < 12; i++) k.rod(-1.2 + i * 0.2, 1.24, 0, -1.2 + i * 0.2, 0.03, -0.85, 0.005, '#d5d8d6', 3)
  for (let i = 1; i < 7; i++)
    k.rod(-1.2, 1.25 - i * 0.175, -i * 0.121, 1.2, 1.25 - i * 0.175, -i * 0.121, 0.005, '#d5d8d6', 3)
}

/** Squared timber on short posts. */
function* kneeRail(k: Kit) {
  for (const { line, spans, r } of kneeRails)
    for (const [a, b] of spans) {
      const n = Math.round((b - a) / 1.8)
      const p = (i: number) => offset(line, a + ((b - a) * i) / n, r)
      for (let i = 0; i <= n; i++) {
        const [x, z] = p(i)
        if (i < n)
          along(k, [[x, z], p(i + 1)], 9, (size) => k.box(0, 0.44, 0, size + 0.01, 0.09, 0.09, 'wood:#a89a7d'))
        terrain(k, () => k.box(x, 0.15, z, 0.11, 0.58, 0.11, 'wood:#a08a68', 0, i))
        if (i % 12 === 11) yield
      }
    }
}

const greens = ['#6d8450', '#83915a', '#5f7c48', '#9a9a5e', '#7a5a48', '#6b8a55']
/** Dark soil with low plants, which give way to a walker. */
function planting(k: Kit, u0: number, u1: number, v0: number, v1: number, seed: number) {
  const n = Math.max(1, Math.round(((u1 - u0) * (v1 - v0)) / 1.1))
  for (let i = 0; i < n; i++) {
    const u = u0 + 0.35 + ((i * 0.618 + seed * 0.37) % 1) * Math.max(0, u1 - u0 - 0.7),
      v = v0 + 0.35 + ((i * 0.755 + seed * 0.21) % 1) * Math.max(0, v1 - v0 - 0.7)
    const [x, z] = at(u, v),
      size = 0.45 + ((i * 7 + seed) % 5) * 0.09
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, -0.03, z], 1.25 * size, size, foliage(greens[(i * 5 + seed) % greens.length]), {
        seed: (i * 1.7 + seed) % 6,
        sides: 5,
        cards: 16,
      })
    )
  }
}

export default {
  ribbon() {},
  *paint(k) {
    for (const ring of courts) pave(k, onMap(ring), -0.013, 'flags:#d3cdbf')
    yield
    // The ground between the street and the walk along the fence of the railway, which run apart to the north.
    const walk = (s: number) => offset(railWalk, s, 0.77),
      street = (s: number) => offset(railStreet, s, -2.93)
    const paving = 'pavement:#dbd6cb'
    pave(k, [walk(9), street(4), street(187.4), walk(194.2), walk(81.07)], -0.024, paving)
    pave(k, [[1828.4, 200.6], [1831.4, 202.1], [1828.2, 202]], -0.024, paving) // prettier-ignore
    kerb(k, [street(4), street(187.4)], 0.015)
    yield
    pave(k, onMap(green), -0.004, 'grass:#86ab5e')
    pave(k, bank.map(([s, r]) => offset(eastStreet, s, r)), -0.012, 'grass:#78a556') // prettier-ignore
    // The way from one play area to the other.
    pave(k, onMap([[14.5, 54.6], [21.4, 54.6], [20.6, 56.4], [14, 56.4]]), -0.038, 'asphalt:#aaa69d') // prettier-ignore
    // Bands of the play areas, each a little over the one below.
    for (const [finish, ring] of play)
      pave(k, onMap(ring), finish === 'green' ? -0.034 : -0.022, finishes[finish])
    yield
    noWaiting(k, eastStreet, [8, 186], -2.92)
    noWaiting(k, southStreet, [8, 70], 2.92)
    yield
    yield* kneeRail(k)
    yield
    for (const { at: [u, v, turn], long, basket } of swings) piece(k, u, v, turn, () => swing(k, long, basket)) // prettier-ignore
    piece(k, ...tower, () => cabin(k))
    yield
    // A shallow bowl on a stem that turns.
    piece(k, ...dish, 0, () => {
      k.cyl(0, 0.62, 0, 1, 0.45, 0.34, '#2f5c4e', 20)
      k.cyl(0, 0.8, 0, 1.03, 1.03, 0.05, '#3f7564', 20)
      k.cyl(0, 0.22, 0, 0.12, 0.17, 0.5, steel, 10)
    })
    piece(k, ...spinner, 0, () => {
      k.cyl(0, 0.12, 0, 0.42, 0.45, 0.1, '#2f5c4e', 16)
      k.cyl(0, 0.6, 0, 0.03, 0.03, 1, steel, 8)
      k.cyl(0, 1.08, 0, 0.2, 0.2, 0.04, '#2f5c4e', 12)
    })
    piece(k, littleSlide[0], littleSlide[1], littleSlide[2] - Math.PI / 2, () => {
      k.at(0, 0, 0.8, 0, () => chute(k, 1.5, 0.75))
      k.box(0, 0.45, 1, 0.55, 0.9, 0.35, '#dfe2e0')
      for (const s of [-1, 1]) k.box(s * 0.28, 0.8, 1, 0.05, 0.75, 0.4, '#3d6fa0')
    })
    piece(k, ...mound.at, 0, () => hill(k))
    piece(k, mound.at[0] - 0.6, mound.at[1] - 1, 0, () => chute(k, 3.6, mound.high))
    yield
    for (let i = 0; i < hoops.count; i++) {
      const t = i / (hoops.count - 1)
      piece(
        k,
        hoops.from[0] + (hoops.to[0] - hoops.from[0]) * t,
        hoops.from[1] + (hoops.to[1] - hoops.from[1]) * t,
        0.1,
        () => hoop(k)
      )
    }
    piece(k, ...bin, 0, () => {
      k.box(0, 0.5, 0, 0.46, 1, 0.4, '#2d4f86')
      k.box(0, 1.03, 0, 0.5, 0.08, 0.44, '#20252a')
      k.box(0, 0.8, 0.205, 0.3, 0.12, 0.01, '#14181b')
    })
    for (const [i, [u, v]] of rods.entries())
      piece(k, u, v, 0.2 + i, () => {
        for (let j = 0; j < 11; j++) {
          const x = (j - 5) * 0.15,
            z = 0.14 * Math.sin(j * 1.7),
            high = 1.1 + ((j * 7) % 5) * 0.12
          k.rod(x, -0.05, z, x + 0.1 * Math.sin(j * 2.3), high, z + 0.05, 0.028, 'enamel:#a9d6b8', 6)
        }
      })
    for (const p of goals) piece(k, ...p, () => goal(k))
    yield
    for (const p of benches) piece(k, ...p, () => bench(k))
    for (const p of logs) piece(k, ...p, () => trunk(k))
    for (const p of tables) piece(k, ...p, () => table(k))
    for (const [u, v] of bollards)
      piece(k, u, v, 0, () => {
        k.cyl(0, 0.48, 0, 0.075, 0.08, 1, iron, 10)
        k.cyl(0, 0.9, 0, 0.079, 0.079, 0.05, '#e6e3d4', 10)
      })
    yield
    for (const [u, v] of saplings)
      piece(k, u, v, 0, () => {
        for (const s of [-1, 1]) k.cyl(s * 0.42, 0.5, 0, 0.04, 0.045, 1.25, 'wood:#97866a', 6)
        k.box(0, 1.02, 0.05, 0.94, 0.09, 0.04, 'wood:#97866a')
        k.cyl(0, -0.02, 0, 0.5, 0.5, 0.03, soil, 10)
      })
    for (const [i, [u, v]] of parkLamps.entries()) {
      const [x, z] = at(u, v)
      lampColumn(k, x, z, yaw + (i ? 0 : -Math.PI / 2), 6, 'metal:#9aa0a2')
    }
    yield
    for (const [i, ring] of planters.entries()) {
      const closed = onMap([...ring, ring[0]])
      for (const y of [0.1, 0.29, 0.48])
        along(k, closed, 9, (size) =>
          k.box(0, y, 0, size + 0.16, 0.185, 0.16, y === 0.29 ? 'wood:#7c654d' : 'wood:#8a7156')
        )
      pave(k, onMap(ring), 0.47, soil)
      const inside = (p: number, q: number) =>
        [0, 1].map((n) => {
          const [a, b, c, d] = ring.map((corner) => corner[n])
          return (a * (1 - p) + b * p) * (1 - q) + (d * (1 - p) + c * p) * q
        }) as Vec2
      const [x, z] = at(...inside(0.5, 0.5))
      for (let j = 0; j < 10; j++) {
        const [a, b] = at(...inside(j % 2 ? 0.72 : 0.28, 0.1 + j * 0.088))
        rigid(k, k.ground(x, z), () =>
          leafyShrub(k, [a, 0.42, b], 0.95, 0.5 + (j % 4) * 0.22, foliage(greens[(j + i) % 6]), {
            seed: j % 6,
            sides: 5,
            cards: 40,
          })
        )
      }
    }
    yield
    for (const [i, [u0, u1, wall, deep]] of beds.entries()) {
      pave(k, onMap([[u0, wall], [u1, wall], [u1, wall + deep], [u0, wall + deep]]), -0.012, soil) // prettier-ignore
      planting(k, u0, u1, wall + 0.05, wall + deep, i)
      if (i % 4 === 3) yield
    }
    for (const [u0, u1, wall] of terraces) {
      const out = wall + terraceDeep(wall)
      pave(k, onMap([[u0, wall], [u1, wall], [u1, out], [u0, out]]), -0.012, 'flags:#c9c4b8') // prettier-ignore
      along(
        k,
        onMap([
          [u0, wall],
          [u0, out],
          [u1, out],
          [u1, wall],
        ]),
        2,
        (size) => {
          // prettier-ignore
          for (const y of [0.12, 1.02]) k.box(0, y, 0, size, 0.04, 0.04, iron)
          const n = Math.round(size / 0.12)
          for (let j = 0; j <= n; j++) k.box((j / n - 0.5) * size, 0.55, 0, 0.014, 0.92, 0.014, iron)
        }
      )
      yield
    }
    for (const line of gardenFences) palings(k, onMap(line), 1.5, '#b39f7d')
    yield
    rails(k, onMap(rampWall), 1.1, masonry('gault:#7a6b5d'), 'stone:#a9a399', 0.45)
    for (const line of nurseryFences) palings(k, onMap(line), 1.8, '#8a6d50')
    yield
    piece(k, ...board, () => {
      for (const s of [-1, 1]) k.box(s * 0.5, 0.55, 0, 0.08, 1.25, 0.08, iron)
      k.box(0, 0.78, 0, 0.92, 0.62, 0.04, iron)
      const lines = ['180-274 EVEN', '276-370 EVEN', '372-436 EVEN']
      lines.forEach((text, i) =>
        k.sign(0, 0.97 - i * 0.19, 0.024, 0.86, 0.19, text, '#f1f1ec', '#15181a', 0, {
          font: 'Arial,sans-serif',
          weight: 600,
          height: 0.62,
        })
      )
    })
  },
} satisfies Place
