import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import type { Place } from '../placePainters'
import { stand } from '../yardParts'
import { basket, benches, bollard, yaw } from './plans/eddingtonSeats'

// The flared seats and rounded spines wrap long timber slats around
// recessed dark end plates. Each section runs from one foot to the other.
type Section = [across: number, height: number, boards: number][]
const seat: Section = [
  [-0.285, -0.045, 8],
  [-0.368, 0.355, 1],
  [-0.355, 0.399, 1],
  [-0.307, 0.416, 6],
  [0, 0.396, 6],
  [0.307, 0.416, 1],
  [0.355, 0.399, 1],
  [0.368, 0.355, 8],
  [0.285, -0.045, 0],
]
const spine: Section = [
  [0.119, 0.4, 8],
  [0.167, 0.826, 1],
  [0.19, 0.87, 1],
  [0.235, 0.89, 1],
  [0.28, 0.87, 1],
  [0.305, 0.826, 8],
  [0.353, 0.4, 0],
]
const boards = ['#a46e4c', '#af805c', '#9c6d50', '#b08059', '#aa7956']

function wrap(k: Kit, length: number, profile: Section) {
  const plate = 'matte:#493e38'
  const x = length / 2 - 0.012
  for (let i = 0; i < profile.length - 1; i++) {
    const [z, y, n] = profile[i],
      [v, u] = profile[i + 1]
    const rise = u - y,
      run = v - z,
      span = Math.hypot(rise, run)
    // Dark metal inside the joints and across the ends.
    k.tri([-x, y, z], [-x, u, v], [x, u, v], plate)
    k.tri([-x, y, z], [x, u, v], [x, y, z], plate)
    if (i) {
      const [a, b] = profile[0]
      k.tri([x, b, a], [x, y, z], [x, u, v], plate)
      k.tri([-x, b, a], [-x, u, v], [-x, y, z], plate)
    }
    for (let j = 0; j < n; j++) {
      const t = (j + 0.5) / n
      k.box(
        0,
        y + rise * t + (0.012 * run) / span,
        z + run * t - (0.012 * rise) / span,
        length,
        0.031,
        span / n - 0.005,
        boards[(i + 3 * j) % boards.length],
        -Math.atan2(rise, run)
      )
    }
  }
}

// Keep the two mapped stems. The western collar straddles the -21 mm
// footway ribbon above the -34 mm field. Both collars are walkable.
const trees: Vec2[] = [
  [-2022.7, -1586.2],
  [-2039.1, -1589.8],
]

function pit(k: Kit) {
  function strip(a: number, b: number, c: number, d: number, height: number, finish: string) {
    k.convexGround(
      [
        [a, c],
        [a, d],
        [b, d],
        [b, c],
      ],
      height,
      finish
    )
  }
  function rim(inner: number, outer: number, y: number, finish: string) {
    strip(-outer, outer, -outer, -inner, y, finish)
    strip(-outer, outer, inner, outer, y, finish)
    strip(-outer, -inner, -inner, inner, y, finish)
    strip(inner, outer, -inner, inner, y, finish)
  }
  strip(-0.52, 0.52, -0.52, 0.52, -0.013, 'aggregate:#796049')
  rim(0.52, 0.553, -0.008, 'metal:#665549')
  rim(0.553, 0.88, -0.013, 'flags:#e3e1cf')
}

function* paint(k: Kit) {
  for (const { centre, angle, length, back } of benches) {
    stand(k, centre, angle, () => {
      k.at(0, -0.034, 0, 0, () => {
        wrap(k, length, seat)
        wrap(k, back, spine)
      })
    })
    yield
  }
  for (const tree of trees) {
    stand(k, tree, yaw, () => pit(k))
    yield
  }
  stand(k, basket, yaw, () => {
    k.cyl(0, 0.245, 0, 0.246, 0.208, 0.646, 'matte:#292929')
    k.cyl(0, 0.584, 0, 0.261, 0.252, 0.057, 'enamel:#343534')
    k.cyl(0, 0.612, 0, 0.225, 0.225, 0.005, 'matte:#141413')
  })
  // The pale corner post faces out to Eddington Avenue. Leave the
  // supermarket approach and pedestrian meeting point unobstructed.
  stand(k, bollard, yaw, () => {
    k.box(0, 0.412, 0, 0.29, 1.04, 0.29, 'castConcrete:#d9ddde')
    k.cyl(0.146, 0.764, 0, 0.053, 0.053, 0.014, 'metal:#a4a29c', 12, 0, 0, Math.PI / 2)
    k.cyl(0.154, 0.764, 0, 0.035, 0.035, 0.005, 'matte:#595a58', 12, 0, 0, Math.PI / 2)
  })
}

export default { paint } satisfies Place
