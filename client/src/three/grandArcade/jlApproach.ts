import type { Vec2 } from '../../geo'
import { emptyDeck, first, rectangle, second, type Deck, type Slab, type Wall } from './levels'

// Open at the atrium and at both ends of the St Andrew’s bridges.
// The upper entrances follow n3787436567 and n14019626895. The turns
// inside are fitted to the sales floor and clear the service wing.
export const jlEntrance: [Vec2, Vec2] = [
  [-9.68619, 76.46158],
  [-11.41381, 81.78842],
]
export const jlPassage: [Vec2, Vec2] = [
  [-18.8, 67.3],
  [-12.5, 67.3],
]
export const jlUpperEntrance: [Vec2, Vec2] = [
  [-4.1, 60.9],
  [-4.1, 63.5],
]
export const jlApproach: Deck = emptyDeck()
export const jlLintel = [3.18, 3.03, 3.03]
export const jlDisplays = new Map<Wall, { kind: number; offset: number }>()

const [left, right]: [Vec2, Vec2] = [
  [-22.5, 57],
  [-16, 57],
]
const [near, far] = jlEntrance
const [west, east] = jlPassage
export const inside: Vec2 = [-12.5, 75.549]
export const outside: Vec2 = [-18.8, 79.392]

// Each wall runs with the public side on its local +Z. The open ends
// coincide with the public slabs so there are no hidden threshold walls.
function passage(
  level: number,
  y: number,
  bays: Slab['points'][],
  sides: Vec2[][],
  displays: [Vec2, number, number][]
) {
  for (const [i, points] of bays.entries()) {
    const id = 'jl-approach-' + level + '-' + i
    jlApproach.slabs.push({ id, points, y, thickness: 0.57 })
    jlApproach.slabs.push({
      id: 'ceiling-' + id,
      points,
      y: y + jlHead[level],
      thickness: 0,
      ceiling: true,
    })
  }
  for (const side of sides)
    for (let j = 1; j < side.length; j++) {
      const wall = { a: side[j - 1], b: side[j], base: y, top: y + jlHead[level] }
      jlApproach.walls.push(wall)
      const bay = displays.find(([start]) => start === wall.a)
      if (bay) jlDisplays.set(wall, { kind: bay[1], offset: bay[2] })
    }
  const [a, b] = level ? jlUpperEntrance : jlEntrance
  jlApproach.walls.push({ a, b, base: y + jlLintel[level], top: y + jlHead[level] })
}

export const jlHead = [4.25, second - first - 0.57, 3.47]
passage(
  0,
  0,
  [
    [inside, near, far, outside],
    [west, east, inside, outside],
    [left, right, east, west],
  ],
  [
    [near, inside, east, right],
    [left, west, outside, far],
  ],
  [
    [west, 0, 1.35],
    [east, 1, 0],
  ]
)

const [a, b] = jlUpperEntrance
const shoulder: Vec2 = [-16, 59.5]
const bend: Vec2 = [-16, 64.9]
const end: Vec2 = [-22.5, 64.9]
export const jlTurns = [outside, end, end]
const c: Vec2 = [-9, a[1]]
const d: Vec2 = [-9, b[1]]
for (const [level, y] of [
  [1, first],
  [2, second],
]) {
  passage(
    level,
    y,
    [
      rectangle(-5.82, a[0], a[1], b[1]),
      rectangle(c[0], -5.82, a[1], b[1]),
      [shoulder, c, d, bend],
      [left, right, bend, end],
    ],
    [
      [a, c, shoulder, right],
      [left, end, bend, d, b],
    ],
    [
      [left, level === 1 ? 1 : 0, 0.5],
      [c, 2, 0],
    ]
  )
}
