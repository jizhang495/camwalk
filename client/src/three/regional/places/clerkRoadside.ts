import { terrain, type Kit } from '../../kit'
import { board, bollard, column, cycle, roundel } from '../madingleyFurniture'
import { bend, beside, dropped, kerb, lip, low, pairs, patch, road, seg, strip, stripe } from '../madingleyRoad'
import { along, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { thicket, tuft } from '../ruralParts'
import plan, { cornerLamp, giveWay, keepLeft, lamps, streetName } from './plans/clerkRoadside'

// Madingley Rise to Clerk Maxwell Road. Geograph 7685991 (6 January 2024)
// shows the island and cycle lane. Geograph 6067690 (20 February 2019)
// shows the signs and tree belt outside the Park and Cycle. Use the existing
// roads as the segregated Madingley layout is still a proposal.
// https://www.greatercambridge.org.uk/sustainable-transport-programme/active-travel-projects/madingley-road
// The fit along the road, pole positions, paint beyond the camera and tree
// species are estimates from the mapped paths and EA 1 m survey.
const tar = 'asphalt:#aeaca5',
  redLane = 'asphalt:#c27a6c',
  redPath = 'asphalt:#b99c8d',
  turf = 'grass:#7d9d58',
  white = 'marking:#dcdacf',
  yellow = 'marking:#d2ae4c',
  steel = 'metal:#8d9292'

// The four endpoints at the west are shared with madingley.ts. Carry the
// footway to the dropped pavement at the start of the single carriageway.
const south = pairs([
  -1724.5, -957.2, -1711, -956.66, -1694, -955.4, -1684, -954.42, -1673, -953.62, -1658, -953.35, -1646,
  -952.25, -1634, -950.45, -1619.64, -948.79,
])
const north = pairs([
  -1722.1, -975.6, -1716, -973.9, -1705, -972, -1689, -969.37, -1673, -966.65, -1651, -963.05, -1633, -959.65,
  -1617.96, -956.61,
])
// The Whittle aerial shows two short islands, each with a bollard at both ends.
// https://grimshaw.global/assets/crops/Crop.c8800e46.18012_n67_a3.jpg
const islands = [
  [-1704.4, -964.58, 0.62, -1689.32, -962.86, 0.58, -1689.46, -961.35, 0.58, -1704.58, -962.98, 0.65],
  [-1672.8, -960.72, 0.57, -1656.52, -958.93, 0.53, -1656.7, -957.55, 0.53, -1672.97, -959.32, 0.55],
].map((points) => bend(points, true))
function* approach(k: Kit) {
  pave(k, [...north, ...south.slice().reverse(), [-1724.3, -965.2], [-1723.3, -967.6]], road, tar)
  yield
  terrain(k, () => {
    const footway = dropped(south)
    kerb(k, low(footway, 0.55), 1)
    lip(k, low(footway, 0.33), 1, 2.2, 0.003, redPath)
    strip(k, south, 2.2, 3.3, 0.003, -0.017, turf)
    const verge = dropped(north, [[-1721.3, -975.2]], 1.95)
    kerb(k, low(verge, 0.55), -1)
    lip(k, low(verge, 0.33), -1, 0.42, -0.019, turf)
    // Narrow patches crossing the red strip and the former lane seam.
    strip(k, seg(-1719, -959.7, -1698.3, -958.6), -0.33, 0.33, patch, patch, 'asphalt:#97958d')
    strip(k, seg(-1692.3, -958.7, -1691, -955.25), -0.19, 0.19, patch + 0.002, patch + 0.002, 'asphalt:#949087')
  })
  yield
  for (const ring of islands) {
    pave(k, ring, 0.018, 'pavement:#aaa499')
    terrain(k, () => kerb(k, { line: ring, lift: ring.map(() => 0.55) }, 1, true))
  }
  terrain(k, () => {
    for (const p of keepLeft) bollard(k, ...p)
    // Dashed right turn pocket into Madingley Rise, then the single
    // centre line east of the refuge as the two mapped lanes converge.
    stripe(k, seg(-1724.3, -965.2, -1703.5, -962.28), 0, 0.11, white, 1.7, 1)
    stripe(k, seg(-1723.3, -967.6, -1703.5, -964.94), 0, 0.11, white, 1.7, 1)
    stripe(k, seg(-1719.1, -967.28, -1718.72, -965.11), 0, 0.15, white, 0.6, 0.36)
    stripe(k, seg(-1724.4, -962.1, -1693, -960.3), 0, 0.11, white, 1.4, 1.6)
    stripe(k, seg(-1688.8, -961.95, -1673.45, -960.12), 0, 0.11, white, 4, 2)
    stripe(k, pairs([-1655.8, -958.2, -1653, -957.75, -1618.8, -952.7]), 0, 0.11, white, 4, 2)
  })
  yield
  terrain(k, () => {
    // The kerb of w44143174 follows the ordinary 8 m road from here.
    // Leave the pavements raised there. Only the yellow lines continue.
    const axis = pairs([-1618.8, -952.7, -1581.3, -944.6, -1550, -936.9, -1532.1, -931.7, -1501, -919.9])
    const at = beside(axis)
    const left = [...north, ...axis.slice(1).map((_, i) => at(i + 1, -4))]
    const right = [...south, ...axis.slice(1).map((_, i) => at(i + 1, 4))]
    for (const offset of [0.31, 0.47]) {
      stripe(k, right, -offset, 0.06, yellow)
      stripe(k, left.slice(1), offset, 0.06, yellow)
    }
    // The cycle lane starts with a taper just east of the painted bicycle.
    const lane = south.slice(0, 4)
    strip(k, lane, -1.55, -0.2, patch, patch, redLane)
    stripe(k, lane, -1.6, 0.13, white, 1, 1)
    const edge = beside(lane)
    const [x, z] = edge(3, -1.55),
      [u, v] = edge(3, -0.2)
    k.tri([x, patch, z], [u, patch, v], [-1678.1, patch, -954.19], redLane)
    stripe(k, [edge(3, -1.6), [-1679.05, -954.72]], 0, 0.12, white, 1, 1)
    cycle(k, -1684.6, -955.36, 1.48)
  })
  yield
  for (const [i, p] of lamps.entries()) {
    terrain(k, () => {
      column(k, ...p)
      if (i === 0) {
        k.at(p[0], 0, p[1], 1.33, () => {
          k.box(0, 2.3, 0.09, 0.61, 0.25, 0.024, 'enamel:#a34635')
          // The small red plate is visible, but its lettering is indistinct.
          for (const y of [2.26, 2.33]) k.box(0, y, 0.105, 0.45, 0.021, 0.005, '#ded6c3')
        })
      }
    })
    yield
  }
}

// A separate no-through-road symbol hangs under the right-hand post.
function nameplate(k: Kit) {
  const [x, z, yaw] = streetName
  board(
    k,
    [x, z],
    yaw,
    {
      w: 1.54,
      h: 0.44,
      foot: 1.2,
      back: '#e8e9e2',
      lines: [
        ['CLERK MAXWELL', 0.17],
        ['ROAD', 0.17],
      ],
    },
    '#252a2c'
  )
  k.at(x, 0.2, z, yaw, () => {
    k.box(0.6, 0.816, 0, 0.305, 0.305, 0.025, '#e1e2de')
    k.box(0.6, 0.816, 0.015, 0.28, 0.28, 0.012, 'enamel:#1a62af')
    k.box(0.6, 0.785, 0.024, 0.042, 0.16, 0.009, '#f4f3eb')
    k.box(0.6, 0.885, 0.025, 0.184, 0.07, 0.01, '#f4f3eb')
    k.box(0.6, 0.885, 0.034, 0.164, 0.05, 0.01, 'enamel:#d82c32')
  })
}
function corner(k: Kit) {
  // Flush at the mapped crossing. Clerk Maxwell Road has a raised
  // pavement on its east side only.
  const verge = dropped(seg(-1503.02, -888.05, -1498.58, -911.25), [[-1499.4, -907.1]], 1.32)
  kerb(k, low(verge, 0.7), -1)
  lip(k, low(verge, 0.35), -1, 0.4, -0.031, turf)
  nameplate(k)
  const [x, z, yaw] = giveWay
  k.at(x, 0, z, yaw, () => {
    k.cyl(0, 1.04, 0, 0.043, 0.055, 2.44, steel, 10)
    k.at(0, 2.24, 0, 0, () => roundel(k, 0, 0, 0, 30))
    k.cyl(0, 3.67, 0.052, 0.44, 0.44, 0.018, steel, 3, Math.PI / 2)
    k.cyl(0, 3.67, 0.064, 0.435, 0.435, 0.01, 'enamel:#bc2027', 3, Math.PI / 2)
    k.cyl(0, 3.67, 0.074, 0.31, 0.31, 0.012, '#f1f2ef', 3, Math.PI / 2)
    for (const y of [3.51, 3.81, 4.3, 4.58]) k.box(0, y, 0.029, y === 3.51 ? 0.26 : 0.46, 0.034, 0.04, steel)
  })
  const [u, v, angle] = cornerLamp
  k.at(u, 0, v, angle, () => {
    k.cyl(0, 0.28, 0, 0.073, 0.08, 0.85, 'metal:#353839', 10)
    k.cyl(0, 1.1, 0, 0.062, 0.07, 0.98, 'metal:#d1d4ce', 10)
    k.cyl(0, 3.02, 0, 0.038, 0.052, 3.21, steel, 10)
    k.box(0, 4.58, 0.105, 0.11, 0.075, 0.36, 'metal:#b5bab9')
    k.box(0, 4.535, 0.171, 0.09, 0.023, 0.19, '#f3f4e8')
  })
}

const place: Place = {
  *paint(k) {
    yield* approach(k)
    terrain(k, () => corner(k))
    yield
    for (const [name, line, depth, height] of plan.walls) {
      if (name === 'field' || name === 'lockers') {
        const field = name === 'field',
          tint = field ? 'matte:#534833' : 'metal:#272f31'
        along(k, line, field ? 2.85 : 2.5, (size, i, last) => {
          for (const x of last ? [-size / 2, size / 2] : [-size / 2])
            k.box(x, height / 2 - 0.06, 0, depth, height + 0.12, depth, tint)
          for (const y of field ? [0.42, 0.76, 1.09] : [0.11, 0.86, 1.54])
            k.box(0, y, 0, size, field ? 0.085 : 0.025, 0.034, tint)
          if (field && i < 3) {
            k.box(0, 0.74, 0.07, size, 0.65, 0.025, 'matte:#bbb7ab')
            for (const y of [0.59, 0.74, 0.86]) k.box(0, y, 0.085, size * 0.82, 0.028, 0.005, 'matte:#8a887d')
          }
        })
      } else thicket(k, line, depth, height, { sprays: 5, size: 0.68 })
      yield
    }
    for (let i = 0; i < 18; i++)
      tuft(k, -1506 + ((i * 7) % 17) * 0.24, -905.2 + ((i * 5) % 11) * 0.37, 0.14, '#87955d')
  },
}
export default place
