import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { pave } from '../placeParts'
import type { Place } from '../placePainters'

// Paving between the town houses and the footway or walk before them. Slabs
// run up to the wall of the houses, with the railings on them, as in
// https://www.geograph.org.uk/photo/8287697 (April 2026). In the photographs the
// ground behind the railings is a sunk yard, which the game has at street level.
/** Ends of each row from the left as seen from the street, and how far the paving comes forward. */
const rows: [left: Vec2, right: Vec2, out: number][] = [
  // 129 to 153 and 90 to 96
  [[1716.5, -317.6], [1737.8, -256.1], 1.1],
  [[1726.8, -252.1], [1720.3, -271.1], 1.6],
  // 106 to 110 and 138 to 142, out to the walk south of the lawn
  [[1708.9, -279.4], [1695.9, -275], 4.4],
  [[1680.6, -269.7], [1668.2, -265.5], 4.35],
  // 152 to 158
  [[1664.2, -251.8], [1670.7, -232.9], 1.55],
  // 169 to 175 and 203 to 209, where the houses stand further back
  [[1732.8, -232], [1713.7, -225.2], 3.25],
  [[1696.4, -219.3], [1677.3, -212.6], 3.25],
  // 223 to 233
  [[1661.6, -221.8], [1647.8, -261.9], 1.75],
  // 17 to 25 behind the mapped line, 10 and 12, 68 to 72
  [[1624.24, -331.17], [1616.04, -354.87], 1.2],
  [[1627, -358], [1630.1, -348.7], 1.1],
  [[1686.7, -368], [1681.7, -382.3], 1.4],
  // 22 to 26 and 54 to 58, out to the walk north of the lawn
  [[1641.9, -340.3], [1654.8, -344.7], 2.1],
  [[1670, -349.9], [1682.9, -354.4], 1.8],
  // 41 to 47, 63 to 67 and 87 to 111
  [[1620.2, -378.2], [1638.3, -386.9], 2],
  [[1654.7, -394.8], [1668.4, -401.5], 2.1],
  [[1691, -391.5], [1712.3, -330.1], 1.3],
]

function* paint(k: Kit) {
  for (const [a, b, out] of rows) {
    const long = Math.hypot(b[0] - a[0], b[1] - a[1])
    const [x, z] = [-(b[1] - a[1]) / long, (b[0] - a[0]) / long]
    const front = ([u, v]: Vec2): Vec2 => [u + x * out, v + z * out]
    // Just below the back edge of the footway, like the paved fronts of other streets.
    pave(k, [a, front(a), front(b), b], 0.03, 'pavement:#cbc5b9')
    yield
  }
}
export default { paint } satisfies Place
