import type { PlacePlan } from '../../places'
import {
  bollards,
  cornerPost,
  hedgeLine,
  hoops,
  kerbs,
  lamps,
  longWall,
  northWall,
  post,
  southWall,
  totem,
  zoneSign,
} from '../../bridgeJunctionPlan'
import { boxAt } from '../../laidStreet'

// Bridge Street between Portugal Place and the Round Church, with the forecourt
// before the gate of St John's College. Read from:
//   https://www.geograph.org.uk/photo/8247188, down the street from the north-west
//   https://www.geograph.org.uk/photo/5838316 (11 July 2018), pavement and posts before the low range
//   https://www.geograph.org.uk/photo/6939631 (21 August 2021), low wall and gate
//   https://www.geograph.org.uk/photo/1359596 (18 June 2009), shop side and cycle hoops
//   https://www.geograph.org.uk/photo/7592800 (20 August 2023), corner of the churchyard
//   https://www.geograph.org.uk/photo/8273979 (March 2026), sign and gate
// The kerbs are estimates within about half a metre.
type Kerb = [s: number, kerb: number, back: number][]
const side = (line: [number, number][], back: [number, number][]): Kerb =>
  back.map(([s, b]) => {
    const i = Math.max(
      1,
      line.findIndex(([t]) => t >= s)
    )
    const [p, q] = [line[i - 1], line[i]]
    return [s, Math.abs(p[1] + ((q[1] - p[1]) * (s - p[0])) / (q[0] - p[0])), b]
  })

export default {
  bounds: [18, -554, 78, -474],
  ways: ['w148815860', 'w169507718', 'w3993020', 'w158914070'],
  unraised: ['w148815860', 'w169507718'],
  kerbs: {
    w148815860: {
      [-1]: side(kerbs.shops, [
        [0, 5.2],
        [6, 5.25],
        [12, 5.3],
        [27, 5.4],
        [27.3, 6.5],
        [66.9, 6.5],
      ]),
      1: side(kerbs.college, [
        [0, 10.4],
        [6, 10.4],
        [14, 9.9],
        [20, 9.5],
        [66.9, 8.5],
      ]),
    },
  },
  // Upright hornbeams on both sides of the gate. Heights from the survey and from photographs.
  trees: [
    [46.3, -471.8, 21.5, 8, 'Carpinus'],
    [54.2, -491.5, 20, 8.5, 'Carpinus'],
  ],
  walls: [
    ['north', northWall, 0.42, 0.62],
    ['south', southWall, 0.42, 0.72],
    ['long', longWall, 0.42, 0.62],
    ['hedge', hedgeLine, 0.8, 0.95],
  ],
  solids: [
    ...bollards.map((p, i): [string, ReturnType<typeof post>, number] => ['bollard-' + i, post(p, 0.18), 1.05]),
    ...lamps.map(({ at }, i): [string, ReturnType<typeof post>, number] => ['lamp-' + i, post(at, 0.2), 7]),
    ['corner', post(cornerPost, 0.3), 7],
    ['zone', post(zoneSign.at, 0.2), 4],
    ['totem', boxAt(totem.at, totem.yaw, 0.62, 0.3), 2.2],
    ...hoops.map(({ at, yaw, bikes }, i): [string, ReturnType<typeof post>, number] => [
      'hoop-' + i,
      boxAt(at, yaw, bikes ? 1.75 : 0.8, bikes > 1 ? 0.8 : bikes ? 0.6 : 0.1),
      0.95,
    ]),
  ],
} satisfies PlacePlan
