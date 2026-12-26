import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { lantern } from '../kiteFurniture'
import { columns, fairLantern, islandGround, islands, laneKerb, poles } from '../kiteStreetPlan'
import { kerb } from '../madingleyRoad'
import { column, wirePole } from '../parkerFurniture'
import { backPavement } from '../pavementBacks'
import { pavementMargin } from '../pavementMargin'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'

const slabs = 'pavement:#cbc5b9',
  granite = 'stone:#b2ada3'

/** The pavement between Jesus Lane and the lane before Nos 65 to 71 fills the space between them. */
function laneEdge(k: Kit) {
  backPavement(k, 'w3986773', 2, -1, [611.4, 619.1], [0.05, 0.83])
  backPavement(k, 'w3986773', 1, -1, [619.1, 629.7], [0.83, 0.9])
  backPavement(k, 'w3986773', 0, -1, [629.7, 633.7], [0.9, 0.05])
  terrain(k, () => kerb(k, { line: laneKerb, lift: laneKerb.map(() => 0.3) }, -1, false, granite))
}

/** Paved island between the two arms of Jesus Lane, with a level gap where the mapped crossing runs. */
function fourLampsIsland(k: Kit) {
  // Asphalt over the pointed ends of the mapped road edges
  for (const ring of islandGround) pave(k, ring, -0.012, 'asphalt:#c6c1b7')
  for (const ring of islands) {
    pave(k, ring, 0.014, slabs)
    terrain(k, () => kerb(k, { line: ring, lift: ring.map(() => 0.6) }, 1, true, granite))
  }
}

const meeting: Vec2[][] = [
  [
    [695.5, -447.8],
    [693.9, -441.1],
    [696.3, -440.3],
    [699.3, -439.5],
    [700.3, -439.9],
    [700.5, -441.4],
    [701.7, -448.2],
    [698.6, -448.3],
  ],
  [
    [696, -439.1],
    [695.9, -436.95],
    [699, -436.55],
    [699.2, -438.6],
  ],
]

export default {
  *paint(k) {
    for (const { at, high, ends } of poles) {
      wirePole(k, at, ends, high)
      yield
    }
    for (const { at, yaw, high, black } of columns) column(k, at, yaw, high, black ? '#26282a' : undefined)
    lantern(k, fairLantern, -Math.PI / 2, 4.6)
    yield
    laneEdge(k)
    yield
    fourLampsIsland(k)
    yield
    // The paths from the Common meet by Four Lamps on one paved area. Its outline is an estimate:
    // the map draws each path alone and leaves scraps of grass between them.
    for (const ring of meeting) pave(k, ring, -0.019, 'asphalt:#c6c1b7')
    // The turf of the Common rises to the back of the footway of Maids' Causeway.
    for (const [from, to] of [
      [1, 20.4],
      [24, 92],
    ])
      pavementMargin(
        k,
        'w3031558',
        -1,
        [
          [from, 5.33],
          [to, 5.33],
        ],
        'grass:#84994d',
        -0.095
      )
  },
} satisfies Place
