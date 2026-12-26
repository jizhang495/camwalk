import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { ruler } from './laidStreet'
import { gardens, type Yards } from './terraceYards'

// Back gardens of the terraces of the southern Kite, laid out from the front of each row. The
// party lines follow the fronts, and the far walls the lines that stand 1.5 to 2 m high in the
// 2022 height survey. No photograph shows this ground, so walls, paving and plants are estimates.
type Row = [id: string, edge: number]
const rings = new Map<string, Vec2[]>()
const ring = (id: string) => {
  let p = rings.get(id)
  if (!p) rings.set(id, (p = region.buildings.find((f) => f.id === id)!.points))
  return p
}
const covers = (p: Vec2[], x: number, z: number) => {
  let odd = false
  p.forEach(([a, b], i) => {
    const [c, d] = p[(i + 1) % p.length]
    if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) odd = !odd
  })
  return odd
}

/** The front of a row from its left end, as seen from the street. */
export const front = ([id, edge]: Row) => {
  const p = ring(id)
  return ruler([p[edge], p[(edge + 1) % p.length]])
}
/** A place behind such a front: metres along it, then metres to the back. */
export const behindRow = (row: Row, s: number, back: number) => front(row).at(s, -back)

/**
 * Gardens behind one row. A few shrubs stand in each, clear of the rear wings, and small
 * trees only where they are asked for.
 */
export function backs(row: Row, lines: number[], near: number, far: number, seed = 0, trees = true): Yards {
  const yards = gardens(front(row), lines, -near, -far, seed),
    walls = ring(row[0])
  const clear = ([x, z]: readonly [number, number, ...unknown[]], by: number) =>
    [0, 1, 2, 3].every((i) => !covers(walls, x + by * Math.cos(i * 1.571), z + by * Math.sin(i * 1.571)))
  return {
    ...yards,
    shrubs: yards.shrubs.filter((s, i) => i % 5 !== 1 && i % 5 !== 2 && clear(s, 1)),
    trees: trees ? yards.trees.filter((t) => clear(t, 1.6)) : [],
  }
}
/** Equal steps between two party lines. */
export const steps = (from: number, to: number, count: number) =>
  Array.from({ length: count + 1 }, (_, i) => +(from + ((to - from) * i) / count).toFixed(2))
