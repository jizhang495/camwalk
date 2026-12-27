import type { Vec2 } from '../../geo'
import { first, rectangle, type Deck, type Slab, type Wall } from './levels'
import { libraryDoor, libraryFloor } from './libraryPlan'

export { libraryFloor }

// OpenStreetMap w1539977595 and w1540999937. The two joins with Grand
// Arcade are separate. The narrow bridge returns past the library doors.
function slab(id: string, points: Slab['points']): Slab {
  return { id: 'yard-' + id, points, y: first, thickness: first - 4.275 }
}

function edge(a: Vec2, b: Vec2, guard = false): Wall {
  return { a, b, base: first, top: guard ? first + 1.106 : 8.72, guard }
}

// Five steps down to the library doors, with a parallel ramp on the
// left. The landing and slope lengths are fitted within w1539794544.
// https://www.accessable.co.uk/cambridgeshire/cambridgeshire-county-council/access-guides/central-library-cambridge
const leftJamb: Vec2 = [libraryDoor.x - libraryDoor.width / 2, libraryDoor.s]
const rightJamb: Vec2 = [libraryDoor.x + libraryDoor.width / 2, libraryDoor.s]
const steps: Slab[] = Array.from({ length: 5 }, (_, i) => ({
  id: 'yard-step-' + i,
  points: rectangle(75, 76.89, 105.5 + i * 0.56, 105.5 + (i + 1) * 0.56),
  y: first - i * 0.14,
  thickness: 0.17,
}))

export const yardDeck: Deck = {
  slabs: [
    slab('link', [
      [72, 87.9],
      [74.86, 87.9],
      [74.86, 94],
      [72, 93.95],
    ]),
    slab('promenade', rectangle(74.86, 94.75, 87.9, 94)),
    slab('library-bridge', rectangle(74.86, 76.89, 94, 105.5)),
    slab('library-return', rectangle(72, 74.86, 103.45, 105.5)),
    ...steps,
    {
      id: 'yard-library-ramp',
      points: rectangle(73.6, 75, 105.5, 108.3),
      y: [first, first, libraryFloor, libraryFloor],
      thickness: 0.1,
    },
    { id: 'yard-library-entry', points: rectangle(73.6, 76.89, 108.3, 109.5), y: libraryFloor, thickness: 0.1 },
    // Church Walk and the crossing over it belong to churchDeck.
    slab('west-corner', [
      [94.75, 87.9],
      [96, 87.9],
      [96, 92.75],
      [94.75, 94],
    ]),
    slab('east-corner', [
      [101.25, 87.9],
      [102.5, 87.9],
      [102.5, 94],
      [101.25, 92.75],
    ]),
    slab('court', rectangle(102.5, 111.5, 87.9, 94)),
    slab('landing', rectangle(111.5, 115.75, 87.9, 100.4)),
    { id: 'yard-promenade-head', points: rectangle(72, 96, 87.9, 94), y: 8.66, ceiling: true },
    { id: 'yard-link-head', points: rectangle(72, 91, 94, 105.5), y: 8.55, ceiling: true },
    { id: 'yard-library-head', points: rectangle(73.6, 76.89, 105.5, 109.5), y: 8.66, ceiling: true },
    { id: 'yard-court-head', points: rectangle(101.25, 115.75, 87.9, 94), y: 8.66, ceiling: true },
    { id: 'yard-landing-head', points: rectangle(111.5, 115.75, 94, 100.4), y: 8.66, ceiling: true },
    // The chase camera can swing out over the court from the railings
    // and escalator. Keep it beneath the diagonal ties of the lantern.
    { id: 'yard-lantern', points: rectangle(91, 111.5, 94, 105.5), y: 8.26, ceiling: true },
    {
      id: 'yard-lantern-corner',
      points: [
        [111.5, 103.5],
        [112.75, 104.75],
        [112.75, 105.5],
        [111.5, 105.5],
      ],
      y: 8.26,
      ceiling: true,
    },
    { id: 'yard-lantern-end', points: rectangle(94, 112.75, 105.5, 110.4), y: 8.26, ceiling: true },
  ],
  walls: [
    edge([72, 91.15], [72, 87.9]),
    edge([72, 87.9], [93.8, 87.9]),
    // The white screen behind the narrow bridge is full height. Keep
    // the camera on the viewer's side even when it clears the handrail.
    edge([72, 93.95], [73.5, 94]),
    edge([73.5, 94], [73.5, 103.45]),
    edge([73.5, 103.45], [72, 103.45]),
    edge([73.5, 94], [74.86, 94], true),
    edge([74.86, 94], [74.86, 103.45], true),
    edge([74.86, 103.45], [73.5, 103.45], true),
    edge([72, 105.5], [73.6, 105.5]),
    { a: [73.6, 105.5], b: [73.6, 109.5], base: libraryFloor, top: 8.72 },
    { a: [73.6, libraryDoor.s], b: leftJamb, base: libraryFloor, top: 8.72 },
    { a: leftJamb, b: rightJamb, base: libraryFloor + libraryDoor.head, top: 8.72 },
    { a: rightJamb, b: [76.89, libraryDoor.s], base: libraryFloor, top: 8.72 },
    { a: [76.89, 109.5], b: [76.89, 105.5], base: libraryFloor, top: 8.72 },
    {
      a: [75, 105.5],
      b: [75, 108.3],
      base: first,
      top: first + 0.96,
      endBase: libraryFloor,
      endTop: libraryFloor + 0.96,
      guard: true,
    },
    edge([76.89, 105.5], [76.89, 94], true),
    edge([76.89, 94], [94.75, 94], true),
    edge([94.75, 94], [96, 92.75], true),
    edge([96, 92.75], [96, 90.55], true),
    edge([101.25, 90.55], [101.25, 92.75], true),
    edge([101.25, 92.75], [102.5, 94], true),
    edge([102.5, 94], [111.5, 94], true),
    // Leave the full escalator mouth open to the landing.
    edge([111.5, 94], [111.5, 97.2], true),
    edge([111.5, 100.4], [115.75, 100.4]),
    edge([115.75, 100.4], [115.75, 87.9]),
    edge([115.75, 87.9], [101.25, 87.9]),
  ],
  fixtures: [74.86, 81.48, 89.56, 94.75, 102.5, 107, 111.5].map((x) => ({
    points: rectangle(x - 0.2, x + 0.2, 93.58, 93.98),
    base: first,
    height: 8.72 - first,
  })),
}
