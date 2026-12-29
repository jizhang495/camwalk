import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { paintBirch } from '../birchVerges'
import { clippedHedge } from '../clippedHedge'
import { onEdge } from '../gwydirParts'
import { panel, sheet } from '../homeFinish'
import type { Place } from '../placePainters'
import { arches, blueBrick, buffBrick, courtPaving } from '../thodayCourtsParts'
import { birches, corners, front, lamp, paving, planterHigh, planters, rail, wedge } from './plans/briggsCourt'

// The ground of Bill Briggs Court. John Sutton's picture of 5 January 2018 shows dark block
// paving, two raised brick planters with birches and a clipped hedge, a board, a black lamp
// post and a steel rail: https://www.geograph.org.uk/photo/5643827
// Their places are measured in it to about a metre. The paving behind the street range and its
// arch is an estimate from the level ground in the height survey of 2019.
const rearYard = 'pavers:#6f6864'

function planter(k: Kit, plan: (typeof planters)[number], sign: boolean) {
  const ring = corners(plan),
    centre = front((plan.s[0] + plan.s[1]) / 2, (plan.r[0] + plan.r[1]) / 2)
  rigid(k, k.ground(...centre), () => {
    ring.forEach((_, i) => {
      // Left to right as seen from outside.
      const [a, b] = [ring[(i + 1) % 4], ring[i]]
      onEdge(k, b, a, (w) => {
        // Darker foot and a narrow weathered course under the coping.
        panel(k, 0, w, -0.12, 0.3, 0, buffBrick, 0, 0.22, 0.68)
        panel(k, 0, w, 0.3, 0.375, 0, blueBrick, 0, 0.7)
        panel(k, 0, w, 0.375, planterHigh - 0.16, 0, buffBrick, 0, 0.7)
        panel(k, 0, w, planterHigh - 0.16, planterHigh - 0.1, 0, arches, 0, 0.52, 0.34)
        // Bricks on edge round the top.
        k.box(w / 2, planterHigh - 0.05, -0.1, w + 0.04, 0.1, 0.24, '#504839')
        const n = Math.round(w / 0.08)
        for (let j = 1; j < n; j++)
          sheet(k, (j * w) / n - 0.005, (j * w) / n + 0.005, planterHigh - 0.1, planterHigh, 0.022, '#29261e')
        if (sign && i === 3) {
          k.box(w * 0.39, 0.5, 0.012, 0.54, 0.16, 0.02, '#bdbfbc')
          k.sign(w * 0.39, 0.5, 0.024, 0.52, 0.14, 'NO PARKING', '#d0d4d3', '#141719', 0, { border: false })
        }
      })
    })
    const y = planterHigh - 0.07
    const soil = ring.map(([x, z]): [number, number, number] => [x, y, z])
    k.tri(soil[0], soil[1], soil[2], 'soil:#54463a')
    k.tri(soil[0], soil[2], soil[3], 'soil:#54463a')
  })
}
function shrubs(k: Kit, list: [s: number, r: number, wide: number, high: number][], tint: string) {
  const leaf = foliage(tint)
  list.forEach(([s, r, wide, high], i) => {
    const [x, z] = front(s, r)
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, planterHigh - 0.1, z], wide, high, leaf, { seed: i * 2.3 + s, cards: 60, size: 0.24 })
    )
  })
}
function post(k: Kit) {
  const [x, z] = lamp
  rigid(k, k.ground(x, z), () =>
    k.at(x, planterHigh - 0.1, z, 0, () => {
      k.cyl(0, 0.45, 0, 0.06, 0.075, 0.9, '#1d1f21', 10)
      k.cyl(0, 2.2, 0, 0.036, 0.042, 2.6, '#1d1f21', 9)
      k.cyl(0, 3.52, 0, 0.09, 0.05, 0.08, '#1d1f21', 10)
      k.cyl(0, 3.74, 0, 0.17, 0.1, 0.36, '#cfe6d6', 10)
      k.cyl(0, 3.96, 0, 0.06, 0.24, 0.09, '#1d1f21', 10)
    })
  )
}

const place: Place = {
  // The court has one surface from wall to wall, which paint() lays.
  ribbon() {},
  *paint(k) {
    terrain(k, () => {
      // The first two rings are the forecourt. Keep the existing paving
      // behind the stores and in the wide arch on Ross Street.
      paving.forEach((ring, i) => k.convexGround(ring, 0.014, i < 2 ? courtPaving : rearYard))
      // The car park of the Community Centre runs at a small angle to the court. Close the wedge between them.
      k.convexGround(wedge, 0.006, courtPaving)
    })
    yield
    planters.forEach((p, i) => planter(k, p, i === 0))
    // The hedge rises about 0.8 m above the coping, rounding off beside the birch.
    clippedHedge(k, [front(6.84, 5.68), front(6.84, 7.23)], planterHigh + 0.82, 0.99, '#625143')
    shrubs(k, [[6.84, 7.32, 0.98, 0.88]], '#625143')
    shrubs(
      k,
      [
        [9.2, 6.4, 0.9, 0.6],
        [8.2, 5.95, 0.8, 0.5],
        [8.12, 8.05, 1, 0.44],
        [4.6, 2.5, 0.6, 0.3],
        [0.3, 2.8, 0.8, 0.35],
        [-0.8, 2.8, 0.7, 0.4],
      ],
      '#66794a'
    )
    yield
    for (const [at, high] of birches) {
      // The trunks rise from the soil of the planters.
      k.at(0, planterHigh - 0.12, 0, 0, () => paintBirch(k, at, high))
      yield
    }
    post(k)
    const [[a, b], [c, d]] = rail,
      level = k.ground((a + c) / 2, (b + d) / 2)
    rigid(k, level, () => {
      for (const h of [0.5, 1]) k.rod(a, h, b, c, h, d, 0.024, '#aab0b2', 7)
      for (const [x, z] of rail as Vec2[]) k.cyl(x, 0.48, z, 0.026, 0.026, 1.02, '#a1a7a9', 7)
    })
  },
}
export default place
