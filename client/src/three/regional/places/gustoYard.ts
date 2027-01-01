import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'

// South-west of Huntingdon Road, 16 December 2026 OSM service drives.
// The hotel parking apron and entrance are drawn in girtonInn.ts.
// Keep the unverified service yards open, with no new barriers.
export default {
  *paint(k) {
    // Yard behind the hotel. Carry paving around the branch ends, where
    // w119245417 stops short of the shed and w119245434 of the last bay.
    pave(
      k,
      [
        [-1687.2, -1964.3],
        [-1680, -1959.2],
        [-1676.3, -1957.6],
        [-1691.3, -1935.9],
        [-1696.65, -1928.14],
        [-1706.54, -1922.92],
        [-1708.5, -1922.8],
        [-1701.2, -1933.3],
        [-1693.4, -1937],
        [-1683.3, -1951.1],
        [-1691.7, -1957.1],
      ],
      -0.029,
      'aggregate:#a99c85'
    )
    yield
    pave(
      k,
      [
        [-1664.7, -1947.8],
        [-1652.4, -1939.8],
        [-1651.1, -1942],
        [-1658.4, -1953.1],
        [-1662.6, -1955.6],
        [-1666.2, -1950.4],
        [-1683.57, -1926.94],
        [-1680.6, -1925.1],
      ],
      -0.029,
      'asphalt:#989187'
    )
    yield
    shrub(k, -1658.9, -1988.7, 1.44)
    shrub(k, -1660.22, -1989.5, 1.28, '#65834b')
    shrub(k, -1692.81, -1954.28, 1.06)
  },
} satisfies Place
