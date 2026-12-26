import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, roofProfiles } from '../foundations'
import { yawOf } from '../roadPlan'
import { outbuilding, type Outbuilding } from './outbuilding'
import type { Scenery } from './scenery'
import { frameAt } from './solidSpans'

// Twelve small buildings in yards and lanes of which no photograph was found. The outlines
// are mapped, and the height survey of 2019 gives the eaves, the ridges and the flat roofs.
// Which side is the front, the doors, the windows, the bricks, the boards and the roof
// coverings are estimates. So are the heights that a line below calls an estimate.
const gault = 'stock:#dcd6bd',
  slates = 'slate:#a6a8aa',
  felt = 'matte:#5a5d5f'

/** Part of a plan along one side: metres from the left end of the side, then behind it. */
function part(site: Feature, side: number, [l, r]: Vec2, [near, far]: Vec2): Vec2[] {
  const { points } = site,
    a = points[side]
  const at = frameAt(a, yawOf(a, points[(side + 1) % points.length]))
  return [at(l, -near), at(r, -near), at(r, -far), at(l, -far)]
}

// The workshops behind City Road share the grey gault and the slates of the block beside them.
const workshop = { wall: 'stock:#b3bdc0', roof: 'slate:#8b8c90', door: '#4f5d57', leaves: 6 }
const cycles = {
  wall: 'matte:#7d6a55',
  boarded: true,
  roof: felt,
  doors: 1,
  door: '#6b5a48',
  wide: 1.4,
  leaves: 5,
}

export const outbuildings: Record<string, (site: Feature) => Outbuilding[]> = {
  // Two cycle stores beside Cripps Court of Magdalene College. The survey shows only edges
  // of 1.5 to 2.7 m, no clear roof, so both heights are estimates.
  w137878715: () => [{ ...cycles, eaves: 2.4 }],
  w137878717: () => [{ ...cycles, eaves: 2.3 }],

  // Workshops behind City Road
  w171230693: () => [{ ...workshop, eaves: 4, ridge: 5.8, doors: 2, front: 1 }],
  w171421258: () => [{ ...workshop, eaves: 4, ridge: 5.9, doors: 1, wide: 2.2, front: 3 }],
  // Two ranges with a low gap between them. The northern one steps down to the west.
  w171421247: (site) => [
    { ...workshop, eaves: 5.4, ridge: 6.7, doors: 2, plan: [1, 2, 3, 0].map((i) => site.points[i]) },
    { ...workshop, eaves: 6.2, ridge: 7.6, doors: 0, plan: part(site, 5, [0, 6.1], [0, 4.5]) },
    { ...workshop, eaves: 4.9, ridge: 6.3, doors: 0, plan: part(site, 5, [6.1, 12.2], [0, 4.5]) },
    { ...workshop, eaves: 2.6, roof: felt, doors: 0, plan: part(site, 5, [0, 12.2], [4.5, 6.9]) },
  ],

  // Substations on Fitzroy Street and beside the Grafton West car park
  w921518309: () => [{ eaves: 3.1, wall: gault, roof: felt, doors: 1, door: '#4c5a50', wide: 1.8, leaves: 2 }],
  w1300739719: () => [
    { eaves: 3.3, ridge: 5.2, hip: 3.3, wall: 'brick:#c9b09c', roof: slates, doors: 2, door: '#4c5a50', wide: 1.8, leaves: 2 }, // prettier-ignore
  ],

  // Mews on Salmon Lane: a taller middle between two low ends, then a flat block with a
  // lower range beside it.
  w171900535: (site) => [
    { eaves: 4.9, ridge: 6.1, wall: gault, roof: slates, doors: 2, door: '#4d5f57', lights: 3, plan: part(site, 0, [2.3, 9.2], [0, 4.1]) }, // prettier-ignore
    {
      eaves: 4,
      wall: gault,
      roof: felt,
      doors: 1,
      door: '#4d5f57',
      plan: part(site, 0, [9.2, 11.6], [0, 4.1]),
    },
    { eaves: 2.6, wall: gault, roof: felt, doors: 0, plan: part(site, 0, [0, 2.3], [0, 4.1]) },
  ],
  w171900555: (site) => [
    {
      eaves: 5,
      wall: gault,
      roof: felt,
      doors: 2,
      door: '#5b4a3c',
      lights: 2,
      plan: part(site, 0, [0, 6.75], [0, 6.6]),
    },
    { eaves: 4.6, ridge: 5.7, wall: gault, roof: slates, doors: 3, door: '#5b4a3c', lights: 4, plan: part(site, 0, [6.75, 18.5], [0, 4.4]) }, // prettier-ignore
    { eaves: 2.4, wall: gault, roof: felt, doors: 0, plan: part(site, 0, [12.8, 18.5], [4.4, 6.9]) },
  ],

  // A row of stores and a pair of garages on the service lane of Brunswick
  w171900530: () => [
    { eaves: 2.2, wall: gault, roof: felt, doors: 4, door: '#6b5a48', wide: 0.9, leaves: 6, front: 1 },
  ],
  w171900567: () => [
    { eaves: 2.6, ridge: 4.1, wall: gault, roof: slates, doors: 2, door: '#c9ccc6', wide: 2.4 },
  ],

  // Garden building behind John Street. The survey has only its eastern half, under a hipped
  // roof, and bare ground on the rest of the outline. The low rooms there are estimates.
  w171282507: (site) => [
    {
      eaves: 4.8,
      ridge: 5.5,
      hip: 2.2,
      wall: gault,
      roof: slates,
      doors: 0,
      plan: part(site, 5, [0, 5.2], [0, 4.9]),
    },
    { eaves: 2.6, wall: gault, roof: felt, doors: 0, plan: part(site, 5, [5.2, 9.4], [0, 4.8]) },
    { eaves: 2.5, wall: gault, roof: felt, doors: 1, door: '#4d5f57', leaves: 4, plan: [1, 2, 3, 0].map((i) => site.points[i]) }, // prettier-ignore
  ],
}

export const smallOutbuildings = Object.entries(outbuildings).map(
  ([id, forms]): Scenery => ({
    id,
    paint(k, site) {
      const parts = forms(site)
      for (const form of parts) outbuilding(k, site, form)
      const top = Math.max(...parts.map((p) => p.ridge ?? p.eaves))
      if (k.scope === 'district') roofProfiles.set(site, () => foundationLevel(site) + top)
    },
  })
)
