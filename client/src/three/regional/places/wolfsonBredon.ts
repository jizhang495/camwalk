import { rigid, type Kit } from '../../kit'
import { planter } from '../millTenisonDisplays'
import type { Place } from '../placePainters'
import { along, pave, shrub } from '../placeParts'
import { cycleStand } from '../stEdmundsCycles'
import { seen } from '../wolfsonParts'
import { across, house, screen, stands } from './plans/wolfsonBredon'

// Bredon House. The gallery records the clipped shrubs, planted wall,
// rear canopy and row of cycles. Wolfson's article of 3 April 2024
// shows grouped terracotta pots in front of the climbing stems.
// https://www.cambridge-colleges.co.uk/wolfson-college/
// https://www.wolfson.cam.ac.uk/news/spring-blooms-wolfson
// https://www.wolfson.cam.ac.uk/facilities/safety-security
function display(k: Kit, x: number, z: number, r: number, seed: number) {
  const [a, b] = house.at(x, z)
  rigid(k, k.ground(a, b), () => {
    planter(k, a, 0, b, r, seed)
    for (let i = 0; i < 5; i++) {
      const u = Math.cos(seed + i * 2.39) * r * 0.7,
        v = Math.sin(seed + i * 2.39) * r * 0.63
      const y = (2.72 + 0.21 * (i % 3)) * r
      k.rod(a, 1.5 * r, b, a + u, y, b + v, 0.009, '#677c3b', 4)
      k.cyl(a + u, y, b + v, 0.056, 0.037, 0.082, i % 2 ? '#d89839' : '#e5c15c', 6)
    }
  })
}

export default {
  *paint(k) {
    const at = house.at
    const flags = 'flags:#ad9c89'
    // Extend the paving under the eaves and up to both closed doors.
    pave(
      k,
      [
        at(0, 0),
        at(6.42, 0),
        at(6.42, -0.35),
        at(14.76, -0.35),
        at(14.76, 0),
        at(20.64, 0),
        at(20.64, 1.58),
        at(0, 1.78),
      ],
      -0.019,
      flags
    )
    pave(
      k,
      [
        at(0, -11.58),
        at(6.39, -11.58),
        at(6.39, -10.09),
        at(11.98, -10.09),
        at(11.98, -12),
        at(24.5, -12),
        at(24.5, -15.4),
        at(0, -15.796),
      ],
      -0.016,
      'asphalt:#87847f'
    )
    pave(k, [at(7.45, -11.461), at(10.84, -11.461), at(10.84, -13.007), at(7.45, -13.007)], -0.006, flags)
    yield
    // Soften the edges of the bed without covering either footway.
    for (const [u, z, h] of [
      [8.23, -0.146, 0.316],
      [9.08, -0.156, 0.307],
      [10.5, 0.022, 0.732],
      [11.245, 0.046, 0.435],
      [14.663, 0, 0.632],
      [15.268, 0.277, 0.556],
      [18.937, 0.31, 0.804],
      [19.624, 0.383, 1.16],
    ]) {
      shrub(k, ...at(u, z), h, h > 0.7 ? '#4c652f' : '#708049')
    }
    for (const [i, [x, z, r]] of [
      [7.08, -0.133, 0.176],
      [7.479, -0.157, 0.149],
      [7.81, -0.142, 0.158],
      [11.823, -0.042, 0.224],
      [14.194, 0.029, 0.206],
    ].entries())
      display(k, x, z, r, i % 2 ? 5 : 9)
    yield
    // The low wall and mirror beyond the row of cycle stands.
    const brick = seen('gault:#a68b62:#ad9571:0.47')
    along(k, screen, 4, (w) => {
      k.box(0, 0.873, 0, w + 0.061, 1.971, 0.209, brick)
      k.box(0, 1.857, 0, w + 0.158, 0.082, 0.291, 'portland:#9a9280')
    })
    const [u, v] = at(22.437, -13.26)
    rigid(k, k.ground(u, v), () =>
      k.at(u, 0, v, house.yaw(0) + Math.PI, () => {
        k.box(0, 1.525, 0.158, 0.143, 0.126, 0.198, '#405557')
        k.ball(0, 1.705, 0.221, 0.117, 0.134, 0.117, '#dbdac5')
      })
    )
    const [x, z] = at(24.026, -13.26)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, house.yaw(0) + Math.PI - 0.217, () => {
        k.rod(0, 1.398, 0.023, 0, 1.398, 0.214, 0.258, '#302f2e', 14)
        k.rod(0, 1.398, 0.203, 0, 1.398, 0.238, 0.228, 'glass:#8a9ca2', 14)
      })
    )
    yield
    for (const [i, [x, z]] of stands.entries()) {
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, across, () => cycleStand(k, i + 1, [1, 2, 1, 2, 2][i])))
      yield
    }
  },
} satisfies Place
