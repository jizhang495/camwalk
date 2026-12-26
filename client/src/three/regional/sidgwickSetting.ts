import type { Vec2 } from '../../geo'
import { solidLine, solidPost, type Solid } from './solidSpans'
import type { Planted } from './hawkingSetting'
import { inHall } from './teachingPlan'

// Ground, garden wall and trees between the buildings of the Sidgwick Site, where the
// map has nothing: the college garden round the Stephen Hawking Building, the service
// road east of the Faculty of Law, the forecourt of the Lecture Block and the lane
// west of the Austin Robinson Building. Navigation takes the solid pieces from here,
// so keep drawing code out of this file.
//
// Places, heights and widths of the trees come from the Environment Agency 1 m survey
// of 2022. They are moved with the buildings beside them, which the map draws 2 to 8 m
// further north and west than the survey. No source names their species.
// The garden wall with a dark pine behind it was photographed on 13 August 2024:
// https://www.accessable.co.uk/university-of-cambridge/sidgwick-site/access-guides/faculty-of-economics-austin-robinson-building
// Setts, slabs and lamp before the Lecture Block, 6 September 2000:
// https://cambridge2000.com/cambridge2000/html/0009/P9062406.html
// Trees beside the service road, date not given:
// https://www.accessable.co.uk/university-of-cambridge/sidgwick-site/access-guides/institute-of-criminology
// The yard behind the Austin Robinson Building and the grass verges are estimates.

/** The model that paints each part. */
export type Part = 'hawking' | 'law' | 'halls' | 'lectures' | 'economics'
export type Patch = { part: Part; ground: 'lawn' | 'drive' | 'setts' | 'slabs'; ring: Vec2[] }

/** Flat pieces under the mapped paths and drives. Each outline is convex. */
export const patches: Patch[] = [
  // Garden between West Road, the Alison Richard Building and Harvey Court.
  {
    part: 'hawking',
    ground: 'lawn',
    ring: [
      [-552.4, 139.8],
      [-493.9, 135],
      [-492.3, 150.9],
      [-551.1, 150.9],
      [-552.1, 142.5],
    ],
  },
  {
    part: 'hawking',
    ground: 'lawn',
    ring: [
      [-551.1, 150.9],
      [-492.3, 150.9],
      [-485.4, 201.4],
      [-545.2, 201.4],
    ],
  },
  {
    part: 'hawking',
    ground: 'lawn',
    ring: [
      [-545.2, 201.4],
      [-485.4, 201.4],
      [-484.9, 204.9],
      [-488.3, 210],
      [-491.5, 212.9],
      [-544.5, 212.9],
      [-545.2, 207.6],
    ],
  },
  {
    part: 'hawking',
    ground: 'lawn',
    ring: [
      [-536.9, 212.9],
      [-491.5, 212.9],
      [-492.8, 216.6],
      [-496.5, 216.9],
      [-536.5, 215.3],
    ],
  },
  // Verge between the service road and the garden wall.
  {
    part: 'law',
    ground: 'lawn',
    ring: [
      [-503.2, 220.9],
      [-496.1, 220.5],
      [-494.6, 232],
      [-483.8, 318.1],
      [-483.2, 324.1],
      [-489.7, 325],
    ],
  },
  // From the road to the walls of Law, Criminology and the Lecture Block.
  {
    part: 'law',
    ground: 'drive',
    ring: [
      [-507, 221.2],
      [-503.2, 221.1],
      [-498.2, 261],
      [-502.3, 261],
    ],
  },
  {
    part: 'law',
    ground: 'drive',
    ring: [
      [-502.3, 261],
      [-498.2, 261],
      [-491.4, 311.5],
      [-496, 311.5],
    ],
  },
  {
    part: 'lectures',
    ground: 'slabs',
    ring: [
      [-505.4, 311.5],
      [-491.4, 311.5],
      [-489.1, 330.4],
      [-505.4, 330.4],
    ],
  },
  // The setts reach the slabs on all sides.
  {
    part: 'lectures',
    ground: 'setts',
    ring: [
      [-516.5, 345],
      [-489.2, 344],
      [-488.7, 353.8],
      [-492.6, 357],
      [-497.8, 358.4],
      [-517, 357.6],
    ],
  },
  // Grass south and east of the service road, up to the Faculty of Classics.
  {
    part: 'lectures',
    ground: 'lawn',
    ring: [
      [-489.8, 324.3],
      [-433, 323.8],
      [-433, 331.3],
      [-489, 331.8],
    ],
  },
  {
    part: 'lectures',
    ground: 'lawn',
    ring: [
      [-489, 331.8],
      [-468, 331.5],
      [-468, 360.3],
      [-486.4, 360.5],
      [-487.4, 353],
    ],
  },
  {
    part: 'halls',
    ground: 'lawn',
    ring: [
      [-543.9, 363],
      [-497.1, 359.3],
      [-496, 362.9],
      [-538.1, 367.4],
    ],
  },
  {
    part: 'halls',
    ground: 'lawn',
    ring: [
      [-538.1, 367.4],
      [-496, 362.9],
      [-496, 369],
      [-533, 370],
    ],
  },
  {
    part: 'halls',
    ground: 'lawn',
    ring: [
      [-497.1, 359.3],
      [-486.4, 357],
      [-466.6, 360],
      [-466.6, 365.5],
      [-496, 365.6],
    ],
  },
  {
    part: 'halls',
    ground: 'lawn',
    ring: [
      [-543.9, 363],
      [-538.1, 367.4],
      [-533, 370],
      [-533, 396.4],
      [-540.1, 396.4],
    ],
  },
  {
    part: 'halls',
    ground: 'lawn',
    ring: [
      [-533.2, 386],
      [-464.5, 384.5],
      [-464.2, 395.6],
      [-533.2, 396.4],
    ],
  },
  // Verge of Sidgwick Avenue before the car park.
  {
    part: 'halls',
    ground: 'lawn',
    ring: [
      [-614, 392.2],
      [-540, 392.2],
      [-540, 396.6],
      [-614, 396.6],
    ],
  },
  // The lane is paved from the garden wall to the building.
  {
    part: 'economics',
    ground: 'drive',
    ring: [
      [-633.4, 276.8],
      [-628, 276],
      [-622, 324.5],
      [-627, 324.5],
    ],
  },
  {
    part: 'economics',
    ground: 'drive',
    ring: [
      [-627, 324.5],
      [-622, 324.5],
      [-616.6, 367],
      [-621.4, 367],
    ],
  },
  {
    part: 'economics',
    ground: 'lawn',
    ring: [
      [-617.4, 366.6],
      [-609.8, 366],
      [-606.3, 392.2],
      [-614, 392.2],
    ],
  },
  // Grass on the garden side of the wall, then round the two small buildings.
  {
    part: 'economics',
    ground: 'lawn',
    ring: [
      [-646, 279.6],
      [-633, 279.6],
      [-623.6, 352.6],
      [-637.4, 355.8],
      [-646, 346],
    ],
  },
  {
    part: 'economics',
    ground: 'lawn',
    ring: [
      [-637.2, 355.8],
      [-623.6, 352.6],
      [-620.4, 369.5],
      [-635.8, 373.5],
    ],
  },
  {
    part: 'economics',
    ground: 'lawn',
    ring: [
      [-694, 373.4],
      [-635.8, 373.5],
      [-620.4, 369.5],
      [-616.9, 371.2],
      [-614, 392.2],
      [-614, 395.2],
      [-694, 395.2],
    ],
  },
]
/** Hard ground at doors, laid over the grass. */
export const yards: Patch[] = [
  {
    part: 'economics',
    ground: 'drive',
    ring: [
      [-623.6, 378.2],
      [-624, 369.4],
      [-616, 370.6],
      [-614.9, 378.2],
    ],
  },
  {
    part: 'economics',
    ground: 'drive',
    ring: [
      [-662.3, 386.2],
      [-641, 386],
      [-641, 390.4],
      [-662.3, 390.6],
    ],
  },
]

