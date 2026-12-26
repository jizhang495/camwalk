import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import { coat, face, panel } from '../homeFinish'
import { homePlans } from '../homePlan'
import { foliage, leafyShrub } from '../../plants'
import { along, hedge, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { alley, at, frames, hedges, leaf, overhang, pickets, railing, type Front } from './plans/radegundFronts'

// What stands before the homes of Radegund Road and on their fronts, where the
// shared kit has no part for it. Photographs by John Sutton, CC BY-SA 2.0:
// https://www.geograph.org.uk/photo/6042070 (2 February 2019): narrow slot high in
//   each brick gable of the white pairs, a brick course at its foot, tiled canopy on
//   the wing of 21, long clipped hedge and grey picket gates between 21 and 23
// https://www.geograph.org.uk/photo/5264660 (27 January 2017): piers and rails on the
//   garden wall of No. 1
// https://www.geograph.org.uk/photo/5928914 (4 October 2018): yellow-green evergreen
//   hedge of No. 5
// https://www.geograph.org.uk/photo/1417456 (27 July 2009): tall grey board fences on
//   both sides of the path to Gisborne Road and the leaves over them
// Estimated: depth of the slots, brackets of the canopy, and the gates of the other
// three pairs, which repeat the one in view.
const brick = coat('brick:#a5694a'),
  red = coat('brick:#a4553c'),
  tile = coat('plain:#5f4639')
const oak = ['#8d867a', '#99917f', '#827b6f', '#a09885'],
  rail = 'metal:#8b9796',
  cap = '#a9553f'

/** Brick wings: middle of the gable and height of its ridge. */
const wings: [id: Front, centre: number, ridge: number][] = [
  ['w172783974', 8.8, 8],
  ['w173140015', 8.3, 8],
  ['w172783999', 3.5, 8],
  ['w173140018', 5.9, 8],
  ['w172783943', 3.5, 7.6],
  ['w173140019', 5.7, 7.6],
  ['w172783940', 3.1, 7.6],
  ['w173140016', 5.7, 7.6],
]
const front = 1.2,
  eaves = 5.4

/** On the front of a home, with X to the right along it, Y from its floor and +Z to the road. */
function onFront(k: Kit, id: Front, paint: () => void) {
  const [x, z, turn] = frames[id]
  rigid(k, homePlans.get(id)![0].datum, () => k.at(x, 0, z, (turn * Math.PI) / 180, paint))
}

function gable(k: Kit, x: number, ridge: number) {
  // The slot is half a brick wide, dark inside, with a brick on end at either side.
  const [low, high] = [eaves + 0.62, ridge - 0.72]
  const z = front + 0.004
  k.box(x, (low + high) / 2, front, 0.13, high - low, 0.012, '#35211a')
  for (const s of [-1, 1])
    panel(k, x + s * 0.085 - 0.02, x + s * 0.085 + 0.02, low, high, z + 0.006, brick, x, 0.82, 0.92)
  k.box(x, low - 0.03, front + 0.012, 0.24, 0.05, 0.03, brick.tint)
  // Course which stands out a little at the level of the eaves.
  k.box(x, eaves + 0.04, front + 0.008, 3.94, 0.075, 0.03, brick.tint)
}

/** Small tiled lean-to over the right half of the wing of 21. */
function canopy(k: Kit, x0: number, x1: number) {
  const [high, low, out] = [2.95, 2.42, 1.15]
  const long = Math.hypot(high - low, out)
  const [z, Z] = [front, front + out]
  face(
    k,
    [
      [x0, low, Z],
      [x1, low, Z],
      [x1, high, z],
      [x0, high, z],
    ],
    tile,
    [
      [0, 0],
      [x1 - x0, 0],
      [x1 - x0, long],
      [0, long],
    ]
  )
  // Boards at the edges and below the tiles.
  const y = (d: number) => high - ((high - low) * d) / out
  for (const x of [x0 + 0.02, x1 - 0.02]) {
    k.rod(x, high - 0.09, z, x, low - 0.07, Z - 0.02, 0.035, '#574034', 5)
    k.box(x, 2.42, z + 0.04, 0.08, 0.9, 0.08, '#574034')
    k.rod(x, 2.02, z + 0.06, x, y(0.85) - 0.1, z + 0.85, 0.035, '#574034', 5)
  }
  k.box((x0 + x1) / 2, low - 0.06, Z - 0.03, x1 - x0, 0.1, 0.05, '#574034')
  k.tri([x0, high - 0.05, z], [x1, high - 0.05, z], [x1, low - 0.03, Z], '#6b5344')
  k.tri([x0, high - 0.05, z], [x1, low - 0.03, Z], [x0, low - 0.03, Z], '#6b5344')
}

/** Upright pales on two rails between two points, with the pales on local +Z. */
function pales(k: Kit, a: Vec2, b: Vec2, seed: number) {
  along(k, [a, b], 2, (size) => {
    const n = Math.max(3, Math.round(size / 0.125))
    for (const y of [0.32, 0.9]) k.box(0, y, 0, size, 0.07, 0.04, oak[seed % 4])
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n - 0.5) * size
      k.box(x, 0.6, 0.03, 0.075, 1.06, 0.02, oak[(i * 3 + seed) % 4])
      k.box(x, 1.13, 0.03, 0.053, 0.053, 0.019, oak[(i * 3 + seed) % 4], 0, 0, Math.PI / 4)
    }
  })
}
/** Tall fence of upright boards, each weathered a little differently. */
function boards(k: Kit, line: Vec2[], high: number, seed: number) {
  const tones = ['#8c8679', '#968f81', '#7f796d', '#a09888', '#87806f']
  let n = seed
  along(k, line, 1.83, (size, _, last) => {
    // A dark sheet behind the joints.
    k.box(0, high / 2, 0, size, high - 0.12, 0.012, 'matte:#4c473e')
    for (const x of last ? [-size / 2, size / 2] : [-size / 2])
      k.box(x, high / 2 + 0.02, 0, 0.1, high + 0.12, 0.1, 'matte:#8f897b')
    const count = Math.round(size / 0.17),
      step = size / count
    for (let i = 0; i < count; i++, n++) {
      const [l, r] = [i * step - size / 2 + 0.006, (i + 1) * step - size / 2 - 0.006]
      const top = high + 0.018 * ((n * 7) % 3),
        tint = 'matte:' + tones[(n * 3 + (n >> 2)) % 5]
      for (const z of [-0.02, 0.02]) {
        k.tri([l, -0.06, z], [r, -0.06, z], [r, top, z], tint)
        k.tri([l, -0.06, z], [r, top, z], [l, top, z], tint)
      }
    }
  })
}
const post = (k: Kit, [x, z]: Vec2, tint: string) => {
  k.box(x, 0.6, z, 0.12, 1.34, 0.12, tint)
  k.box(x, 1.28, z, 0.15, 0.04, 0.15, tint)
}

