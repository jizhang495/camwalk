import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { paint, yellow, type Section } from '../eddingtonGround'
import { raisedFootway } from '../footways'
import type { Place } from '../placePainters'
import { lampColumn, pave, shrub } from '../placeParts'
import { roadFinish } from '../roadFinish'
import { strip, tuft } from '../ruralParts'
import { lamps } from './plans/iconApproach'

// Eddington Avenue from Burkitt Walk. John Sutton, 30 May 2025.
// https://www.geograph.org.uk/photo/8060549
// The scan has diagonal courses about 66 mm apart at its default scale.
// Turn them into the approximately 110 mm blocks on the forecourt.
const courses = ([x, z]: Vec2): Vec2 => [0.42 * (x - z), -0.42 * (x + z)]
const grey = 'herringbone:#def9ff'
const level = -0.051
const mitre: Vec2[] = [
  [-2007.687, -1450.543],
  [-2005.313, -1448.857],
]
const west: Vec2 = [-2005.525, -1453.089]

// The block apron against the outside of the bend ends on the shared
// path w1177264262/3. Keep the flags to the Busgate Building above it.
function apron(k: Kit) {
  pave(
    k,
    [
      [-2011.287, -1444.407],
      mitre[0],
      west,
      [-2008.135, -1456.133],
      [-2011.796, -1462.511],
      [-2012.692, -1466.866],
      [-2013.25, -1473.47],
      [-2017.1, -1473.15],
      [-2016.08, -1448.52],
    ],
    level,
    grey,
    courses
  )
  // White ends of the parking bays. Extents behind the camera uncertain.
  for (let i = 0; i < 2; i++) {
    const x = -2012.12 + i * 1.54
    const z = -1453.94 - i * 0.32
    pave(
      k,
      [
        [x, z],
        [x + 0.76, z - 0.158],
        [x + 0.77, z - 0.111],
        [x + 0.01, z + 0.047],
      ],
      level + 0.006,
      paint
    )
  }
}

// Share the 2.9 m path mitre. End each arm exactly at the backs of the
// raised flags (4.43 m from the axis), including the turn at the lamp.
function sharedPath(k: Kit, s: Section, first: boolean, index: number, surface: string) {
  const { half, point } = s
  const edge = (t: number, r: number): Vec2 => {
    const [x, , z] = point(t, r, 0)
    return [x, z]
  }
  if (first) {
    if (!index) return strip(k, s, -half, half, surface, -0.017)
    strip(k, s, -half, half, surface, -0.017, 0, 0.4)
    strip(
      k,
      s,
      -half,
      half,
      surface,
      [
        [-0.017, level],
        [-0.017, level],
      ],
      0.4,
      0.5
    )
    return pave(k, [edge(0.5, -half), edge(0.5, half), mitre[1], mitre[0]], level, grey, courses)
  }
  pave(k, [...mitre, [-2003.479, -1451.017], [-2004.68, -1452.103], west], level, grey, courses)
  pave(
    k,
    [[-1999.717, -1459.928], [-1998.32, -1458.297], [-1997.741, -1457.774], edge(1, half), edge(1, -half)],
    -0.017,
    surface
  )
}

