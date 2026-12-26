import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { gardenWall, hedge, pave } from '../placeParts'
import type { Place } from '../placePainters'
import plan from './plans/montagueCorner'

// West end of Montague Road: the hedge beside the garden of 16 De Freville Avenue,
// the forecourt of 1 Montague Road, and the yard between 18 and the garage which
// leads to the house behind. Lengths, heights and the open ground are from the
// Environment Agency survey flown on 11 December 2019, set behind the pavement of the
// mapped road. No photograph shows them: the kind of hedge, the low wall, the posts
// and the gravel are estimates.
const gravel = 'aggregate:#b7a78c'
const line = (name: string) => plan.walls.find((wall) => wall[0] === name)!
const yard: Vec2[] = [
  [1013.6, -1164.1],
  [1021, -1163.2],
  [1024.7, -1163.6],
  [1029.8, -1163],
  [1029.9, -1151.4],
  [1029, -1145.4],
  [1020.6, -1146.2],
  [1014.2, -1151.2],
]
const forecourt: Vec2[] = [
  [1021.2, -1175.5],
  [1038.6, -1173.4],
  [1039, -1180.2],
  [1027.6, -1181.4],
  [1021.1, -1178],
]

function* paint(k: Kit) {
  pave(k, yard, 0.03, gravel)
  pave(k, forecourt, 0.03, gravel)
  yield
  for (const [name, tint] of [
    ['hedge-16', '#5a7c40'],
    ['hedge-18', '#4b6d39'],
  ]) {
    const [, run, deep, high] = line(name)
    hedge(k, run, high, deep, tint)
    yield
  }
  const [, run, deep, high] = line('low-wall')
  gardenWall(k, run, high, 'stock:#c9b487', 'brick:#9a6350', deep)
  // A post at each side of the way in.
  for (const [x, z] of [
    [1024.75, -1163.2],
    [1029.5, -1162.7],
  ])
    terrain(k, () => k.box(x, 0.5, z, 0.16, 1.05, 0.16, '#5a5148'))
}
export default { paint } satisfies Place
