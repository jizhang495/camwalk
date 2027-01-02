import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { bayFacets, casement, onFacet, paintBay } from '../homeFronts'
import { homePlans, toWorld, type HomePlan } from '../homePlan'
import { homeGables } from '../homeVillaPlan'
import type { Place } from '../placePainters'
import { wallIvy } from '../wallIvy'
import { wingBay } from './plans/huntingdonHalifax'

// The earlier views of 106, 108 and 116 give the broad layout of the
// gardens. The July 2026 listing at 104 shows a much darker, mature
// tree in the adjoining plot. See the site records for the evidence.
function bush(k: Kit, home: HomePlan, u: number, v: number, h: number, tint: string) {
  const [x, z] = toWorld(home.frame, [u, -v])
  rigid(k, k.ground(x, z), () =>
    leafyShrub(k, [x, -0.02, z], h * 1.13, h, foliage(tint), {
      seed: u + v,
      cards: h > 0.8 ? 42 : 18,
      sides: 6,
      size: 0.16 + 0.19 * h,
    })
  )
}

// The planting at 108 follows the same line and ground as each clipped hedge.
// Shade the box beds with smaller sprigs and the two flanking hedges with
// longer growth that hangs down the garden side.
function parterre(k: Kit, house: HomePlan) {
  const { frame, garden } = house
  terrain(k, () =>
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      k.convexGround(
        [
          [0.44, 1.35],
          [0.44, 10.57],
          [5.89, 10.57],
          [5.89, 1.35],
        ],
        -0.023,
        'aggregate:#877e71'
      )
    })
  )
  wall(k, house, () => {
    for (const { kind, a, b, height, thick } of garden!.items) {
      if (kind !== 'hedge') continue
      const tall = height > 1
      const [left, right] = tall && a[0] < 1 ? [b, a] : [a, b]
      onFacet(k, [left[0], -left[1]], [right[0], -right[1]], (span) => {
        const top = height + 0.06,
          low = height - (tall ? 0.72 : 0.18)
        wallIvy(
          k,
          108 + a[0] * 17 + b[1] * 23,
          [
            [0.03, low],
            [span - 0.03, low],
            [span - 0.03, top],
            [0.03, top],
          ],
          tall ? '#7d9145' : '#90aa43',
          { close: false, size: tall ? 0.37 : 0.22, each: 8, out: () => (tall ? thick / 2 - 0.065 : -0.11) }
        )
      })
    }
  })
}

function wall(k: Kit, { frame, datum }: HomePlan, paint: () => void) {
  rigid(k, datum, () => k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), paint))
}

// At 102 and 104 the basement windows follow all three facets. The
// standard cellar lights would sit out of sight on the wall behind.
function basement(k: Kit, house: HomePlan) {
  const line = bayFacets(house.bay!)
  const frame = '#e7e4da'
  wall(k, house, () => {
    for (let i = 1; i < line.length; i++)
      onFacet(k, line[i - 1], line[i], (span) => {
        const w = span - (i === 2 ? 0.32 : 0.67)
        casement(k, span / 2, 0.11, w, 1.17, 0.012, 1, 'plain', frame, house.seed)
        k.box(span / 2, 0.71, 0.043, w, 0.053, 0.046, frame)
        if (i === 2) k.box(span / 2, 0.71, 0.047, 0.027, 1.13, 0.026, frame)
        k.box(span / 2, 1.58, 0.021, span + 0.045, 0.075, 0.083, '#ddc59c')
      })
  })
}

// Low cast iron crests stand just above each of the shallow slate hips.
function crest(k: Kit, house: HomePlan) {
  const iron = 'metal:#343336'
  const brick = 'brick:#9a5436'
  wall(k, house, () => {
    const x = house.bay!.centre
    for (const y of [6.19, 6.34]) k.box(x, y, 0.32, 1.83, 0.024, 0.028, iron)
    for (let i = -5; i <= 5; i++) k.box(x + 0.18 * i, 6.25, 0.32, 0.023, i % 5 ? 0.3 : 0.38, 0.023, iron)
    for (const { about } of homeGables(house)) {
      const middle = (about.u0 + about.u1) / 2
      k.box(middle, about.base + 2.07, 0.015, 1.12, 0.19, 0.055, brick)
      k.box(middle, about.base + 1.24, -0.009, 1, 0.05, 0.063, '#ddd9cf')
    }
    for (const s of [-1, 1])
      k.box(house.door + s * 0.34, 2.84, 0.035, 0.689, 0.218, 0.095, brick, 0, 0, -s * 0.108)
  })
}

export default {
  *paint(k) {
    const [house] = homePlans.get('w158284473')!
    const { frame } = house
    // A third, single-storey bay stands on the extension behind the box hedge.
    wall(k, house, () =>
      paintBay(
        k,
        house,
        {
          shape: 'canted',
          ...wingBay,
          top: 'flat',
          storeys: 1,
          pier: 0.21,
          lights: 1,
          paint: '#ece7de',
        },
        0,
        { lower: 2.59, upper: 5.38 }
      )
    )
    terrain(k, () =>
      k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
        k.convexGround(
          [
            [5.29, 1.43],
            [5.29, 11.5],
            [12.52, 11.5],
            [12.52, 1.43],
          ],
          -0.013,
          'aggregate:#b6aca7'
        )
      })
    )
    for (const [u, v, h] of [
      [1.79, 1.27, 1.98],
      [1.55, 3.9, 2.12],
      [1.1, 6.03, 1.95],
      [1.8, 8.56, 1.71],
      [2.39, 2.8, 0.88],
      [5.52, 0.8, 0.73],
      [8.81, 0.65, 0.9],
      [11.2, 0.72, 1.22],
      [12.28, 5.91, 1.6],
      [12.6, 3.52, 1.86],
      [9.08, 6.1, 0.45],
      [9.71, 6.15, 0.42],
      [10.32, 6.32, 0.39],
    ]) {
      bush(k, house, u, v, h, '#50703c')
      yield
    }

    const villas = homePlans.get('w158285898')!
    for (const h of villas) crest(k, h)
    const box = villas[3]
    for (const [u, v, h] of [
      [1.05, 1.28, 1.65],
      [3.62, 0.98, 1.99],
      [1.24, 3.63, 0.46],
      [3.52, 3.7, 0.44],
      [1.72, 4.28, 0.58],
      [2.94, 4.17, 0.5],
      [2.48, 5.62, 0.62],
      [3.2, 6.83, 0.49],
      [1.54, 7.23, 0.56],
      [1.39, 7.95, 0.58],
      [3.45, 7.85, 0.55],
    ]) {
      bush(k, box, u, v, h, v > 3 ? '#75933d' : '#6b833d')
      yield
    }
    parterre(k, box)
    yield
    for (const [u, v, h] of [
      [2.37, 1.1, 0.66],
      [3.39, 3.85, 0.92],
      [4.39, 4.7, 1.17],
      [3, 6.4, 0.88],
      [5.78, 7.78, 1.59],
      [4.6, 8.52, 0.85],
      [5.08, 5.67, 1.42],
      [5.7, 3.19, 1.74],
      [4.06, 6.65, 1.15],
      [4.96, 9.23, 1.26],
    ]) {
      bush(k, villas[4], u, v, h, '#668347')
      yield
    }
    const pair = homePlans.get('w158280924')!
    for (const h of pair) basement(k, h)
    for (const [u, v, h] of [
      [7.65, 4.9, 1.42],
      [7.04, 6.52, 1.09],
      [7.7, 7.56, 1.1],
    ])
      bush(k, pair[0], u, v, h, '#4b6833')
  },
} satisfies Place
