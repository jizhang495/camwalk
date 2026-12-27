import type { Vec2 } from '../../geo'
import { emptyDeck, type Deck } from './levels'

// Centre in the arcade frame. Local z points uphill and u runs across
// the bank. Positive u is on the left of a person facing uphill.
type Pair = {
  id: string
  x: number
  s: number
  yaw: number
  base: number
  rise: number
  width: number
  depth: number
  single?: boolean
  up?: 1 | -1
  enclosed?: boolean
}

export function escalatorPair(p: Pair) {
  const landing = Math.min(1.75, p.depth * 0.14)
  const run = p.depth - 2 * landing
  // An integral number of pitches between combs, with a ~200 mm riser.
  const comb = p.depth / 2 - 0.64
  const count = Math.round((2 * comb * p.rise) / (run * 0.2))
  // Track measures from the centre to either outer handrail. The
  // library has one uphill lane spanning that whole opening.
  const track = p.width / 2 - 0.065
  const lanes = p.single ? [0] : [-track / 2, track / 2]
  return {
    ...p,
    up: p.up ?? 1,
    enclosed: p.enclosed ?? false,
    cos: Math.cos(p.yaw),
    sin: Math.sin(p.yaw),
    landing,
    run,
    track,
    lanes,
    laneWidth: (2 * track) / lanes.length,
    comb,
    count,
    pitch: (2 * comb) / count,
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
  if (Math.abs(z) > e.comb || Math.abs(u) >= e.track) return 0
  if (e.single) return e.speed
  return u === 0 ? 0 : Math.sign(u) * e.up * e.speed
}

// The rider travels once per physics tick, which can be zero or several
// times per rendered frame. Both feet and steel must sample that clock.
let elapsed = 0
export function escalatorTime() {
  return elapsed
}
export function advanceEscalators(dt: number) {
  elapsed += dt
}

export function escalatorShift(e: Escalator, time = elapsed) {
  return ((time * e.speed) % e.pitch) - e.pitch / 2
}

export function treadHeight(e: Escalator, centre: number) {
  return escalatorHeight(e, centre) + 0.013
}

export function treadCentre(e: Escalator, speed: number, z: number, time = elapsed) {
  const shift = Math.sign(speed) * escalatorShift(e, time)
  // Locate the centre of the tread supporting the foot, including a
  // partly exposed step as it emerges from beneath a landing plate.
  // At the riser favour the higher step. A tenth of a millimetre covers
  // float32 world-coordinate rounding so a foot on the seam won't bob.
  const index = Math.round((z + e.comb - shift + 0.0001) / e.pitch)
  return index * e.pitch - e.comb + shift
}

export function escalatorTread(e: Escalator, u: number, z: number, time = elapsed) {
  const speed = escalatorBelt(e, u, z)
  return speed ? treadHeight(e, treadCentre(e, speed, z, time)) : escalatorHeight(e, z)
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
    for (const u of e.single ? [-track, track] : [-track, 0, track]) {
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
