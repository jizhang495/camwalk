import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import type { Vec2 } from '../../../geo'

// The two closes can only be reached from Clerk Maxwell Road. At their
// ends, the nearest way to a front door can be the cycleway beyond the
// back fence. Connect to the turning head instead. Ground plans follow
// the December 2026 OSM buildings and roads. The spread of the aprons,
// block colours and low bushes are estimates after the gardens described
// in the 2013 appraisal cited in w3997917 and w3997922.
export default {
  *paint(k) {
    const drive = (ring: Vec2[]) => pave(k, ring, -0.019, 'herringbone:#b09881')
    const path = (ring: Vec2[]) => pave(k, ring, -0.013, 'flags:#cac3b6')
    // At the north end of Perry Court the returns at 251 and 255 must
    // clear 244, which projects nearly to the head of the drive.
    drive([
      [-1553.3, -572.7],
      [-1547.5, -571.1],
      [-1546.3, -562.2],
      [-1533.7, -559],
      [-1537.9, -568],
      [-1530, -565.9],
      [-1528.2, -555.7],
      [-1530, -553.3],
      [-1551.9, -558.6],
    ])
    path([
      [-1549.7, -571.7],
      [-1548.3, -571.3],
      [-1548.1, -563.8],
      [-1549.4, -563.7],
    ])
    // The second pair of detached garages and the house behind them.
    drive([
      [-1515, -550.6],
      [-1503.1, -555.4],
      [-1501.2, -561.8],
      [-1499.8, -561.4],
      [-1498.4, -558.2],
      [-1501.1, -547.2],
      [-1513.5, -547.8],
    ])
    yield
    // Hammerhead. The narrow path behind the garage returns to the
    // brick apron before reaching the south-facing garden boundary.
    drive([
      [-1571.6, -489.1],
      [-1568.3, -488.4],
      [-1551.7, -485.8],
      [-1551.2, -482.3],
      [-1561.2, -479.5],
      [-1574.6, -478],
    ])
    path([
      [-1578.6, -474.2],
      [-1578.2, -476],
      [-1568.4, -479.9],
      [-1567, -479.7],
      [-1567.7, -478.6],
      [-1576.9, -475],
      [-1577.3, -473.8],
    ])
    path([
      [-1560.8, -474],
      [-1559.4, -473.7],
      [-1558.3, -480.2],
      [-1559.7, -480.5],
    ])
    drive([
      [-1542.2, -471],
      [-1534.2, -468.9],
      [-1522.3, -467.5],
      [-1523.8, -472.8],
      [-1537.8, -482.3],
      [-1540.3, -481.2],
    ])
    yield
    // The last two addresses on The Lawns share the turn at w3997923.
    drive([
      [-1506.9, -608.1],
      [-1505.6, -617.7],
      [-1500.5, -620.6],
      [-1488.2, -625.6],
      [-1485, -620.2],
      [-1493.4, -613.9],
      [-1496.5, -612.1],
      [-1496.3, -605.4],
      [-1501.8, -605.6],
      [-1501.7, -607.8],
    ])
    for (const [x, z, size] of [
      [-1546.4, -556.1, 0.91],
      [-1545.1, -555.7, 0.62],
      [-1536.3, -553.8, 0.74],
      [-1507.1, -557.4, 0.96],
      [-1506.5, -558.6, 0.75],
      [-1528.9, -520.9, 0.85],
      [-1558.1, -477, 0.79],
      [-1531.3, -475.9, 1.05],
      [-1530.2, -475.3, 0.7],
      [-1511.4, -612, 0.84],
      [-1512.4, -611.2, 0.72],
      [-1494.3, -610.9, 1],
    ])
      shrub(k, x, z, size)
  },
} satisfies Place
