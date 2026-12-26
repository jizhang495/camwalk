import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { length, yawOf } from '../../streetPlan'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { lampColumn, pave, shrub } from '../placeParts'
import { bench } from '../wychfieldParts'
import { axis, bench as seat, beside, bushes, drive, green, half, kerb, lamp } from './plans/montrealSquare'

// Montreal Square: concrete slabs without a pavement round a kerbed green, stone setts and a gully
// where they leave Montreal Road. Seen on https://www.geograph.org.uk/photo/5538524 (16 September
// 2017), https://www.geograph.org.uk/photo/7620146 and
// https://www.geograph.org.uk/photo/7620152 (October 2023, pines, maple, bench and lamp).
// The width of the slabs, the outline of the green at its east end and the places of the bench,
// the bushes and the lamp are estimates. The block paving before 8 to 11 Montreal Road is named in
// planning report 14/1649/FUL, its outline is an estimate too.
const concrete = 'asphalt:#c9c3b6',
  joint = 'matte:#77736a',
  setts = 'setts:#a3a19c',
  edge = 'stone:#a7a196'

const mix = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]

function* roadway(k: Kit) {
  const left = beside(half),
    right = beside(-half),
    centre = beside(0)
  for (const [i, a] of axis.slice(0, -1).entries()) {
    const d = length(a, axis[i + 1])
    // The first metres belong to Montreal Road and the last to the path.
    const from = i ? 0 : 2.6 / d,
      to = i === axis.length - 2 ? 1 - 1.2 / d : 1
    const n = Math.max(1, Math.round((d * (to - from)) / 4.6))
    for (let j = 0; j < n; j++) {
      const s = from + ((to - from) * j) / n,
        t = from + ((to - from) * (j + 1)) / n
      const slab = [
        mix(left[i], left[i + 1], s),
        mix(left[i], left[i + 1], t),
        mix(right[i], right[i + 1], t),
        mix(right[i], right[i + 1], s),
      ]
      pave(k, slab, -0.012, i || j ? concrete : setts)
      if (i || j) {
        // Joints across and along the middle, filled with tar.
        const w = Math.min(0.5, 0.025 / length(slab[0], slab[1]))
        pave(k, [slab[0], mix(slab[0], slab[1], w), mix(slab[3], slab[2], w), slab[3]], -0.006, joint)
        const m = [mix(centre[i], centre[i + 1], s), mix(centre[i], centre[i + 1], t)]
        const o = (p: Vec2, q: Vec2) => mix(p, q, 0.013 / half)
        pave(k, [o(m[0], slab[0]), o(m[1], slab[1]), o(m[1], slab[2]), o(m[0], slab[3])], -0.006, joint)
      }
    }
    yield
  }
}

const place: Place = {
  // The mapped ribbon is twice as wide. Its parked cars stay.
  ribbon(k, f, index) {
    streetParking(k, f.id, index)
  },
  *paint(k: Kit) {
    yield* roadway(k)
    pave(k, green, 0.012, 'grass:#78a556')
    yield
    for (const [i, a] of kerb.slice(0, -1).entries()) {
      const b = kerb[i + 1],
        d = length(a, b),
        n = Math.max(1, Math.round(d / 2))
      for (let j = 0; j < n; j++) {
        const [x, z] = mix(a, b, (j + 0.5) / n)
        terrain(k, () => k.at(x, 0, z, yawOf(a, b), () => k.box(0, -0.02, 0, d / n - 0.012, 0.13, 0.13, edge)))
      }
    }
    yield
    const [at, yaw] = seat
    rigid(k, k.ground(...at), () => k.at(at[0], 0, at[1], yaw, () => bench(k, 1.6, 'matte:#9a7d58')))
    for (const [[x, z], size, tint] of bushes) shrub(k, x, z, size, tint)
    yield
    lampColumn(k, ...lamp, -2.92, 5, 'metal:#a3a8a8')
    pave(k, drive, 0.012, 'herringbone:#b9a497')
  },
}
export default place
