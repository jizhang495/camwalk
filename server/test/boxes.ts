import type { Vec2 } from '../../client/src/geo'

/** West, north, east and south edge of a set of points with some room around them. */
export const box = (points: readonly Vec2[], margin: number) => {
  const xs = points.map(([x]) => x),
    zs = points.map(([, z]) => z)
  return [
    Math.min(...xs) - margin,
    Math.min(...zs) - margin,
    Math.max(...xs) + margin,
    Math.max(...zs) + margin,
  ]
}
export const meets = (a: number[], b: number[]) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3]

const size = 32
function* squares([west, north, east, south]: number[]) {
  for (let i = Math.floor(west / size); i <= Math.floor(east / size); i++)
    for (let j = Math.floor(north / size); j <= Math.floor(south / size); j++) yield i + ',' + j
}
/** Everything whose box meets another one. A check of each place against the whole city takes minutes. */
export function boxIndex<T>(items: Iterable<T>, around: (item: T) => number[]) {
  const cells = new Map<string, { item: T; box: number[] }[]>()
  for (const item of items) {
    const entry = { item, box: around(item) }
    for (const key of squares(entry.box)) cells.set(key, [...(cells.get(key) ?? []), entry])
  }
  return (here: number[]) => {
    const found = new Set<T>()
    for (const key of squares(here))
      for (const entry of cells.get(key) ?? []) if (meets(entry.box, here)) found.add(entry.item)
    return found
  }
}
