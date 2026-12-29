import type { Vec2 } from '../geo'

// Both painters measure from the north end with local +Z towards Sidney
// Street. Divide the surveyed length once at the case and doorway edges.
function bays(w: number, ends: number[]) {
  let right = 0
  return ends.map((f) => {
    const left = right
    right = f * w
    return { left, right, x: (left + right) / 2, width: right - left }
  })
}

export function nextShop(w: number) {
  const [service, , north, , door, , middle, , south] = bays(
    w,
    [0.094, 0.105, 0.312, 0.335, 0.517, 0.54, 0.789, 0.797, 0.996]
  )
  return { service, door, cases: [north, middle, south] }
}

export function marksShop(w: number) {
  const [slim, north, second, cash, main, south, small, service] = bays(
    w,
    [0.089, 0.183, 0.294, 0.36, 0.541, 0.69, 0.839, 1]
  )
  return { slim, north, second, cash, main, south, small, service }
}

// Each run ends at the given distance along the wall. Consecutive runs
// meet at a square return. Leave the surveyed corners in the original ring.
function profile([x, z]: Vec2, [u, v]: Vec2, runs: [end: number, out: number][]) {
  const w = Math.hypot(u - x, v - z)
  const c = (u - x) / w,
    s = (z - v) / w
  const at = (a: number, d: number): Vec2 => [x + a * c + d * s, z - a * s + d * c]
  const front: Vec2[] = []
  let start = 0
  for (const [end, out] of runs) {
    front.push(at(start, out), at(end, out))
    start = end
  }
  return front
}

export function nextRing(p: Vec2[]): Vec2[] {
  const w = Math.hypot(p[6][0] - p[5][0], p[6][1] - p[5][1])
  const {
    service,
    door,
    cases: [north, middle, south],
  } = nextShop(w)
  // The mullions reach 0.54 + 0.061 / 2 beyond the wall. Follow the brick
  // piers between cases and step back to the closed door pulls.
  const front = profile(p[5], p[6], [
    [service.right, 0.245],
    [north.left, 0.44],
    [north.right, 0.571],
    [door.left, 0.44],
    [door.right, 0.271],
    [middle.left, 0.44],
    [middle.right, 0.571],
    [south.left, 0.44],
    [south.right, 0.571],
    [w, 0.245],
  ])
  return [...p.slice(0, 6), ...front, ...p.slice(6)]
}

export function marksRing(p: Vec2[]): Vec2[] {
  const w = Math.hypot(p[6][0] - p[0][0], p[6][1] - p[0][1])
  const { slim, north, second, cash, main, south, small } = marksShop(w)
  // The plate glass sits at 0.56, with mullions extending to 0.606. The
  // little case by Next, the cash machine and the grey service doors differ.
  const front = profile(p[0], p[6], [
    [0.008 * w + 0.129, 0.489],
    [slim.right + 0.12, 0.42],
    [north.right - 0.129, 0.355],
    [north.right + 0.129, 0.489],
    [second.right - 0.12, 0.355],
    [cash.x - 0.513, 0.412],
    [cash.x + 0.513, 0.543],
    [cash.right - 0.129, 0.397],
    [main.left, 0.489],
    [main.right, 0.606],
    [main.right + 0.129, 0.489],
    [south.right - 0.237, 0.355],
    [small.left, 0.489],
    [small.right, 0.606],
    [small.right + 0.13, 0.489],
    [0.992 * w - 0.129, 0.207],
    [w, 0.489],
  ])
  // The closing edge of this footprint runs from vertex 6 back to 0.
  return [...p, ...front.reverse()]
}
