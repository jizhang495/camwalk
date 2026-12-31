import { path } from '../adamsRoadParts'
import type { Place } from '../placePainters'
import { hedge, pave } from '../placeParts'
import { bend, east, walls, west } from './plans/luardGardens'

const gravel = 'aggregate:#c8b28f'
const flags = 'flags:#c6beaf'
const drive = 'asphalt:#98938b'

// Private forecourts. Align the paths with the block entrances. The
// gate widths, drive edges and paving materials are estimates.
export default {
  *paint(k) {
    // The garage of 19 is west of the Luard filter. Only the narrow
    // walking path joins the cycleway. Neither crosses the link.
    path(k, [west(-23.02, 3.89), west(-23.05, 24.42)], 2.61, -0.025, drive)
    path(k, [west(-15.61, 1.54), west(-15.7, 23.28)], 1.24, -0.013, flags)
    path(k, [west(-2.01, 4.12), west(-2.67, 22.31)], 1.42, -0.015, flags)
    path(k, [west(6.25, 4.32), west(6.25, 24.47)], 5.61, -0.023, gravel)
    path(k, [west(14.67, 4.32), west(14.68, 23.76)], 1.52, -0.016, flags)
    yield
    pave(
      k,
      [
        bend(6.76, 4.22),
        bend(9.85, 4.22),
        bend(9.85, 10.12),
        bend(12.57, 13.87),
        bend(12.57, 17.6),
        bend(9.12, 17.6),
        bend(9.12, 20.56),
        bend(7.48, 20.56),
        bend(7.48, 17.6),
        bend(6.76, 15.08),
      ],
      -0.024,
      gravel
    )
    path(k, [east(6.57, 4.25), east(6.47, 21.56)], 1.57, -0.013, flags)
    path(k, [east(30.16, 4.35), east(32.25, 21.52)], 3.02, -0.021, gravel)
    yield
    path(k, [east(56.83, 4.32), east(56.89, 17.14)], 2.04, -0.017, flags)
    path(k, [east(70.76, 4.32), east(70.78, 15.39)], 5.78, -0.028, drive)
    path(k, [east(89.32, 4.31), east(89.36, 18.1)], 1.58, -0.016, flags)
    path(k, [east(103.8, 4.31), east(103.31, 16.68)], 2.91, -0.028, gravel)
    yield
    const tints = ['#566f3d', '#455e33', '#62763b', '#4c6837']
    for (const [i, [, line, depth, height]] of walls.entries()) {
      hedge(k, line, height, depth, tints[i % tints.length])
      yield
    }
  },
} satisfies Place
