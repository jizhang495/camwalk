import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { cycleTrack, flag, pavement, platform, postbox, stencil, tactile } from '../greenEndStreetParts'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { stand } from '../yardParts'
import { at, beds, east, pillar, stems, stops, yaw } from './plans/greenEndIslands'

// N Chadwick, 1 Dec 2019. https://www.geograph.org.uk/photo/6754034
// The plantings, white cycle pictogram, support stakes and separated
// traffic replace the parking seen in Geograph 5290317 (18 Feb 2017).
// The trunks follow the later view. Crown sizes and paving are estimates.
function* gardens(k: Kit) {
  for (const [i, [s, t, v, w]] of beds.entries()) {
    const ring = [
      at(s + 0.36, v),
      at(s, v - 0.29),
      at(s, w + 0.23),
      at(s + 0.26, w),
      at(t - 0.22, w),
      at(t, w + 0.22),
      at(t, v - 0.28),
      at(t - 0.3, v),
    ]
    platform(k, ring, 0.084, 'aggregate:#6b5848')
    const n = Math.ceil((t - s) / 0.69)
    for (let j = 0; j < n; j++) {
      const d = (j + 0.5) / n
      const [x, z] = at(s + (t - s) * d, (v + w) / 2 + (v - w) * 0.18 * Math.sin(j * 5))
      shrub(
        k,
        x,
        z,
        0.52 + 0.125 * Math.cos(3.8 * j + i),
        ['#49643c', '#859342', '#67783d', '#806246'][(i + j) % 4]
      )
    }
    yield
  }
  for (const p of [stems[0], stems[2]]) {
    stand(k, p, yaw, () => {
      for (const x of [-0.43, 0.43]) k.box(x, 0.61, 0, 0.093, 1.47, 0.093, '#83684a')
      k.box(0, 1.19, 0.068, 1.02, 0.106, 0.063, '#907354')
      k.box(0, 1.175, 0.128, 0.2, 0.049, 0.071, '#3a4038')
    })
    yield
  }
}

function* paint(k: Kit) {
  // The existing track w167037109 is independent of the road. Follow its
  // edge, with an asphalt footway to the garden side. Leave Green Park open.
  const cycle: Vec2[] = [
    [1970.5, -2543.7],
    [2014.9, -2491.4],
    [2057.6, -2426.7],
  ]
  cycleTrack(k, cycle, 2.74, 63.65, true)
  cycleTrack(k, cycle, 74.31, 140.76, true)
  stencil(k, at(-14.19, east(-14.19)), yaw)
  stencil(k, at(23.54, east(23.54)), yaw)
  // The west track changes angle at both the side road and the stop.
  const west: Vec2[] = [
    [1979.1, -2513.5],
    [1990.4, -2500.8],
    [2006.3, -2481.2],
    [2026.7, -2450.7],
    [2046.5, -2418.7],
  ]
  cycleTrack(k, west, 4.56, 39.51, false)
  cycleTrack(k, west, 46.13, 71.58, false)
  cycleTrack(k, west, 80.48, 109.74, false)
  stencil(k, at(25.23, 4.81), yaw, true, 0.081)
  // A continuous apron fills the space on both sides of the beds,
  // including the vehicle entrances. No raised divider across a drive.
  pave(
    k,
    [at(-26.23, -3.42), at(34.81, -4.52), at(34.81, east(34.81) + 0.99), at(-26.23, east(-26.23) + 0.99)],
    0.002,
    pavement
  )
  tactile(k, at(-27.58, -2.35), at(-25.91, -2.41), -0.8, 0.076, true)
  yield
  yield* gardens(k)
  for (const [i, p] of stops.entries()) flag(k, p, yaw + ((i ? 1 : -1) * Math.PI) / 2)
  postbox(k, pillar, yaw)
}
export default { paint } satisfies Place
