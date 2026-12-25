import type { Vec2 } from '../../../geo'
import { dashes, entry, layPavement, layRoad, mark, noWaiting } from '../laidPavement'
import { edge } from '../laidStreet'
import {
  bikes as drawBikes,
  bins as drawBins,
  bollard as post,
  column,
  stand,
  swanLamp,
} from '../parkerFurniture'
import { corners, parker, pavements, roads } from '../parkerStreets'
import type { Place } from '../placePainters'
import { lights } from '../stationRoadParts'
import {
  bikes,
  bins,
  blackLamps,
  bollard,
  cabinet,
  greyLamps,
  signals,
  signalYaw,
  signYaw,
  terraceSign,
} from './plans/parkerStreet'

// The photographs stand in plans/parkerStreet.ts.
const place: Place = {
  *paint(k) {
    for (const outline of roads.parkerStreet) layRoad(k, outline)
    yield
    for (const pavement of pavements.parkerStreet) yield* layPavement(k, pavement)
    for (const { kerb } of pavements.parkerStreet) noWaiting(k, kerb)
    yield
    dashes(
      k,
      edge(
        parker,
        [
          [0, 1.4],
          [43, 0.7],
          [66, -0.5],
          [146, -0.4],
        ],
        29,
        120
      ),
      2,
      4
    )
    // Only the lane towards the roundabout gives way: https://www.geograph.org.uk/photo/711208.
    const [a, b] = [corners.parkerNorth.at(-5)!, corners.parkerSouth[2]],
      middle: Vec2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
    entry(k, middle, b)
    mark(k, [middle, [middle[0] + 1.7, middle[1] + 1.9]])
    yield
    drawBins(k, bins)
    drawBikes(k, bikes)
    for (const { at, yaw } of blackLamps) swanLamp(k, at, yaw, 6)
    for (const { at, yaw } of greyLamps) column(k, at, yaw)
    // Stop lines of the lights with the box for bicycles between them, on the left-hand lane.
    for (const s of [15.2, 19.4]) mark(k, [parker.at(s, 1.5), parker.at(s, 5.1)], 0.2)
    mark(k, [parker.at(15.2, 1.45), parker.at(28, 1.25)])
    for (const p of signals) stand(k, p, signalYaw, () => lights(k))
    post(k, bollard, 0)
    stand(k, cabinet, signYaw, () => {
      k.box(0, 0.6, 0, 1.06, 1.26, 0.4, 'enamel:#8c9291')
      k.box(0, 1.25, 0, 1.1, 0.05, 0.44, 'enamel:#7d8382')
      k.box(0, 0.62, 0.204, 0.012, 1.1, 0.006, '#5d6362')
    })
    stand(k, terraceSign, signYaw, () => {
      for (const s of [-1, 1]) k.box(s * 0.54, 0.26, -0.02, 0.05, 0.66, 0.04, 'enamel:#1f2224')
      k.box(0, 0.5, 0, 1.36, 0.22, 0.02, '#1f2224')
      k.sign(0, 0.5, 0.012, 1.33, 0.19, 'PARK TERRACE', '#eceae2', '#1c1d1f', 0, {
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