// Thin plate clamped above the base sleeve. Only the speed is legible.
function notice(k: Kit, limit: boolean) {
  const white = '#e7e6da'
  k.cyl(0, 0.154, 0, 0.088, 0.088, 0.3, 'metal:#2e3031', 10)
  for (const y of [2.07, 2.39]) k.box(0, y, 0.041, 0.17, 0.029, 0.078, 'metal:#666d70')
  k.box(0, 2.23, 0.085, 0.32, 0.52, 0.021, 'metal:#636462')
  k.box(0, 2.23, 0.099, 0.297, 0.495, 0.009, white)
  k.box(0, 2.411, 0.105, 0.284, 0.047, 0.005, 'enamel:#aa3030')
  k.box(0, 2.31, 0.105, 0.248, 0.019, 0.005, '#4f5353')
  k.box(0, 2.265, 0.105, 0.195, 0.016, 0.005, '#666764')
  k.box(-0.042, 2.15, 0.105, 0.157, 0.018, 0.005, '#454647')
  k.box(0.092, 2.167, 0.105, 0.061, 0.07, 0.005, '#525554')
  k.box(0, 2.087, 0.105, 0.292, 0.013, 0.005, '#454647')
  if (!limit) return
  k.box(0, 1.68, 0.045, 0.08, 0.063, 0.095, 'metal:#666d70')
  k.rod(0, 1.68, 0.088, 0, 1.68, 0.103, 0.145, 'enamel:#b12027', 20)
  k.rod(0, 1.68, 0.103, 0, 1.68, 0.109, 0.112, white, 20)
  k.sign(0, 1.68, 0.112, 0.166, 0.127, '20', white, '#1b1a19', 0, {
    font: 'Arial,sans-serif',
    height: 0.94,
    border: false,
  })
}

export default {
  *paint(k) {
    apron(k)
    yield
    for (const [i, lamp] of lamps.entries()) {
      const {
        at: [x, z],
        yaw,
        height,
      } = lamp
      lampColumn(k, x, z, yaw, height)
      terrain(k, () => k.at(x, 0, z, i === 0 ? -0.42 : 0.08, () => notice(k, i === 0)))
      yield
    }
    // Patchy understorey behind the first pair of crowns. Keep the
    // planted strips broken at the paths to the completed south front.
    for (const [x, z, size] of [
      [-1997.36, -1471.24, 1.28],
      [-1998.5, -1471.5, 0.87],
      [-1999.1, -1472.4, 1.16],
      [-1998.34, -1473.58, 1.68],
      [-1999.95, -1473.2, 0.73],
      [-1998.97, -1475.94, 1.38],
      [-2000.2, -1476.5, 0.85],
      [-2000.45, -1477.4, 1.02],
      [-1999.61, -1478.58, 1.53],
      [-1999.71, -1480.7, 1.13],
      [-2001.2, -1487.4, 0.74],
      [-2001.23, -1490.2, 0.9],
    ]) {
      shrub(k, x, z, size, size > 0.85 ? '#476337' : '#647f42')
      yield
    }
    // A loose fringe on the grass, above the far edge of w524939383.
    for (let n = 0; n < 36; n++) {
      const z = -1468.56 - n * 0.35
      const x = -1997.21 - Math.min(n, 16) * 0.22 + 0.27 * Math.sin(n * 5)
      tuft(k, x, z, 0.19 + 0.09 * Math.sin(n * 3.7), n % 3 ? '#69833d' : '#889c55')
    }
  },
  ribbon(k, f, i, s) {
    if (f.id !== 'w1388502765') return sharedPath(k, s, f.id === 'w1177264262', i, roadFinish(f))
    // The warm block table ends on the straight before the service road.
    // Preserve the raised flags, drops and kerbs on both approaches.
    const { half } = s
    const bend = i >= 1 && i <= 3
    if (bend) {
      const corners: Vec2[] = [
        s.point(0, -half, 0),
        s.point(0, half, 0),
        s.point(1, half, 0),
        s.point(1, -half, 0),
      ].map(([x, , z]): Vec2 => [x, z])
      pave(k, corners, -0.009, 'herringbone:#c4d4df', courses)
    } else strip(k, s, -half, half, roadFinish(f), -0.009)
    for (const side of [-1, 1]) raisedFootway(f, i, side, s, k)
    if (!bend) return
    for (const inset of [0.14, 0.245]) {
      const r = inset - half
      strip(k, s, r, r + 0.049, yellow, -0.002)
    }
    if (i === 1) {
      strip(k, s, -0.048, 0.048, paint, -0.002, 0.04, 0.48)
      strip(k, s, -half + 0.61, -half + 1.02, 'grate:#504d49', -0.002, 0.14, 0.24)
    }
  },
} satisfies Place