/** Brick wall of the college garden along the lane, then west along the garden's edge. */
export const gardenWall: { line: Vec2[]; high: number; deep: number } = {
  line: [
    [-632.6, 279.8],
    [-623.4, 351.6],
    [-637, 354.8],
  ],
  high: 2.4,
  deep: 0.34,
}

/** Conifers and broad trees by height, crown radius and girth. */
export const settingTrees: Record<'hawking' | 'law' | 'lectures' | 'economics', Planted[]> = {
  hawking: [{ at: [-548.4, 148.6], kind: 'broad', h: 13.4, r: 4.4, girth: 0.34 }],
  // The first two stand north of the garden wall.
  law: [
    { at: [-541.6, 199], kind: 'broad', h: 9.6, r: 3, girth: 0.2 },
    { at: [-498.4, 209.4], kind: 'broad', h: 9.2, r: 3.4, girth: 0.22 },
    { at: [-551.6, 217.4], kind: 'broad', h: 9.6, r: 3.6, girth: 0.24 },
    { at: [-491.4, 236.4], kind: 'broad', h: 7, r: 2.2, girth: 0.16 },
    { at: [-484.4, 232.6], kind: 'broad', h: 11.4, r: 3.3, girth: 0.26 },
    { at: [-483, 246.4], kind: 'broad', h: 8.8, r: 3.8, girth: 0.24 },
    { at: [-486.7, 276.6], kind: 'broad', h: 7.8, r: 2.4, girth: 0.17 },
    { at: [-479.8, 286], kind: 'broad', h: 9.2, r: 3, girth: 0.22 },
  ],
  lectures: [
    { at: [-484.4, 335.4], kind: 'broad', h: 9.2, r: 2.9, girth: 0.22 },
    { at: [-483.9, 347.6], kind: 'broad', h: 11.3, r: 3.4, girth: 0.26 },
  ],
  economics: [
    { at: [-636.4, 282.6], kind: 'fir', h: 11, r: 3, girth: 0.26 },
    { at: [-635.2, 290.2], kind: 'fir', h: 10.8, r: 2.8, girth: 0.25 },
    { at: [-637, 309.4], kind: 'fir', h: 17.8, r: 4.6, girth: 0.42 },
    { at: [-635.4, 318], kind: 'broad', h: 11.6, r: 4.2, girth: 0.3 },
    { at: [-636.6, 339.6], kind: 'broad', h: 10.4, r: 3.2, girth: 0.24 },
  ],
}

/** Black lamp post on the setts before the Lecture Block. */
export const forecourtLamp: Vec2 = inHall(14.4, 22.4)

export const settingSolids: Solid[] = [
  ...solidLine('setting-wall', gardenWall.line, gardenWall.deep, gardenWall.high, 3),
  ...Object.entries(settingTrees).flatMap(([part, trees]) =>
    trees.map(({ at, girth }, i) => solidPost(`setting-tree-${part}-${i}`, at, 2 * girth, 3))
  ),
  solidPost('setting-lamp', forecourtLamp, 0.16, 3),
]
