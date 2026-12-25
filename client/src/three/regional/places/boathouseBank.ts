import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import { along, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { tuft } from '../ruralParts'
import { hoops as cycleHoops } from '../sidgwickFurniture'
import { paintYard } from '../yardParts'
import { bed, boat, court, edge, gate, hard, hoops, shelter, yard } from './plans/boathouseBank'

// The hard of the boathouses. Seen in:
//   https://www.geograph.org.uk/photo/5626520 and
//   https://www.geograph.org.uk/photo/5215730, tarmac down to a pale concrete
//   edge, the row of stands and the parked car west of Queens'
//   https://www.geograph.org.uk/photo/7396131 and
//   https://www.geograph.org.uk/photo/6450230, the path, the kerb and the bed of
//   the old trees before Caius
//   https://www.geograph.org.uk/photo/5626528 and
//   https://www.geograph.org.uk/photo/7103473, the wall of Boathouse Court with
//   its gate, the timber shelter behind it and the iron rails at its end
//   https://www.geograph.org.uk/photo/7060599, the hedge, the steps and the
//   fence of Ferry Path, and the timber landing below them
// The boat on trestles and the car behind Lady Margaret are street life.
const tar = 'asphalt:#8b8a88',
  concrete = 'stone:#b9b4a6'

/** Hull along local X, open in the middle, on two folding trestles. */
function shell(k: Kit, long: number) {
  const n = 12,
    ribs = 6
  const at = (i: number, j: number): [number, number, number] => {
    const t = (i / n) * 2 - 1,
      full = Math.sqrt(Math.max(0, 1 - Math.abs(t) ** 2.6)),
      a = (j / ribs) * Math.PI
    return [(t * long) / 2, 0.98 - 0.23 * Math.sin(a) * full, 0.27 * Math.cos(a) * full]
  }
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < ribs; j++) {
      const [a, b, c, d] = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)]
      k.tri(a, c, b, 'enamel:#e2ded2')
      k.tri(a, d, c, 'enamel:#e2ded2')
    }
    // The canvas at both ends, and the cockpit between them.
    const [l, r, s, t] = [at(i, 0), at(i + 1, 0), at(i + 1, ribs), at(i, ribs)]
    const deck = i < 3 || i > 8 ? 'matte:#d9d5c8' : 'matte:#5a4a3c'
    k.tri(l, r, s, deck)
    k.tri(l, s, t, deck)
  }
  for (const u of [-0.27, 0.27])
    for (const s of [-1, 1]) {
      k.rod(u * long, 0, s * 0.32, u * long, 0.78, -s * 0.24, 0.018, 'metal:#5d6365', 6)
      k.rod(u * long + 0.5, 0, s * 0.32, u * long + 0.5, 0.78, -s * 0.24, 0.018, 'metal:#5d6365', 6)
    }
  // Riggers.
  for (let i = 0; i < 4; i++) {
    const u = -2.1 + i * 1.4,
      s = i % 2 ? 1 : -1
    k.rod(u - 0.25, 0.96, s * 0.25, u, 1.02, s * 0.78, 0.014, 'metal:#a9adad', 5)
    k.rod(u + 0.25, 0.96, s * 0.25, u, 1.02, s * 0.78, 0.014, 'metal:#a9adad', 5)
  }
}

/** Shingled roof on posts, boarded on the side toward Caius. */
function timberShelter(k: Kit) {
  const { at, yaw, w, d } = shelter,
    oak = 'matte:#6b5643'
  rigid(k, k.ground(...at), () =>
    k.at(at[0], 0, at[1], yaw, () => {
      for (const s of [-1, 1])
        for (const t of [-1, 1]) k.box((s * (w - 0.14)) / 2, 1, (t * (d - 0.14)) / 2, 0.11, 2.1, 0.11, oak)
      k.box(w / 2 - 0.05, 1, 0, 0.03, 1.9, d - 0.2, 'matte:#5d4a3a')
      k.box(0, 0.45, -d / 2 + 0.3, w - 0.4, 0.05, 0.36, oak)
      const pitch = 0.62,
        run = (d / 2 + 0.22) / Math.cos(pitch),
        rise = (d / 2 + 0.22) * Math.tan(pitch)
      for (const s of [-1, 1])
        k.box(0, 2.06 + rise / 2, (s * (d / 2 + 0.22)) / 2, w + 0.5, 0.05, run, 'slate:#8a7460', s * pitch)
      k.box(0, 2.06 + rise, 0, w + 0.5, 0.06, 0.12, 'matte:#6d5a48')
      k.box(0, 2.02, 0, w + 0.1, 0.1, 0.08, oak)
      for (const s of [-1, 1]) k.box(0, 2.02, (s * (d - 0.1)) / 2, w + 0.1, 0.12, 0.09, oak)
    })
  )
}

function* paint(k: Kit) {
  for (const ring of hard) {
    pave(k, ring, -0.034, tar)
    yield
  }
  along(k, edge, 2.4, (size, i) =>
    k.box(0, -0.12, 0.26, size - 0.012, 0.34, 0.6, i % 3 ? concrete : 'stone:#aea99b')
  )
  yield
  // Bed of the old trees.
  pave(k, bed, 0.05, 'grass:#7c7f55')
  along(k, [...bed, bed[0]], 0.9, (size) => k.box(0, 0.02, 0, size - 0.006, 0.26, 0.12, 'stone:#a8a397'))
  for (const [x, z] of [
    [706.4, -987.2],
    [709.3, -987.9],
    [711.8, -986],
    [712.7, -988],
    [705.4, -987.4],
  ] as Vec2[])
    tuft(k, x, z, 0.34, 'grass:#6f7d42')
  yield
  yield* paintYard(k, yard)
  // Boarded gate and the rails with a round end.
  along(k, [gate[0], gate[1]], 2, (size) => {
    k.box(0, 0.78, 0, size - 0.06, 1.44, 0.05, 'matte:#6e4a35')
    for (let i = -2; i < 3; i++) k.box((i * size) / 5.6, 0.78, 0, 0.012, 1.46, 0.056, 'matte:#4a3226')
  })
  const [from, to] = [court[1][2], [681, -999.6] as Vec2]
  along(k, [from, to], 3, (size) => {
    for (const y of [0.12, 1.36]) k.box(0, y, 0, size, 0.04, 0.04, 'enamel:#1f2325')
    for (let i = 0; i < 12; i++) k.box((i / 11 - 0.5) * size, 0.74, 0, 0.018, 1.24, 0.018, 'enamel:#1f2325')
  })
  timberShelter(k)
  yield
  cycleHoops(k, hoops[0], hoops[1], 6, [0, 1, 0, 0, 1, 0])
  yield
  rigid(k, k.ground(...boat.at) + 0.02, () => k.at(boat.at[0], 0, boat.at[1], boat.yaw, () => shell(k, boat.long)))
  // Timber landing below the end of Ferry Path.
  const landing: [Vec2, Vec2] = [
    [714.6, -976],
    [722.6, -970.4],
  ]
  terrain(k, () =>
    k.at((landing[0][0] + landing[1][0]) / 2, 0, (landing[0][1] + landing[1][1]) / 2, yawOf(...landing), () => {
      k.box(0, -0.02, 0.42, 9.6, 0.24, 0.26, 'matte:#94856c')
      for (let i = -4; i < 5; i++) k.box(i * 1.12, 0, 0.6, 0.16, 0.5, 0.14, 'matte:#6f624f')
    })
  )
}

export default { paint } satisfies Place
