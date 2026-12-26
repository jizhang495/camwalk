import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { length } from '../../streetPlan'
import { lamp } from '../libraryGrounds'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { along, hedge, pave } from '../placeParts'
import { thicket } from '../ruralParts'
import { cycleRow } from '../stEdmundsCycles'
import {
  asphalt,
  cars,
  divisions,
  hedges,
  kerbs,
  lamps,
  mouthLines,
  posts,
  service,
  stands,
  tables,
  topiary,
  turf,
  walkwayLine,
  yardDivisions,
  yards,
  yellow,
} from './plans/libraryApproach'

// The drive of the University Library from West Road, its bays and car park.
// https://commons.wikimedia.org/wiki/File:Towards_the_University_Library_-_geograph.org.uk_-_7850245.jpg
// (15 August 2024: tall hedges, young trees, timber posts and worn yellow lines)
// https://commons.wikimedia.org/wiki/File:University_Library_car_park_-_geograph.org.uk_-_712500.jpg
// (22 February 2008: planes, rows of bays, the lawns and their kerbs)
// https://commons.wikimedia.org/wiki/File:Between_Clare_College_and_The_Library_-_geograph.org.uk_-_3922425.jpg
// (12 January 2014: the white line, the walkway on the library side, a beech hedge far off)
// https://commons.wikimedia.org/wiki/File:Cambridge_University_Library_-_geograph.org.uk_-_712521.jpg
// (22 February 2008: the clipped yew and the car park behind it)
// Estimates: the pitch of the bays, every car, the posts, the cycle hoops, the
// exact place of each lamp and tree, and the hedges round the lodge and 22 West Road.
const tarmac = 'asphalt:#a9a69f',
  grass = 'grass:#78a556',
  white = 'marking:#d3cfc3',
  gold = 'marking:#c7a548',
  stone = 'portland:#aaa79f'

/** Flat painted line. It lies on the asphalt over every change in grade. */
function stripe(k: Kit, a: Vec2, b: Vec2, wide: number, finish: string) {
  const long = length(a, b),
    n = Math.max(1, Math.round(long / 12))
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n
    k.box(
      a[0] + (b[0] - a[0]) * t,
      -0.008,
      a[1] + (b[1] - a[1]) * t,
      long / n + 0.01,
      0.006,
      wide,
      finish,
      0,
      Math.atan2(a[1] - b[1], b[0] - a[0])
    )
  }
}
function beside(line: Vec2[], out: number): Vec2[] {
  const n = (a: Vec2, b: Vec2): Vec2 => [(a[1] - b[1]) / length(a, b), (b[0] - a[0]) / length(a, b)]
  return line.map((p, i) => {
    const [u, v] = [n(line[i && i - 1], line[i || 1]), n(line[Math.min(i, line.length - 2)], line[i + 1] ?? p)]
    const scale = out / Math.max(0.5, 1 + u[0] * v[0] + u[1] * v[1])
    return [p[0] + (u[0] + v[0]) * scale, p[1] + (u[1] + v[1]) * scale]
  })
}

function* ground(k: Kit) {
  for (const ring of turf) {
    pave(k, ring, -0.03, grass)
    yield
  }
  for (const ring of service) pave(k, ring, -0.026, tarmac)
  yield
  for (const ring of yards) pave(k, ring, -0.0135, tarmac)
  yield
  for (const ring of asphalt) {
    pave(k, ring, -0.0135, tarmac)
    yield
  }
  for (const [from, to] of tables) {
    const x = (z: number) => (z > 0 ? -594.35 + (z - 60) * 0.0235 : -596.2)
    const w = from > 0 ? 2.1 : 3.4
    pave(
      k,
      [
        [x(from) - w, from],
        [x(from) + w, from],
        [x(to) + w, to],
        [x(to) - w, to],
      ],
      -0.0105,
      'asphalt:#c9c3b8'
    )
  }
  yield
  terrain(k, () => {
    for (const { from, to } of [...divisions, ...yardDivisions]) stripe(k, from, to, 0.09, white)
    for (const line of mouthLines) stripe(k, line[0], line[1], 0.1, white)
    walkwayLine.slice(1).forEach((b, i) => stripe(k, walkwayLine[i], b, 0.14, white))
    for (const edge of yellow)
      for (const out of [0.28, 0.43]) {
        const line = beside(edge, out)
        line.slice(1).forEach((b, i) => stripe(k, line[i], b, 0.055, gold))
      }
  })
  yield
  for (const line of kerbs) {
    along(k, line, 0.915, (size) => k.box(0, 0.005, 0, size - 0.01, 0.17, 0.14, stone))
    yield
  }
}

const leaves = {
  hornbeam: { core: ['#728f45', '#7c9a4b'], tints: ['#cadb97', '#b7cd88', '#d8e2a0', '#a6c07c'] },
  beech: { core: ['#7f8f4b', '#8b8a50'], tints: ['#d2da98', '#c0ca88', '#dccb90', '#b2c280'] },
}
function* planting(k: Kit) {
  for (const { name, line, height, depth, kind } of hedges) {
    if (kind === 'garden') hedge(k, line, height, depth, '#4d6b39')
    else {
      // The leafy side of a thicket lies on the right of its line.
      const open = name === 'west' || name === 'lawn-west' ? [...line].reverse() : line
      const tall = kind === 'hornbeam'
      thicket(k, open, depth * 0.9, height * 0.97, {
        ...leaves[kind],
        rough: 0.045,
        sprays: tall ? 7 : 11,
        size: tall ? 0.5 : 0.34,
      })
    }
    yield
  }
  const { at, height, width } = topiary
  rigid(k, k.ground(at[0], at[1]), () =>
    leafyShrub(k, [at[0], -0.05, at[1]], width, height, foliage('#3c4d26'), {
      seed: 2,
      sides: 14,
      size: 0.36,
      cards: 1100,
    })
  )
  yield
}

function* paint(k: Kit) {
  yield* ground(k)
  yield* planting(k)
  for (const car of cars) {
    terrain(k, () => parkedCar(k, car))
    yield
  }
  terrain(k, () => {
    for (const at of lamps) lamp(k, at)
    // Square posts with a groove below the top keep cars off the verge.
    for (const [x, z] of posts) {
      k.box(x, 0.42, z, 0.13, 1, 0.13, 'matte:#84745c')
      k.box(x, 0.78, z, 0.136, 0.035, 0.136, 'matte:#5d5140')
      k.box(x, 0.925, z, 0.1, 0.03, 0.1, 'matte:#9a8a70')
    }
  })
  yield
  for (const { from, to, n } of stands) {
    const x = (from[0] + to[0]) / 2
    cycleRow(k, x, from[1], to[1], (to[1] - from[1]) / n, (i) => [1, 0, 2, 1, 0, 0, 1, 2, 0][i % 9])
    yield
  }
}
export default { paint } satisfies Place
