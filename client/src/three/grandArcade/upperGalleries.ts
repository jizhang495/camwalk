import type { Vec2 } from '../../geo'
import { bridgeStart, hallEnd, hallHalf } from '../arcadePlan'
import { emptyDeck, first, rectangle, second, type Deck, type Slab } from './levels'
import { mallFar, mallNear } from './plan'

// The two galleries follow the splayed sides of w375384960. Shop
// boundaries provide the pier lines through the first-floor deck.
export const mallPiers = {
  near: [12.26, 17.36, 23.59, 29.43, 36.07, 43.26, 49.51, 59.66, 65.69, 71.74],
  far: [12.27, 20.43, 29.42, 38.57, 47.21, 56.35, 67.73],
}
export const galleryDepth = 2.8
export const libraryOpening = 103.45
export const northReturn = 71.88
export const andrewsHead = 13.55
export const andrewsFascia = { soffit: 12.6, depth: 0.166, centres: [bridgeStart + 0.079, hallEnd - 0.079] }
export const crossingHead = 13.4
export const galleryHead = 8.68
export const galleryDeck: Deck = emptyDeck()

// At the bridge the backs of the left piers meet the John Lewis wall.
export const hallPierDepth = (right: boolean) => (right ? 0.33 : 0.13)

export function galleryStrip(a: number, b: number, far: boolean): Slab['points'] {
  const left = far ? mallFar(a) : mallNear(a) - galleryDepth,
    right = far ? mallFar(b) : mallNear(b) - galleryDepth
  return [
    [a, left],
    [b, right],
    [b, right + galleryDepth],
    [a, left + galleryDepth],
  ]
}

export function bridgeSpan(a: number, b: number): Slab['points'] {
  return [
    [a, mallNear(a)],
    [b, mallNear(b)],
    [b, mallFar(b)],
    [a, mallFar(a)],
  ]
}

function floor(id: string, points: Slab['points'], y: number) {
  galleryDeck.slabs.push({ id: 'gallery-' + id, points, y, thickness: 0.57 })
}

function guard(a: Vec2, b: Vec2, y: number) {
  galleryDeck.walls.push({ a, b, base: y, top: y + 1.13, guard: true })
}

function wall(a: Vec2, b: Vec2, base = first, top = galleryHead) {
  galleryDeck.walls.push({ a, b, base, top })
}

// On both levels the court deck meets the two ends of St Andrew's
// bridge and turns behind the piers of the crossing towards Lion Yard.
for (const [level, y] of [first, second].entries()) {
  floor('andrews-' + level, rectangle(-hallHalf, hallHalf, bridgeStart, hallEnd), y)
  for (const s of [bridgeStart + 0.21, hallEnd - 0.21]) guard([-hallHalf, s], [hallHalf, s], y)
  floor('court-' + level, bridgeSpan(12, 15.5), y)
  guard([12.21, mallNear(12)], [12.21, mallFar(12)], y)
  for (const s of [mallNear(12), mallFar(12)]) guard([12, s], [12.21, s], y)
  guard([15.29, mallNear(15.5) - 0.08], [15.5, mallNear(15.5)], y)
  guard([15.29, mallNear(15.5) - 0.08], [15.29, mallFar(15.5) + 0.08], y)
  floor('return-' + level, galleryStrip(12, 15.5, true), y)
}
for (const side of [-1, 1]) {
  const x = side * hallHalf
  for (const s of [bridgeStart + 0.25, hallEnd - 0.25])
    wall([x, s], [x + side * hallPierDepth(side > 0), s], first, andrewsHead)
}
wall([12, mallFar(12) + 2.7], [15.5, mallFar(15.5) + 2.7], second, crossingHead)
wall([15.4, mallFar(15.5)], [15.4, mallFar(15.5) + galleryDepth], second, crossingHead)
galleryDeck.slabs.push(
  {
    id: 'andrews-lintel',
    points: rectangle(-hallHalf, hallHalf, bridgeStart, hallEnd),
    y: andrewsHead,
    ceiling: true,
  },
  { id: 'court-lintel', points: bridgeSpan(12, 15.5), y: crossingHead, ceiling: true },
  { id: 'court-return-lintel', points: galleryStrip(12, 15.5, true), y: crossingHead, ceiling: true },
  { id: 'gallery-near-lintel', points: galleryStrip(24, 72, false), y: galleryHead, ceiling: true },
  { id: 'gallery-far-lintel', points: galleryStrip(15.5, 72, true), y: galleryHead, ceiling: true }
)

// The upper escalator lobby completes the near-side deck as far as x=24.
// At the other end the north lobby joins behind the far-side gallery.
floor('near', galleryStrip(24, 68, false), first)
floor('far', galleryStrip(15.5, 68, true), first)
guard([24, mallNear(24) - 0.08], [68.21, mallNear(68) - 0.08], first)
guard([15.29, mallFar(15.5) + 0.08], [68.21, mallFar(68) + 0.08], first)
wall([24, mallNear(24) - 2.7], [72, mallNear(72) - 2.7])
wall([12, mallFar(12) + 2.7], [68, mallFar(68) + 2.7])

// The far colonnade has full-height piers. Each one interrupts only a
// small part of the rail line, leaving room to stop beside the handrail.
for (const x of mallPiers.far.slice(1)) {
  const s = mallFar(x)
  galleryDeck.fixtures.push({
    points: rectangle(x - 0.34, x + 0.27, s - 0.18, s + 0.48),
    base: first,
    height: 3.56,
  })
}

floor('lion', bridgeSpan(68, 72), first)
for (const far of [false, true]) floor(far ? 'north' : 'yard', galleryStrip(68, 72, far), first)
guard([68.21, mallNear(68) - 0.08], [68.21, mallFar(68) + 0.08], first)
guard([71.445, mallNear(72)], [71.445, libraryOpening], first)
wall([71.72, mallNear(72)], [71.72, libraryOpening])
wall([northReturn, mallFar(72)], [northReturn, mallFar(72) + galleryDepth])
