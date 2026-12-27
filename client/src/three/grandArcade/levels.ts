import type { Vec2 } from '../../geo'

// All public decks are in the same frame as the shopping centre plan.
// X and S are hall coordinates. Heights are metres above arcadeFloor.
export const first = 5.12
export const second = 10.08
export type Slab = {
  id: string
  points: [Vec2, Vec2, Vec2, Vec2]
  y: number | [number, number, number, number]
  thickness?: number
  ceiling?: boolean
}
export type Wall = {
  a: Vec2
  b: Vec2
  base: number
  top: number
  endBase?: number
  endTop?: number
  guard?: boolean
}
export type Fixture = {
  points: Vec2[]
  base: number
  height: number
  guard?: boolean
}
export type Deck = { slabs: Slab[]; walls: Wall[]; fixtures: Fixture[] }
export function emptyDeck(): Deck {
  return { slabs: [], walls: [], fixtures: [] }
}
export function rectangle(left: number, right: number, near: number, far: number): Slab['points'] {
  return [
    [left, near],
    [right, near],
    [right, far],
    [left, far],
  ]
}
