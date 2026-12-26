import { solids } from '../../laidStreet'
import {
  addition,
  bins,
  bollards,
  box,
  cars,
  cornerWall,
  courtBeds,
  courtFront,
  courtYard,
  fences,
  northWalls,
  outhouse,
  paling,
  pathLamps,
  pathWall,
  piers,
  stinkpipe,
  elm,
  westRail,
  yardLine,
  yardWall,
  yew,
} from '../../elmPlan'
import type { PlacePlan } from '../../places'

// Gardens, walls and the footpath around Elm Street. All figures are in elmPlan.ts.
const store = [
  elm.at(outhouse.l, yardWall.out),
  elm.at(outhouse.r, yardWall.out),
  elm.at(outhouse.r, yardWall.out + outhouse.deep),
  elm.at(outhouse.l, yardWall.out + outhouse.deep),
] as ReturnType<typeof box>

export default {
  bounds: [655, -237, 811, -121],
  walls: [
    ...fences.map(([name, line]): [string, typeof line, number, number] => [name, line, 0.12, paling.high]),
    ['corner-wall', cornerWall, 0.26, 2],
    ['yard-wall', yardLine(), yardWall.deep, yardWall.high],
    ...pathWall.lines.map((line, i): [string, typeof line, number, number] => [
      'path-wall-' + i,
      line,
      pathWall.deep,
      pathWall.high,
    ]),
    ...northWalls.map((line, i): [string, typeof line, number, number] => ['court-wall-' + i, line, 0.22, 1.7]),
    ['west-rail', westRail, 0.24, 1],
  ],
  solids: [
    ...solids.cars(cars),
    ...solids.bins(bins),
    ...solids.posts('pier', piers, 0.4, paling.pier),
    ...solids.posts('bollard', bollards, 0.16, 1),
    ...solids.posts('lamp', pathLamps, 0.16, 6),
    ...solids.posts('pipe', [stinkpipe], 0.24, 8),
    ...solids.posts('yew', [yew.at], 1.1, 6),
    ['store', store, outhouse.high],
    ['addition', box(addition.frame, addition.l, addition.r, addition.out, addition.back), addition.high],
    ['court-yard-0', box(courtFront, courtYard.l, 4.7, -0.05, courtYard.out), courtYard.high],
    ['court-yard-1', box(courtFront, 7.1, courtYard.r, -0.05, courtYard.out), courtYard.high],
    ...courtBeds.map(([l, r, out], i): [string, ReturnType<typeof box>, number] => [
      'court-bed-' + i,
      box(courtFront, l, r, -0.05, out),
      0.5,
    ]),
  ],
} satisfies PlacePlan
