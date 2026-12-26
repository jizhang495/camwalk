import { bay, dashes, layPavement, layRoad, noWaiting } from '../laidPavement'
import { edge } from '../laidStreet'
import {
  bikes as drawBikes,
  bins as drawBins,
  parked,
  plate,
  stand,
  swanLamp,
  wirePole,
} from '../parkerFurniture'
import { corners, earl, kerbs, pavements, roads } from '../parkerStreets'
import type { Place } from '../placePainters'
import { bays, bikes, bins, cars, lamp, plates, pole, sign, wires } from './plans/earlStreet'

// The photographs stand in plans/earlStreet.ts. The centre dashes start behind
// the give way lines of https://www.geograph.org.uk/photo/5469291.
const lines = { north: kerbs.earlNorth, south: kerbs.earlSouth }

const place: Place = {
  *paint(k) {
    for (const outline of roads.earlStreet) layRoad(k, outline)
    yield
    for (const pavement of pavements.earlStreet) yield* layPavement(k, pavement)
    noWaiting(k, [...edge(earl, lines.north, 11, 57.5)])
    noWaiting(k, [...edge(earl, lines.north, 119.4, 128), ...corners.earlEast.slice(1)])
    noWaiting(k, [...corners.earlWest, ...edge(earl, lines.south, 127, 58.6)])
    noWaiting(k, edge(earl, lines.south, 32.6, 11))
    yield
    for (const [side, from, to] of bays)
      bay(k, side === 'north' ? edge(earl, lines.north, from, to) : edge(earl, lines.south, to, from))
    // The dashes keep clear of the cars on the north side.
    const middle = edge(earl, lines.north, 9, 130).map((_, i, all) => {
      const s = 9 + (121 * i) / (all.length - 1)
      return earl.at(s, s < 30 ? 0.8 : 1.45)
    })
    dashes(k, middle, 2, 4)
    yield
    parked(k, cars)
    yield
    drawBins(k, bins)
    drawBikes(k, bikes)
    for (const [i, { at, yaw }] of plates.entries()) plate(k, at, yaw, i === 3)
    swanLamp(k, lamp.at, lamp.yaw)
    wirePole(k, pole, wires)
    stand(k, sign.at, sign.yaw, () => {
      for (const s of [-1, 1]) k.box(s * 0.46, 0.24, -0.02, 0.05, 0.62, 0.04, 'enamel:#1f2224')
      k.box(0, 0.46, 0, 1.16, 0.2, 0.02, '#1f2224')
      k.sign(0, 0.46, 0.012, 1.13, 0.17, 'EARL STREET', '#eceae2', '#1c1d1f', 0, {
        border: false,
        height: 0.68,
        weight: 700,
        font: 'Georgia,serif',
        pixelsPerMetre: 260,
      })
    })
  },
}
export default place
