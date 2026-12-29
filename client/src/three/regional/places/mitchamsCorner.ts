import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { length } from '../../streetPlan'
import { bollard as keepLeft, signal } from '../madingleyFurniture'
import { kerb, low } from '../madingleyRoad'
import { along, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { disc, noEntry } from '../regentRoad'
import { hoops } from '../sidgwickFurniture'
import { column, masonry, noWaiting, paintYard, rails, stand, stripe, yellow } from '../yardParts'
import { offset } from '../yardPlan'
import {
  avenue,
  avenuePosts,
  cabinets,
  exitSigns,
  islands,
  kegs,
  lamps,
  piers,
  posts,
  pubWall,
  road,
  signals,
  stands,
  tables,
  terrace,
  trafalgarMouth,
  turnLeft,
  warning,
  yard,
} from './plans/mitchamsCorner'

// Street scene of Mitcham's Corner. Seen in:
//   https://www.geograph.org.uk/photo/7405410 (13 February 2023) and
//   https://www.geograph.org.uk/photo/4577936 (15 July 2015), the posts and
//   cycles before the tall terrace, the shrubs at its gable, signals and box
//   https://www.geograph.org.uk/photo/4577921 (15 July 2015) and
//   https://www.geograph.org.uk/photo/5478922 (27 July 2017), both green
//   cabinets, the signals and the cycles before the parade
//   https://www.geograph.org.uk/photo/5478925 (27 July 2017), three stands and
//   the tall lamp before the shops of Nelson Court
//   https://www.geograph.org.uk/photo/8438872 (19 October 2026), the piers with
//   stone balls, rails and hedge of the pub garden and both keep-left posts
//   https://www.geograph.org.uk/photo/7239997 and
//   https://www.geograph.org.uk/photo/7240008 (28 July 2022), green lamps, black
//   posts, the blue sign and the kegs on Victoria Avenue
//   https://www.geograph.org.uk/photo/7240126 (28 July 2022), the paved islands
// The tables in the pub garden and the tarmac tints are estimates.
const slabs = 'pavement:#cbc5b9',
  grey = 'metal:#8f9696',
  green = 'enamel:#3c5548'

// Paving from the fronts out below the carriageway, so that no lawn shows
// between the kerbs of the map and the shops.
const aprons: Vec2[][] = [
  [
    [567.5, -1124.8],
    [567.7, -1143],
    [568.7, -1144.4],
    [623.5, -1162.6],
    [640.9, -1168.8],
    [646.2, -1179.6],
    [628.4, -1173.8],
    [604.5, -1167.7],
    [574.4, -1158.6],
    [566, -1153.1],
    [561.6, -1145],
    [561.5, -1124.8],
  ],
  [
    [567.4, -1101.7],
    [567.5, -1124.8],
    [561.5, -1124.8],
    [562.2, -1101.7],
  ],
  [
    [569.5, -1093.6],
    [562.2, -1095],
    [562.7, -1074],
    [569.5, -1074],
  ],
  // West side of Victoria Avenue, from the Waterman to the boathouse of Christ's.
  [
    [561.5, -1124.8],
    [557.2, -1134.7],
    [552.6, -1140.5],
    [548, -1136],
    [552.2, -1133.6],
    [554, -1123.1],
    [554.6, -1119.6],
    [554.9, -1088.8],
    [554.9, -1074],
    [562.7, -1074],
    [562.2, -1095],
  ],
  [
    [646.2, -1179.6],
    [648.5, -1171.4],
    [665.3, -1177],
    [679.9, -1181.8],
    [681, -1194.4],
    [666.4, -1188.9],
  ],
  [
    [681, -1194.4],
    [680.9, -1186],
    [684.3, -1186.5],
    [700.3, -1191.9],
    [701.3, -1188.9],
    [709.3, -1191.5],
    [714.4, -1187.5],
    [718.6, -1189.4],
    [718.6, -1207.5],
    [703.2, -1202.4],
  ],
  // Round the terrace, up to the railings of its front.
  [
    [574.4, -1158.6],
    [604.5, -1167.7],
    [610.8, -1176.1],
    [606.4, -1184],
    [604.6, -1180.4],
    [603.7, -1178.5],
    [566, -1165.8],
  ],
  [
    [574.4, -1158.6],
    [566, -1165.8],
    [536.6, -1155.9],
    [536.6, -1146],
    [568.5, -1157.4],
  ],
]

/** Paved islands of the junction, crossed by the cycle tracks, and the front of the Waterman. */
const junction: Vec2[][] = [
  [
    [561.5, -1124.8],
    [561.6, -1145],
    [566, -1153.1],
    [574.4, -1158.6],
    [568.5, -1157.4],
    [536.7, -1146.4],
    [536.7, -1143.2],
    [552.6, -1140.5],
    [557.2, -1134.7],
  ],
  [
    [547.3, -1135.8],
    [552.6, -1140.5],
    [538.8, -1143.5],
    [536.7, -1143.3],
    [536.7, -1133.4],
  ],
]

const islandTops: Vec2[][] = [
  [
    [551, -1144.6],
    [553.5, -1143.5],
    [555.1, -1146.2],
    [552.4, -1145.3],
  ],
  [
    [557, -1145.6],
    [555.2, -1142.3],
    [559.9, -1136.2],
    [559.95, -1144.7],
    [558.9, -1145.3],
  ],
]
/** The island on the left. They fall to the road at both ends. */
const islandKerbs: Vec2[][] = [
  [
    [547.6, -1145.35],
    [549.6, -1145.1],
    [552.6, -1143.82],
    [553.5, -1143.42],
  ],
  [
    [555.2, -1142.25],
    [555.8, -1141.5],
    [559.9, -1136.1],
    [559.98, -1143.8],
    [560, -1144.7],
  ],
]

/** Dark timber post with a chamfered head and a pale band. */
function timberPost(k: Kit) {
  k.box(0, 0.4, 0, 0.15, 1.05, 0.15, 'matte:#3a322b')
  k.box(0, 0.945, 0, 0.11, 0.05, 0.11, 'matte:#4a4037')
  k.box(0, 0.78, 0, 0.156, 0.06, 0.156, 'matte:#cfcabb')
}
function ironPost(k: Kit) {
  k.cyl(0, 0.05, 0, 0.1, 0.11, 0.16, 'enamel:#202426', 10)
  k.cyl(0, 0.46, 0, 0.066, 0.076, 0.9, 'enamel:#202426', 10)
  k.cyl(0, 0.76, 0, 0.074, 0.074, 0.07, '#e4e1d6', 10)
  k.ball(0, 0.95, 0, 0.075, 0.07, 0.075, 'enamel:#202426')
}

// The slim green lamps have a short braced arm, a projecting cap and a
// heavier sleeve below the access panel. Dimensions from the 2022 view.
function avenueColumn(k: Kit) {
  k.cyl(0, 0.54, 0, 0.082, 0.097, 1.28, green, 10)
  k.cyl(0, 4, 0, 0.04, 0.069, 6, green, 10)
  for (const h of [0.15, 1.15]) k.cyl(0, h, 0, 0.099, 0.102, 0.04, green, 10)
  k.box(0, 0.72, 0.09, 0.102, 0.45, 0.02, 'enamel:#334c3e')
  k.rod(0, 6.74, 0, 0, 6.81, 0.49, 0.016, green, 6)
  k.rod(0, 6.87, 0, 0, 6.75, 0.94, 0.022, green, 6)
  k.ball(0, 6.735, 1.08, 0.146, 0.079, 0.295, 'metal:#788582')
  k.ball(0, 6.69, 1.08, 0.138, 0.06, 0.265, '#dedfd5')
}

/** Victoria Avenue looking north, Martin Tester, 28 July 2022,
 * https://www.geograph.org.uk/photo/7239997. The warning symbol is
 * behind the direction board. The small plate at the exit is unreadable. */
function avenueSigns(k: Kit) {
  const white = 'enamel:#eeeee6'
  stand(k, warning, 0, () => {
    k.cyl(0, 1.23, 0, 0.033, 0.036, 2.65, grey, 8)
    k.cyl(0, 2.26, 0.04, 0.41, 0.41, 0.012, grey, 3, -Math.PI / 2)
    k.cyl(0, 2.26, 0.05, 0.407, 0.407, 0.01, 'enamel:#bb2425', 3, -Math.PI / 2)
    k.cyl(0, 2.26, 0.058, 0.297, 0.297, 0.01, white, 3, -Math.PI / 2)
  })
  stand(k, turnLeft, 0, () => {
    k.cyl(0, 1.4, 0, 0.038, 0.046, 3.01, grey, 8)
    k.box(0, 2.32, 0.043, 0.71, 0.898, 0.015, grey)
    k.box(0, 2.32, 0.055, 0.704, 0.892, 0.012, white)
    k.cyl(0, 2.46, 0.065, 0.294, 0.294, 0.012, 'enamel:#1d58a6', 24, Math.PI / 2)
    k.box(0.085, 2.424, 0.076, 0.055, 0.251, 0.007, white)
    k.box(-0.02, 2.522, 0.076, 0.265, 0.055, 0.007, white)
    for (const s of [-1, 1]) k.box(-0.133, 2.522 + s * 0.044, 0.08, 0.156, 0.047, 0.006, white, 0, 0, s * 0.7)
    k.box(0, 2.866, 0.103, 0.224, 0.045, 0.279, '#414743')
    k.box(0, 2.839, 0.155, 0.174, 0.013, 0.154, '#e2e2d6')
  })
  for (const [i, at] of exitSigns.entries()) {
    const yaw = i ? -2.6 : -0.985
    disc(k, at, yaw, 'enamel:#bb2425', noEntry, '', 2.37)
    stand(k, at, yaw, () => {
      k.box(0, 2.72, 0.091, 0.236, 0.06, 0.27, '#363d3d')
      k.box(0, 1.91, 0.05, 0.465, 0.257, 0.025, white)
    })
  }
}

function cabinet(k: Kit, w: number, h: number) {
  k.box(0, 0.02, 0, w + 0.06, 0.12, 0.5, 'stone:#9d998e')
  k.box(0, h / 2 + 0.04, 0, w, h, 0.42, 'enamel:#2f4a38')
  k.box(0, h + 0.06, 0, w + 0.05, 0.05, 0.47, 'enamel:#2a4232')
  for (const s of [-1, 1]) {
    if (w > 1) k.box(0, h / 2, s * 0.213, 0.012, h - 0.16, 0.006, '#1c2c22')
    k.box(w * 0.18, h * 0.55, s * 0.217, 0.03, 0.12, 0.012, '#1c2c22')
  }
}

function picnicTable(k: Kit) {
  const oak = 'matte:#8c7457'
  for (let i = -2; i < 3; i++) k.box(0, 0.74, i * 0.145, 1.8, 0.04, 0.135, oak)
  for (const s of [-1, 1]) {
    for (const v of [0.6, 0.74]) k.box(0, 0.45, s * v, 1.8, 0.04, 0.13, oak)
    k.box(s * 0.62, 0.42, 0, 0.09, 0.05, 1.5, oak)
    for (const t of [-1, 1]) k.box(s * 0.62, 0.36, t * 0.44, 0.09, 0.8, 0.05, oak, t * 0.42)
  }
}

/** Hatched yellow box, in metres along the road and across it. */
function yellowBox(k: Kit) {
  const at = (s: number, r: number) => offset([road[3], road[4]], s, r)
  const [from, to, l, r] = [1.4, 15, -3.5, 3.5]
  const line = (a: Vec2, b: Vec2, wide = 0.12) =>
    stripe(k, [a, b], [0, length(a, b)], 0, { wide, finish: yellow })
  for (const s of [from, to]) line(at(s, l), at(s, r))
  for (const v of [l, r]) line(at(from, v), at(to, v))
  const high = r - l
  for (let s = from - high; s < to; s += 2.3)
    for (const lean of [1, -1]) {
      const a = Math.max(from, s),
        b = Math.min(to, s + high)
      if (b - a < 0.4) continue
      const v = (u: number) => (lean > 0 ? l + (u - s) : r - (u - s))
      line(at(a, v(a)), at(b, v(b)), 0.1)
    }
}

function* paint(k: Kit) {
  for (const ring of aprons) {
    pave(k, ring, -0.05, slabs)
    yield
  }
  for (const ring of junction) pave(k, ring, -0.048, 'pavers:#b59f92')
  // Kerbs along the open sides of both islands, down to the level of the cycle crossings between them
  for (const ring of islandTops) pave(k, ring, 0.012, 'pavers:#b59f92')
  terrain(k, () => {
    for (const line of islandKerbs)
      kerb(k, low({ line, lift: line.map((_, i) => +(i > 0 && i < line.length - 1)) }, 0.6), -1)
  })
  yield* paintYard(k, yard)
  // Garden wall of the pub.
  const brick = 'brick:#a5765b'
  rails(k, pubWall.slice(0, 3), 1.28, masonry(brick), 'stone:#b8ae9c', 0.62)
  yield
  for (const at of piers)
    stand(k, at, 0.324, () => {
      k.box(0, 0.62, 0, 0.46, 1.44, 0.46, masonry(brick))
      k.box(0, 1.38, 0, 0.56, 0.1, 0.56, 'stone:#b8ae9c')
      k.cyl(0, 1.47, 0, 0.09, 0.13, 0.1, 'stone:#b8ae9c', 10)
      k.ball(0, 1.66, 0, 0.17, 0.17, 0.17, 'stone:#a9a193')
    })
  for (const [x, z, yaw] of tables) rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, () => picnicTable(k)))
  yield
  for (const at of posts) stand(k, at, -0.324, () => timberPost(k))
  for (const at of avenuePosts) stand(k, at, 0, () => ironPost(k))
  yield
  for (const { from, to, count, bikes } of stands) {
    hoops(k, from, to, count, bikes)
    yield
  }
  for (const [x, z, yaw] of signals) terrain(k, () => signal(k, x, z, yaw))
  for (const [x, z, w, h] of cabinets) stand(k, [x, z], -0.3, () => cabinet(k, w, h))
  for (const [x, z, yaw, paint] of lamps)
    stand(k, [x, z], yaw, () => (paint === 'grey' ? column(k, 8.6, grey) : avenueColumn(k)))
  yield
  yellowBox(k)
  noWaiting(k, avenue, [2, 26], 2.95)
  // The east pair turns round both kerbs in trafalgar.ts.
  noWaiting(k, avenue, [2, trafalgarMouth[0]], -2.95)
  noWaiting(k, avenue, [trafalgarMouth[1], 50], -2.95)
  yield
  // Low islands with a lit post in the middle of Chesterton Road.
  for (const { at, yaw } of islands)
    stand(k, at, yaw, () => {
      k.box(0, 0.03, 0, 2.6, 0.2, 0.95, 'stone:#a9a294')
      for (const s of [-1, 1]) k.cyl(s * 1.3, 0.03, 0, 0.475, 0.475, 0.2, 'stone:#a9a294', 14)
      k.at(0, 0.11, 0, Math.PI / 2, () => keepLeft(k, 0, 0, 0))
    })
  avenueSigns(k)
  for (const at of kegs)
    stand(k, at, 0, () => {
      for (const y of [0.24, 0.7]) {
        k.cyl(0, y, 0, 0.19, 0.19, 0.42, 'metal:#a4a9aa', 12)
        for (const v of [-0.1, 0.1]) k.cyl(0, y + v, 0, 0.2, 0.2, 0.03, 'metal:#8c9192', 12)
      }
    })
  // Kerb stones where the pavement meets the pub wall.
  along(k, [terrace[1], [603.2, -1180]], 1, (size) =>
    k.box(0, 0.2, 0, size, 0.5, 0.22, masonry('gault:#a8976f'))
  )
}

export default { paint } satisfies Place
