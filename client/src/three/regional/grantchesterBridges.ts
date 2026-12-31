import type { Kit } from '../kit'
import { yawOf } from '../roadPlan'
import type { regionalDeck } from './bridgeDecks'
import { camLevel } from './upperCam'

type Point = [number, number, number]
type Deck = NonNullable<ReturnType<typeof regionalDeck>>

// FP11 from both banks. Andrew Abbott, 24 April 2010, and John Sutton,
// 14 July 2026. The three timber rails and four bays remain in place.
// https://www.geograph.org.uk/photo/1824176
// https://www.geograph.org.uk/photo/8362257
const planks = ['#998a71', '#9d9079', '#948472', '#a29178']
const railHeights = [0.31, 0.68, 1.072]

export function meadowsBridge(k: Kit, deck: Deck) {
  for (const { a, b, c, d, start, end } of deck) {
    const run = end - start
    const span = Math.hypot(b[0] - a[0], b[2] - a[2])
    const rise = (d[1] + c[1] - a[1] - b[1]) / 2
    const pitch = Math.atan2(rise, run)
    const yaw = yawOf([a[0], a[2]], [d[0], d[2]])
    k.at((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, yaw, () => {
      // Dark joints, with the grain running across the bridge. The board
      // tops follow the same short chords as the walking surface.
      k.box(run / 2, rise / 2 - 0.04, 0, run, 0.062, span, '#594b3b', 0, 0, pitch)
      const n = Math.round(run / 0.16)
      for (let j = 0; j < n; j++) {
        const x = (run * j) / n + 0.003
        const u = (run * (j + 1)) / n - 0.003
        const board = (s: number, t: number): Point => [s, (rise * s) / run, (t - 0.5) * span]
        const tint = 'weatheredOak:' + planks[j % planks.length]
        const l = start + x,
          r = start + u
        k.tri(board(x, 0), board(x, 1), board(u, 1), tint, [
          [l, 0],
          [l, span],
          [r, span],
        ])
        k.tri(board(x, 0), board(u, 1), board(u, 0), tint, [
          [l, 0],
          [r, span],
          [r, 0],
        ])
      }
      for (const side of [-1, 1]) {
        const z = (side * span) / 2
        const beam = (y: number, offset: number, h: number, width: number, tint: string) =>
          k.box(run / 2, rise / 2 + y, z + side * offset, Math.hypot(run, rise), h, width, tint, 0, 0, pitch)
        beam(-0.155, -0.074, 0.192, 0.148, '#6e5d49')
        beam(0.026, -0.075, 0.061, 0.048, '#9f9277')
        for (const h of railHeights) {
          beam(h, 0.08, 0.103, 0.05, '#837760')
          beam(h + 0.051, 0.08, 0.008, 0.052, '#a2967e')
        }
        const post = (x: number, y: number) => {
          k.box(x, y + 0.443, z, 0.106, 1.36, 0.116, '#766649')
          for (const h of railHeights) {
            k.rod(x, y + h, z - side * 0.068, x, y + h, z + side * 0.114, 0.014, 'metal:#817b6e', 6)
          }
        }
        post(0, 0)
        if (end === deck.at(-1)!.end) post(run, rise)
      }
    })
  }
}

// Brasley Bridge. Ruth Sharville, 20 August 2021, and John Sutton,
// 14 February 2020. Buff brick walls, projecting coping, concrete beam.
// https://www.geograph.org.uk/photo/6939300
// https://www.geograph.org.uk/photo/6390793
const brick = 'stock:#f2e3ca:#c7bca4:0.75'
export function brasleyParapet(k: Kit, a: Point, b: Point) {
  const run = Math.hypot(b[0] - a[0], b[2] - a[2])
  const rise = b[1] - a[1]
  const yaw = yawOf([a[0], a[2]], [b[0], b[2]])
  k.at((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, yaw, () => {
    const course = (y: number, h: number, w: number, tint: string) =>
      k.box(0, y, 0, Math.hypot(run, rise) + 0.012, h, w, tint, 0, 0, Math.atan2(rise, run))
    course(-0.29, 0.57, 0.42, 'castConcrete:#bdbbad')
    course(0.481, 1.01, 0.426, brick)
    course(0.99, 0.024, 0.464, 'stone:#8b8472')
    course(1.031, 0.064, 0.538, 'castConcrete:#b6af9d')
  })
}

export function brasleyAbutments(k: Kit, deck: Deck) {
  const { a, b, d } = deck[0]
  const yaw = yawOf([a[0], a[2]], [d[0], d[2]])
  const width = Math.hypot(b[0] - a[0], b[2] - a[2])
  const length = deck.at(-1)!.end
  const water = camLevel(a[2])
  k.at((a[0] + b[0]) / 2, water, (a[2] + b[2]) / 2, yaw, () => {
    // The river crosses the road obliquely. Project the two banks of
    // w553635398 and w1021976867 to the outside faces of each wing.
    for (const [south, north, end] of [
      [7.5, 10.2, 0],
      [15.55, 17, length],
    ]) {
      const wall = Math.hypot(north - south, width)
      const skew = Math.atan2(north - south, width)
      const mid = (north + south) / 2
      k.box(mid, 0.97, 0, 0.38, 2.22, wall + 0.32, 'stock:#b29b77', 0, skew)
      k.box(mid, 0.095, 0, 0.471, 0.41, wall + 0.39, 'stone:#736e4c', 0, skew)
      for (const [s, side] of [
        [south, -1],
        [north, 1],
      ]) {
        k.box((s + end) / 2, 0.97, (side * width) / 2, Math.abs(end - s), 2.22, 0.46, brick)
      }
    }
  })
}
