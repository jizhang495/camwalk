import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { paintAvenueTree } from '../avenueTrees'
import {
  adventureTower,
  climbingRamp,
  doubleSlide,
  exerciseLadder,
  pirateBoat,
  pullUps,
  roundPlatform,
  swingFrame,
  toddlerTower,
} from '../grantchesterPlay'
import { litterBin, springRocker, timberBench } from '../matthewsGroundParts'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { alongParts, boardFence, pave, type P3 } from '../placeParts'
import { strip, thicket, tuft } from '../ruralParts'
import { frameAt } from '../solidSpans'
import { plot } from '../yardPlan'
import {
  banks,
  bars,
  bins,
  boards,
  boat,
  boundary,
  bowl,
  climb,
  dolphin,
  frame,
  gates,
  goal,
  hill,
  hoops,
  jumps,
  ladder,
  lawn,
  parallel,
  pingPong,
  roundabout,
  seats,
  shade,
  shrubs,
  swings,
  tables,
  toddlers,
  wire,
  yaw,
} from './plans/grantchesterRec'

// Grantchester Village, September 2024 overview and November gallery.
// https://grantchester.org.uk/recreation-ground-2/ The small pitch has no
// painted lines. The north path appears as wear in the turf by the mesh.
const rubber = 'asphalt:#535458'
const zinc = 'metal:#969d9e'
const both = [-1, 1]

function cushion(k: Kit, centre: Vec2, wide: number, deep: number, paint = rubber) {
  const at = frameAt(centre, yaw)
  const rim = Array.from({ length: 24 }, (_, i) =>
    at(wide * Math.cos((i * Math.PI) / 12), deep * Math.sin((i * Math.PI) / 12))
  )
  pave(k, rim, 0.002, paint)
}

// The photographs show diamond mesh on galvanised posts. Pairs of thin
// diagonal faces cross an entire bay so the lawn can be seen through it.
function* mesh(k: Kit, line: Vec2[]) {
  yield* alongParts(k, line, 2.91, (w, _, last) => {
    for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.cyl(x, 1.19, 0, 0.031, 0.031, 2.54, zinc, 6)
    k.box(0, 2.418, 0, w, 0.032, 0.037, zinc)
    const n = Math.ceil(w / 0.193)
    for (const sign of both)
      for (let i = -n + 1; i < n; i++) {
        const x = i / n
        const point = (t: number, off: number): P3 => [
          (t + x - 0.5) * w,
          0.061 + 2.34 * (sign === 1 ? t : 1 - t) + off,
          0,
        ]
        const a = Math.max(0, -x),
          b = Math.min(1, 1 - x)
        const p = point(a, 0),
          q = point(b, 0.009)
        k.tri(p, point(b, 0), q, 'matte:#868e89')
        k.tri(p, q, point(a, 0.009), 'matte:#868e89')
      }
  })
}

// The 2022 terrain survey rises about 1.65 m above the lawn here. Match
// the outer rim to the local slope, leaving the toe of the slide exposed.
function knoll(k: Kit) {
  const ground = k.ground(0, 0)
  const profile = [
    [0.19, 1.718],
    [0.367, 1.363],
    [0.69, 0.697],
    [1, -0.038],
  ]
  const point = (j: number, i: number): P3 => {
    if (j < 0) return [0, 1.734, 0]
    const [r, h] = profile[j]
    const a = (i * Math.PI) / 12,
      f = 1 + 0.037 * Math.sin(3 * a + 0.71)
    const x = r * 3.943 * f * Math.cos(a),
      z = r * 4.267 * f * Math.sin(a)
    return [x, h + k.ground(x, z) - ground, z]
  }
  for (let j = 0; j < profile.length; j++)
    for (let i = 0; i < 24; i++) {
      const a = point(j - 1, i),
        b = point(j, i + 1)
      const paint = ['grass:#899654', 'grass:#798a48', 'grass:#87904e'][(i + 5 * j) % 3]
      k.tri(a, b, point(j, i), paint)
      if (j) k.tri(a, point(j - 1, i + 1), b, paint)
    }
}

function picnic(k: Kit, open: boolean) {
  const oak = open ? 'weatheredOak:#8d7655' : 'weatheredOak:#ad9978'
  // Two tables have an open place beside the projecting top.
  k.cyl(0, 0.766, 0, 0.743, 0.743, 0.059, oak, 24)
  for (let i = -3; i <= 3; i++) {
    const z = i * 0.196
    k.box(0, 0.797, z, 2 * Math.sqrt(0.741 ** 2 - z * z), 0.002, 0.005, '#715c45')
  }
  for (let i = 0; i < 4; i++)
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      const width = open && i === 3 ? 0.51 : 0.927
      const offset = (0.927 - width) / 2
      for (const side of both) {
        const x = offset + side * (width / 2 - 0.057)
        k.box(x, 0.239, 1.035, 0.066, 0.586, 0.073, oak, 0.19)
        k.box(x, 0.534, 1.123, 0.045, 0.74, 0.047, oak, 0.198)
        k.box(x, 0.357, 0.734, 0.05, 0.077, 0.734, oak)
        k.box(x, 0.554, 0.433, 0.07, 0.389, 0.066, oak)
      }
      for (const z of [0.84, 0.982, 1.12]) k.box(offset, 0.425, z, width, 0.047, 0.133, oak)
      for (const y of [0.58, 0.711, 0.842])
        k.box(offset, y, 1.109 + (y - 0.5) * 0.22, width, 0.08, 0.035, oak, 0.19)
    })
}

