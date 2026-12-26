import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { coat, face, flat, shaded, sheet, type Point } from './homeFinish'
import { heightAt, homePlans, toWorld, type Edge, type HomePlan } from './homePlan'
import { alongEdge, eavesLine, tiles, wallTop } from './homeRoof'

// The two old corner shops of Catharine Street at St Philip's Road, 64 and 66. The corner
// is cut off below the first floor only, under a lead roof, and the bricks above it run on
// to a sharp edge. The house kit cuts both floors, so the upper corner is added here.
//   https://capturingcambridge.org/romsey/catharine-street/64-catharine-street/
//   https://capturingcambridge.org/romsey/catharine-street/66-catharine-street/
//   (both online by September 2021)

const white = '#efeee9',
  lead = coat('zinc:#777d84')
const metres = (points: Point[]) => points.map(([x, y, z]): Vec2 => [x + z, y])

/** Work on the front of a home: X from its left end, Z out over the pavement. */
export function front(k: Kit, id: string, paint: (plan: HomePlan) => void, index = 0) {
  const plan = homePlans.get(id)![index]
  const { frame, datum } = plan
  rigid(k, datum, () => k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => paint(plan)))
}

/** Lead roof, fascia and brackets over a shop front from one end to the other. OVER runs on past each end. */
export function shopRoof(
  k: Kit,
  x0: number,
  x1: number,
  brackets: number[],
  [before, after]: Vec2 = [0, 0],
  [top, lip]: Vec2 = [3.32, 3.04]
) {
  const out = 0.42
  const cover: Point[] = [
    [x0 - before, lip, out],
    [x1 + after, lip, out],
    [x1, top, 0.01],
    [x0, top, 0.01],
  ]
  face(k, cover, lead, metres(cover))
  const w = x1 + after - x0 + before,
    mid = (x0 - before + x1 + after) / 2
  k.box(mid, lip - 0.03, out - 0.03, w, 0.1, 0.08, white)
  k.box(mid, lip - 0.09, out / 2, w, 0.03, out - 0.02, '#dedcd3')
  k.box((x0 + x1) / 2, lip - 0.21, 0.05, x1 - x0, 0.32, 0.09, white)
  // Small teeth under the soffit.
  for (let x = x0 + 0.15; x < x1 - 0.05; x += 0.3) k.box(x, lip - 0.09, 0.13, 0.13, 0.06, 0.07, white)
  for (const x of brackets) {
    k.box(x, lip - 0.26, 0.13, 0.13, 0.36, 0.16, white)
    k.box(x, lip - 0.14, 0.25, 0.12, 0.14, 0.28, white)
  }
}

/** The cut corner of a home in its frame: both ends of the cut and the corner which was there, in the order of the outline. */
function cutOf({ main, id }: HomePlan) {
  const i = main.edges.findIndex((e) => e.splay)
  if (i < 0) throw new Error('Home ' + id + ' has no cut corner')
  const { p, q } = main.edges[i],
    n = main.edges.length
  // Lengthen the front by what the kit took off it, which is as much as it took off the side.
  const [before, after] = [main.edges[(i + n - 1) % n], main.edges[(i + 1) % n]]
  const right = before.face === 'front',
    front = right ? before : after
  const long = Math.hypot(front.q[0] - front.p[0], front.q[1] - front.p[1]),
    [u, v] = [(front.q[0] - front.p[0]) / long, (front.q[1] - front.p[1]) / long]
  const side = right ? after : before,
    run = Math.hypot(side.q[0] - side.p[0], side.q[1] - side.p[1]),
    [s, t] = [(side.q[0] - side.p[0]) / run, (side.q[1] - side.p[1]) / run]
  // Where the lines of both walls meet.
  const from = right ? p : q,
    to = right ? q : p
  const d = ((to[0] - from[0]) * t - (to[1] - from[1]) * s) / (u * t - v * s)
  return { p, q, c: [from[0] + u * d, from[1] + v * d] as Vec2, right }
}

/**
 * Upper corner of a home whose kit plan has a `splay` with a negative parapet, which leaves the
 * corner open and its roof straight: two brick walls, the soffit over the shop door, tiles, gutter
 * and verge. LOW is the height of the soffit.
 */
