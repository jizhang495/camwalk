import assert from 'node:assert/strict'
import { test } from 'node:test'
import type * as T from 'three'
import type { Vec2 } from '../../client/src/geo'
import { region } from '../../client/src/geo/region'
import { foundationLevel } from '../../client/src/three/foundations'
import type { Kit } from '../../client/src/three/kit'
import { planHomes, toLocal, toWorld, type HomePlan } from '../../client/src/three/regional/homePlan'
import type { HomeChange, HomeRow, HomeType } from '../../client/src/three/regional/homeTypes'
import { paintHome } from '../../client/src/three/regional/suburbanHome'
import { Faces, bare } from './homeChecks'

// From outside nobody may see the back of a wall, a roof or a pane. Where that happens a home is open:
// beside its door, over a lower wing or along the line where two roofs meet. The row is drawn from all
// sides without a perspective, and the nearest face has to look at the viewer everywhere.

const views: Vec2[] = [
  [0, 0.03],
  [0.6, 0.03],
  [-0.6, 0.5],
  [Math.PI - 0.7, 0.4],
  [Math.PI + 0.7, 0.4],
  [Math.PI / 2, 0.4],
  [-Math.PI / 2, 0.4],
]
/** Which faces are single sheets in the finish of a wall, a roof or a pane. Boxes are closed anyway. */
class Shell extends Faces {
  sheets: boolean[] = []
  tri(a: number[], b: number[], c: number[], tint: string, uv?: number[][], shade?: number[]) {
    super.tri(a, b, c, tint, uv, shade)
    this.sheets.push(tint.includes(':') && !tint.startsWith('metal'))
  }
  solid(geometry: T.BufferGeometry, m: T.Matrix4) {
    super.solid(geometry, m)
    for (let i = geometry.index!.count / 3; i > 0; i--) this.sheets.push(false)
  }
}
/** Normal of a triangle, as long as its area is large. */
function normal(at: number[], i: number) {
  const [a, b, c, d, e, f] = [3, 4, 5, 6, 7, 8].map((j) => at[i + j] - at[i + (j % 3)])
  return [b * f - c * e, c * d - a * f, a * e - b * d]
}
/** Places where a viewer looks into one of the homes, in the frame of the first one and up to a depth. */
function open(plans: HomePlan[], cell: number, deep: number) {
  const k = new Shell()
  for (const p of plans) k.at(0, foundationLevel(p.site), 0, 0, () => paintHome(k as unknown as Kit, bare(p)))
  const { frame, datum } = plans[0]
  const at = k.points,
    size = at.length / 9
  const found: string[] = []
  for (const [n, [turn, pitch]] of views.entries()) {
    const yaw = Math.atan2(-frame.dz, frame.dx) + turn
    const right = [Math.cos(yaw), 0, -Math.sin(yaw)],
      near = [Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)]
    const up = [
      near[1] * right[2] - near[2] * right[1],
      near[2] * right[0] - near[0] * right[2],
      near[0] * right[1] - near[1] * right[0],
    ]
    const seen = [right, up, near].map((axis) =>
      Float64Array.from({ length: size * 3 }, (_, i) => axis.reduce((sum, a, j) => sum + a * at[i * 3 + j], 0))
    )
    const lows = seen.map((list) => list.reduce((a, b) => Math.min(a, b), Infinity))
    const [xs, ys] = lows.map((low, i) => seen[i].map((x) => (x - low) / cell))
    const w = Math.ceil(xs.reduce((a, b) => Math.max(a, b), 0)) + 2,
      h = Math.ceil(ys.reduce((a, b) => Math.max(a, b), 0)) + 2
    const nearest = new Float64Array(w * h).fill(-Infinity),
      back = new Int32Array(w * h).fill(-1)
    const depth = seen[2]
    for (let t = 0; t < size; t++) {
      const [i, j, l] = [t * 3, t * 3 + 1, t * 3 + 2]
      const [ax, bx, cx] = [xs[i], xs[j], xs[l]],
        [ay, by, cy] = [ys[i], ys[j], ys[l]],
        [ad, bd, cd] = [depth[i], depth[j], depth[l]]
      const det = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax)
      if (Math.abs(det) < 1e-9) continue
      // A roof seen along its own slope has neither side.
      const flat = Math.hypot(...normal(at, t * 9)) * 0.05 > Math.abs(det) * cell * cell
      const mark = det < 0 && k.sheets[t] && !flat ? t : -1
      const left = Math.max(0, Math.ceil(Math.min(ax, bx, cx))),
        right = Math.max(ax, bx, cx),
        bottom = Math.max(ay, by, cy)
      for (let y = Math.max(0, Math.ceil(Math.min(ay, by, cy))); y <= bottom; y++) {
        // The face covers a part of each row. Skip the rest, all but a cell or two at either end.
        let from = left,
          to = right
        const s0 = (-(y - ay) * (cx - ax)) / det,
          r0 = ((bx - ax) * (y - ay)) / det,
          ds = (cy - ay) / det,
          dr = -(by - ay) / det
        for (const [start, slope] of [
          [s0, ds],
          [r0, dr],
          [1 - s0 - r0, -ds - dr],
        ]) {
          const end = ax - start / slope
          if (slope > 1e-6) from = Math.max(from, Math.floor(end) - 1)
          else if (slope < -1e-6) to = Math.min(to, Math.ceil(end) + 1)
        }
        for (let x = from; x <= to; x++) {
          const s = ((x - ax) * (cy - ay) - (y - ay) * (cx - ax)) / det,
            r = ((bx - ax) * (y - ay) - (by - ay) * (x - ax)) / det
          if (s < -1e-7 || r < -1e-7 || s + r > 1 + 1e-7) continue
          const d = ad + s * (bd - ad) + r * (cd - ad),
            i = y * w + x
          // Of two faces in one place the one towards the viewer counts.
          if (d > nearest[i] + 1e-6 || (d > nearest[i] - 1e-6 && mark < 0)) {
            nearest[i] = d
            back[i] = mark
          }
        }
      }
    }
    // The edge of a thin strip on a corner is one cell wide. Anything wider is a hole.
    const holes = new Map<number, number>()
    for (let i = 0; i < back.length - w - 1; i++) {
      if (back[i] < 0 || [1, w, w + 1].some((j) => back[i + j] < 0)) continue
      // The ground hides the foot of the walls.
      const high = up[1] * (lows[1] + Math.floor(i / w) * cell) + near[1] * nearest[i]
      if (high > datum + 0.15) holes.set(back[i], (holes.get(back[i]) ?? 0) + 1)
    }
    for (const [t, count] of holes) {
      if (count < 8) continue
      const [x, y, z] = [0, 1, 2].map((j) => (at[t * 9 + j] + at[t * 9 + j + 3] + at[t * 9 + j + 6]) / 3)
      const [u, v] = toLocal(frame, [x, z])
      if (v > deep) continue
      found.push('view ' + n + ' at ' + [u, y - datum, v].map((c) => c.toFixed(1)).join(', '))
    }
  }
  return found
}

