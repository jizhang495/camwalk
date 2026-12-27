import type { Vec2 } from '../../geo'
import { emptyDeck, rectangle, type Wall } from './levels'
import { fitPoint } from './libraryFit'
import { libraryFittings } from './libraryLayout'
import {
  libraryAreas,
  libraryBase,
  libraryEscalators,
  libraryHead,
  libraryLevels,
  libraryLift,
  libraryStair,
  type LibraryLevel,
  type LibraryRect,
} from './libraryPlan'
import { liftDepth, liftWidth } from './liftPlan'

const belt = libraryEscalators[0]
export const libraryWell = {
  left: belt.x - belt.depth / 2,
  right: belt.x + belt.depth / 2,
  near: belt.s - belt.width / 2,
  far: belt.s + belt.width / 2,
}
const shaft = {
  left: libraryLift.x - liftWidth / 2,
  right: libraryLift.x + liftWidth / 2,
  near: libraryLift.s,
  far: libraryLift.s + liftDepth,
}
const holes = [libraryStair, libraryWell, shaft]

// Keep only the parts of each plate outside the three vertical openings.
// A flight can meet two plates. Use the same pieces for walking and for
// the carpet, so neither the floor nor its underside crosses the well.
function cut(areas: LibraryRect[], hole: LibraryRect) {
  const parts: LibraryRect[] = []
  for (const area of areas) {
    const left = Math.max(area.left, hole.left),
      right = Math.min(area.right, hole.right)
    const near = Math.max(area.near, hole.near),
      far = Math.min(area.far, hole.far)
    if (right <= left || far <= near) {
      parts.push(area)
      continue
    }
    if (area.left < left) parts.push({ ...area, right: left })
    if (area.right > right) parts.push({ ...area, left: right })
    if (area.near < near) parts.push({ left, right, near: area.near, far: near })
    if (area.far > far) parts.push({ left, right, near: far, far: area.far })
  }
  return parts
}

const plates = libraryLevels.map((level) => holes.reduce(cut, libraryAreas(level)))
export function libraryPlates(level: LibraryLevel) {
  return plates[level - 1]
}
export function libraryLid(level: LibraryLevel) {
  return level === 3 ? cut(libraryAreas(level), shaft) : libraryPlates(level)
}

// A long side may adjoin several shorter ones. Subtract their shared
// lengths. Keep the clockwise order in plan for the inside wall finishes.
export function libraryPerimeter(level: LibraryLevel) {
  const areas = libraryAreas(level)
  const walls: Wall[] = []
  function edge(lo: number, hi: number, at: number, opposite: keyof LibraryRect) {
    const horizontal = opposite === 'near' || opposite === 'far'
    const reverse = opposite === 'near' || opposite === 'right'
    const point = (u: number): Vec2 => (horizontal ? [u, at] : [at, u])
    function segment(from: number, to: number) {
      if (to <= from) return
      const a = point(reverse ? to : from)
      const b = point(reverse ? from : to)
      walls.push({ a, b, base: libraryBase(level), top: libraryHead(level) })
    }
    const adjacent = areas.filter((p) => p[opposite] === at)
    const start = horizontal ? 'left' : 'near'
    const end = horizontal ? 'right' : 'far'
    for (const other of adjacent.sort((a, b) => a[start] - b[start])) {
      segment(lo, Math.min(hi, other[start]))
      lo = Math.max(lo, other[end])
    }
    segment(lo, hi)
  }
  for (const box of areas) {
    const { left, right, near, far } = box
    // The landing supplies the two sidelights and the lintel.
    if (level !== 1 || box !== areas[0]) edge(left, right, near, 'far')
    edge(near, far, right, 'left')
    edge(left, right, far, 'near')
    edge(near, far, left, 'right')
  }
  return walls
}

export const libraryDeck = emptyDeck()
for (const level of libraryLevels) {
  const base = libraryBase(level)
  for (const ceiling of [false, true]) {
    const parts = ceiling ? libraryLid(level) : libraryPlates(level)
    for (const [i, { left, right, near, far }] of parts.entries()) {
      libraryDeck.slabs.push({
        id: 'library-' + level + (ceiling ? '-lid-' : '-floor-') + i,
        points: rectangle(left, right, near, far),
        y: ceiling ? libraryHead(level) : base,
        ceiling,
        thickness: ceiling ? 0 : level === 1 ? 0.07 : 0.22,
      })
    }
  }
  libraryDeck.walls.push(...libraryPerimeter(level))
  const { left, right, near, far } = libraryWell
  // The inclined rails travel with the belt. The level rails guard
  // the adjacent reading floor, including the two unused ends.
  function guard(a: Vec2, b: Vec2) {
    libraryDeck.walls.push({ a, b, base, top: base + 1.07, guard: true })
  }
  for (const s of [near, far]) guard([left, s], [right, s])
  if (level !== 2) {
    const x = level === 1 ? right : left
    guard([x, near], [x, far])
  }
}

for (const f of libraryFittings) {
  const u = f.width / 2
  const v = f.depth / 2
  libraryDeck.fixtures.push({
    points: [fitPoint(f, -u, v), fitPoint(f, u, v), fitPoint(f, u, -v), fitPoint(f, -u, -v)],
    base: libraryBase(f.level),
    height: f.height,
  })
}
