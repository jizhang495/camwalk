import type { Vec2 } from '../../geo'
import { first, rectangle, type Deck, type Slab, type Wall } from './levels'
import { liftDepth, liftDoor, liftHead, liftPoint, liftWidth, type Lift } from './liftPlan'
import { rise } from './plan'

// n14028797775 sits back from the ground-floor shopfronts, directly
// below the west promenade. The cabin opens east on both floors.
const ground = rise(96, 66.52)
export const churchLift: Lift = {
  id: 'church',
  name: 'Church Walk',
  x: 93.8,
  s: 66.52,
  yaw: Math.PI / 2,
  stops: [ground, first],
  labels: ['G', '1'],
}

const jamb = (u: number) => liftPoint(churchLift, u, 0)
const a = jamb(-liftDoor / 2),
  b = jamb(liftDoor / 2)

// Level 1 corridor w1539977595, fitted to the two shop lines from w375384960.
// The gallery joins Lion Yard on three open edges at the court bridge.
function slab(id: string, left: number, right: number, near: number, far: number): Slab {
  return { id, points: rectangle(left, right, near, far), y: first, thickness: first - 4.275 }
}

function edge(a: Vec2, b: Vec2, guard = false): Wall {
  return { a, b, base: first, top: guard ? first + 1.106 : 8.72, guard }
}

export const churchDeck: Deck = {
  slabs: [
    slab('church-west', 93.8, 96, 61.2, 87.9),
    slab('church-court-bridge', 96, 101.25, 87.9, 90.55),
    slab('church-kiosk', 97.61, 101.25, 85.6, 87.9),
    slab('church-street-bridge', 96, 101.25, 61.2, 63.45),
    slab('church-east', 101.25, 103.25, 61.2, 69),
    // Flatten the rise into the foot of the stair. Match the fall to
    // Church Walk exactly on the other side of the opening at x=96.
    {
      id: 'church-stair-foot',
      points: rectangle(93.8, 96, 61.2, 63),
      y: [ground, rise(96, 61.2), ground, ground],
    },
    { id: 'church-stair-return', points: rectangle(93.8, 96, 63, 63.4), y: ground },
    { id: 'church-lift', points: rectangle(93.8, 96, 65.48, 67.56), y: ground },
    { id: 'church-lift-head', points: rectangle(93.8, 96, 65.48, 67.56), y: ground + 2.83, ceiling: true },
    { id: 'church-west-head', points: rectangle(93.8, 96, 61.2, 87.9), y: 8.56, ceiling: true },
    { id: 'church-east-head', points: rectangle(101.25, 103.25, 61.2, 69), y: 8.56, ceiling: true },
    // Follow the ties below the glass. The camera can rise above the
    // ridge from either bridge or sweep out across the open well.
    {
      id: 'church-west-roof',
      points: rectangle(96, 98.625, 61.2, 94),
      y: [8.4, 8.98, 8.98, 8.4],
      ceiling: true,
    },
    {
      id: 'church-east-roof',
      points: rectangle(98.625, 101.25, 61.2, 94),
      y: [8.98, 8.4, 8.4, 8.98],
      ceiling: true,
    },
    { id: 'church-stair-head', points: rectangle(88, 93.8, 61.2, 64.7), y: 8.68, ceiling: true },
  ],
  walls: [
    // The stair bank closes the unused half of each landing at x=93.8.
    edge([93.8, 87.9], b),
    edge(a, [93.8, 64.7]),
    { a: [93.8, 65.48], b: a, base: ground, top: first },
    { a: b, b: [93.8, 67.56], base: ground, top: first },
    { a, b, base: ground + liftHead, top: first },
    { a, b, base: first + liftHead, top: 8.72 },
    { a: [96, 61.2], b: [96, 63.4], base: 3.625, top: first }, // Stair sign
    edge([93.8, 61.2], [103.25, 61.2]),
    edge([103.25, 61.2], [103.25, 69]),
    edge([103.25, 69], [101.25, 69]),
    edge([101.25, 69], [101.25, 87.9]),
    edge([101.25, 69], [101.25, 63.45], true),
    edge([101.25, 63.45], [96, 63.45], true),
    edge([96, 63.45], [96, 87.9], true),
    edge([96, 87.9], [97.61, 87.9], true),
    edge([96, 90.55], [101.25, 90.55], true),
  ],
  // Kiosk 1 projects towards the street beside the bridge (w1540999936).
  fixtures: [{ points: rectangle(97.61, 101.25, 85.6, 87.9), base: first, height: 1.52, guard: true }],
}

const shaft = [
  jamb(-liftWidth / 2),
  liftPoint(churchLift, -liftWidth / 2, -liftDepth),
  liftPoint(churchLift, liftWidth / 2, -liftDepth),
  jamb(liftWidth / 2),
]
for (let i = 1; i < shaft.length; i++)
  churchDeck.walls.push({ a: shaft[i - 1], b: shaft[i], base: ground, top: 8.72 })
