import type { Vec2 } from '../../geo'
import { emptyDeck, first, second, type Deck } from './levels'

// The origin is the centre of the opening, with -Z into the stairwell.
// As on the other arcade decks, s is positive towards the back of the mall.
// The public plan fixes the sites. Flight lengths and widths are estimates.
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/grand-arcade
// https://democracy.cambridge.gov.uk/documents/s11869/PTWP%20-%20report.pdf#page=10
export const stairBank = {
  north: {
    id: 'north',
    x: 67.35,
    s: 122,
    yaw: 0,
    width: 3.2,
    depth: 7.5,
    entry: 1.3,
    turn: 1.75,
    levels: [0, first],
  },
  south: {
    id: 'south',
    x: -4.6,
    s: 95.05,
    yaw: 0,
    width: 3.6,
    depth: 5.4,
    entry: 0,
    turn: 1.4,
    levels: [0, first, second],
  },
  church: {
    id: 'church',
    x: 93.8,
    s: 62.95,
    yaw: Math.PI / 2,
    width: 3.5,
    depth: 5.8,
    entry: 0,
    turn: 1.48,
    levels: [0.525, first],
  },
} as const

export type StairBank = (typeof stairBank)[keyof typeof stairBank]
export const stairGuard = 1.1
export const stairWaist = 0.25

export const stairDeck: Deck = emptyDeck()
for (const bank of Object.values(stairBank)) {
  const { x, s, width, depth, entry, levels } = bank
  const half = width / 2
  const turn = depth - bank.turn
  const ground = levels[0]
  const top = levels[levels.length - 1]
  const point = (u: number, d: number): Vec2 => (bank.yaw ? [x - d, s + u] : [x + u, s + d])

  function slab(id: string, l: number, r: number, start: number, end: number, h: number, y = h) {
    stairDeck.slabs.push({
      id: bank.id + '-stairs-' + id,
      points: [point(l, start), point(r, start), point(r, end), point(l, end)],
      y: y === h ? y : [h, h, y, y],
      thickness: stairWaist,
    })
  }

  // Church Walk and the South lifts have level thresholds in their
  // respective lobbies. Only the North lobby needs this extra landing.
  if (entry) levels.forEach((y, i) => slab('entry-' + i, -half, half, 0, entry, y))

  for (let i = 1; i < levels.length; i++) {
    const low = levels[i - 1]
    const high = levels[i]
    const mid = (low + high) / 2
    // Continuous slopes avoid catching the capsule on a riser. Leave
    // the full width of the half-landing clear beyond the central rail.
    slab('out-' + i, -half, 0, entry, turn, low, mid)
    slab('back-' + i, 0, half, entry, turn, high, mid)
    slab('turn-' + i, -half, half, turn, depth, mid)
    stairDeck.walls.push({
      a: point(0, entry),
      b: point(0, turn),
      base: low,
      endBase: mid,
      top: high + stairGuard,
      endTop: mid + stairGuard,
      guard: true,
    })
  }

  // Stop at the soffit. A full-height wall here would obstruct the
  // capsule while its feet were still on the last few centimetres of
  // sloping stair. The South intermediate floor has both lanes open.
  stairDeck.walls.push(
    { a: point(0, entry), b: point(half, entry), base: ground, top: levels[1] - stairWaist },
    { a: point(-half, entry), b: point(0, entry), base: top, top: top + stairGuard, guard: true }
  )

  if (bank.id === 'church') {
    const a = point(-half, depth)
    const b = point(half, depth)
    stairDeck.walls.push(
      { a: point(-half, 0), b: a, base: ground, top: 8.68 },
      { a, b, base: ground, top: 8.68 },
      { a: b, b: point(half, 0), base: ground, top: 8.68 }
    )
  }
  if (bank.id === 'north') {
    // The long side of the return looks into the North lift lobby.
    stairDeck.walls.push({
      a: point(half, 0),
      b: point(half, depth),
      base: ground,
      top: top + stairGuard,
      guard: true,
    })
  }
}
