import { roofProfiles } from '../foundations'
import { later, rigid, type Kit } from '../kit'
import {
  archLine,
  archRing,
  buttress,
  plate,
  pointedWindow,
  reveal,
  ribbon,
  tileSlope,
  windowHole,
  type Pt,
} from '../regional/bodleyMasonry'
import { coat } from '../regional/homeFinish'
import { frameAt } from '../regional/solidSpans'
import {
  aisle,
  chapel,
  door,
  east,
  half,
  nave,
  origin,
  porch,
  tower,
  transept,
  yaw,
} from '../regional/trumpingtonChurchPlan'
import { trumpingtonInterior } from '../regional/trumpingtonNave'
import {
  ashlar,
  circle,
  eastward,
  edge,
  face,
  floor,
  honey,
  iron,
  lancet,
  lead,
  northward,
  oak,
  opening,
  rect,
  ringLight,
  wall,
  type Window,
} from '../regional/trumpingtonStone'
import type { BuildingDetail } from './types'

// D05 B822, Trumpington. Compare Geograph 7679981 with the parish
// photograph published in September 2026. The round clerestory windows
// actually face Grantchester Road. The lower clay roof carries the gable
// roundel seen in Geograph 8270657. Both have a stone cross at the ridge.
const clay = coat('mossyClay:#725f4d').tint
const under = 'weatheredOak:#503d32'
const dark = 'metal:#373733'

function belfry(k: Kit) {
  const y = lancet(0, 1.82, 17.76, 19.86, 21.33)
  plate(k, rect(-tower, tower, 17.38, 22.18), [windowHole(y, 0.18)], 0, ashlar)
  pointedWindow(k, y, undefined, { stone: face, glass: dark, mould: edge }, { depth: 0.283, drop: 0.18 })
  plate(k, archRing(y), [], -0.441, '#252421')
  k.box(0, 18.931, -0.344, 0.144, 2.364, 0.164, face)
  for (const s of [-1, 1]) {
    const line: Pt[] = [
      [0, 20.11],
      [0.058 * s, 20.433],
      [0.174 * s, 20.701],
      [0.363 * s, 20.982],
    ]
    ribbon(k, line, 0.137, -0.421, -0.249, face)
    k.box(s * 2.577, 22.979, -0.174, 0.963, 0.644, 0.351, face)
    k.box(s * 2.577, 23.346, -0.174, 1.044, 0.093, 0.429, edge)
    k.box(s * 0.864, 22.979, -0.174, 0.921, 0.644, 0.351, face)
    k.box(s * 0.864, 23.346, -0.174, 1.008, 0.093, 0.429, edge)
  }
  for (let i = 0; i < 17; i++) k.box(0, 17.821 + 0.116 * i, -0.4, 1.779, 0.073, 0.059, dark, -0.36)
  k.box(0, 22.424, -0.171, tower * 2, 0.492, 0.35, ashlar.tint)
  // Four merlons across each elevation. The outer pair wrap
  // round the projecting corners of the parapet.
  k.box(tower - 0.171, 22.979, -0.171, 0.352, 0.644, 0.35, face)
  k.box(tower - 0.171, 23.346, -0.171, 0.438, 0.097, 0.43, edge)
  for (const y of [17.38, 22.121, 22.664]) k.box(0, y, -0.131, tower * 2 + 0.163, 0.139, 0.507, edge)
  k.box(0, 22.018, 0.262, 0.231, 0.246, 0.741, edge, 0.154)
  k.box(0, 21.987, 0.619, 0.197, 0.145, 0.053, dark, 0.154)
}