export function upperCorner(k: Kit, plan: HomePlan, low: number, wall: string) {
  const { main, options } = plan,
    { overhang = 0.24, trim = '#e9e8e1', gutter = '#dedcd5', cover = 'slate:#66686c' } = options
  const { p, q, c, right } = cutOf(plan)
  const brick = coat(wall)
  const walls: [Vec2, Vec2][] = [
    [p, c],
    [c, q],
  ]
  walls.forEach(([a, b], i) =>
    alongEdge(k, a, b, (w) => {
      const tops = wallTop(main.planes, { p: a, q: b })
      const ring: Point[] = [[0, low, 0], [w, low, 0], ...tops.reverse().map(([u, y]): Point => [u, y, 0])]
      const phase = i ? 0 : -w
      face(
        k,
        ring,
        brick,
        ring.map(([u, y]) => [u + phase, y])
      )
    })
  )
  // Underside, seen from the door below it.
  const soffit = [p, q, c].map(([u, v]): Point => [u, low, -v])
  face(k, soffit, shaded(flat(white), 0.86), metres(soffit))
  // The slope runs on over the corner from the line where the kit ends it.
  const outs: Vec2[] = [right ? overhang : 0.09, right ? 0.09 : overhang, 0.02].map((out) => [out, out])
  const edges = [...walls, [q, p] as [Vec2, Vec2]].map(
    ([a, b]): Edge => ({ p: a, q: b, face: 'front', covers: [] })
  )
  const lines = eavesLine({ ...main, edges }, outs)
  const height = (plane: (typeof main.planes)[number]) => heightAt(plane, c)
  const plane = main.planes.reduce((a, b) => (height(b) < height(a) - 1e-6 ? b : a))
  tiles(k, plan, { ring: lines.map((l) => l.p), plane }, cover)
  const [along, up] = right ? [lines[0], lines[1]] : [lines[1], lines[0]]
  alongEdge(k, along.p, along.q, (w) => {
    const y = heightAt(plane, along.p)
    k.box(w / 2, y - 0.075, -overhang / 2, w, 0.17, overhang, trim)
    k.box(w / 2, y - 0.028, 0.046, w, 0.078, 0.092, gutter)
  })
  // Barge board from the gutter up the gable.
  alongEdge(k, up.p, up.q, (w) => {
    const [y0, y1] = [heightAt(plane, up.p), heightAt(plane, up.q)]
    k.box(
      w / 2,
      (y0 + y1) / 2 - 0.085,
      -0.035,
      Math.hypot(w, y1 - y0),
      0.17,
      0.07,
      trim,
      0,
      0,
      Math.atan2(y1 - y0, w)
    )
  })
}

/** Paving under the upper corner, which was inside the building before. */
export function shopGround(k: Kit, id: string, index: number, finish: string, y: number) {
  const plan = homePlans.get(id)![index]
  const { p, q, c } = cutOf(plan)
  const middle: Vec2 = [(p[0] + q[0] + c[0]) / 3, (p[1] + q[1] + c[1]) / 3]
  const wide = ([u, v]: Vec2) =>
    toWorld(plan.frame, [middle[0] + (u - middle[0]) * 1.25, middle[1] + (v - middle[1]) * 1.25])
  terrain(k, () => k.convexGround([wide(p), wide(q), wide(c)], y, finish))
}

/** Shop door in the cut corner: six white panels, or two tall panes over two panels, with a light above. */
export function shopDoor(k: Kit, plan: HomePlan, glazed: boolean) {
  const { p, q } = cutOf(plan)
  alongEdge(k, p, q, (long) =>
    k.at(long / 2, 0, 0, 0, () => {
      const y = k.ground(0, 0.2) - plan.datum + 0.05
      const w = 1,
        top = 2.62 - y,
        glass = 'glass:#2b3640'
      k.at(0, y, 0, 0, () => {
        k.box(0, -0.06, 0.06, w + 0.08, 0.12, 0.17, '#a9a397')
        sheet(k, -w / 2, w / 2, 0, top, 0.012, white)
        for (const s of [-1, 1]) k.box(s * (w / 2 - 0.035), top / 2, 0.03, 0.07, top, 0.06, white)
        for (const h of [2.03, top - 0.03]) k.box(0, h, 0.03, w - 0.1, 0.06, 0.06, white)
        sheet(k, -0.42, 0.42, 2.07, top - 0.06, 0.018, glazed ? glass : '#e3e2dc')
        k.box(0, 1, 0.018, 0.84, 1.98, 0.02, '#e6e6e2')
        for (const s of [-1, 1])
          for (const [low, high] of glazed
            ? [
                [0.18, 0.72],
                [0.98, 1.88],
              ]
            : [
                [0.14, 0.74],
                [0.96, 1.5],
                [1.6, 1.9],
              ])
            sheet(
              k,
              s * 0.195 - 0.135,
              s * 0.195 + 0.135,
              low,
              high,
              0.031,
              glazed && low > 0.9 ? glass : '#d3d3cd'
            )
        k.box(0, 0.85, 0.034, 0.26, 0.05, 0.01, 'metal:#a8935a')
        k.box(-0.35, 1, 0.045, 0.04, 0.12, 0.04, 'metal:#a8935a')
      })
    })
  )
}
