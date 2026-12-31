import { pickets, shrubs } from '../bramptonGarden'
import type { Place } from '../placePainters'
import { gardenWall, hedge } from '../placeParts'
import { east, pales, shrubs as beds, wall, west } from './plans/fenViewCourt'

// Fen View Court and the south garden of the White House. The change
// from buff brick to open pales is clearer in the December photograph.
// https://www.geograph.org.uk/photo/8052233 (20 May 2025)
// https://www.geograph.org.uk/photo/8210210 (10 December 2025)
export default {
  *paint(k) {
    hedge(k, west, 1.32, 0.83, '#496738')
    yield
    hedge(k, east, 1.58, 0.93, '#435934')
    gardenWall(k, wall, 0.68, 'brick:#c99d69', '#ceb088')
    yield
    yield* pickets(k, pales)
    yield* shrubs(k, beds, 15)
  },
} satisfies Place