function towerFace(k: Kit, turn: number) {
  const west = turn === -eastward
  const rear = turn === eastward
  if (west) {
    opening(k, lancet(0, door, 0, 2.19, 3.242), tower, 3.781, 0.71)
    wall(k, rect(-tower, tower, 3.781, 17.38), [[lancet(0, 2.89, 4.473, 8.351, 10.51), 3]], 0.71)
    for (const s of [-1, 1]) {
      // Both leaves stand back into the jamb at visiting hours.
      k.box(s * 0.907, 1.031, -0.753, 0.091, 2.147, 0.877, oak)
      for (const h of [0.36, 1.81]) k.box(s * 0.856, h, -0.749, 0.053, 0.069, 0.769, iron)
    }
  } else if (rear) {
    opening(k, lancet(0, 3.74, 0, 5.923, 8.24), tower, 17.38, 0.66)
  } else {
    const slit = lancet(0, 0.823, 10.35, 12.288, 12.96)
    wall(k, rect(-tower, tower, floor, 17.38), [[slit, 1]], 0.79)
    const niche = lancet(0, 0.731, 5.55, 6.547, 7.062)
    k.at(0, 0, 0.184, 0, () => {
      ribbon(k, archRing(niche), 0.127, -0.21, 0.038, edge)
      plate(k, archRing(niche), [], -0.167, 'portland:#b6ab9a')
      k.box(0, 5.529, -0.051, 0.976, 0.124, 0.326, edge)
    })
    if (turn === northward) {
      // The north face carries the remaining pale repairs over the
      // original grey stonework. Break the courses at the quoins.
      const repair = coat('portland:#dad0ba')
      for (let j = 0; j < 41; j++) {
        const x = -2.21 + ((j * 1.039) % 4.328),
          y = 9.63 + ((j * 7) % 22) * 0.311
        if (Math.abs(x) < 0.93 && y < 13.3) continue
        plate(k, rect(x - 0.213, x + 0.213, y, y + 0.264), [], 0.012, j % 3 ? repair : honey)
      }
    }
  }
  for (const s of [-1, 1])
    if (!rear)
      buttress(
        k,
        s * (tower - 0.404),
        0.787,
        floor,
        [
          [0.62, 0.971],
          [4.564, 0.832],
          [10.603, 0.66],
          [17.25, 0.489],
          [21.937, 0.237],
        ],
        face,
        edge
      )
  belfry(k)
}

function towerBlock(k: Kit) {
  for (const turn of [0, northward, eastward, -eastward])
    k.at(Math.sin(turn) * tower, 0, Math.cos(turn) * tower, turn, () => towerFace(k, turn))
  k.box(0, 22.61, 0, tower * 2 - 0.31, 0.171, tower * 2 - 0.31, lead)
  k.cyl(-0.444, 24.293, 1.18, 0.041, 0.061, 3.554, iron, 8)
  k.box(0, 13.624, 0, 6.117, 0.211, 6.117, under)
  // Closed vestry on the north, stair against the south-west corner.
  k.box(0.312, 1.578, -4.651, 6.161, 4.198, 2.64, ashlar.tint)
  k.box(0.312, 3.711, -4.651, 6.311, 0.158, 2.793, edge)
  k.box(0.312, 3.952, -5.891, 6.21, 0.37, 0.155, ashlar.tint)
  k.box(0.312, 4.171, -5.891, 6.28, 0.102, 0.279, edge)
  k.box(0.311, 1.933, -5.991, 1.906, 1.37, 0.1, 'leaded:#474947')
  for (const u of [-0.64, 0, 0.64]) {
    const a = lancet(0.311 + u, 0.571, 1.234, 2.281, 2.595)
    k.at(0, 0, -6.143, 0, () => ribbon(k, archRing(a), 0.086, -0.047, 0.124, face))
  }
  for (const h of [1.226, 2.617]) k.box(0.311, h, -6.126, 2.116, 0.114, 0.271, edge)
  k.box(-2.203, 4.037, 4.235, 2.138, 8.841, 1.877, face)
  k.box(-2.203, 8.474, 4.235, 2.29, 0.169, 2.037, edge)
  for (let i = 0; i < 3; i++) k.box(-2.31, 1.711 + i * 2.16, 5.19, 0.118, 0.511, 0.062, dark)
}

function cross(k: Kit, x: number, h: number) {
  k.box(x, h + 0.071, 0, 0.352, 0.193, 0.37, edge)
  k.box(x, h + 0.668, 0, 0.14, 1.179, 0.135, face)
  k.box(x, h + 0.879, 0, 0.151, 0.135, 0.691, face)
  for (const s of [-1, 1]) k.box(x, h + 0.878, 0.332 * s, 0.154, 0.204, 0.128, edge)
  k.box(x, h + 1.232, 0, 0.163, 0.098, 0.219, edge)
}

function drain(k: Kit, x: number, h: number) {
  k.cyl(x, h * 0.5, 0.182, 0.052, 0.056, h + 0.216, lead, 7)
  k.box(x, h - 0.094, 0.143, 0.212, 0.191, 0.271, lead)
  for (const y of [1.345, 3.12, 5.1]) k.cyl(x, y, 0.182, 0.084, 0.084, 0.061, iron, 7)
}

