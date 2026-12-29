import type { Vec2 } from '../geo'
import { surveyHeight } from '../geo/heights'
import { buildingLevel } from './foundations'
import type { Kit } from './kit'
import { trinity9 } from './trinity9'
import { trinity10 } from './trinity10'
import { trinity13 } from './trinity13'
import { trinity14 } from './trinity14'
import { trinity15 } from './trinity15'
import { trinity16 } from './trinity16'
import { trinity17 } from './trinity17'
import { trinity19 } from './trinity19'
import { trinity27 } from './trinity27'
import { trinity29, trinity30 } from './trinitySeasalt'
import { trinity32 } from './trinity32'
import { trinity33 } from './trinity33'
import { trinity38 } from './trinity38'
import { length, yawOf } from './streetPlan'

type Frontage = {
  id: string
  edge: [Vec2, Vec2]
  paint: (k: Kit, width: number, eaves: number) => void
}

// Each painter starts at the first surveyed station and faces the street.
const frontages: Frontage[] = [
  {
    id: 'w1288730364',
    edge: [
      [53.02, -265.57],
      [51.14, -258.29],
    ],
    paint: trinity9,
  },
  {
    id: 'w1288644220',
    edge: [
      [52.54, -272.04],
      [53.02, -265.57],
    ],
    paint: trinity10,
  },
  {
    id: 'w1288648583',
    edge: [
      [53.99, -286],
      [52.31, -276.33],
    ],
    paint: trinity13,
  },
  {
    id: 'w1288648571',
    edge: [
      [54.79, -295.51],
      [53.99, -286],
    ],
    paint: trinity14,
  },
  {
    id: 'w1288648582',
    edge: [
      [54.83, -302.29],
      [54.79, -295.51],
    ],
    paint: trinity15,
  },
  {
    id: 'w1288648581',
    edge: [
      [53.78, -310.41],
      [54.83, -302.29],
    ],
    paint: trinity16,
  },
  {
    id: 'w1288648574',
    edge: [
      [52.03, -320.56],
      [53.78, -310.41],
    ],
    paint: trinity17,
  },
  {
    id: 'w1288648573',
    edge: [
      [51.05, -329.47],
      [52.88, -320.81],
    ],
    paint: trinity19,
  },
  // West side, from south to north.
  {
    id: 'w1288738591',
    edge: [
      [47.27, -310.77],
      [44.54, -319.63],
    ],
    paint: trinity27,
  },
  {
    id: 'w1288738585',
    edge: [
      [48.34, -303.9],
      [47.27, -310.77],
    ],
    paint: trinity29,
  },
  {
    id: 'w1288738589',
    edge: [
      [48.89, -292.68],
      [48.34, -303.9],
    ],
    paint: trinity30,
  },
  {
    id: 'w1288738586',
    edge: [
      [48.25, -283.71],
      [48.89, -292.68],
    ],
    paint: trinity32,
  },
  {
    id: 'w1288738595',
    edge: [
      [46.88, -275.33],
      [48.25, -283.71],
    ],
    paint: trinity33,
  },
  {
    id: 'w1288738587',
    edge: [
      [41.42, -253.42],
      [42.92, -259.35],
    ],
    paint: trinity38,
  },
]

// Avoid exposed duplicate ground-floor trim where OSM includes a college
// block around the separately mapped shop footprints.
export const shopHeights: Record<string, number> = { w13864467: 10.28, w680923107: 10.16 }
export function shopWall(id: string, x: number, z: number, yaw: number) {
  const sign = Math.sin(yaw)
  if (id === 'w1288648583' && Math.cos(yaw) > 0.8 && z > -278) return true
  if (id === 'w13864467' && sign < -0.6 && x < 56) return true
  if (id === 'w680923107' && sign > 0.6 && x > 40) return true
  // The lane return of No. 38 is part of both footprints. Angel Court
  // supplies its brick side, sashes and the door below the street plate.
  if (id === 'w1288738587' && Math.cos(yaw) > 0.9 && z > -256) return true
  // No. 9 turns the entrance chamfer and continues into Rose Crescent.
  if (id === 'w1288730364' && Math.cos(yaw) > 0.98 && z > -257) return true
  if (id === 'w1288644220' && z < -270 && Math.cos(yaw) < -0.72) return true
  const shop = frontages.find((s) => s.id === id)
  return !!shop && sign * (shop.edge[1][1] - shop.edge[0][1]) < 0 && Math.abs(sign) > 0.66 && x > 36 && x < 56.5
}

export function shopTrim(k: Kit) {
  for (const {
    id,
    edge: [a, b],
    paint,
  } of frontages) {
    const top = surveyHeight(id)!.eaves
    k.at(a[0], buildingLevel(id), a[1], yawOf(a, b), () => paint(k, length(a, b), top))
  }
}
