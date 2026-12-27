import type { Vec2 } from '../../geo'
import { emptyDeck, rectangle } from './levels'
import { jlBounds, jlColumns, jlCookware, jlHeights, jlIslands, jlLift, jlVoid } from './jlPlan'
import { jlStreetEntrances, jlStreetRing } from './jlStreetPlan'
import { liftDepth, liftDoor, liftHead, liftPoint, liftWidth } from './liftPlan'

type ShopUnit = {
  x: number
  s: number
  yaw: number
  kind: number
  display: 'island' | 'wall' | 'coffee' | 'table' | 'menu'
}

// The entrance has a long view down the east aisle. Keep clear routes
// around both ends of the escalators, under the directory and to the lifts.
const [[, , downingStart, downingEnd], [, , andrewsEnd, andrewsStart]] = jlStreetEntrances.map(jlStreetRing)
export const jlDeck = emptyDeck()
export const jlUnits = jlHeights.map((y, i) => {
  const level = i - 1,
    head = jlHeights[i + 1] ?? 20.13
  const { left, right, near, far } = jlBounds
  const units: ShopUnit[] = []
  function slab(l: number, r: number, n: number, f: number) {
    const points = rectangle(l, r, n, f)
    const id = 'john-lewis-' + level + '-' + jlDeck.slabs.length
    jlDeck.slabs.push({ id, points, y, thickness: 0.52 })
    if (level === 3) jlDeck.slabs.push({ id: 'ceiling-' + id, points, y: head - 0.52, ceiling: true })
  }
  function edge(a: Vec2, b: Vec2, guard = false) {
    jlDeck.walls.push({ a, b, base: y, top: guard ? y + 1.08 : head, guard })
  }

  slab(left, -46, near, 17)
  slab(-37, right, near, 17)
  slab(left, right, 17, jlVoid.near)
  slab(left, jlVoid.left, jlVoid.near, jlVoid.far)
  slab(jlVoid.right, right, jlVoid.near, jlVoid.far)
  slab(left, right, jlVoid.far, far)
  if (level === -1) slab(jlVoid.left, jlVoid.right, jlVoid.near, jlVoid.far)
  for (const s of [jlVoid.near, jlVoid.far]) edge([jlVoid.left, s], [jlVoid.right, s], true)
  if (level === 3 || level === -1) {
    const leftNear = level === -1
    edge([jlVoid.left, 33], [jlVoid.left, leftNear ? 29 : 37], true)
    edge([jlVoid.right, 33], [jlVoid.right, leftNear ? 37 : 29], true)
  }
  if (level === 3)
    jlDeck.slabs.push({
      id: 'john-lewis-skylight',
      points: rectangle(jlVoid.left, jlVoid.right, 29, 37),
      y: head - 0.52,
      ceiling: true,
    })

  edge([right, near], [right, far])
  edge([left, far], [level >= 0 && level <= 2 ? -22.5 : right, far])
  if (level === 0) {
    edge([left, near], downingStart)
    edge(downingEnd, [left, far])
    edge([left, near], andrewsStart)
    edge(andrewsEnd, [-46, near])
  } else {
    edge([left, near], [left, far])
    edge([left, near], [-46, near])
  }
  edge([-37, near], [right, near])
  for (const side of [-1, 1]) {
    const x = jlLift.x + 4.5 * side
    edge([x, near], [x, 17])
    edge([x, 17], liftPoint(jlLift, (-side * liftDoor) / 2, 0))
    edge(liftPoint(jlLift, (side * liftWidth) / 2, 0), liftPoint(jlLift, (side * liftWidth) / 2, -liftDepth))
  }
  edge(liftPoint(jlLift, -liftWidth / 2, -liftDepth), liftPoint(jlLift, liftWidth / 2, -liftDepth))
  jlDeck.walls.push({
    a: liftPoint(jlLift, -liftDoor / 2, 0),
    b: liftPoint(jlLift, liftDoor / 2, 0),
    base: y + liftHead,
    top: head,
  })

  function block(x: number, s: number, w: number, d: number, height: number) {
    jlDeck.fixtures.push({ points: rectangle(x - w / 2, x + w / 2, s - d / 2, s + d / 2), base: y, height })
  }
  for (const [x, s] of jlColumns) block(x, s, 0.6, 0.6, head - y)
  const cafe = level === 1 || level === 3
  function table(x: number, s: number) {
    units.push({ x, s, yaw: 0, kind: 0, display: 'table' })
    block(x, s, 1.78, 0.82, 0.96)
  }
  for (const [index, [x, s]] of jlIslands.entries()) {
    if (cafe && index === 0) {
      for (const tx of [-23.7, -26.5]) for (const ts of [50.45, 53.82]) table(tx, ts)
      continue
    }
    if (cafe && index === 19) continue
    if (cafe && index === 8) {
      units.push({ x, s, yaw: 0, kind: 0, display: 'coffee' })
      block(x, s, 4.75, 2.75, 2.8)
      for (const tx of [x - 1.35, x + 1.35]) table(tx, 45.1)
      continue
    }
    // Cluster stock by department. The corresponding map pins face the
    // displays from the clear aisle between the two eastern columns.
    const kind =
      level === -1
        ? [3, 2, 4, 1, 0, 0, 5, 7, 2, 8, 4, 3, 9, 6, 5, 0, 1, 2, 5, 7, 6, 4][index]
        : level === 2
          ? [3, 2, 6, 1, 0, 4, 8, 10, 1, 3, 7, 5, 9, 12, 11, 15, 13, 14, 16, 17, 19, 21][index]
          : index
    const yaw = index % 3 === 0 || s < 27 ? Math.PI : 0
    units.push({ x, s, yaw, kind, display: 'island' })
    if (level === 0 && jlCookware(x, s)) block(x, s, 4.75, 2.73, 2.1)
    else {
      const height = level === 2 && kind % 4 === 2 ? 3.5 : level === 0 ? 2.78 : level === -1 ? 1.6 : 2.1
      block(x, s, 4.62, 2.54, height)
    }
  }
  function wall(x: number, s: number, yaw: number, kind: number) {
    const back = x === -35.5 && s > 56 && cafe
    units.push({ x, s, yaw, kind, display: back ? 'menu' : 'wall' })
    block(x, s, Math.abs(Math.sin(yaw)) > 0.5 ? 0.73 : 5.57, Math.abs(Math.sin(yaw)) > 0.5 ? 5.57 : 0.73, 3)
  }
  for (const [index, s] of [52.9, 46.4, 39.9, 33.4, 26.9, 20.4].entries())
    wall(right - 0.4, s, -Math.PI / 2, index)
  for (const [index, x] of [-35.5, -45.4, -52.5, -59.5].entries()) wall(x, far - 0.4, 0, index + 6)
  if (!cafe) wall(-27.35, far - 0.4, 0, 17)
  if (level === -1) wall(-20.3, far - 0.4, 0, 18)
  for (const [index, x] of [-50.3, -33.6, -26.9, -20.2].entries()) {
    const atDoor = !level && x + 2.8 > andrewsStart[0] && x - 2.8 < andrewsEnd[0]
    wall(atDoor ? -60 : x, near + 0.4, Math.PI, index + 10)
  }
  for (const [index, s] of [22, 29, 51, 35.65].entries()) {
    const atDoor = !level && s + 2.8 > downingStart[1] && s - 2.8 < downingEnd[1]
    wall(left + 0.4, atDoor ? 42.3 : s, Math.PI / 2, index + 14)
  }
  if (level) wall(left + 0.4, 42.3, Math.PI / 2, 19)
  if (level) wall(-58.6, near + 0.4, Math.PI, 20)
  return units
})