function chancel(k: Kit) {
  k.at(east, 0, 0, eastward, () => {
    const ring = circle(0, 9.921, 0.583)
    const shape = rect(-half, half, floor, 6.284)
    shape.splice(3, 0, [0, 11.716])
    wall(k, shape, [[lancet(0, 4.212, 1.979, 6.112, 8.718), 5]], 0.53, [ring])
    ringLight(k, 0, 9.921, 0.583)
    for (const s of [-1, 1]) {
      buttress(
        k,
        s * (half - 0.344),
        0.682,
        floor,
        [
          [0.66, 0.84],
          [2.13, 0.613],
          [5.54, 0.453],
        ],
        face,
        edge
      )
      k.rod(s * (half + 0.04), 6.229, 0.021, 0, 11.827, 0.021, 0.151, face, 6)
    }
    k.box(0, 0.473, 0.031, 2 * half, 0.169, 0.171, edge)
  })
  cross(k, east, 11.743)
  for (const s of [-1, 1]) {
    k.at(0, 0, s * half, s < 0 ? northward : 0, () => {
      const panel = s > 0 ? rect(nave, east, floor, 6.441) : rect(-east, -nave, floor, 6.441)
      const lights: Window[] = [
        [lancet(23.62 * s, 1.226, 2.337, 4.031, 5.105), 2, true],
        [lancet(26.87 * s, 1.272, 2.096, 4.028, 5.109), 2, true],
      ]
      if (s > 0) lights.push([lancet(31.741, 1.457, 2.149, 4.154, 5.328), 2, true])
      wall(k, panel, lights)
      k.box((s * (nave + east)) / 2, 6.161, 0.066, east - nave, 0.142, 0.229, edge)
      drain(k, s * 28.57, 6.237)
      if (s < 0) {
        // White scar and corbels of the lost sacristy, visible above
        // the yew in the December 2023 north-east view.
        plate(k, rect(-34.17, -29.31, 0.168, 2.582), [], 0.016, 'render:#d8d6c8')
        for (const u of [-33.72, -32.18, -30.3]) k.box(u, 5.536, 0.123, 0.261, 0.302, 0.298, edge)
        for (const u of [-32.92, -30.71])
          ribbon(k, archRing(lancet(u, 0.781, 0.42, 1.361, 1.884)), 0.096, 0.016, 0.073, edge)
      } else {
        const door = archRing(lancet(24.26, 1.067, -0.312, 1.524, 2.025))
        plate(k, door, [], 0.027, oak)
        ribbon(k, door.slice(1), 0.14, 0.011, 0.093, face)
      }
    })
    tileSlope(k, [nave, 6.299, s * 3.79], [east, 6.299, s * 3.79], [east, 11.684, 0], [nave, 11.684, 0], clay)
    k.box((nave + east) / 2, 6.233, s * 3.737, east - nave, 0.151, 0.131, iron)
  }
  k.box((nave + east) / 2, 11.719, 0, east - nave, 0.139, 0.167, '#a56c4c')
}

function sidePorch(k: Kit, u: number) {
  const opening = lancet(u, 1.772, -0.36, 2.071, 3.206)
  const hole = archRing(opening)
  k.at(0, 0, 1.842, 0, () => {
    const shape = rect(u - 1.58, u + 1.58, floor, 3.66)
    plate(k, shape, [hole], 0, ashlar)
    reveal(k, hole, hole, 0, 0.468, face)
    ribbon(k, archLine(opening, 0.097), 0.158, -0.178, 0.097, edge)
    plate(k, hole, [], -0.462, oak)
    for (let j = -3; j <= 3; j++)
      k.box(u + j * 0.227, 1.053, -0.449, 0.211, 2.107, 0.013, 'weatheredOak:#594132')
    for (const h of [0.352, 1.623]) k.box(u, h, -0.417, 1.627, 0.061, 0.036, iron)
    for (const s of [-1, 1]) {
      k.box(u + s * 1.239, 1.564, -0.934, 0.667, 4.18, 1.865, face)
      k.at(u + s * 1.58, 0, 0, eastward, () =>
        plate(
          k,
          [
            [0, 3.612],
            [1.87, 3.612],
            [1.87, 5.039],
          ],
          [],
          0,
          ashlar
        )
      )
    }
    tileSlope(
      k,
      [u - 1.664, 3.751, 0.159],
      [u + 1.664, 3.751, 0.159],
      [u + 1.664, 5.079, -1.889],
      [u - 1.664, 5.079, -1.889],
      lead
    )
    k.box(u, 3.654, 0.074, 3.367, 0.216, 0.233, edge)
    for (let j = -2; j <= 2; j++) k.rod(u + j * 0.71, 3.771, 0.159, u + j * 0.71, 5.09, -1.847, 0.028, iron, 5)
  })
}

