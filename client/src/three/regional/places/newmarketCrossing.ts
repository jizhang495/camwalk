import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { terrain, type Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import { across, signal, zigzag } from '../coleridgeRoadParts'
import { guardRail } from '../graftonFittingsParts'
import { cycle } from '../madingleyFurniture'
import { bend, blisters, kerb } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { lampColumn, pave } from '../placeParts'
import { stand, stripe } from '../yardParts'
import { offset } from '../yardPlan'
import { lamp, rail, signals } from './plans/newmarketCrossing'

// Looking east from Elizabeth Way. Black guard rail, signal heads, cycle
// stripe and yellow stop box in N Chadwick, 16 February 2015
// https://www.geograph.org.uk/photo/4372868
// Mr Ignavy, 27 October 2020, shows the low kerb, paired heads and zigzags
// https://www.geograph.org.uk/photo/6660596
// Current OSM w53584050 still has a single bicycle and pedestrian crossing
// with studs and an island. Only add detail on top of the existing ribbons.
const way = (id: string) => region.roads.find((f) => f.id === id)!.points
const west = way('w54563642'),
  east = way('w4188078'),
  crossing = way('w53584050')

// © OpenStreetMap contributors, ODbL. w1459425489 and w1459425488
// (18 December 2025), clipped at the Elizabeth Way apron and the end of
// the first straight east of the crossing. Ease the two open ends down
// into the adjoining surfaces. The corner radii are estimates.
function island(k: Kit, line: Vec2[]) {
  // Lighter aggregate on the refuge, with a darker vertical kerb face.
  pave(k, line, 0.013, 'asphalt:#c0b7a8')
  const lift = line.map((_, i) => (i === 0 || i === line.length - 1 ? 0.2 : 0.72))
  terrain(k, () => kerb(k, { line, lift }, 1, false, 'stone:#acaba2'))
}

function* reservations(k: Kit) {
  // prettier-ignore
  island(k, bend([
    1418.14, -506.95, 0, 1420.3, -506.31, 0, 1425.03, -506.01, 0, 1427.03, -506.13, 0,
    1439.45, -508.64, 0, 1465.07, -513.75, 0, 1486.54, -518.1, 0.2, 1487, -516.33, 0.2,
    1465.49, -511.98, 0, 1439.65, -506.67, 0, 1427.2, -503.65, 0, 1424.07, -502.26, 0,
    1420, -500.82, 0, 1418.14, -500.16, 0,
  ]))
  yield
  // prettier-ignore
  island(k, bend([
    1519.71, -525.68, 0, 1517.8, -525.08, 0, 1494.53, -517.76, 0.23,
    1493.62, -519.98, 0.23, 1516.77, -526.91, 0, 1518.69, -527.48, 0,
  ]))
  yield
  guardRail(k, rail, 'enamel:#343434')
}

// Each condensed stroke lies flat against the road. Local +X is ahead
// of the driver, +Z to their right. The road legend is worn in the photo.
function legend(k: Kit) {
  for (const word of ['BUS', 'STOP']) {
    for (const [i, letter] of [...word].entries()) {
      const x = word === 'BUS' ? 1 : -1
      const z = (i - (word.length - 1) / 2) * 0.5
      const stroke = (u: number, v: number, w: number, d: number) =>
        k.box(x + u, -0.003, z + v, w, 0.004, d, 'marking:#bca669')
      if (letter !== 'U') stroke(0.72, 0, 0.09, 0.39)
      if ('BSP'.includes(letter)) stroke(0, 0, 0.09, 0.39)
      if ('BUSO'.includes(letter)) stroke(-0.72, 0, 0.09, 0.39)
      if ('BUOP'.includes(letter)) stroke(0, -0.15, 1.44, 0.09)
      if ('BUO'.includes(letter)) stroke(0, 0.15, 1.44, 0.09)
      if (letter === 'S') stroke(0.36, -0.15, 0.72, 0.09)
      if (letter === 'S' || letter === 'P') stroke(letter === 'P' ? 0.36 : -0.36, 0.15, 0.72, 0.09)
      if (letter === 'T') stroke(0, 0, 1.44, 0.09)
    }
  }
}

// Approximate bay lengths from the Elizabeth Way stop positions
// n533791067 and n533791068. Leave the cycle stripe open through each bay.
function stop(k: Kit, axis: Vec2[], centre: number) {
  const span: Vec2 = [centre - 9, centre + 9]
  const finish = 'marking:#c1a562'
  stripe(k, axis, span, -3.84, { finish, wide: 0.15 })
  stripe(k, axis, span, -0.95, { finish, dash: 1, gap: 1 })
  for (const s of span) stripe(k, [offset(axis, s, -3.84), offset(axis, s, -0.95)], [0, 2.89], 0, { finish })
  const yaw = yawOf(offset(axis, centre, 0), offset(axis, centre + 1, 0))
  stand(k, offset(axis, centre + 2.5, -2.32), yaw, () => legend(k))
}

export default {
  *paint(k) {
    yield* reservations(k)
    yield
    // Heads look back along their approach, with repeaters on the islands.
    // Static green to running traffic, as on Jesus Lane.
    const towardsWest = Math.atan2(-1, 0.23),
      towardsEast = towardsWest + Math.PI
    signal(k, signals[0], [towardsWest], true)
    signal(k, signals[1], [towardsWest, towardsEast], true)
    signal(k, signals[2], [towardsEast, towardsWest], true)
    signal(k, signals[3], [towardsEast], true)
    // Estimated height from the two-storey houses behind the column.
    lampColumn(k, lamp[0], lamp[1], 0.28, 12, 'metal:#686d70')
    yield
    // The mapped path ends 1.3 m inside the game's north kerb. Carry its
    // two dotted edges to both footways without putting a lip across it.
    for (const r of [-1.25, 1.25]) stripe(k, crossing, [0.7, 15.3], r, { wide: 0.1, dash: 0.1, gap: 0.45 })
    const landing = (s: number) => blisters(k, offset(crossing, s, -1.2), offset(crossing, s, 1.2), 0.4)
    terrain(k, () => {
      landing(15.8)
      // Follow the raised southern footway. The northern path is flush.
      k.at(0, 0.033, 0, 0, () => landing(0.42))
    })
    yield
    across(k, east, 81.29, [-3.84, 2.18], 0.22)
    across(k, west, 29.46, [-3.84, 1.85], 0.22)
    for (const r of [-3.49, 0.1]) {
      zigzag(k, east, [71.05, 80.91], r)
      zigzag(k, west, [13.2, 29.08], r)
    }
    yield
    stop(k, east, 61.66)
    stop(k, west, 52.47)
    stripe(k, east, [38.4, 52.25], -2.33)
    stripe(k, west, [61.88, 88], -1.78)
    const [x, z] = offset(west, 62.97, -2.45)
    terrain(k, () => cycle(k, x, z, yawOf(west[2], west[3]) - Math.PI / 2))
  },
} satisfies Place
