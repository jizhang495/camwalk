import { shrubSolids } from '../../catharineFences'
import type { PlacePlan } from '../../places'

// Trees and shrubs in the back gardens between Sedgwick Street, Catharine Street and Thoday Street,
// from St Philip’s Road to Mill Road. Places, heights and crowns are read from the Environment Agency
// height survey of 11 December 2019. What grows there is not known. The fences between the gardens
// of the terraces are the `yard` of each row in the street files.

/** Map X/Z and height in metres. */
export const shrubs: [x: number, z: number, high: number][] = [
  [1924.2, 536.9, 1.3],
  [1924.9, 543.7, 2.6],
  [1971.3, 544.9, 2.6],
  [1969, 553.2, 2.6],
  [1918.1, 554, 2.1],
  [1915, 560.6, 2.6],
  [1912.6, 567.5, 1.8],
  [1910.3, 574, 1.6],
  [1917.3, 579.8, 2.6],
  [1963, 584.3, 2.6],
  [1957.5, 594.3, 1.5],
  [1901.4, 596.9, 2.4],
  [1905.8, 602, 2.6],
  [1959.5, 604, 2.6],
  [1899.8, 604.9, 2.6],
  [1954.2, 611.8, 2],
  [1899.9, 617.4, 2.6],
  [1899.9, 624.6, 1.7],
  [1948.4, 626.1, 2.6],
  [1895.9, 632.8, 2.6],
  [1886.9, 633.2, 2],
  [1944.3, 635.8, 2.6],
  [1938, 642.8, 1.4],
  [1885.2, 652.5, 2.6],
  [1934.3, 667.2, 1.4],
]

export default {
  bounds: [1882, 535, 1974, 670],
  trees: [
    [1966, 579, 11.4, 6],
    [1980, 563, 9, 5.2],
    [1964, 570.5, 6.4, 5.4],
    [1901, 579, 7.2, 3.8],
    [1894.5, 607, 7, 4],
    [1921, 564.5, 6.2, 4.6],
    [1890, 650.5, 6.3, 4],
  ],
  solids: shrubSolids(shrubs),
} satisfies PlacePlan
