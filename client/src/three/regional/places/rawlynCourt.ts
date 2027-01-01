import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { length } from '../../streetPlan'
import { kensingtonFlats } from '../kensingtonFlats'
import { kerbside, type Kerbside } from '../kerbside'
import type { Place } from '../placePainters'
import { along, pave } from '../placeParts'
import { rawlynHousing } from '../rawlynHousing'
import { kerbOf } from '../sturtonKerb'
import { masonry, paintYard, stand, stripe } from '../yardParts'
import { bollards, east, flank, garage, ken, rail, rails, raw, way, west, yard } from './plans/rawlynCourt'

// Follow the mapped grade, keeping the private drive and two clear ways
// up the ramp. The council shows a rail against the coping and a central
// two-height guard, with white posts ending short of the door threshold.
function ramp(k: Kit) {
  pave(
    k,
    [raw(6.232, 1.341), raw(12.264, 1.345), raw(13.262, 4.773), raw(13.239, 10.815), raw(6.042, 10.815)],
    -0.005,
    'herringbone:#d6ad88'
  )
  along(k, rail, 2.317, (span, _, last) => {
    for (const y of [0.568, 1.043]) k.box(0, y, 0, span + 0.036, 0.049, 0.042, 'enamel:#e6e7e5')
    for (const x of last ? [-span / 2, span / 2] : [-span / 2])
      k.box(x, 0.487, 0, 0.059, 1.154, 0.055, 'enamel:#edefec')
  })
  const wall = masonry('gault:#cfb48c:#b1997f:0.53')
  along(k, flank, 10, (d) => {
    k.box(0, 0.877, 0, d, 2.114, 0.298, wall)
    k.box(0, 0.099, 0, d, 0.166, 0.307, 'brick:#aa6d51')
    // Higher wall next to the dwelling, falling to a level coping.
    for (let i = 0; i < 5; i++) {
      const u = d * (-0.45 + i * 0.1),
        rise = (5 - i) * 0.107
      k.box(u, 1.911 + rise / 2, 0, d * 0.1, rise + 0.049, 0.296, wall)
      k.box(u, 1.965 + rise, 0, d * 0.101, 0.101, 0.358, '#a86950', 0, 0, -0.178)
    }
    k.box(d * 0.25, 1.981, 0, d * 0.51, 0.102, 0.362, '#a86950')
    k.box(0, 0.928, 0.264, d - 0.347, 0.056, 0.048, '#825044')
    for (let i = 0; i < 4; i++) k.box((i / 3 - 0.5) * (d - 0.438), 0.907, 0.19, 0.043, 0.046, 0.18, '#594438')
    k.box(d / 2 + 0.14, 1.003, 0, 0.298, 2.076, 0.31, '#786f68')
  })
  for (const p of bollards)
    stand(k, p, 0, () => {
      k.box(0, 0.341, 0, 0.162, 0.804, 0.165, 'metal:#404345')
      k.box(0, 0.704, 0, 0.167, 0.086, 0.171, '#9d9c88')
      k.box(0, 0.772, 0, 0.204, 0.065, 0.202, 'metal:#3d3f39')
    })
}

const mark = (k: Kit, a: Vec2, b: Vec2, wide = 0.092, y = -0.004) =>
  stripe(k, [a, b], [0, length(a, b)], 0, { wide, finish: 'marking:#e1dcd2', y })

// The hatched space is clear of the approach and of all parked vehicles.
function forecourt(k: Kit) {
  pave(
    k,
    [
      raw(-9.914, 13.638),
      raw(0.186, 13.664),
      raw(4.575, 12.67),
      raw(6.082, 10.7),
      raw(13.319, 10.7),
      raw(13.306, 18.37),
      raw(16.334, 19.008),
      raw(17.169, 26.746),
      raw(11.255, 29.054),
      raw(-7.548, 28.138),
      raw(-9.398, 25.306),
    ],
    -0.017,
    'asphalt:#978e8a'
  )
  pave(
    k,
    [
      raw(0.087, 13.656),
      raw(4.509, 12.6),
      raw(6.041, 10.634),
      raw(13.237, 10.643),
      raw(13.237, 10.916),
      raw(6.155, 10.92),
      raw(4.613, 12.814),
      raw(0.09, 13.89),
    ],
    -0.008,
    'flags:#b8b0a1'
  )
  pave(
    k,
    [raw(0.091, 0.043), raw(6.532, 0.041), raw(6.097, 10.562), raw(4.447, 12.326), raw(0.073, 13.419)],
    -0.018,
    'grass:#8a954e'
  )
  const x = 5.019,
    z = 14.164,
    step = 1.26
  for (const u of [x, x - step, x - step - 2.55, x - step - 5.1, x - step - 7.65, x - step - 10.2])
    mark(k, raw(u, z), raw(u, z + 4 * step))
  for (const v of [z, z + 4 * step]) mark(k, raw(x - step - 10.2, v), raw(x, v))
  for (let i = 0; i < 4; i++)
    for (const a of [0, 1]) {
      const v = z + (i + a) * step
      mark(k, raw(x, v), raw(x - step, z + (i + 1 - a) * step), 0.067)
    }
}

