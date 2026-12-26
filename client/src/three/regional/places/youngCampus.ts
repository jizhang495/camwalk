import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { coat, panel } from '../homeFinish'
import { along, cycleStand } from '../placeParts'
import type { Place } from '../placePainters'
import { campusBrick } from '../youngCampusParts'
import {
  aprons,
  gardenLine,
  gate,
  lawn,
  lights,
  passage,
  paving,
  posts,
  railing,
  seat,
  seatHigh,
  stands,
  wallHigh,
} from './plans/youngCampus'

// The court behind the lecture theatre. Its lawn, brick seat, railings and lights are seen in the
// pictures of Richard Murphy Architects shown in April 2016,
// https://e-architect.com/cambridge/anglia-ruskin-university-building-cambridge
// The nine lights on tall posts are "I'm Laughing at Clouds" by Michael Pinsky of 2015. All places
// are measured in these pictures to about a metre. The posts in the lane follow N Chadwick's view
// of 16 July 2023, https://www.geograph.org.uk/photo/7826244. The garden wall and its dark gate
// stand at the right edge of Hugh Venables' view of 12 May 2018,
// https://www.geograph.org.uk/photo/5995654. Where they end is an estimate.
const gault = coat('gault:#b5a376'),
  black = '#1f2123',
  steel = 'metal:#9da2a5'

/** White tapered post with a bowl of glass on top, a bronze ring and a round steel foot. */
function light(k: Kit, [x, z]: Vec2, high: number) {
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0, () => {
      k.cyl(0, 0.015, 0, 0.36, 0.37, 0.035, '#b3b7b9', 24)
      k.cyl(0, 0.045, 0, 0.1, 0.13, 0.04, '#f1f2ee', 14)
      k.cyl(0, (high - 0.25) / 2, 0, 0.05, 0.075, high - 0.25, '#e3e5e6', 14)
      k.cyl(0, 1.28, 0, 0.075, 0.075, 0.14, '#8d7450', 14)
      k.cyl(0, high - 0.24, 0, 0.09, 0.05, 0.06, '#b9bdbf', 14)
      for (const [y, r, q] of [
        [-0.17, 0.2, 0.09],
        [-0.08, 0.27, 0.2],
        [0.02, 0.31, 0.27],
        [0.1, 0.32, 0.31],
      ])
        k.cyl(0, high + y, 0, r, q, y > 0.05 ? 0.06 : 0.1, '#dfe4e4', 20)
      k.cyl(0, high + 0.14, 0, 0.3, 0.32, 0.02, '#f4f5ee', 20)
    })
  )
}

/** Brick faces on both sides of a wall, in level pieces of three metres at most. */
function brickSides(k: Kit, line: Vec2[], low: number, top: number, deep: number, coat: typeof campusBrick) {
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]],
      long = Math.hypot(b[0] - a[0], b[1] - a[1]),
      n = Math.max(1, Math.round(long / 3)),
      yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
    for (let j = 0; j < n; j++) {
      const t = (j + 0.5) / n,
        [x, z] = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t],
        half = long / n / 2 + 0.01
      rigid(k, k.ground(x, z), () => {
        for (const turn of [0, Math.PI])
          k.at(x, 0, z, yaw + turn, () =>
            panel(k, -half, half, low, top, deep / 2 + (j % 2) * 0.002, coat, (long * j) / n)
          )
      })
    }
  }
}
/** Flat ground, turned so that its face looks up. */
const floor = (k: Kit, ring: Vec2[], up: number, finish: string) => {
  const area = ring.reduce((sum, [x, z], i) => {
    const [a, b] = ring[(i + 1) % ring.length]
    return sum + x * b - a * z
  }, 0)
  k.convexGround(area > 0 ? ring.slice().reverse() : ring, up, finish)
}

const place: Place = {
  *paint(k) {
    terrain(k, () => {
      for (const ring of aprons) floor(k, ring, 0.01, 'asphalt:#a5a29d')
      for (const ring of [...paving, passage]) floor(k, ring, 0.018, 'flags:#e2dbd2')
      for (const ring of lawn) floor(k, ring, 0.03, 'grass:#78a556')
    })
    yield
    brickSides(k, seat, -0.25, seatHigh - 0.06, 0.36, campusBrick)
    along(k, seat, 3, (size) => {
      k.box(0, seatHigh - 0.04, 0, size + 0.01, 0.08, 0.42, 'stone:#d2ccbd')
    })
    yield
    brickSides(k, railing, -0.25, 0.32, 0.22, campusBrick)
    along(k, railing, 2.4, (size, _, last) => {
      k.box(0, 0.33, 0, size + 0.01, 0.06, 0.26, 'stone:#c9c3b4')
      for (const y of [0.48, 1.68]) k.box(0, y, 0, size, 0.035, 0.05, black)
      const n = Math.round(size / 0.115)
      for (let i = 0; i < n; i++) k.box(-size / 2 + ((i + 0.5) * size) / n, 1.08, 0, 0.018, 1.36, 0.018, black)
      for (const x of last ? [-size / 2, size / 2] : [-size / 2]) k.box(x, 1.07, 0, 0.06, 1.46, 0.06, black)
    })
    yield
    for (const [at, high] of lights) light(k, at, high)
    yield
    brickSides(k, gardenLine, -0.3, wallHigh - 0.04, 0.22, gault)
    along(k, gardenLine, 3, (size, i) => {
      k.box(0, wallHigh - 0.02, 0, size + 0.01, 0.08, 0.3, '#9c8c66')
      if (i % 2)
        for (const s of [-1, 1])
          k.box(-size / 2, wallHigh / 2 - 0.1, s * 0.13, 0.36, wallHigh + 0.06, 0.06, '#a89669')
    })
    along(k, gate, 1.8, (size, _, last) => {
      for (const x of last ? [-size / 2, size / 2] : [-size / 2])
        k.box(x, wallHigh / 2, 0, 0.12, wallHigh + 0.1, 0.12, '#33281f')
      const n = Math.round(size / 0.14)
      for (let i = 0; i < n; i++)
        k.box(
          -size / 2 + ((i + 0.5) * size) / n,
          wallHigh / 2,
          0,
          size / n - 0.012,
          wallHigh - 0.1,
          0.03,
          i % 3 ? '#4a3a2c' : '#524131'
        )
    })
    yield
    terrain(k, () => {
      for (const [x, z] of stands) k.at(x, 0, z, 0.3087, () => cycleStand(k, 0, 0))
      for (const [x, z] of posts) {
        k.cyl(x, 0.48, z, 0.055, 0.055, 1, steel, 12)
        k.cyl(x, 0.995, z, 0.05, 0.058, 0.03, '#c5c9ca', 12)
      }
    })
  },
}
export default place