// The two eastern bays open out into double aisles. The parapets
// beneath the clerestory are lead lean-tos, continuous over the chapels.
function sideWall(k: Kit, s: number) {
  const turn = s > 0 ? 0 : northward
  const panel = (l: number, r: number, top: number) => rect(s > 0 ? l : -r, s > 0 ? r : -l, floor, top)
  k.at(0, 0, s * aisle, turn, () => {
    const lights: Window[] = [5.327, 8.593].map((x) => [lancet(s * x, 1.821, 1.744, 4.106, 5.648), 3])
    wall(k, panel(tower, transept, 7.248), lights)
    buttress(
      k,
      s * 7.361,
      0.574,
      floor,
      [
        [1.421, 0.531],
        [4.737, 0.389],
      ],
      face,
      edge
    )
    k.box((s * (tower + transept)) / 2, 1.251, 0.046, transept - tower, 0.159, 0.264, edge)
    sidePorch(k, s * porch)
    k.box((s * (tower + transept)) / 2, 7.041, 0.031, transept - tower, 0.199, 0.267, edge)
    drain(k, s * 4.094, 7.19)
  })
  k.at(0, 0, s * chapel, turn, () => {
    wall(k, panel(transept, nave, 6.144), [
      [lancet(15.469 * s, 2.183, 1.735, 3.983, 5.526), 3, s < 0],
      [lancet(19.683 * s, 2.183, 1.735, 3.983, 5.526), 3],
    ])
    for (const x of [transept + 0.283, nave - 0.283])
      buttress(
        k,
        s * x,
        0.548,
        floor,
        [
          [0.551, 0.632],
          [1.446, 0.501],
          [5.246, 0.392],
        ],
        face,
        edge
      )
    for (const h of [0.46, 1.354, 5.863])
      k.box((s * (transept + nave)) / 2, h, 0.045, nave - transept, 0.139, 0.287, edge)
    drain(k, s * (transept + 0.738), 6.028)
  })
  const spread = (a: number, b: number, near: number, far: number): Pt[] => [
    [a, floor],
    [b, floor],
    [b, far],
    [a, near],
  ]
  k.at(tower, 0, 0, -eastward, () => {
    const z = (s * (half + aisle)) / 2
    wall(k, spread(half * s, aisle * s, 8.813, 7.28), [[lancet(z, 1.88, 1.844, 4.582, 6.035), 3]])
  })
  k.at(transept, 0, 0, -eastward, () => {
    wall(k, spread(aisle * s, chapel * s, 7.287, 6.127), [[lancet(s * 10.22, 1.167, 1.621, 3.741, 4.852), 2]])
  })
  k.at(nave, 0, 0, eastward, () => {
    wall(k, spread(-half * s, -aisle * s, 8.813, 7.28), [
      [lancet(-s * 5.406, 1.71, 1.82, 4.206, 5.656), 3, s > 0],
    ])
    wall(k, spread(-aisle * s, -chapel * s, 7.28, 6.127), [
      [lancet(-s * 9.27, 1.921, 1.82, 4.181, 5.592), 3, true],
    ])
    buttress(
      k,
      -s * (chapel - 0.281),
      0.558,
      floor,
      [
        [0.511, 0.649],
        [1.446, 0.511],
        [5.238, 0.399],
      ],
      face,
      edge
    )
    k.box((-s * (half + chapel)) / 2, 1.351, 0.046, chapel - half, 0.134, 0.264, edge)
  })
}

