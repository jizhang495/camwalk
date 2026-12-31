import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { lampColumn, pave, shrub } from '../placeParts'
import { plot } from '../yardPlan'
import { bend, bollards, entrance, inner, lamps, saplings, yaw } from './plans/fiveTreesCourt'

// Five Trees Court, off Fen Road. The paving and lamps were already
// present in John Sutton's January 2024 photograph. Use Hill's completed
// scheme for the timber posts and planting rather than the site fencing.
// https://www.geograph.org.uk/photo/7682091
// https://www.reports.hill.co.uk/annual-review/2023-24/investment-partnerships/
function paving(k: Kit) {
  // Carry the 3.6 m mapped ribbon out to the doorsteps. The verge cuts
  // into the western side just beyond the retained tree, as in w1265325989.
  pave(
    k,
    [
      inner(8.6, 1.76),
      entrance(-0.2, 1.76),
      entrance(22.59, 1.76),
      entrance(22.14, 2.55),
      entrance(6.8, 2.55),
      entrance(3.25, 2.87),
      entrance(1.86, 7.7),
      [2535.8, -1830.7],
      [2518.94, -1855.3],
    ],
    -0.015,
    'flags:#c9c1bb'
  )
  pave(
    k,
    [
      inner(8.9, -1.76),
      entrance(0.2, -1.76),
      entrance(25, -1.76),
      [2564, -1826.7],
      [2546.7, -1840.4],
      [2538.9, -1846.1],
      [2528.25, -1861.6],
    ],
    -0.015,
    'flags:#c5bcb7'
  )
  pave(
    k,
    [entrance(6.8, 2.54), entrance(22.14, 2.54), entrance(19.23, 7.62), entrance(6.31, 7.62)],
    -0.012,
    'flags:#afa9a8'
  )
  // Flush pale drainage strips follow both sides of the turn. Leave
  // the end open for the public pedestrian link to Five Trees.
  for (const side of [-1, 1]) {
    const from = (v: number) => inner(8.9, side * v)
    const corner = (v: number) => entrance(-side * v * 0.116, side * v)
    const to = (v: number) => entrance(side > 0 ? 22.14 : 24.94, side * v)
    pave(k, [from(2.36), corner(2.36), to(2.36), to(2.5), corner(2.5), from(2.5)], -0.006, '#bab6ae')
  }
}

export default {
  *paint(k) {
    paving(k)
    lampColumn(k, ...lamps[0], yaw, 7.95)
    lampColumn(k, ...lamps[1], bend + Math.PI, 5.72)
    yield
    for (const [x, z] of bollards) {
      rigid(k, k.ground(x, z), () =>
        k.at(x, 0, z, yaw, () => {
          k.box(0, 0.44, 0, 0.14, 0.99, 0.14, '#96755a')
          k.box(0, 0.945, 0, 0.13, 0.022, 0.13, '#a78364')
        })
      )
    }
    yield
    for (const [x, z] of saplings) {
      pave(k, plot([x, z], yaw, 1.04, 1.04), -0.005, 'aggregate:#745c45')
      shrub(k, x + 0.22, z - 0.25, 0.43, '#66803c')
      shrub(k, x - 0.2, z + 0.23, 0.35, '#788844')
      yield
    }
  },
} satisfies Place
