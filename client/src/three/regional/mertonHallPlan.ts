import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { frameAt, solidQuad, type Frame, type Solid } from './solidSpans'

// What stands outside the mapped outline of Merton Hall at the ground. Walkers and
// blocks/w136442240.ts read the same figures. U runs along the garden front from the
// shaped gable to the solar, V out into the garden.
export const hall = {
  width: 28.96,
  /** Middle and depth of the shaped gable, whose outer face lies on U = 0. */
  gable: 6.44,
}
/** Canted window bays: both ends on the wall and the two corners between them. */
export const bays = {
  first: [1.2, 2.1, 3.1, 4.0],
  second: [6.95, 7.9, 8.9, 9.7],
  studded: [13.72, 14.7, 15.8, 16.8],
  oldGable: [19.98, 20.75, 21.75, 22.5],
} satisfies Record<string, [number, number, number, number]>
export const bayOut = 0.84
/** White ground floor in front of the solar. */
export const solarRoom = { l: 23.76, r: hall.width - 0.12, out: 1.08 }
/** Raking buttresses of the shaped gable, measured from its corner with the yard. */
export const rakes: Vec2[] = [
  [0.62, 2.1],
  [hall.gable - 1.56, hall.gable - 0.02],
]
export const rakeOut = 1.3

const site = region.buildings.find((b) => b.id === 'w136442240')
function solids(at: Frame): Solid[] {
  return [
    ...Object.entries(bays).map(([name, [a, b, c, d]]) =>
      solidQuad('merton-hall-' + name, [at(a, 0), at(b, bayOut), at(c, bayOut), at(d, 0)], 2)
    ),
    solidQuad(
      'merton-hall-solar',
      [at(solarRoom.l, 0), at(solarRoom.l, solarRoom.out), at(solarRoom.r, solarRoom.out), at(solarRoom.r, 0)],
      3
    ),
    ...rakes.map(([l, r], i) =>
      solidQuad(
        'merton-hall-rake-' + i,
        [
          at(0, l - hall.gable),
          at(-rakeOut, l - hall.gable),
          at(-rakeOut, r - hall.gable),
          at(0, r - hall.gable),
        ],
        1.6
      )
    ),
  ]
}
/** The last wall of the outline is the garden front. */
export const gardenFrame = ([start, , , corner]: Vec2[]): Frame =>
  frameAt(corner, Math.atan2(corner[1] - start[1], start[0] - corner[0]))
export const mertonHallSolids = site ? solids(gardenFrame(site.points)) : []