function pitchedLead(k: Kit, a: number, b: number, u: number, v: number, h: number, H: number) {
  tileSlope(k, [a, h, u], [b, h, u], [b, H, v], [a, H, v], lead)
  const n = Math.round((b - a) / 0.753)
  for (let i = 0; i <= n; i++) {
    const x = a + (i * (b - a)) / n
    k.rod(x, h + 0.038, u, x, H + 0.038, v, 0.033, 'metal:#85807e', 4)
  }
}

function longRoof(k: Kit, s: number) {
  k.at(0, 0, s * half, s < 0 ? northward : 0, () => {
    const xs = [6.21, 10.51, 14.79, 19.091]
    const panel = rect(s > 0 ? tower : -nave, s > 0 ? nave : -tower, 8.667, 10.982)
    if (s < 0) {
      wall(
        k,
        panel,
        [],
        0.53,
        xs.map((x) => circle(-x, 9.768, 0.549))
      )
      for (const x of xs) ringLight(k, -x, 9.768, 0.549)
    } else
      wall(
        k,
        panel,
        xs.map((x) => [lancet(x, 0.619, 9.166, 9.927, 10.387), 1])
      )
    for (const x of [8.36, 16.924]) k.cyl(s * x, 9.786, 0.136, 0.055, 0.061, 2.122, lead, 7)
  })
  pitchedLead(k, tower, nave, s * (half + 0.093), 0, 10.97, 16.052)
  pitchedLead(k, tower, nave, s * (aisle + 0.082), s * (half - 0.041), 7.246, 8.814)
  pitchedLead(k, transept, nave, s * (chapel + 0.129), s * aisle, 6.105, 7.279)
  for (const [x, end, z, h] of [
    [tower, nave, half, 10.904],
    [tower, transept, aisle, 7.202],
    [transept, nave, chapel, 6.043],
  ]) {
    k.box((x + end) / 2, h, s * (z + 0.062), end - x, 0.149, 0.176, iron)
  }
  // The chancel is tiled, but the roof above the nave shows broad
  // horizontal laps between the standing seams.
  for (const f of [0.328, 0.671])
    k.box(
      (tower + nave) / 2,
      10.987 + 5.083 * f,
      s * (half + 0.093) * (1 - f),
      nave - tower,
      0.045,
      0.071,
      'metal:#736f70'
    )
}

function naveBlock(k: Kit) {
  for (const s of [-1, 1]) {
    sideWall(k, s)
    longRoof(k, s)
    k.rod(nave, 10.934, s * (half + 0.128), nave, 16.181, 0, 0.154, face, 6)
  }
  k.at(nave, 0, 0, eastward, () => {
    opening(k, lancet(0, 4.8, 0, 5.442, 8.507), half, 10.965, 0.574)
    const peak: Pt[] = [
      [-half, 10.965],
      [half, 10.965],
      [0, 16.116],
    ]
    plate(k, peak, [], 0, ashlar)
    plate(k, peak, [], -0.574, honey)
  })
  cross(k, nave, 16.139)
}

function roofHeight(level: number) {
  const local = frameAt([0, 0], -yaw)
  return (u: number, v: number) => {
    const [x, z] = local(u - origin[0], v - origin[1])
    const r = Math.abs(z)
    if (x < tower) return level + (r < tower ? 23.4 : z < 0 ? 4.24 : 8.61)
    if (x > nave) return level + 11.74 - 1.43 * Math.min(r, half)
    if (r <= half) return level + 16.06 - 1.38 * r
    if (r > aisle && x < transept) return level + 5.08
    return level + 8.82 - 0.35 * (r - half)
  }
}

const church: BuildingDetail = {
  id: 'w150907265',
  name: 'St Mary and St Michael (Trumpington Parish Church)',
  aliases: ['Trumpington Church', 'St Mary & St Michael, Trumpington'],
  view: [-591.6, 3318.91, -610.5, 3340.3, 7.21],
  wall: ashlar.tint,
  roof: lead,
  eaves: 10.97,
  roofRise: 5.082,
  mass(k, site) {
    if (site.points.length !== 18) return false
    k.at(origin[0], 0, origin[1], yaw, () => {
      const level = k.scope === 'district' ? k.ground(-tower, 0) : 0
      if (k.scope === 'district') roofProfiles.set(site, roofHeight(level))
      rigid(k, level, () => {
        towerBlock(k)
        naveBlock(k)
        chancel(k)
        later(k, () => trumpingtonInterior(k))
      })
    })
    return true
  },
}
export default church