function wallOfNo1(k: Kit) {
  const { from, to, wall, high, piers } = railing
  const long = Math.hypot(to[0] - from[0], to[1] - from[1])
  const on = (d: number): Vec2 =>
    at('w172783992', from[0] + ((to[0] - from[0]) * d) / long, from[1] + ((to[1] - from[1]) * d) / long)
  const yaw = yawOf(on(0), on(1))
  terrain(k, () => {
    for (const d of piers) {
      const [x, z] = on(d)
      k.at(x, 0, z, yaw, () => {
        k.box(0, high / 2 - 0.02, 0, 0.36, high + 0.12, 0.36, red.tint)
        k.box(0, high + 0.07, 0, 0.42, 0.07, 0.42, cap)
      })
    }
  })
  // Panels of flat grey bars between the piers.
  piers.slice(1).forEach((d, i) =>
    along(k, [on(piers[i] + 0.18), on(d - 0.18)], 3, (size) => {
      for (const y of [wall + 0.06, high - 0.04]) k.box(0, y, 0, size, 0.035, 0.03, rail)
      const n = Math.round(size / 0.11)
      for (let j = 0; j < n; j++)
        k.box(((j + 0.5) / n - 0.5) * size, (wall + high) / 2 + 0.01, 0, 0.05, high - wall - 0.08, 0.012, rail)
    })
  )
}

export default {
  // Dark tarmac almost from fence to fence.
  ribbon(k, _f, _i, { point }) {
    const [l, r] = [0.98, -0.98].map((side) => [point(0, side, -0.021), point(1, side, -0.021)])
    k.tri(l[0], l[1], r[1], 'asphalt:#8f8d8a')
    k.tri(l[0], r[1], r[0], 'asphalt:#8f8d8a')
  },
  *paint(k) {
    for (const [id, a, b, high, deep, tint] of hedges) {
      hedge(k, [at(id, ...a), at(id, ...b)], high, deep, tint)
      yield
    }
    for (const [id, x, ridge] of wings) onFront(k, id, () => gable(k, x, ridge))
    onFront(k, 'w172783999', () => canopy(k, 3.75, 5.45))
    yield
    for (const [i, { homes, v, left, right }] of pickets.entries()) {
      const [a, b] = homes
      pales(k, at(a, left[1], v[0]), at(b, right[0], v[1]), i)
      // Both leaves stand open towards the houses.
      pales(k, at(a, left[0], v[0]), at(a, left[0], v[0] + leaf.long), i + 1)
      pales(k, at(b, right[1], v[1] + leaf.long), at(b, right[1], v[1]), i + 2)
      terrain(k, () => {
        for (const u of left) post(k, at(a, u, v[0]), oak[i % 4])
        for (const u of right) post(k, at(b, u, v[1]), oak[(i + 1) % 4])
      })
      yield
    }
    wallOfNo1(k)
    yield
    for (const [i, line] of alley.entries()) {
      boards(k, line, 1.9, i * 4)
      yield
    }
    for (const [x, z, size] of overhang) {
      shrub(k, x, z, size, '#6f9446')
      // The top leans out over the fence.
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x - 0.7, 1.42, z - 0.15], size, 0.55 * size, foliage('#7a9f4c'), { seed: x % 6 })
      )
    }
  },
} satisfies Place
