import { shrubSolids } from '../../catharineFences'
import type { PlacePlan } from '../../places'

// Trees and shrubs in the back gardens on both sides of Thoday Street, from St Philip's Road to
// Mill Road. Places, heights and crowns are read from the Environment Agency height survey of
// 11 December 2019. What grows there is not known. The fences between the gardens are the `yard`
// of each row in the street files.

/** Map X/Z and height in metres. */
export const shrubs: [x: number, z: number, high: number][] = [
  [1975.4, 567.6, 2.6],
  [1978.8, 571.2, 2.2],
  [2034.5, 571.5, 2.2],
  [1986, 576.5, 2],
  [1975.5, 581.5, 2.4],
  [2032.3, 581.8, 2.4],
  [2038.2, 584.1, 1.7],
  [1972.7, 589.7, 2],
  [1969.5, 598.5, 2.6],
  [1964.5, 602.5, 2.6],
  [2024.5, 606, 2.4],
  [2016.3, 616.9, 2.1],
  [2026.7, 618.4, 2],
  [2017.2, 636.7, 2.4],
  [2012, 657, 2.2],
  [2003.7, 657.2, 2.6],
  [2001, 661, 2.6],
  [1948.2, 669.1, 1.9],
  [1952, 674.5, 2.2],
  [1940.5, 675.5, 2.6],
  [1947, 677, 2.6],
  [1934.5, 677.5, 1.8],
  [2003.6, 678.2, 2.6],
  [2002.2, 684.8, 1.5],
  [1947.5, 686.5, 2.5],
  [1997.5, 688, 2.6],
  [1988.7, 693.6, 2.5],
]

export default {
  bounds: [1933, 566, 2040, 696],
  trees: [
    [1987.3, 557.4, 4.4, 3.3],
    [1988.5, 569.5, 4.7, 3.5],
    [2040, 577.5, 4.9, 3],
    [2036, 591.5, 4.2, 3.2],
    [1963.9, 591.8, 5.4, 3],
    [1976.3, 595.9, 4, 3],
    [2033.2, 601.9, 4, 2.8],
    [2014, 626, 4.3, 3.2],
    [2025, 628, 6.2, 4],
    [2012.6, 647.7, 4.7, 2.8],
    [2007.9, 663.6, 5.1, 3.8],
    [1934.4, 685.1, 6.7, 5],
    [1999, 695.5, 7.1, 5],
  ],
  solids: shrubSolids(shrubs),
} satisfies PlacePlan
