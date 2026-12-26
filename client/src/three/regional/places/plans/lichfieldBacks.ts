import type { PlacePlan } from '../../places'

// Trees behind the homes of Lichfield Road, Coniston Road and Cowper Road which stand between or
// above the roofs. The map has none of them. Places, heights and crowns are from the Environment
// Agency survey of 11 December 2019, brought to the map (2.1 m west and 2.2 m north). The kinds are
// unknown, except the pine and the spruce behind 2 and 4, whose shapes are in Geograph photograph
// 8287163 of April 2026. The trees of cowperRoadTrees.ts, conistonRoadTrees.ts and
// nevilleRoad.ts stand between them.
export default {
  trees: [
    // North of Lichfield Road, behind 1 to 13
    [1989, 1579, 10.2, 3],
    [1994, 1579, 9.1, 4],
    [2000, 1569, 13.5, 4],
    [2007, 1568, 9.7, 6],
    [1964, 1583, 9.5, 7],
    [1959, 1585, 12.2, 8],
    [1979, 1586, 6.6, 4.5],
    [1982, 1594, 5.9, 4],
    [1966, 1598, 6.9, 6],
    // Behind 2 and 4
    [1956, 1662, 14, 5, 'Picea'],
    [1964, 1668, 11.1, 6, 'Pinus'],
    [1951, 1670, 10.9, 5],
    [1946, 1668, 10.1, 6],
    [1939, 1679, 11.4, 6],
    [1958, 1681, 11.8, 6],
    [1942, 1683, 11.7, 5.5],
    // Behind the west side of Coniston Road
    [1983, 1686, 13.7, 8],
    [1974, 1687, 5.1, 4],
    [1974, 1701, 8.7, 4],
    [1976, 1713, 8.1, 6],
    [1984, 1715, 9.9, 4],
    [1981, 1734, 11.4, 7],
    // Between the gardens of Coniston Road and Cowper Road
    [2053, 1637, 6.9, 4],
    [2066, 1638, 5.6, 4],
    [2065, 1652, 6.1, 4],
    [2062, 1673, 5.2, 5.5],
    [2061, 1698, 5.6, 6],
    [2042, 1764, 7.6, 6.5],
    [2034, 1763, 6.3, 5.5],
    [2051, 1773, 5.9, 4],
    // Between the gardens of Cowper Road and Neville Road
    [2185, 1616, 13.8, 4],
    [2177, 1618, 13.9, 6],
    [2195, 1621, 7, 4],
    [2167, 1659, 13.2, 7.5],
    [2172, 1648, 7, 3.5],
    [2190, 1666, 6.7, 2],
    [2148, 1693, 5.8, 5],
    [2148, 1700, 7.1, 4],
    [2138, 1711, 5.7, 4],
    [2157, 1691, 5.8, 4],
  ],
} satisfies PlacePlan