// The southern end broadens into a turning head and access to the rear
// garages. Keep the strip of mown grass under the photographed knee rails.
const left: Kerbside = {
  line: east.map(([s, edge, back]) => [s, edge, s > 50 ? back - 0.269 : edge, back]),
  open: [[0, 4.68]],
  drives: [],
}
const right = kerbOf(
  west,
  [
    [0, 4.68],
    [51.043, 72],
  ],
  []
)
function close(k: Kit) {
  pave(
    k,
    [
      way(51.105, 4.517),
      way(51.105, 9.856),
      way(72.022, 9.845),
      way(78.162, 8.633),
      way(79.298, 2.709),
      way(77.341, -4.648),
      ken(28.327, 2.49),
      ken(32.973, -23.081),
      ken(22.287, -23.992),
      ken(22.223, 0.457),
      way(71.329, -7.189),
      way(71.414, 4.506),
    ],
    -0.016,
    'asphalt:#b8b1a9'
  )
  for (const line of rails) {
    along(k, line, 4, (w) => {
      k.box(0, 0.321, 0, w, 0.088, 0.113, '#635947')
      for (let i = 0; i < 3; i++) {
        const x = (i - 1) * (w / 2 - 0.089)
        k.box(x, 0.108, 0, 0.103, 0.443, 0.112, 'stone:#d0c6af')
        k.box(x, 0.27, 0.059, 0.126, 0.118, 0.041, 'metal:#48433b')
      }
    })
  }
  for (let i = 0; i < 7; i++)
    mark(k, way(52.032 + i * 2.692, 4.958), way(52.981 + i * 2.692, 4.958), 0.081, 0.003)
}

// A short row at the back of the drive, behind the parked car. Keep all
// the garage doors shut. The exact divisions under the roof are inferred.
function garages(k: Kit) {
  const {
    at: [x, z],
    yaw,
    width: w,
    depth: d,
  } = garage
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      const front = d / 2,
        step = w / 4
      k.box(0, 0.939, -0.076, w, 2.45, d - 0.152, 'concreteBlock:#bbb5a8')
      for (let i = 0; i < 4; i++) {
        const u = step * (i - 1.5)
        k.box(u, 0.991, front - 0.094, step - 0.101, 2.139, 0.128, '#696761')
        k.box(u, 1.012, front - 0.026, step - 0.19, 2.033, 0.053, 'enamel:#e0e1dd')
        k.box(u, 0.697, front + 0.024, 0.212, 0.039, 0.057, 'metal:#54575a')
        for (let j = 1; j < 7; j++)
          k.box(u, 0.013 + j * 0.289, front + 0.011, step - 0.206, 0.018, 0.025, '#c5c7c7')
      }
      for (let i = 0; i <= 4; i++)
        k.box(step * (i - 2), 0.946, front - 0.041, 0.119, 2.573, 0.246, 'stone:#b7aa9a')
      k.box(0, 2.158, -0.111, w, 0.572, d - 0.232, '#6b6964', 0.101)
      k.box(0, 2.468, 0, w + 0.157, 0.118, d + 0.324, 'metal:#777774', 0.101)
      k.box(0, 2.159, front + 0.122, w + 0.154, 0.153, 0.113, 'metal:#484847')
    })
  )
}

export default {
  homes: { r2257447: rawlynHousing, w169995325: kensingtonFlats },
  ribbon(k, f, index, section) {
    kerbside(k, f, index, section, -1, left)
    kerbside(k, f, index, section, 1, right)
  },
  *paint(k) {
    forecourt(k)
    yield
    ramp(k)
    yield
    close(k)
    garages(k)
    yield
    yield* paintYard(k, yard)
  },
} satisfies Place