const roads = new Map(region.roads.map((r) => [r.id, r]))
// A pair without and one with wings in the outline, a pair with walls which are not square and a terrace.
const plain: [string, HomeRow['homes']] = [
  'w4196885',
  [
    ['w172788330', 'L', { edge: 3 }],
    ['w172927395', 'R', { edge: 3 }],
  ],
]
const skew: typeof plain = [
  'w4196885',
  [
    ['w172788383', 'L', { edge: 5 }],
    ['w172927402', 'R', { edge: 3 }],
  ],
]
const terrace: typeof plain = [
  'w43868212',
  [
    ['w133504435', 'R'],
    ['w430553453', 'L'],
    ['w430813361', 'R'],
    ['w430813365', 'L'],
  ],
]
const shut = (type: HomeType, change: HomeChange, [way, homes] = plain, cell = 0.03, deep = 99) => {
  const found = open(planHomes([{ way: roads.get(way)!, row: { type, ...change, homes } }]), cell, deep)
  assert.deepEqual(found, [], type + ' ' + JSON.stringify(change))
}

test('No slit is left beside, over or under a front door', () => {
  for (const porch of ['round', 'arch', 'recess', 'glazed', 'hood', 'none'] as const) shut('baySemi', { porch })
  shut('councilPlain', { porch: 'none', doorStyle: 'panel' })
})
test('The panes of a bay end behind its corner posts', () => {
  for (const shape of ['canted', 'square'] as const)
    shut('baySemi', { porch: 'none', bay: { shape, storeys: 2, top: 'hip' } }, plain, 0.01, 1)
  for (const type of ['baySemi', 'stoneBayRow'] as const)
    for (const top of ['parapet', 'battlement'] as const)
      shut(type, { porch: 'none', bay: { shape: 'canted', storeys: 1, top, roundels: true } }, plain, 0.01, 1)
})
test('A room in the loft is closed beside a hip', () => {
  shut('baySemi', { roof: 'hip', loft: ['box'] })
})
test('Half a gable and half a bay from each side of a party wall make a whole one', () => {
  const bay = { shape: 'canted', storeys: 2, wide: 3, out: 0.6, top: 'flat', splay: 'door' } as const
  for (const timber of [undefined, '#4a3b30'] as const)
    shut('baySemi', { porch: 'none', bay, gables: [{ shared: true, wide: 5.4, out: 0.6, timber }] })
  shut('stoneBayRow', { porch: 'none', bay: { ...bay, storeys: 1, top: 'hip' } }, plain, 0.02)
})
test('Tall rooms behind a home are closed up to the main roof', () => {
  for (const wing of [
    [5, 7, 'shed'],
    [4.9, 6.6, 'gable'],
    [6.4, 6.4, 'flat'],
  ] as [number, number, 'shed'][])
    for (const roof of ['gable', 'hip'] as const)
      shut('baySemi', {
        roof,
        add: [
          { at: [0.6, 3.6, 8, 11.5], wing },
          { at: [0.6, 5, 11.5, 14], wing: [2.4, 3.6, 'gable'] },
          { at: [3.6, 5, 8, 11.5], wing: 2.8 },
        ],
      })
})
test('Roofs and rooms meet along walls which are not square', () => {
  shut('gaultBay', {}, skew)
  shut('gaultBay', { add: [{ at: [0, 3.4, 8, 12], wing: [4.8, 5.9, 'shed'] }] }, skew)
  shut('gaultBay', { outrigger: { two: 3.4, one: 2 } }, terrace)
  shut('gaultBay', { outrigger: { two: 3.4, roof: 'gable' } }, terrace)
})
test('Two roofs meet halfway where the survey leaves a wedge between the homes', () => {
  const [way, homes] = skew
  const [left, right] = planHomes([{ way: roads.get(way)!, row: { type: 'baySemi', homes } }])
  assert.equal(left.joined[1], right)
  const wall = left.main.edges.find((e) => e.face === 'right' && e.seam)!,
    other = right.main.edges.find((e) => e.face === 'left' && e.seam)!
  const [a, b] = [other.q, other.p].map((c) => toLocal(left.frame, toWorld(right.frame, c)))
  const gaps = [wall.p, wall.q].map(([u, v]) => a[0] + ((v - a[1]) / (b[1] - a[1])) * (b[0] - a[0]) - u)
  assert.ok(Math.max(...gaps.map(Math.abs)) > 0.05)
  gaps.forEach((gap, i) => {
    assert.ok(Math.abs(gap - wall.seam![i]) < 0.02, [gaps, wall.seam].join(' for '))
    assert.ok(Math.abs(gap - other.seam![1 - i]) < 0.02, [gaps, other.seam].join(' for '))
  })
})
