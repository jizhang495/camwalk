import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { hedge, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { eightA, eightB, hedges, nine, nineA, spot } from './plans/conistonEnd'

// Drives, paths and hedges round the end of Coniston Road. The sources are in the plan.
const tarmac = 'asphalt:#bdb8ae',
  blocks = 'herringbone:#b59181',
  slabs = 'flags:#b7b1a4',
  bark = 'aggregate:#6f604d'

function* paint(k: Kit) {
  // Pale aggregate repair across part of the turning head, just inside the kerbs.
  // Outline estimated from John Sutton, 3 February 2021, geograph.org.uk/photo/6745102.
  pave(
    k,
    [
      [2025.05, 1680.54],
      [2024.83, 1680.81],
      [2023.6, 1680.85],
      [2022.33, 1680.75],
      [2021.65, 1680.62],
      [2021.43, 1680.21],
      [2022.03, 1680.37],
      [2023.88, 1680.55],
      [2024.99, 1680.38],
    ],
    -0.003,
    'asphalt:#c9c1ae'
  )
  // From the end of the road to the garage and the door of 9.
  pave(
    k,
    [
      [2019, 1677],
      [2019.8, 1673.6],
      [2024, 1672.2],
      spot(nine, 11.6, -0.05),
      spot(nine, 12.45, -0.05),
      spot(nine, 12.45, 3.25),
      spot(nine, 19.3, 3.25),
      [2032.2, 1666],
      [2030.8, 1675.4],
      [2030.3, 1679.9],
    ],
    0.008,
    tarmac
  )
  yield
  // Behind the tall hedge to 8a and 8b.
  pave(
    k,
    [
      [2030.3, 1679.9],
      [2030.8, 1675.9],
      [2032.6, 1675.6],
      [2033.4, 1669.6],
      [2034.9, 1665.2],
      spot(eightB, 0.1, 2.55),
      spot(eightB, 6.65, 2.55),
      spot(eightB, 6.65, 0),
      spot(eightA, 0, 9.9),
      spot(eightA, -0.05, 5),
      spot(eightA, 4.15, 4.95),
      spot(eightA, 4.15, 0.6),
      [2036.6, 1680.2],
    ],
    0.01,
    blocks
  )
  yield
  // Round to the garage and the door of 9a.
  pave(
    k,
    [
      [2019, 1677],
      [2018.2, 1675.6],
      [2008.2, 1673.1],
      [2006.6, 1671.4],
      [2008, 1666.4],
      [2008.6, 1663.4],
      spot(nineA, 10.7, -2),
      spot(nineA, 10.7, -0.05),
      spot(nineA, 12.6, -0.05),
      spot(nineA, 12.6, -3.2),
      [2010, 1667],
      [2012.4, 1671.2],
      [2019.8, 1673.6],
    ],
    0.009,
    tarmac
  )
  // Slabs along the garden side of 9 and 9a.
  pave(
    k,
    [spot(nine, 0, -1.1), spot(nine, 10.4, -1.1), spot(nine, 10.4, -0.05), spot(nine, 0, -0.05)],
    0.012,
    slabs
  )
  pave(
    k,
    [spot(nineA, 0.2, -1.6), spot(nineA, 4.7, -1.6), spot(nineA, 4.7, -0.05), spot(nineA, 0.2, -0.05)],
    0.012,
    slabs
  )
  pave(
    k,
    [spot(eightB, 6.8, -2.4), spot(eightB, 13.2, -2.4), spot(eightB, 13.2, -0.05), spot(eightB, 6.8, -0.05)],
    0.012,
    slabs
  )
  yield
  for (const [name, line, thick, high] of hedges) {
    hedge(k, line, high, thick, { front: '#5f7f45', side: '#567a42' }[name] ?? '#4b6a39')
    yield
  }
  // Low shrubs at the walls.
  const bed = (a: Vec2, b: Vec2, c: Vec2, d: Vec2) => pave(k, [a, b, c, d], 0.013, bark)
  bed([2033.9, 1666], [2035, 1666.3], [2034.1, 1669.9], [2033.1, 1669.6])
  for (const [x, z, size, tint] of [
    [2034.5, 1666.9, 0.8, '#6d8a4c'],
    [2034.1, 1668, 1, '#5a7a43'],
    [2033.7, 1669.1, 0.7, '#7f9455'],
    [2020.6, 1669.1, 1.7, '#55753f'],
    [2016.4, 1669.8, 1.1, '#76904f'],
    [2012.6, 1666.2, 0.9, '#6a8a4a'],
    [2046.8, 1669.2, 0.9, '#5f8046'],
  ] satisfies [number, number, number, string][])
    shrub(k, x, z, size, tint)
}
export default { paint } satisfies Place
