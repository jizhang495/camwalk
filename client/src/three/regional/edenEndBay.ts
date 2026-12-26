import type { Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { side } from './fitzroyParts'
import { coat, face, flat, type Coat, type Point } from './homeFinish'
import { paintImposts, paintReveals, paintWall, type Hole } from './homeFronts'
import { homePlans, toWorld } from './homePlan'
import { terraceOpening } from './homeTerrace'
import { openings } from './suburbanHome'

// The north end of 64 Eden Street. The map gives its last 2.7 m to Eden Court, which ends
// 9.4 m from its own north corner in the 1 m survey. The rest of the house is in
// streets/w165503471.ts, so this part takes its openings, brick and slates from No. 65.

/** Heights over the datum of the houses, and metres behind the front. */
const deep = { ridge: 3.7, main: 7.4, tall: 10.4, low: 11.1 },
  high = { rear: 5.4, eaves: 4.8, lean: 3.8, foot: 3 }

/** FROM and TO are places along the front of Eden Court, LEVEL is its foundation. */
export function endBay(k: Kit, from: number, to: number, level: number) {
  const next = homePlans.get('w172031008')![1],
    { options, eaves, ridge, datum } = next,
    live = k.scope === 'district',
    front = next.main.edges.find((e) => e.face === 'front')!,
    brick = coat(options.wall!),
    paint = () => brick,
    w = to - from,
    base = live ? -0.6 : 0
  // No. 65 is this house in a mirror, a full width of 4.9 m farther along.
  const mirrored = next.wide + 0.057
  const holes = openings(next, next.main, front, live).flatMap((o): Hole[] => {
    const x = mirrored - o.x
    if (x + o.w / 2 > w) return []
    if (o.kind !== 'round') return [{ ...o, x }]
    const [X, Z] = toWorld(next.frame, [x - mirrored, -0.3])
    return [{ ...o, x, low: live ? walkHeight(X, Z) - datum + 0.07 : o.low, colour: '#26282b' }]
  })
  k.at(0, live ? datum - level : 0, 0, 0, () => {
    side(k, [from, 0], [to, 0], () => {
      const tops: [number, number][] = [
        [0, eaves],
        [w, eaves],
      ]
      paintWall(k, { w, base, tops, holes, paint, reveal: flat(options.reveals!) })
      for (const o of holes) {
        paintReveals(k, o, w, options.reveals!)
        if (o.kind === 'round') paintImposts(k, o, w, options.imposts!)
        terraceOpening(k, next, o, paint, true)
      }
    })
    const walls: [number, number, number][] = [
      [deep.tall, high.lean - 0.1, high.eaves],
      [deep.low, base, high.foot],
    ]
    for (const [d, low, top] of walls)
      side(k, [to, d], [from, d], () =>
        paintWall(k, {
          w,
          base: low,
          tops: [
            [0, top],
            [w, top],
          ],
          paint,
        })
      )
    const slates: Coat = coat(options.cover ?? 'slate')
    /** One slope from its lower edge to its upper edge. */
    const slope = (d0: number, y0: number, d1: number, y1: number) => {
      const long = Math.hypot(d1 - d0, y1 - y0),
        ring: Point[] = [
          [from, y0, -d0],
          [to, y0, -d0],
          [to, y1, -d1],
          [from, y1, -d1],
        ]
      if (d1 < d0) ring.reverse()
      face(
        k,
        ring,
        slates,
        ring.map(([x, y]) => [x, (y - y0 < 1e-6 ? 0 : 1) * long])
      )
    }
    const out = options.overhang ?? 0.24,
      fall = (ridge - eaves) / deep.ridge
    slope(-out, eaves - out * fall, deep.ridge, ridge)
    slope(deep.main + out, eaves - out * fall, deep.ridge, ridge)
    slope(deep.tall + 0.1, high.eaves - 0.02, deep.main, high.rear)
    slope(deep.low + 0.1, high.foot - 0.1, deep.tall, high.lean)
    const x = (from + to) / 2
    k.box(x, ridge + 0.02, -deep.ridge, w, 0.09, 0.2, '#5e5f62')
    // The gutter of the other part begins where the outline of Eden Court ends, 0.2 m farther on.
    k.box(x + 0.1, eaves - out * fall - 0.075, out / 2, w + 0.2, 0.17, out, options.trim ?? '#e9e8e1')
    k.box(x + 0.1, eaves - out * fall - 0.028, out + 0.046, w + 0.2, 0.078, 0.092, options.gutter!)
    k.box(x, high.eaves - 0.05, -deep.tall - 0.14, w, 0.078, 0.092, options.gutter!)
    k.box(x, high.foot - 0.13, -deep.low - 0.14, w, 0.078, 0.092, options.gutter!)
  })
}
