import { rng } from '../../../art/pixel'
import { absolute, terrain, type Kit } from '../../kit'
import { leafCard } from '../../plants'
import { railings } from '../fitzStreetParts'
import type { Place } from '../placePainters'
import { alongParts, lampColumn, pave } from '../placeParts'
import { thicket } from '../ruralParts'
import { lamps, rail } from './plans/tennisCourtApproach'

// Tennis Court Terrace looking north, John Sutton, 12 August 2019.
// https://www.geograph.org.uk/photo/6236289
// Cambridge Historic Core Appraisal, 2016, Tennis Court Road pp. 1, 3, 5.
// The reverse panorama review in tools/streets/south.json, s15 (April
// 2026), confirms trees above the low plinth and black iron boundary.
// https://historicengland.org.uk/listing/the-list/list-entry/1126275
// Estimated plinth, ironwork spacing and planting between the gates.
function* downingEdge(k: Kit) {
  // Keep a narrow public footway. The bed follows the inside of the
  // rail up to the private path, which runs back towards the laboratories.
  pave(
    k,
    [
      ...rail,
      [268.56, 287.1],
      [266.05, 281.82],
      [266.67, 276.05],
      [266.35, 272.83],
      [263.99, 267.81],
      [258.78, 255.6],
    ],
    0.058,
    'grass:#678349'
  )
  yield* alongParts(k, rail, 4.1, (w, _i, last) => {
    const half = w / 2
    k.box(0, 0.095, 0, w, 0.415, 0.331, 'stock:#c6cfce:#7f7665:0.84')
    k.box(0, 0.347, 0, w - 0.005, 0.095, 0.393, 'stone:#b4a997')
    railings(k, -half + 0.023, half - 0.023, 0.39, 0, [true, last])
  })
  // Box and scrub interrupt the view through the bars. Keep the foliage
  // well short of the steps and the entrance leading to the bench.
  thicket(
    k,
    [
      [259.47, 258.5],
      [260.49, 263.5],
      [261.54, 268.8],
      [262.49, 273.4],
      [263.33, 277.4],
      [264.51, 283.4],
    ],
    1.05,
    2.35,
    { size: 0.88, rough: 0.12, sprays: 8, core: ['#496633', '#445c34', '#52733f'] }
  )
}

// Light shoots just visible above the Foundress corner. Positions and
// growth inferred from the 2019 view, separate from the wall geometry.
function shoots(k: Kit) {
  const base = k.ground(255.7, 280.55)
  const rand = rng(6236289)
  for (const [x, z, dx, dz, rise] of [
    [255.28, 279.88, 1.13, -0.77, 0.84],
    [255.28, 279.88, 0.96, -0.12, 0.39],
    [255.39, 280.17, -0.32, -0.39, 0.52],
  ]) {
    const root = base + 2.67
    const bend = 0.08 + rand(0.06)
    k.rod(x, root, z, x + dx / 2, root + rise / 2 + bend, z + dz / 2, 0.006, '#58603b', 4)
    k.rod(x + dx / 2, root + rise / 2 + bend, z + dz / 2, x + dx, root + rise, z + dz, 0.003, '#58603b', 4)
    for (let j = 2; j <= 11; j++) {
      const s = j % 2 ? -1 : 1,
        t = (j - rand(0.89)) / 11,
        reach = 0.06 + rand(0.095),
        lean = rand(0.18) - 0.09
      leafCard(
        k,
        (u, v) => [
          x + dx * t + v * reach * s,
          root + rise * t + 2 * Math.min(t, 1 - t) * bend + v * lean + u * 0.022,
          z + dz * t + s * u * 0.032,
        ],
        j % 3 ? '#a0ae75' : '#93a06b'
      )
    }
  }
}

export default {
  *paint(k) {
    for (const [x, z, h] of lamps) {
      lampColumn(k, x, z, 1.77, h, 'metal:#959e9e')
      terrain(k, () =>
        k.at(x, 0, z, 1.77, () => {
          k.cyl(0, 0.176, 0, 0.086, 0.09, 0.301, 'enamel:#343b3c', 8)
          // The shallow housing starts over the column and tilts up to the lens.
          k.box(0, h - 0.018, 0.17, 0.199, 0.103, 0.48, 'metal:#808a8c', -0.106)
          k.cyl(0, h - 0.11, 0, 0.068, 0.058, 0.1, 'enamel:#343b3c', 8)
        })
      )
    }
    absolute(k, () => shoots(k))
    // West side of the bend, behind w136601352 in the Japanese Garden.
    thicket(
      k,
      [
        [250.45, 260.3],
        [250.07, 257.85],
        [249.48, 254.37],
        [248.89, 251.1],
      ],
      1.18,
      2.94,
      {
        size: 0.81,
        sprays: 8,
        rough: 0.12,
      }
    )
    yield
    yield* downingEdge(k)
  },
} satisfies Place