function tableTennis(k: Kit) {
  const concrete = 'castConcrete:#aea99c'
  k.box(0, 0.719, 0, 2.74, 0.081, 1.525, concrete)
  k.box(0, 0.764, 0, 2.718, 0.016, 1.502, 'matte:#858f94')
  k.box(0, 0.853, 0, 0.014, 0.158, 1.568, 'metal:#cacdca')
  for (const side of both) {
    k.box(0, 0.774, side * 0.744, 2.742, 0.007, 0.024, '#dde1dd')
    for (const t of both) k.box(side * 0.836, 0.321, t * 0.356, 0.153, 0.727, 0.291, concrete, t * 0.235)
  }
}

function trampoline(k: Kit) {
  // The mesh and ring are level with the impact mat, with no raised rim
  // across the route north of the bars.
  k.cyl(0, -0.011, 0, 0.536, 0.536, 0.044, 'asphalt:#30302e', 28)
  for (let i = -6; i <= 6; i++) {
    const x = i * 0.068
    const full = Math.sqrt(0.44 ** 2 - x * x)
    const ring = Math.sqrt(Math.max(0, 0.396 ** 2 - x * x))
    const inner = Math.sqrt(Math.max(0, 0.321 ** 2 - x * x))
    k.box(x, 0.013, 0, 0.041, 0.009, 2 * full, 'enamel:#60ae70')
    if (!ring) continue
    for (const sign of both)
      k.box(x, 0.017, (sign * (inner + ring)) / 2, 0.049, 0.008, ring - inner, 'enamel:#eab62f')
  }
  for (let i = -5; i <= 5; i++) {
    const z = i * 0.071
    k.box(0, 0.012, z, 2 * Math.sqrt(0.428 ** 2 - z * z), 0.007, 0.028, 'matte:#74ac5e')
  }
}

function sports(k: Kit) {
  const white = 'enamel:#e1e1dd'
  stand(k, ...goal, () => {
    for (const side of both) k.rod(side * 1.584, -0.063, 0, side * 1.584, 1.936, 0, 0.036, white, 7)
    k.rod(-1.584, 1.94, 0, 1.584, 1.94, 0, 0.036, white, 7)
  })
  stand(k, hoops, yaw - 0.47, () => {
    const yellow = 'enamel:#deb02b'
    k.rod(0, -0.077, 0, 0, 2.089, 0, 0.067, 'enamel:#bb7837', 7)
    k.ball(0, 2.127, 0, 0.391, 0.411, 0.391, yellow)
    for (let i = 0; i < 3; i++)
      k.at(0, 0, 0, (2 * i * Math.PI) / 3, () => {
        k.cyl(0, 1.919, 0.312, 0.126, 0.175, 0.135, yellow, 10, -0.91)
        k.cyl(0, 1.872, 0.371, 0.121, 0.122, 0.027, '#493824', 10, -0.91)
      })
  })
  stand(k, bowl, 0, () => {
    k.cyl(0, 0.153, 0, 0.054, 0.071, 0.346, zinc, 7)
    k.cyl(0, 0.316, 0, 0.422, 0.131, 0.183, 'matte:#424443', 14, 0.11)
  })
}

