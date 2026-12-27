import type { Vec2 } from '../../geo'
import { emptyDeck, type Deck } from './levels'

// Centre in the arcade frame. Local z points uphill and u runs across
// the pair. Positive u is on the left of a person facing uphill.
type Pair = {
  id: string
  x: number
  s: number
  yaw: number
  base: number
  rise: number
  width: number
  depth: number
  up?: 1 | -1
  enclosed?: boolean
}

export function escalatorPair(p: Pair) {
  const landing = Math.min(1.75, p.depth * 0.14)
  const run = p.depth - 2 * landing
  return {
    ...p,
    up: p.up ?? 1,
    enclosed: p.enclosed ?? false,
    cos: Math.cos(p.yaw),
    sin: Math.sin(p.yaw),
    landing,
    run,
    track: p.width / 2 - 0.065,
    comb: p.depth / 2 - 0.64,
    // Project a 0.5 m/s inclined belt onto the horizontal walking plane.
    speed: (0.5 * run) / Math.hypot(run, p.rise),
  }
}
export type Escalator = ReturnType<typeof escalatorPair>

export function escalatorPoint(e: Escalator, u: number, z: number): Vec2 {
  return [e.x + u * e.cos + z * e.sin, e.s + u * e.sin - z * e.cos]
}

export function escalatorLocal(e: Escalator, x: number, s: number): Vec2 {
  const dx = x - e.x,
    ds = s - e.s
  return [dx * e.cos + ds * e.sin, dx * e.sin - ds * e.cos]
}

// The capsule rides a smooth ramp. Treads level out for several pitches
// at each end, then pass beneath the fixed brass comb.
export function escalatorHeight(e: Escalator, z: number) {
  return e.base + Math.max(0, Math.min(1, z / e.run + 0.5)) * e.rise
}

export function escalatorBelt(e: Escalator, u: number, z: number) {
  if (Math.abs(z) > e.comb || Math.abs(u) >= e.track || u === 0) return 0
  return Math.sign(u) * e.up * e.speed
}

export function escalatorDeck(e: Escalator): Deck {
  const deck = emptyDeck()
  const { width, depth, base, run, track } = e
  const thickness = 0.43
  function section(name: string, low: number, high: number) {
    const from = escalatorHeight(e, low),
      to = escalatorHeight(e, high)
    const left = -width / 2,
      right = width / 2
    deck.slabs.push({
      id: e.id + '-' + name,
      points: [
        escalatorPoint(e, right, low),
        escalatorPoint(e, left, low),
        escalatorPoint(e, left, high),
        escalatorPoint(e, right, high),
      ],
      y: from === to ? from : [from, from, to, to],
      thickness,
    })
    for (const u of [-track, 0, track]) {
      const closed = e.enclosed && u !== 0
      deck.walls.push({
        a: escalatorPoint(e, u, low),
        b: escalatorPoint(e, u, high),
        base: closed ? base : from,
        endBase: closed ? base : to,
        top: from + 1.06,
        endTop: to + 1.06,
        guard: true,
      })
    }
  }
  section('lower', -depth / 2, -run / 2)
  section('ramp', -run / 2, run / 2)
  section('upper', run / 2, depth / 2)
  if (e.enclosed) {
    // Close only the space below the high landing. Leave the walk off
    // the belt unobstructed and keep open sales floors clear underneath.
    deck.walls.push({
      a: escalatorPoint(e, -width / 2, depth / 2),
      b: escalatorPoint(e, width / 2, depth / 2),
      base,
      top: base + e.rise - thickness,
    })
  }
  return deck
}
