import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { kerb as stone, mown, road as tarred } from '../kerbside'
import { bushes } from '../margaretPlants'
import type { Place } from '../placePainters'
import { along, pave, shrub } from '../placeParts'
import { paintYard, stand } from '../yardParts'
import { cabinets, facing, gravel, hawkes, head, kerb, lawn, side, yard } from './plans/gisborneCorners'

// Forecourt of Hawkes House, garden of 66 Perne Avenue and drive of 35 Gisborne Road.
// https://www.cambridge2000.com/cambridge2000/html/2012/P80657505e.html (6 August 2012) and
// https://www.geograph.org.uk/photo/6042086 (2 February 2019): gravel behind a low kerb,
//   lawn with an apple tree, tall hedge on the right, ivy over a low fence on the left
// https://www.geograph.org.uk/photo/8168676 (11 October 2025): low wall with tiles on top,
//   clipped laurel, looser shrubs, name plate on two black legs, two telephone cabinets,
//   grey fence beyond the house
// Estimates: the garden and the path in front of 66, everything at 35 and the outline of
// the tarmac at the end of the road. The place of the kerb is read from the first
// photograph, good to about half a metre.
const on = (ring: Vec2[]) => ring.map(([u, v]) => hawkes(u, v))

function forecourt(k: Kit) {
  pave(k, on(head), 0.006, tarred)
  pave(k, on(gravel), 0.012, 'aggregate:#cdbb9a')
  pave(k, on(lawn), 0.014, mown)
  along(k, on(kerb), 0.9, (size) => k.box(0, -0.01, 0, size - 0.01, 0.09, 0.13, stone))
  // Ivy that hangs over the low fence.
  bushes(k, [hawkes(-1.25, 1.2), hawkes(-1.4, 5.4)], 0.8, 1.3, {
    core: ['#48602f', '#3f562c'],
    tints: ['#5b7a40', '#4d6b36', '#6a8a4a'],
  })
}

function corner(k: Kit) {
  // Clipped laurel in front of the brick panel, then the looser shrubs further north.
  bushes(k, [side(10.8, 9.4), side(16.6, 8.4)], 2, 1.75, {
    core: ['#48692f'],
    tints: ['#5f8a3e', '#527c35', '#6d984a'],
  })
  for (const [at, size, tint] of [
    [side(18, 7.3), 1.7, '#7c8450'],
    [side(20, 7.2), 1.8, '#6c7d48'],
    [side(22.2, 7.1), 1.5, '#5f7a45'],
    [[2198, 1467.6], 1, '#6d8450'],
    [[2192, 1467.2], 0.9, '#64804a'],
  ] as [Vec2, number, string][])
    shrub(k, ...at, size, tint)
  // Blank name plate: its letters cannot be read in the photograph.
  stand(k, side(13.2, 5.72), facing, () => {
    for (const s of [-1, 1]) k.box(s * 0.42, 0.42, 0, 0.06, 0.9, 0.05, '#24272a')
    k.box(0, 0.8, 0.035, 1.12, 0.2, 0.02, '#eeeeea')
    k.box(0, 0.8, 0.024, 1.16, 0.24, 0.014, '#24272a')
  })
  // Green and grey telephone cabinets at the back of the footway.
  for (const [at, w, tint] of cabinets)
    stand(k, at, facing, () => {
      k.box(0, 0.6, 0, w, 1.2, 0.4, tint)
      k.box(0, 1.21, 0, w + 0.05, 0.05, 0.45, tint)
      k.box(0, 0.62, 0.205, 0.015, 1, 0.01, '#3a4240')
      k.box(0, 0.05, 0, w + 0.08, 0.12, 0.46, 'stone:#a8a297')
    })
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    forecourt(k)
    yield
    corner(k)
  },
} satisfies Place
