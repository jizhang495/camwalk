import { bay, dashes, layPavement, layRoad, noWaiting } from '../laidPavement'
import { edge } from '../laidStreet'
import {
  bikes as drawBikes,
  bins as drawBins,
  column,
  parked,
  plate,
  stand,
  swanLamp,
  wirePole,
} from '../parkerFurniture'
import { corners, kerbs, pavements, roads, victoria } from '../parkerStreets'
import type { Place } from '../placePainters'
import {
  bays,
  bikes,
  bins,
  cars,
  churchLamp,
  lamp,
  plates,
  pole,
  tradeBin,
  wires,
} from './plans/victoriaStreet'

// The photographs stand in plans/victoriaStreet.ts.
const lines = { north: kerbs.victoriaNorth, south: kerbs.victoriaSouth }

const place: Place = {
  *paint(k) {
    for (const outline of roads.victoriaStreet) layRoad(k, outline)
    yield
    for (const pavement of pavements.victoriaStreet) yield* layPavement(k, pavement)
    noWaiting(k, edge(victoria, lines.north, 131, 94.4))
    noWaiting(k, [...edge(victoria, lines.north, 17.8, 9), ...corners.victoriaEast.slice(1)])
    noWaiting(k, [...corners.victoriaWest, ...edge(victoria, lines.south, 9.5, 94.8)])
    noWaiting(k, edge(victoria, lines.south, 112.2, 130.4))
    yield
    for (const [side, from, to] of bays)
      bay(k, side === 'north' ? edge(victoria, lines.north, to, from) : edge(victoria, lines.south, from, to))
    // Centre dashes only at both ends, as in the views of 2008.
    dashes(
      k,
      edge(
        victoria,
        [
          [0, -0.7],
          [140, -0.7],
        ],
        8,
        34
      ),
      2,
      4
    )
    dashes(
      k,
      edge(
        victoria,
        [
          [0, 0.1],
          [140, -0.5],
        ],
        114,
        131
      ),
      2,
      4
    )
    yield
    parked(k, cars)
    yield
    drawBins(k, bins)
    drawBikes(k, bikes)
    stand(k, tradeBin.at, tradeBin.yaw, () => {
      const purple = 'enamel:#7d2a63'
      k.box(0, 0.66, 0, 1.3, 0.84, 0.86, purple)
      k.box(0, 0.36, 0.02, 1.16, 0.34, 0.72, purple)
      k.box(0, 1.14, -0.02, 1.36, 0.14, 0.94, '#3a3c3e', 0.05)
      k.box(0, 0.74, 0.436, 0.86, 0.36, 0.008, '#26282a')
      for (const s of [-1, 1])
        for (const z of [-0.3, 0.3]) k.cyl(s * 0.52, 0.1, z, 0.1, 0.1, 0.05, '#17181a', 10, 0, 0, Math.PI / 2)
    })
    for (const [i, { at, yaw }] of plates.entries()) plate(k, at, yaw, i !== 1)
    swanLamp(k, lamp.at, lamp.yaw)
    column(k, churchLamp.at, churchLamp.yaw, 6.5)
    wirePole(k, pole, wires)
  },
}
export default place
