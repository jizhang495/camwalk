import type { Vec2 } from '../../geo'
import { hallLocal, hallPoint } from '../arcadePlan'
import type { Deck, Slab, Wall } from './levels'
import { shopFixtures } from './retailLayout'
import { shops } from './retailPlan'
import { shopLocal, shopPoint, shopThreshold, thresholdDepth, type Shop } from './retailTypes'

const ground = shops.filter((shop) => !shop.level)
const upper = shops.filter((shop) => shop.level)

// At New Look the upper sales floor spans several of the long shop
// partitions below. These must stop at the slab, like the gallery walls.
export function belowShop(a: Vec2, b: Vec2) {
  return upper.some((shop) => {
    const [u, d] = shopLocal(shop, ...a)
    const [v, e] = shopLocal(shop, ...b)
    return (
      Math.min(u, v) < shop.width / 2 &&
      Math.max(u, v) > -shop.width / 2 &&
      Math.min(d, e) < shop.depth &&
      Math.max(d, e) > 0
    )
  })
}

// A single wall can run past a whole row of shops in either direction.
// Keep the original line through the piers and project the clear doorway
// onto it. The glass can be recessed by 12 cm behind that line.
function openings(a: Vec2, b: Vec2, row: Shop[], base?: number) {
  const cuts = []
  for (const shop of row) {
    if (base !== undefined && shop.base !== base) continue
    const [u, d] = shopLocal(shop, ...a)
    const [v, e] = shopLocal(shop, ...b)
    if (Math.abs(d) > 0.15 || Math.abs(e - d) > 0.001) continue
    const side = Math.sign(v - u)
    const left = shop.door - (side * shop.opening) / 2
    const right = shop.door + (side * shop.opening) / 2
    if (!side || (left - u) * side < 0 || (v - right) * side < 0) continue
    const start = shopPoint(shop, left, d)
    const end = shopPoint(shop, right, d)
    cuts.push({ shop, t: (left - u) / (v - u), start, end, left, right, d, side })
  }
  return cuts.sort((a, b) => a.t - b.t)
}

// At ground level the shop is a recess in a solid footprint. Follow the
// inside of the glass and the three walls before returning to the arcade.
// This leaves the surveyed exterior and the neighbouring shop fronts intact.
export function shopRecesses(ring: Vec2[], threshold: (pts: Slab['points'], base: number) => void) {
  const loop: Vec2[] = []
  const local = ring.map((p) => hallLocal(...p))
  for (const [i, a] of local.entries()) {
    loop.push(ring[i])
    for (const { shop, start, end, left, right, d, side } of openings(
      a,
      local[(i + 1) % ring.length],
      ground
    )) {
      const w = (side * shop.width) / 2
      const pt = (u: number, depth: number) => hallPoint(...shopPoint(shop, u, depth))
      const inner = Math.max(0, d) + 0.06
      loop.push(
        hallPoint(...start),
        pt(left, inner),
        pt(-w, inner),
        pt(-w, shop.depth),
        pt(w, shop.depth),
        pt(w, inner),
        pt(right, inner),
        hallPoint(...end)
      )
      if (d < -0.001) threshold([start, end, shopPoint(shop, right, 0), shopPoint(shop, left, 0)], shop.base)
    }
  }
  return loop
}

// Galleries use vertical faces instead of ground footprints. Leave all
// balustrades, sloping walls and low edges of the decks unchanged.
function galleryWall(wall: Wall): Wall[] {
  if (wall.guard || wall.endBase !== undefined || wall.endTop !== undefined || wall.top - wall.base < 2)
    return [wall]
  const pieces: Wall[] = []
  let a = wall.a
  for (const { shop, start, end } of openings(wall.a, wall.b, upper, wall.base)) {
    pieces.push({ ...wall, a, b: start }, { ...wall, a: start, b: end, base: shop.base + shop.head })
    a = end
  }
  if (!pieces.length) return [wall]
  pieces.push({ ...wall, a })
  return pieces
}

// Routes can sample the entrances and aisles separately from the public
// corridors, without treating each shop window as a destination.
export const shopSlabs = new Set<Slab>()
export function addShopRooms(deck: Deck) {
  const start = deck.slabs.length
  deck.walls = deck.walls.flatMap(galleryWall)
  for (const shop of shops) {
    const { id, width, depth, base, height, door, opening } = shop
    const pt = (u: number, d: number) => shopPoint(shop, u, d)
    const rect = (u: number, d: number, w: number, h: number): Slab['points'] => [
      pt(u - w / 2, d - h / 2),
      pt(u + w / 2, d - h / 2),
      pt(u + w / 2, d + h / 2),
      pt(u - w / 2, d + h / 2),
    ]
    const points = rect(0, depth / 2, width, depth)
    const left = door - opening / 2
    const right = door + opening / 2
    const top = base + height
    const offsets = shopThreshold(shop)
    if (offsets) {
      // The entrance slopes only between the two jambs. Keep the
      // display plinths at the same height as the rest of the room.
      const strip = (l: number, r: number): Slab['points'] => [
        pt(l, 0),
        pt(r, 0),
        pt(r, thresholdDepth),
        pt(l, thresholdDepth),
      ]
      deck.slabs.push(
        {
          id: 'shop-' + id,
          points: [pt(-width / 2, thresholdDepth), pt(width / 2, thresholdDepth), points[2], points[3]],
          y: base,
        },
        {
          id: 'threshold-' + id,
          points: strip(left, right),
          y: [base + offsets[0], base + offsets[1], base, base],
        }
      )
      if (left > -width / 2)
        deck.slabs.push({ id: 'window-left-' + id, points: strip(-width / 2, left), y: base })
      if (right < width / 2)
        deck.slabs.push({ id: 'window-right-' + id, points: strip(right, width / 2), y: base })
    } else deck.slabs.push({ id: 'shop-' + id, points, y: base })
    deck.slabs.push({ id: 'shop-ceiling-' + id, points, y: top, ceiling: true })
    if (shop.level) {
      for (let i = 1; i < 4; i++) deck.walls.push({ a: points[i], b: points[(i + 1) % 4], base, top })
    } else {
      deck.walls.push({ a: pt(left, 0), b: pt(right, 0), base: base + shop.head, top })
    }
    for (const f of shopFixtures(shop))
      deck.fixtures.push({
        points: rect(f.u, f.d, f.width, f.depth),
        base,
        height: f.height,
        guard: f.kind === 'display' || f.kind === 'counter',
      })
  }
  for (let i = start; i < deck.slabs.length; i++) shopSlabs.add(deck.slabs[i])
}
