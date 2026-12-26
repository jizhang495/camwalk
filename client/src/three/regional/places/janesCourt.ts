import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { along, lampColumn, pave, shrub } from '../placeParts'
import { noWaiting, paintYard, stand } from '../yardParts'
import {
  bays,
  beds,
  blocks,
  guarded,
  lamps,
  lawns,
  lines,
  lowRail,
  mouths,
  paths,
  seymour,
  shrubs,
  store,
  warning,
  yard,
} from './plans/janesCourt'

// Between the buildings of Janes Court and along Seymour Street from the bungalows to Brookfields.
//
// Grey blocks from wall to wall, the joint with the tarmac, lawn, birches, beds and bins:
// https://www.geograph.org.uk/photo/4803294 (24 January 2016).
// Bays with cars, lawns, shrubs, guarded trees, yellow lines and the warning signs on the east side:
// https://www.geograph.org.uk/photo/6066873 (22 February 2019).
// South mouth, its big shrubs, lamp and the car before the flats:
// https://www.geograph.org.uk/photo/6066877 (22 February 2019).
// Tall trees and the row of bays: https://www.geograph.org.uk/photo/3835545 (3 February 2014).
// North lawn with the car, posts and guarded birches: https://www.geograph.org.uk/photo/3835551 (same day).
const grey = 'pavers:#8f8e8c',
  edging = 'stone:#a3a19b',
  tar = 'asphalt:#bdb8b0',
  grass = 'grass:#78a556',
  soil = 'aggregate:#6b5a48',
  iron = 'metal:#24272a',
  steel = 'metal:#a3a8a8'

/** Low flat store with upright slats between posts, open under the roof. */
function cycleStore(k: Kit) {
  const { at, yaw, wide: w, long: d, high: h } = store
  rigid(k, k.ground(...at), () =>
    k.at(at[0], 0, at[1], yaw, () => {
      k.box(0, h - 0.06, 0, w + 0.24, 0.14, d + 0.24, 'metal:#5c6266')
      k.box(0, 0.05, 0, w, 0.12, d, 'pavers:#8a8986')
      k.box(0, 1.15, 0, w - 0.12, 2.1, d - 0.12, '#4a3b30')
      for (const s of [-1, 1]) {
        const bays = 6
        for (let i = 0; i <= bays; i++)
          k.box((s * (w - 0.08)) / 2, h / 2, (i / bays - 0.5) * (d - 0.08), 0.09, h, 0.09, '#6f5840')
        const n = Math.round(d / 0.16)
        for (let i = 0; i < n; i++)
          k.box((s * w) / 2, 1.18, ((i + 0.5) / n - 0.5) * d, 0.025, 2.1, 0.11, i % 3 ? '#a07b55' : '#94704c')
        const m = Math.round(w / 0.16)
        for (let i = 0; i < m; i++)
          k.box(((i + 0.5) / m - 0.5) * w, 1.18, (s * d) / 2, 0.11, 2.1, 0.025, i % 3 ? '#a07b55' : '#94704c')
      }
      // Doors to the court.
      for (const z of [-2.1, 2.1]) {
        k.box(-w / 2 - 0.02, 1.06, z, 0.05, 2.02, 1.3, '#5d4735')
        k.box(-w / 2 - 0.06, 1.1, z + 0.45, 0.03, 0.2, 0.04, steel)
      }
    })
  )
}

/** Square iron guard round the stem of a young tree. */
function guard(k: Kit, [x, z]: number[]) {
  stand(k, [x, z], 0.2, () => {
    for (const [u, v] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ])
      k.box(u * 0.32, 0.8, v * 0.32, 0.035, 1.7, 0.035, iron)
    for (const y of [0.55, 1.55])
      for (const s of [-1, 1]) {
        k.box(0, y, s * 0.32, 0.64, 0.035, 0.02, iron)
        k.box(s * 0.32, y, 0, 0.02, 0.035, 0.64, iron)
      }
    for (const u of [-0.16, 0, 0.16])
      for (const s of [-1, 1]) {
        k.box(u, 0.8, s * 0.32, 0.014, 1.5, 0.014, iron)
        k.box(s * 0.32, 0.8, u, 0.014, 1.5, 0.014, iron)
      }
  })
}

/** Two red triangles and a plate on a steel post. They face traffic going north. */
function warnings(k: Kit) {
  stand(k, warning, -0.22, () => {
    k.cyl(0, 1.45, 0, 0.038, 0.038, 3.1, steel, 8)
    for (const y of [2.62, 1.98]) {
      const tri = (r: number, z: number, tint: string) =>
        k.tri([-r * 0.866, y - r / 2, z], [r * 0.866, y - r / 2, z], [0, y + r, z], tint)
      tri(0.36, 0.05, '#b5322c')
      tri(0.25, 0.056, '#eceae4')
      k.box(0, y - 0.02, 0.06, 0.05, 0.16, 0.004, '#26282a')
      k.tri([0.312, y - 0.18, 0.045], [-0.312, y - 0.18, 0.045], [0, y + 0.36, 0.045], '#8d9292')
    }
    k.box(0, 1.6, 0.05, 0.5, 0.2, 0.015, '#eceae4')
  })
}

const place: Place = {
  // The painter lays the whole court, so the mapped ribbon stays away.
  ribbon() {},
  *paint(k: Kit) {
    for (const ring of mouths) pave(k, ring, -0.016, tar)
    for (const ring of blocks) pave(k, ring, -0.014, grey)
    yield
    for (const ring of [...bays, ...paths]) pave(k, ring, -0.012, grey)
    for (const ring of beds) pave(k, ring, -0.01, soil)
    yield
    for (const ring of lawns) {
      pave(k, ring, -0.004, grass)
      // Flush pale edging between the grass and the blocks.
      along(k, [...ring, ring[0]], 2, (size) => k.box(0, -0.03, 0, size, 0.07, 0.1, edging))
      yield
    }
    // Joints between the blocks and the tarmac.
    const joint = (a: Vec2, b: Vec2) =>
      along(k, [a, b], 1, (size) => k.box(0, -0.035, 0, size, 0.06, 0.12, edging))
    joint(blocks[0][0], blocks[0][1])
    joint(mouths[1][0], mouths[1][5])
    // Channel in the pavement line of every bay.
    for (const [a, b] of bays) joint(a, b)
    yield
    along(k, lowRail, 2.4, (size, _, last) => {
      for (const x of last ? [-size / 2, size / 2] : [-size / 2]) k.box(x, 0.42, 0, 0.05, 0.86, 0.05, iron)
      for (const y of [0.12, 0.76]) k.box(0, y, 0, size, 0.035, 0.03, iron)
      const n = Math.max(2, Math.round(size / 0.12))
      for (let i = 1; i < n; i++) k.box((i / n - 0.5) * size, 0.44, 0, 0.016, 0.64, 0.016, iron)
    })
    yield
    for (const [[x, z], [u, v]] of lamps) lampColumn(k, x, z, Math.atan2(u - x, v - z), 5.6, steel)
    guarded.forEach((tree) => guard(k, tree))
    warnings(k)
    yield
    for (const [x, z, size, tint] of shrubs) {
      shrub(k, x, z, size, tint)
      yield
    }
    cycleStore(k)
    yield
    for (const [from, to, side] of lines) {
      noWaiting(k, seymour, [from, to], side * 2.95)
      yield
    }
    yield* paintYard(k, yard)
  },
}
export default place
