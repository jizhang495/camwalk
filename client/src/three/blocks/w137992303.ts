import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { brick, concrete, hood, slate } from '../regional/buckinghamCourt'
import { feet, flights, lower, parapet, parapetWall, toward, upper } from '../regional/buckinghamDecks'
import { lawnFront, passageFront, rooflight, soldier, type Level } from '../regional/buckinghamRanges'
import { pave } from '../regional/castleEndGround'
import { iron, wall } from '../regional/magdaleneVillage'
import { yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'

// The north-east range of Buckingham Court, with its balconies on the lawn.
// The views of August 2000 and May 2010 show this front from both ends and the
// flight up to the raised passage beside it. Heights follow the 2022 surface.
// The far end and the side towards the passage were not photographed.
// https://www.cambridge2000.com/cambridge2000/html/0008/P8092011.html
// https://commons.wikimedia.org/wiki/File:Magdalene_Cambridge_Buckingham_Court.jpg
export const eaves = 5.33,
  ridge = 7.2
const level: Level = { sill: 3.93, head: eaves, floor: 2.83, drip: 2.92 }

const model: BuildingDetail = {
  id: 'w137992303',
  name: 'Buckingham Court north-east range',
  partOf: 'w137992302',
  view: [-194, -657.4, -204.5, -663.8, 3.2],
  wall: brick,
  roof: slate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const [south, east, north, west] = site.points
    lawnFront(k, site, east, north, eaves, level, {
      ground: (x) => -0.38 + x * 0.0245,
      bays: [
        { x: 1.75, s: 1 },
        { x: 9.75, s: -1 },
        { x: 13.1, s: 1 },
        { x: 21.2, s: -1 },
        { x: 24.55, s: 1 },
      ],
      pipes: [6.5, 17.3, 28.3],
    })
    for (const [a, b] of [
      [south, east],
      [north, west],
    ])
      wall(k, site, a, b, eaves, brick, [], (_, w) => soldier(k, -w / 2, w / 2, level.drip - 0.27))
    const deck = upper - foundationLevel(site)
    passageFront(k, site, west, south, eaves, {
      deck,
      doors: [5, 13.4, 19.4, 27.6],
      strips: [2.2, 9.2, 16.4, 23.5].map((x) => ({ x, w: 1.9 })),
      high: [deck + 1.75, deck + 2.4],
    })
    hood(k, [east, north, west, south], eaves, ridge, 0.8)
    const slope = (d: number) => eaves + 0.1 + ((d + 0.8) * (ridge - eaves - 0.1)) / 4.85
    for (const t of [10.5, 17.2, 21.2]) rooflight(k, west, south, t, 1.2, slope)
    if (k.scope !== 'building') passageEnd(k, foundationLevel(site), east, south)
    return true
  },
}
export default model

/** Flags at the foot of both flights, the handrail beside one of them and the brick parapet at the far end of the passage. */
function passageEnd(k: Kit, level: number, east: Vec2, south: Vec2) {
  const { start, run } = flights
  for (const ring of [feet.south, feet.north]) pave(k, ring, 0.03, 'pavement:#cfcac0')
  const rail = [start - 0.3, start + run].map((d, i): [number, number, number] => {
    const [x, z] = toward(east, south, d)
    return [x + 0.06, (i ? lower : terrainHeight(x, z)) - level + 0.95, z + 0.06]
  })
  k.rod(...rail[0], ...rail[1], 0.024, iron, 7)
  parapet.slice(1).forEach((b, i) => {
    const a = parapet[i],
      [x, z] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
      foot = terrainHeight(x, z) - level - 0.2,
      top = upper - level + parapetWall.rise
    k.at(x, 0, z, yawOf(a, b), () => {
      const w = Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.05
      k.box(0, (foot + top) / 2, 0, w, top - foot, parapetWall.thick, brick)
      k.box(0, top + 0.03, 0, w, 0.07, parapetWall.thick + 0.06, concrete)
    })
  })
  // A brick kerb covers the foot of the Buckingham Room, whose mapped door is
  // below the level of the passage.
  const [a, b] = [
    toward([-229.8, -677.3], [-224.4, -682.7], 0.4),
    toward([-229.8, -677.3], [-224.4, -682.7], 2.8),
  ]
  k.at((a[0] + b[0]) / 2, upper - level, (a[1] + b[1]) / 2, yawOf(a, b), () => {
    k.box(0, 0.2, 0.06, 2.4, 0.66, 0.12, brick)
    k.box(0, 0.55, 0.07, 2.44, 0.06, 0.16, concrete)
  })
}
