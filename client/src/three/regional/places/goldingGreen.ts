import { rigid, terrain, type Kit } from '../../kit'
import { homePlans } from '../homePlan'
import { foliage, leafyShrub } from '../../plants'
import { boardFence, hedge, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import plan, { apron, conifers, dogBin, drive, gardens, lanterns, shrubs } from './plans/goldingGreen'

// What stands between the homes of Golding Road. The street file w4196875.ts has the homes,
// their garden walls, the grass at the kerbs, the street lamps and the parked cars.
//
// Post with a white drum, big false acacia, shrubs and the white cupboards beside the doors,
// 25 September 2016: https://www.geograph.org.uk/photo/5130487
// The same posts, slab paths and cupboards in Ashbury Close, 2 February 2019 and 12 June 2024:
// https://www.geograph.org.uk/photo/6042063 https://www.geograph.org.uk/photo/7795785
// Evergreens before the garage of No. 2 and trees of the verges, 27 July 2009 and 13 September 2017:
// https://www.geograph.org.uk/photo/1417466 https://www.geograph.org.uk/photo/5535619
//
// Estimates: which posts of the survey carry a lantern, the finish of the garage yard, the
// height of the bin, and the cupboards on the fronts which no photograph shows.
const black = 'metal:#24272a',
  drum = '#eeeee8',
  steel = 'metal:#a7acad',
  white = '#e4e4dd',
  tarmac = 'asphalt:#a5a29d'

export function lantern(k: Kit, x: number, z: number) {
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0.6, () => {
      k.cyl(0, 0.45, 0, 0.062, 0.068, 1.1, black, 10)
      k.cyl(0, 2.7, 0, 0.036, 0.042, 3.5, black, 8)
      k.cyl(0, 4.47, 0, 0.09, 0.05, 0.08, black, 10)
      k.cyl(0, 4.63, 0, 0.25, 0.235, 0.24, drum, 16)
      k.cyl(0, 4.8, 0, 0.255, 0.265, 0.12, steel, 16)
      k.cyl(0, 4.875, 0, 0.12, 0.24, 0.03, steel, 12)
      k.box(0, 1.75, 0.05, 0.2, 0.28, 0.012, white)
    })
  )
}

/** Meter cupboard beside the store door of each house. The end house of 2016 has two. */
const cupboards: [id: string, at: number[][]][] = [
  ['w172659381', [[1.32], [1.32], [1.32]]],
  ['w172659400', [[1.3, 1.92], [1.32], [1.32], [1.32]]],
  ['w172659401', [[1.32], [1.32], [1.32]]],
  ['w173042224', [[1.32]]],
  ['w173042226', [[1.4]]],
  ['w172660670', [[1.4]]],
  ['w173038163', [[4.28]]],
  ['w173038164', [[1.5]]],
  ['w173042212', [[1.3]]],
  ['w173042220', [[1.32]]],
  ['w173042209', [[1.3]]],
  ['w173042219', [[1.3]]],
]
export function meters(k: Kit, id: string, at: number[][]) {
  homePlans.get(id)?.forEach(({ frame, datum }, i) =>
    rigid(k, datum, () =>
      k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
        for (const u of at[i] ?? []) {
          k.box(u, 1.02, 0.02, 0.46, 0.68, 0.05, white)
          k.box(u, 1.02, 0.05, 0.4, 0.62, 0.012, '#efefe9')
          k.box(u + 0.15, 1.02, 0.06, 0.03, 0.05, 0.012, '#55585a')
        }
      })
    )
  )
}

export default {
  // The tarmac path past the doors of 29 to 47. It squeezes between two house corners.
  ribbon(k, _f, _i, { point }) {
    const [l, r] = [0.95, -0.95].map((side) => [point(0, side, -0.021), point(1, side, -0.021)])
    k.tri(l[0], l[1], r[1], tarmac)
    k.tri(l[0], r[1], r[0], tarmac)
  },
  *paint(k) {
    for (const [x, z] of lanterns) lantern(k, x, z)
    yield
    for (const [id, at] of cupboards) meters(k, id, at)
    yield
    for (const [i, [x, z, size]] of shrubs.entries())
      shrub(k, x, z, size, ['#6f8a48', '#55763f', '#5f8047'][i % 3])
    yield
    // Taller than wide, bright green, with their skirts over the fence.
    for (const [x, z, size] of conifers)
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.05, z], 1.15 * size, size, foliage('#7fae49'), { seed: (x * 5 + z) % 6 })
      )
    yield
    for (const [name, line, depth, height] of plan.walls)
      if (name === 'hedge') hedge(k, line, height, depth, '#5a7a44')
    yield
    for (const [i, [, a, b]] of gardens.entries()) {
      boardFence(k, [a, b], 1.7, ['#8a7a64', '#7d7262', '#93836b'][i % 3])
      if (i % 4 === 3) yield
    }
    yield
    pave(k, drive, -0.024, 'herringbone:#d2b79c')
    // The doors of the garages open on to the service road.
    const [[ax, az], [bx, bz]] = apron
    const d = Math.hypot(bx - ax, bz - az)
    const [nx, nz] = [((az - bz) / d) * 1.45, ((bx - ax) / d) * 1.45]
    pave(
      k,
      [
        [ax, az],
        [bx, bz],
        [bx + nx, bz + nz],
        [ax + nx, az + nz],
      ],
      -0.026,
      'asphalt:#c6c1b7'
    )
    const [x, z] = dogBin
    terrain(k, () =>
      k.at(x, 0, z, 0.93, () => {
        k.cyl(0, 0.5, -0.11, 0.028, 0.028, 1.05, black, 8)
        k.box(0, 0.78, 0.03, 0.3, 0.44, 0.24, '#b5302b')
        k.box(0, 1.02, 0.03, 0.32, 0.05, 0.27, '#8f2521')
        k.box(0, 0.84, 0.152, 0.17, 0.13, 0.006, white)
      })
    )
  },
} satisfies Place
