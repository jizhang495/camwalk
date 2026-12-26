import { bikes as drawBikes, bins as drawBins, column, parked } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { hedge, pave } from '../placeParts'
import { banded, brickRun, laid, routeSign } from '../richmondLay'
import {
  alleyHedge,
  bikes,
  bins,
  cars,
  flank,
  lamps,
  posts,
  sign,
  yardWall,
  yardWallHeight,
} from './plans/richmondTerrace'

// The photographs stand in plans/richmondTerrace.ts and richmondStreets.ts.
export default {
  *paint(k) {
    yield* laid(k, 'richmondTerrace')
    parked(k, cars.slice(0, 4))
    yield
    parked(k, cars.slice(4))
    yield
    pave(k, flank, 0.004, 'asphalt:#b3a69c')
    brickRun(k, yardWall, yardWallHeight, 'stock:#f0c3ac')
    hedge(k, alleyHedge, 0.85, 0.5, '#55733a')
    drawBikes(k, bikes)
    drawBins(k, bins)
    for (const { at, yaw } of lamps) column(k, at, yaw, 5.8)
    for (const p of posts) banded(k, p)
    routeSign(k, sign.at, sign.yaw)
  },
} satisfies Place