export default {
  // The worn path runs into gravel at both entrances, meeting the existing
  // turning head at one end and the public footpath at the other.
  ribbon(k, _way, _index, section) {
    const n = Math.ceil(section.d / 1.84)
    const edge = (i: number) => 0.472 + 0.058 * Math.sin(i * 1.492)
    for (let i = 0; i < n; i++) {
      const a = edge(i),
        b = edge(i + 1)
      const finish = i < 3 || i > n - 4 ? 'aggregate:#a1997c' : 'grass:#afad70'
      strip(k, section, [-a, -b], [a, b], finish, -0.006, i / n, (i + 1) / n)
    }
  },
  *paint(k) {
    pave(
      k,
      [wire[1][1], wire[1][3], boundary[0], boundary[2], boundary[3], wire[0][2], wire[0][1]],
      -0.018,
      'grass:#8ea357'
    )
    yield
    for (const run of wire) yield* mesh(k, run)
    for (const line of gates)
      yield* alongParts(k, line, 2, (w) => {
        for (const y of [0.156, 1.168]) k.box(0, y, 0, w, 0.043, 0.045, zinc)
        for (let i = 0; i <= 11; i++) {
          const edge = i === 0 || i === 11 ? 0.048 : 0.014
          k.box(w * (i / 11 - 0.5), 0.663, 0, edge, 1.028, edge, zinc)
        }
      })
    boardFence(k, boards, 1.32, '#794f39')
    yield
    thicket(k, boundary, 1.32, 2.16, { core: ['#485e31', '#546b36', '#576e3a'], sprays: 2.47, size: 0.83 })
    yield
    for (const [i, line] of shrubs.entries()) {
      thicket(k, line, 1.19, [2.04, 2.51, 2.21, 1.61, 2.25, 1.98][i], { size: 0.84, sprays: 4.1 })
      yield
    }
    for (const tree of shade) {
      paintAvenueTree(k, tree)
      yield
    }
    // Loose foliage breaks up the long sightline to the garden fences,
    // with a high clump behind the ladder and lower growth by the boards.
    for (const [u, v, w, h] of banks) {
      stand(k, lawn(u, v), yaw, () => {
        leafyShrub(k, [0, -0.08, 0], w, h, foliage('#788f42'), { seed: u, cards: 56, size: 0.73 })
      })
      yield
    }
    for (let i = 0; i < 94; i++) {
      const x = 4.5 + i * 0.658,
        z = 1.499 + 0.429 * Math.sin(i * 0.798)
      tuft(k, ...lawn(x, z), 0.347 + 0.159 * Math.cos(i * 5.34), i % 3 ? 'grass:#8e834e' : 'grass:#9a965c')
    }
    yield
    for (const [i, table] of tables.entries()) {
      cushion(k, table[0], 1.462, 1.394, 'aggregate:#71634f')
      stand(k, ...table, () => picnic(k, i > 0))
      yield
    }
    stand(k, ...pingPong, () => tableTennis(k))
    for (const bench of seats) timberBench(k, ...bench, 1.69)
    for (const bin of bins) litterBin(k, bin)
    yield
    stand(k, ...ladder, () => exerciseLadder(k))
    stand(k, ...bars, () => pullUps(k))
    stand(k, ...boat, () => pirateBoat(k))
    yield

    cushion(k, toddlers[0], 2.14, 2.69)
    cushion(k, dolphin[0], 1.287, 1.247, 'asphalt:#404348')
    stand(k, ...toddlers, () => toddlerTower(k))
    const blue = 'enamel:#25529c'
    springRocker(k, ...dolphin, blue)
    stand(k, ...dolphin, () => {
      for (const side of both) {
        const x = side * 0.162
        k.tri([x, 0.54, -0.15], [x, 0.776, -0.498], [x, 0.454, -0.501], blue)
        k.tri([x, 0.672, -0.11], [x, 0.93, -0.055], [x, 0.696, 0.234], blue)
        k.cyl(x, 0.779, 0.249, 0.03, 0.03, 0.011, '#e9ecdb', 8, 0, 0, Math.PI / 2)
        k.cyl(side * 0.17, 0.779, 0.249, 0.016, 0.016, 0.008, '#24252b', 8, 0, 0, Math.PI / 2)
      }
    })
    yield
    cushion(k, roundabout[0], 2.496, 2.405)
    stand(k, ...roundabout, () => roundPlatform(k))
    yield
    // One offset rubber pad around the two recessed jump mats and the
    // parallel bars, as seen looking towards the knoll.
    pave(
      k,
      [
        lawn(30.47, 5.23),
        lawn(39.02, 5.44),
        lawn(39.01, 8.61),
        lawn(43.93, 8.58),
        lawn(43.91, 12.77),
        lawn(39.02, 12.51),
        lawn(39, 13.19),
        lawn(30.51, 13.31),
      ],
      0.001,
      'asphalt:#616363'
    )
    for (const jump of jumps) stand(k, jump, yaw, () => trampoline(k))
    stand(k, ...parallel, () => {
      const paint = 'enamel:#9ec562'
      for (const z of [-0.31, 0.31]) {
        for (const x of [-0.946, 0.946]) k.rod(x, -0.063, z, x, 0.917, z, 0.026, paint, 7)
        k.rod(-0.954, 0.917, z, 0.954, 0.917, z, 0.026, paint, 7)
      }
    })
    yield
    cushion(k, frame[0], 2.866, 1.838, 'aggregate:#655f55')
    stand(k, ...frame, () => adventureTower(k))
    stand(k, ...hill, () => knoll(k))
    yield
    stand(k, ...hill, () => doubleSlide(k))
    yield
    for (const swing of swings) {
      if (swing.kind !== 'basket')
        pave(k, plot(...swing.spot, swing.span + 0.346, swing.kind === 'single' ? 6.58 : 4.91), 0.002, rubber)
      stand(k, ...swing.spot, () => swingFrame(k, swing))
      yield
    }
    cushion(k, climb[0], 3.033, 2.212)
    stand(k, ...climb, () => climbingRamp(k))
    sports(k)
  },
} satisfies Place
