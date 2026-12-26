import { rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { hotelPlan } from '../eddingtonHotelPlan'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { beds, tubs } from './plans/eddingtonHotelCourt'

// The north lawn remains open. Put the denser planting among the bends
// of the southern paths. The sizes, layout and finishes are estimates.
// https://architecturetoday.co.uk/eddington-hotel-drmm-cambridge/
// https://www.frostslandscapes.co.uk/case-studies/saco-hyatt-centric-hotel-cambridge
function planted(k: Kit, x: number, z: number, round: boolean, seed: number) {
  rigid(k, k.ground(x, z), () => {
    if (round) {
      k.cyl(x, 0.163, z, 0.916, 0.846, 0.73, 'metal:#786e60', 24)
      k.cyl(x, 0.53, z, 0.938, 0.938, 0.062, 'metal:#b9ae98', 24)
      k.cyl(x, 0.557, z, 0.885, 0.885, 0.018, '#645140', 24)
    } else {
      k.box(x, 0.186, z, 2.14, 0.684, 1.68, 'metal:#756652')
      k.box(x, 0.519, z, 2.16, 0.062, 1.7, 'metal:#a48a68')
      k.box(x, 0.543, z, 2.07, 0.018, 1.59, '#69513d')
      for (let i = 0; i < 4; i++) k.box(x, 0.539, z - 0.756 + i * 0.109, 2.09, 0.058, 0.101, '#bd986b')
    }
    const base = round ? 0.553 : 0.528
    leafyShrub(k, [x - 0.12, base, z + 0.083], 1.03, 0.66, foliage(seed % 2 ? '#476439' : '#64804e'), {
      cards: 28,
      seed,
    })
    for (let i = 0; i < 7; i++) {
      const angle = seed + (i * Math.PI * 2) / 7
      clump(
        k,
        [x + 0.57 * Math.cos(angle), base, z + (round ? 0.56 : 0.392) * Math.sin(angle) + 0.081],
        0.35 + (i % 3) * 0.076,
        0.4,
        i % 3 ? '#95a75d' : '#bac078',
        { spikes: true, cards: 8, seed: angle }
      )
    }
  })
}

const court: Place = {
  *paint(k) {
    if (!hotelPlan) return
    // Replace the ribbons round w1064072685/6 with full terraces
    // between the lower walls. The original stone diagonal runs on top.
    for (const outline of hotelPlan.covers.slice(0, 3)) {
      pave(k, outline, -0.026, 'flags:#d2c7b6')
      yield
    }
    // The diagonal meets the avenue across the planted swale described
    // by Frosts. Estimate the width of the concrete crossing from the
    // approach, meeting the west footway of w501373743 at grade.
    pave(
      k,
      [
        [-2024.4, -1735.63],
        [-2015.73, -1735.93],
        [-2015.61, -1732.43],
        [-2024.28, -1732.13],
      ],
      -0.024,
      'pavement:#d8d1c6'
    )
    // Join the edge of the undercroft to the existing drop-off strip
    // on w1153597165, south of the parking shutter.
    pave(
      k,
      [
        [-2084.42, -1686.34],
        [-2080.92, -1686.46],
        [-2080.72, -1679.59],
        [-2084.22, -1679.47],
      ],
      -0.024,
      'flags:#d2c7b6'
    )
    yield
    for (let row = -4; row <= 9; row++) {
      if (row >= -2 && row <= 2) continue
      const z = -1734.1 + row * 0.97
      const x = -2019.7 + row * 0.034
      rigid(k, k.ground(x, z), () =>
        clump(k, [x, 0, z], 0.61 + 0.08 * Math.sin(row), 0.86, '#8b965f', { spikes: true, seed: row })
      )
      shrub(k, x + 1.12, z, 0.68, '#627d47')
    }
    yield
    for (const [i, [x, z]] of beds.entries()) {
      planted(k, x, z, false, i)
      yield
    }
    for (const [i, [x, z]] of tubs.entries()) {
      planted(k, x, z, true, i)
      yield
    }
    for (const [x, z, size] of [
      [-2066.25, -1676.2, 0.8],
      [-2066.6, -1677.3, 0.99],
      [-2066.13, -1678.44, 0.86],
      [-2060.2, -1670.38, 0.91],
      [-2059.29, -1670.83, 1.04],
      [-2058.42, -1670.6, 0.78],
      [-2049.4, -1679, 0.96],
      [-2048.52, -1679.79, 0.93],
      [-2047.45, -1680.3, 0.72],
      [-2051.8, -1682.4, 1.13],
      [-2050.69, -1682.7, 0.91],
      [-2046.91, -1688.3, 0.77],
      [-2047.7, -1689.13, 1.07],
      [-2048.78, -1689.39, 0.89],
      [-2059.55, -1692, 0.84],
      [-2059.4, -1693.18, 1.08],
    ])
      shrub(k, x, z, size, size > 0.9 ? '#4d6939' : '#74864d')
  },
}
export default court
