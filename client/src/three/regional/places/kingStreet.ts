import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { corners, kerbs, king, pavements, road } from '../kingStreetGround'
import { bay, dashes, layPavement, layRoad, noWaiting } from '../laidPavement'
import { behind, edge } from '../laidStreet'
import { dropped, kerb, low, strip } from '../madingleyRoad'
import { bikes as drawBikes, column, parked, plate, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { cycleStand } from '../stEdmundsCycles'
import { tiled } from '../stationRoadParts'
import { bikes, bollards, cars, fingerPost, islands, lamps, meter, plates, routeSign } from './plans/kingStreet'

// The photographs stand in plans/kingStreet.ts.
const black = 'enamel:#1b1d1f',
  granite = 'stone:#b8babb'

/** Round iron post with a collar and a ball on its head. */
function ironPost(k: Kit, at: Vec2) {
  stand(k, at, 0, () => {
    k.cyl(0, 0.14, 0, 0.082, 0.095, 0.36, black, 10)
    k.cyl(0, 0.52, 0, 0.062, 0.074, 0.76, black, 10)
    k.cyl(0, 0.86, 0, 0.082, 0.082, 0.05, black, 10)
    k.ball(0, 0.945, 0, 0.078, 0.078, 0.078, black)
  })
}

function island(k: Kit, { ring, yaw, posts, hoops }: (typeof islands)[number], i: number) {
  tiled(k, ring, 0.016, 'pavers:#b9b2a5', yaw)
  terrain(k, () => kerb(k, low(dropped([...ring, ring[0]]), 0.6), 1, false, granite))
  for (const p of posts)
    stand(k, p, yaw, () => {
      k.box(0, 0.46, 0, 0.15, 1.04, 0.15, 'matte:#54483d')
      k.box(0, 0.985, 0, 0.1, 0.03, 0.1, 'matte:#6a5c4e')
      k.box(0, 0.78, 0, 0.156, 0.11, 0.156, '#a93a34')
    })
  hoops.forEach((p, j) =>
    stand(k, p, yaw + Math.PI / 2, () => cycleStand(k, i * 9 + j * 5 + 2, [2, 1, 2, 1][(i + j) % 4]))
  )
}

const place: Place = {
  *paint(k) {
    layRoad(k, road)
    // Floor of the covered corner at Belmont Place, under the thresholds and the pavement
    pave(k, [[555.6, -380.6], [555.6, -378], [558.9, -378.6], [558.9, -384.7], [557.2, -383.3], [557, -380.6]], -0.045, 'pavement:#cbc6ba') // prettier-ignore
    yield
    for (const { lay, ...pavement } of pavements) {
      if (!lay) {
        yield* layPavement(k, pavement)
        continue
      }
      tiled(k, [...pavement.kerb, ...pavement.back.slice().reverse()], 0.018, lay, pavement.yaw)
      terrain(k, () => kerb(k, low(dropped(pavement.kerb, pavement.drops), 0.6), -1, false, granite))
      yield
    }
    // Dressed setts along the gutter of the older south side.
    terrain(k, () =>
      strip(k, edge(king, kerbs.south, 144, 2, -0.02), -0.2, 0.02, -0.011, -0.011, 'setts:#9a968e')
    )
    yield
    // No parking on the whole north side and past the narrow part in the west.
    const north = pavements.filter(({ name }) => name === 'manorPlace' || name === 'east')
    for (const { kerb: line } of north) noWaiting(k, line)
    noWaiting(k, edge(king, kerbs.south, 48.5, 3))
    noWaiting(k, corners.carParkWest.slice(0, -2))
    for (const [from, to] of [
      [92, 74.6],
      [145, 104.6],
      [157.4, 151.6],
      [209.4, 169],
    ])
      bay(k, edge(king, kerbs.south, from, to))
    // Traffic from the west gives way to the bend into Manor Street.
    const across: [Vec2, Vec2] = [behind(king, kerbs.south, 3, -0.6), king.at(11.4, -2.3)]
    dashes(k, across, 0.6, 0.3, 0.2)
    dashes(
      k,
      edge(
        king,
        [
          [0, 0.4],
          [130, 0.4],
        ],
        14,
        46
      ),
      2,
      4
    )
    yield
    bollards.forEach((p) => ironPost(k, p))
    for (const { at, yaw } of lamps) column(k, at, yaw, 8.2)
    yield
    for (const [i, one] of islands.entries()) {
      island(k, one, i)
      yield
    }
    parked(k, cars)
    yield
    drawBikes(k, bikes)
    for (const { at, yaw } of plates) plate(k, at, yaw)
    stand(k, meter.at, meter.yaw, () => {
      k.box(0, 0.8, 0, 0.36, 1.7, 0.28, 'enamel:#23272a', 0.03)
      k.box(0, 1.28, 0.143, 0.24, 0.3, 0.012, '#55666c')
      k.box(0, 1.55, 0.143, 0.16, 0.1, 0.012, '#dfe3e2')
    })
    stand(k, fingerPost.at, fingerPost.yaw, () => {
      k.cyl(0, 0.12, 0, 0.075, 0.09, 0.3, black, 10)
      k.cyl(0, 1.4, 0, 0.045, 0.05, 2.9, black, 10)
      k.ball(0, 2.9, 0, 0.07, 0.07, 0.07, black)
      for (const [x, y, turn] of [
        [0.5, 2.72, 0],
        [-0.42, 2.52, 0.2],
        [0.4, 2.34, 0.9],
      ])
        k.at(0, 0, 0, turn, () => k.box(x, y, 0, 0.84, 0.13, 0.03, black))
    })
    stand(k, routeSign.at, routeSign.yaw, () => {
      k.cyl(0, 1.55, 0, 0.045, 0.045, 3.2, 'metal:#8d9294', 10)
      k.box(0, 2.82, 0.06, 1.12, 0.56, 0.02, '#e9e9e4')
      k.box(0, 2.82, 0.072, 1.08, 0.52, 0.006, '#17191b')
      k.sign(0.12, 2.92, 0.08, 0.72, 0.2, 'All routes', '#17191b', '#f0f0ea', 0, { border: false })
      k.box(0.14, 2.7, 0.08, 0.36, 0.15, 0.004, '#f0f0ea')
      k.box(-0.38, 2.82, 0.08, 0.1, 0.32, 0.004, '#f0f0ea', 0, 0, -0.6)
    })
  },
}
export default place
