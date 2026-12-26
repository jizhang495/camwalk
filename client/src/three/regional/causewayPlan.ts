import type { Vec2 } from '../../geo'
import { on, type Site } from './napierPlan'
import { solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// Plans of the buildings between Fitzroy Lane and Wellington Street, on the south side of
// Newmarket Road and Maids' Causeway, and of 73 Maids' Causeway opposite. Each runs along its
// front (u, from the left as seen by a visitor) and into the plot (v). `lift` is the level of
// the pavement at the front over the foundation. Outlines follow the map, heights the
// Environment Agency 1 m survey of 11 December 2019.
export type Lot = Site & { lift: number }
export const buddhist: Lot = { id: 'w137144582', left: [1180.6, -459.7], right: [1166.9, -457.7], lift: -0.19 },
  villas: Lot = { id: 'w137144584', left: [1133.3, -460.2], right: [1115.7, -458.4], lift: -0.2 },
  opticians: Lot = { id: 'w137144555', left: [1166.1, -456.9], right: [1146.3, -455], lift: -0.12 },
  offices: Lot = { id: 'w137144586', left: [1200.1, -473.5], right: [1180, -469.4], lift: -0.1 },
  pair: Lot = { id: 'w972910240', left: [1023.8, -449.2], right: [1013.5, -448.4], lift: -0.38 },
  terrace: Lot = { id: 'w972910236', left: [1050.8, -451.4], right: [1023.8, -449.2], lift: -0.2 },
  corner: Lot = { id: 'w171900564', left: [1013.5, -448.4], right: [996, -446.7], lift: -0.36 },
  east: Lot = { id: 'w171900570', left: [999.2, -423.7], right: [1000.6, -409.1], lift: 0.02 },
  west: Lot = { id: 'w171900566', left: [989.9, -417], right: [987.8, -433.2], lift: 0.18 },
  zebra: Lot = { id: 'w171900563', left: [986.6, -445.3], right: [971.8, -443.1], lift: -0.13 },
  sixtySix: Lot = { id: 'w171900568', left: [947.1, -436.7], right: [939.8, -435.2], lift: -0.26 },
  sixtyEight: Lot = { id: 'w171900554', left: [954.4, -433.5], right: [947.9, -432.2], lift: -0.28 },
  mansion: Lot = { id: 'w171900534', left: [971.5, -472.3], right: [989.1, -477.7], lift: 0.46 }

/** Steps up to a raised front door: middle, half width, number of steps, and their reach from the wall. */
export type Flight = { x: number; half: number; steps: number; rise: number; going: number; landing: number }
export const reach = ({ steps, going, landing }: Flight) => landing + (steps - 1) * going
const flight = (x: number, steps: number, rise = 0.185, going = 0.23, half = 0.52): Flight => ({ x, half, steps, rise, going, landing: 0.34 }) // prettier-ignore

/** 6 and 8 Newmarket Road: the doors at both ends and the railings of the basement area. */
export const pairFlights = [flight(0.82, 7), flight(9.44, 7)],
  pairArea = { from: 1.42, to: 8.84, out: 1.3 }
/** 10 to 18 Newmarket Road from the left: party lines, then the doors on steps. */
export const parties = [0, 6.8, 11.9, 17, 22, 27.1],
  rowFlights = [flight(7.7, 6), flight(12.8, 6), flight(17.9, 6), flight(24.25, 6)],
  rowAreas: Vec2[] = [[8.3, 11.75], [13.4, 16.85], [18.5, 21.85], [22.15, 23.65]] // prettier-ignore
/** 1980s corner: railings before the half basement, and the steps on James Street (measured along that side). */
export const cornerArea = { from: 0.35, to: 17.2, out: 0.95 },
  cornerSteps = flight(6.8, 7, 0.18, 0.26, 0.85)
/** 20 to 24 Newmarket Road: doors of the pair, the area rails, and the door on Napier Street from its corner. */
export const villaFlights = [flight(5.05, 6, 0.18, 0.25, 0.6), flight(6.75, 6, 0.18, 0.25, 0.6)],
  villaSide = flight(7.2, 6, 0.18, 0.25, 0.6),
  villaAreas: Vec2[] = [[0.1, 4.4], [7.4, 14.2]], // prettier-ignore
  turret = { u: 16.35, v: 1.35, r: 1.72 }
/** Stone porch of 73 Maids' Causeway and its forecourt. */
export const porch = { x: 10.35, half: 2.05, out: 1.75 }
/** Canted bay and front garden of 66 Maids' Causeway. */
export const bay = { x: 4.72, half: 1.62, front: 0.94, out: 0.72 },
  sixtySixWall = 1.75
/** Yard walls of the former Zebra, on its plan. */
export const yardWalls: Vec2[][] = [
  [[14.88, 7.5], [14.6, 13.6], [12.6, 13.9]], // prettier-ignore
  [[0.12, 10.35], [0.35, 12.1]], // prettier-ignore
]
/** Area rails of 38 Newmarket Road, and the ramp to the theatre with its walls and rails. */
export const houseArea = { from: 0.1, to: 5.95, out: 1.15 },
  ramp = { from: 13.35, to: 15.3, out: 7.6, high: 0.62 },
  planters: Vec2[] = [[8.95, -0.75], [9.75, -0.8], [10.6, -0.78], [12.6, -0.8]] // prettier-ignore

const box = (site: Site, id: string, u: Vec2, v: Vec2, high: number) =>
  solidQuad(id, [on(site, u[0], v[0]), on(site, u[1], v[0]), on(site, u[1], v[1]), on(site, u[0], v[1])], high)
const line = (site: Site, id: string, points: Vec2[], deep: number, high: number) =>
  solidLine(
    id,
    points.map(([u, v]) => on(site, u, v)),
    deep,
    high
  )
const stairs = (site: Site, id: string, all: Flight[]) =>
  all.map((f, i) =>
    box(site, id + '-steps' + i, [f.x - f.half, f.x + f.half], [-reach(f), 0.05], f.steps * f.rise)
  )
const railed = (site: Site, id: string, spans: Vec2[], out: number, high = 1.15) =>
  spans.flatMap(([a, b], i) => line(site, id + '-rail' + i, [[a, 0], [a, -out], [b, -out], [b, 0]], 0.1, high)) // prettier-ignore

export const causewaySolids: Solid[] = [
  ...stairs(pair, 'newmarket-pair', pairFlights),
  ...railed(pair, 'newmarket-pair', [[pairArea.from, pairArea.to]], pairArea.out),
  ...stairs(terrace, 'newmarket-row', rowFlights),
  ...railed(terrace, 'newmarket-row', rowAreas, 1.1),
  ...line(corner, 'james-corner-rail', [[cornerArea.from, 0], [cornerArea.from, -cornerArea.out], [cornerArea.to, -cornerArea.out], [cornerArea.to, 0]], 0.1, 1.1), // prettier-ignore
  box(corner, 'james-corner-steps', [17.6, 17.6 + reach(cornerSteps)], [cornerSteps.x - 0.95, cornerSteps.x + 0.95], 1.3), // prettier-ignore
  ...stairs(villas, 'christ-villas', villaFlights),
  ...railed(villas, 'christ-villas', villaAreas, 1.05),
  box(
    villas,
    'christ-villas-side',
    [17.65, 17.65 + reach(villaSide)],
    [villaSide.x - 0.7, villaSide.x + 0.7],
    1.1
  ),
  solidPost('christ-villas-turret', on(villas, turret.u, turret.v), 2 * turret.r, 9, Math.PI / 4),
  ...[-1, 1].map((s) => solidPost('mansion-column' + s, on(mansion, porch.x + s * (porch.half - 0.28), -porch.out + 0.28), 0.5, 3)), // prettier-ignore
  box(sixtySix, 'maids-bay', [bay.x - bay.half, bay.x + bay.half], [-bay.out, 0.05], 3.4),
  ...line(sixtySix, 'maids-garden', [[2.05, 0], [2.05, -sixtySixWall], [7.4, -sixtySixWall], [7.4, 0]], 0.26, 1.15), // prettier-ignore
  ...line(
    sixtySix,
    'maids-garden-east',
    [
      [0.1, 0],
      [0.1, -sixtySixWall],
    ],
    0.26,
    1.15
  ),
  ...yardWalls.flatMap((points, i) => line(zebra, 'zebra-yard' + i, points, 0.3, 2.7)),
  ...line(buddhist, 'buddhist-area', [[houseArea.from, 0], [houseArea.from, -houseArea.out], [houseArea.to, -houseArea.out], [houseArea.to, 0]], 0.2, 1.1), // prettier-ignore
  ...[ramp.from, ramp.to].flatMap((u, i) => line(buddhist, 'buddhist-ramp' + i, [[u, -0.1], [u, -ramp.out]], 0.3, 1.2)), // prettier-ignore
  ...planters.map(([u, v], i) => solidPost('buddhist-planter' + i, on(buddhist, u, v), 0.56, 0.9)),
]
