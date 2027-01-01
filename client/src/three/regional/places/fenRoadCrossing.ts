import type { Vec2 } from '../../../geo'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { coat } from '../homeFinish'
import type { Place } from '../placePainters'
import { alongParts, boardFence, garageDoor, hedge, pitched, sheet, type P3 } from '../placeParts'
import { flange, railOverhead, web, wire } from '../railOverhead'
import { frameAt } from '../solidSpans'
import { north, origin as railOrigin, yaw as railYaw } from './plans/chestertonRailBridge'
import {
  garage,
  landings,
  lights,
  masts,
  origin,
  pole,
  returnWire,
  screen,
  units,
  verge,
  warning,
} from './plans/fenRoadCrossing'

// Fen Road, Chesterton Junction. Estimate positions and dimensions from
// the two northeast approaches and the northward view along the track.
// https://www.geograph.org.uk/photo/6915374 (July 2021, raised arm)
// https://www.geograph.org.uk/photo/6920797 (August 2021)
// https://www.geograph.org.uk/photo/7920747 (November 2024)
// https://www.geograph.org.uk/photo/7854026 (August 2024)
// https://www.geograph.org.uk/photo/8438781 (October 2026)
const red = 'metal:#b13229'
const white = 'metal:#efeee4'
const black = 'metal:#222326'
const print = { font: 'Arial,sans-serif', weight: 700, height: 0.86, border: false }

// Chequered boards face the approaching traffic. The two upper lenses and
// the lower amber lens are shaded by separate black weather hoods.
function hood(k: Kit, x: number, y: number, z: number, r: number, colour: string) {
  k.cyl(x, y, z, r, r, 0.14, black, 12, Math.PI / 2)
  k.cyl(x, y, z + 0.073, r * 0.9, r * 0.9, 0.01, colour, 12, Math.PI / 2)
  const arc = (i: number, end: number): P3 => {
    const a = (Math.PI * i) / 8
    return [x + r * Math.cos(a), y + r * Math.sin(a), z + 0.08 + end * r * (0.59 + Math.sin(a))]
  }
  for (let i = 0; i < 8; i++) sheet(k, [arc(i, 0), arc(i, 1), arc(i + 1, 1), arc(i + 1, 0)], black)
}

function signals(k: Kit) {
  k.cyl(0, 1.92, 0, 0.068, 0.063, 4.03, web, 8)
  k.box(0, 3, 0.085, 1.64, 1.06, 0.073, web)
  k.box(0, 3, 0.13, 1.62, 1.04, 0.02, white)
  k.box(0, 3, 0.15, 1.19, 0.644, 0.03, black)
  for (let i = -3; i <= 3; i++)
    for (let j = -2; j <= 2; j++) {
      if ((Math.abs(i) < 3 && Math.abs(j) < 2) || (i + j) % 2 === 0) continue
      const x = 0.232 * i,
        y = 3 + 0.208 * j
      sheet(
        k,
        [
          [x - 0.116, y - 0.104, 0.144],
          [x + 0.116, y - 0.104, 0.144],
          [x + 0.116, y + 0.104, 0.144],
          [x - 0.116, y + 0.104, 0.144],
        ],
        red
      )
    }
  for (const sign of [-1, 1]) hood(k, 0.332 * sign, 3.138, 0.235, 0.149, 'metal:#451b19')
  hood(k, 0, 2.87, 0.235, 0.149, 'metal:#402b17')
  hood(k, 0, 1.9, 0.125, 0.15, 'metal:#24262c')
  k.box(0, 2.2, 0.08, 0.384, 0.226, 0.04, black)
  k.box(0, 2.2, 0.104, 0.369, 0.21, 0.012, white)
  for (const [i, word] of ['KEEP', 'CROSSING', 'CLEAR'].entries())
    k.sign(0, 2.261 - i * 0.063, 0.113, 0.35, 0.064, word, 'transparent', '#1d2021', 0, print)
}

// The two half-arms at each end close the full road width. The camera
// caught them closed. In the train-free interval both half-arms stand
// upright, with the hanging skirt folded against the back of each arm.
function gate(k: Kit, inward: number) {
  k.box(0, 0.07, 0, 0.51, 0.2, 0.59, 'castConcrete:#918b7e')
  k.box(0, 0.62, 0, 0.408, 0.97, 0.48, web)
  k.box(0, 1.125, 0, 0.46, 0.055, 0.515, flange)
  k.cyl(0, 0.94, 0.215, 0.14, 0.14, 0.18, black, 10, Math.PI / 2)
  const tilt = 0.055 * inward
  const arm = (a: number, b: number, x: number, z: number, w: number, d: number, colour: string) => {
    const centre = (a + b) / 2
    k.box(x + Math.sin(tilt) * centre, 0.94 + Math.cos(tilt) * centre, z, w, b - a, d, colour, 0, 0, -tilt)
  }
  for (let i = 0; i < 9; i++) arm(i * 0.532, (i + 1) * 0.532, 0, 0.305, 0.128, 0.094, i % 2 ? red : white)
  arm(0.13, 4.63, -0.178 * inward, 0.3, 0.036, 0.032, white)
  for (let i = 1; i < 17; i++) {
    const t = 0.285 * i
    arm(t - 0.009, t + 0.009, -0.111 * inward, 0.3, 0.136, 0.018, flange)
  }
  for (const t of [1.41, 3.96]) {
    arm(t - 0.082, t + 0.082, 0.095 * inward, 0.305, 0.104, 0.059, black)
    arm(t - 0.054, t + 0.054, 0.095 * inward, 0.341, 0.082, 0.024, 'metal:#682a26')
  }
}

function heightSign(k: Kit) {
  k.cyl(0, 1.89, 0, 0.064, 0.063, 4.04, web, 8)
  k.box(0, 2.62, 0.071, 1.41, 0.545, 0.04, black)
  k.box(0, 2.62, 0.094, 1.356, 0.494, 0.018, white)
  k.sign(0, 2.722, 0.108, 1.23, 0.211, 'Safe height', 'transparent', '#1d2023', 0, print)
  k.sign(0, 2.516, 0.108, 1.32, 0.214, '16′ 6″ (5.0 m)', 'transparent', '#1d2023', 0, print)
  k.tri([-0.491, 2.96, 0.082], [0.491, 2.96, 0.082], [0, 3.85, 0.082], red)
  k.tri([-0.369, 3.03, 0.09], [0.369, 3.03, 0.09], [0, 3.695, 0.09], white)
  const a: P3 = [-0.187, 3.218, 0.096],
    b: P3 = [0.041, 3.31, 0.096]
  const c: P3 = [0.134, 3.396, 0.096],
    d: P3 = [-0.052, 3.324, 0.096]
  k.tri([0.013, 3.56, 0.096], a, d, black)
  sheet(k, [a, b, c, d], black)
  k.tri(c, b, [-0.024, 3.103, 0.096], black)
}

function flood(k: Kit, h: number) {
  k.cyl(0, h / 2 - 0.075, 0, 0.105, 0.069, h + 0.15, web, 8)
  k.cyl(0, h - 0.125, 0, 0.45, 0.45, 0.053, web, 9)
  for (let i = 0; i < 6; i++)
    k.at(0, h, 0, (i * Math.PI) / 3, () => {
      k.box(0, 0, 0.43, 0.36, 0.162, 0.296, black, -0.68)
      k.box(0, -0.08, 0.38, 0.292, 0.028, 0.244, 'metal:#acb4ab', -0.68)
    })
}

// The bridge approach stops at its last pair of masts. Both contact
// wires continue to the pair on the north side of this road.
function supply(k: Kit) {
  const [station, n, offset, , height] = north.at(-2)!
  const rail = frameAt(railOrigin, railYaw)
  masts.forEach((foot, index) => {
    const sign = index === 0 ? 1 : -1
    const yaw = railYaw + (index === 0 ? 0 : Math.PI)
    const [a, b] = rail(station, n + sign * offset)
    const [u, v] = frameAt(foot, yaw)(0, -2.9)
    railOverhead(k, [{ foot, yaw, height: 7.63 }], [a, height + 5.19, b])
    const base = k.ground(...foot)
    if (index === 0) {
      const [x, z] = rail(station, n + offset + 2.7)
      k.rod(x, height + 7.19, z, foot[0], base + 7.6, foot[1], 0.017, wire, 4)
    }
    k.rod(u, base + 5.12, v, u, base + 5.96, v, 0.018, wire, 4)
    k.rod(a, height + 5.79, b, u, base + 5.96, v, 0.013, wire, 4)
  })
}

// Worn yellow box, stop lines and dropped footways in Sutton 6920797.
function paintBox(k: Kit) {
  const amber = 'marking:#bf9e49',
    chalk = 'marking:#d3cfc1'
  const west = frameAt(origin, landings[0].yaw),
    east = frameAt(origin, landings[1].yaw)
  const bend = frameAt(origin, (landings[0].yaw + landings[1].yaw) / 2)
  const point = (s: number, n: number) => (s === 0 ? bend(0, n) : (s < 0 ? west : east)(s, n))
  function stroke(s: number, n: number, t: number, m: number, width: number, tint = amber) {
    const [a, b] = point(s, n),
      [x, z] = point(t, m)
    const r = width / (2 * Math.hypot(x - a, z - b)),
      u = (b - z) * r,
      v = (x - a) * r
    const y = tint === chalk ? 0.007 : 0.002
    sheet(
      k,
      [
        [a + u, y, b + v],
        [x + u, y, z + v],
        [x - u, y, z - v],
        [a - u, y, b - v],
      ],
      tint
    )
  }
  for (const side of [-1, 1]) {
    // The dropped pavement at 62.9–85.9 m on w58739416 sits below the
    // road. Carry the asphalt over it while leaving the rail heads clear.
    const edge = (s: number, r: number): P3 => {
      const [x, z] = point(s, side * r)
      return [x, -0.011, z]
    }
    // Keep both ends inside the grade breaks on the mitred road.
    for (const end of [-14.3, 8.28])
      sheet(k, [edge(0, 2.95), edge(0, 4.43), edge(end, 4.43), edge(end, 2.95)], 'asphalt:#aaa6a0')
    for (const end of [-18, 12]) {
      stroke(0, side * 2.58, end, side * 2.58, 0.124)
      stroke(0, side * 2.85, end + Math.sign(end) * 1.6, side * 2.85, 0.106, chalk)
    }
    for (let centre = -18; centre <= 12; centre += 3.75) {
      const a = Math.max(-18, centre - 2.58),
        b = Math.min(12, centre + 2.58)
      stroke(a, side * (a - centre), b, side * (b - centre), 0.113)
    }
  }
  for (const { station, approach } of landings) {
    const end = station + 2 * approach
    stroke(end, -2.59, end, 2.59, 0.14)
    stroke(end + 1.44 * approach, 0.09 * approach, end + 1.44 * approach, 2.78 * approach, 0.29, chalk)
    stroke(end, 0, end + 7.06 * approach, 0, 0.11, chalk)
  }
}

// Pale stock brick and a dark ring over the closed garage door.
// The photograph does not resolve the inset panel's function.
function garageFront(k: Kit) {
  const w = garage.length / 2,
    d = garage.width / 2,
    eaves = 2.79
  const wall = coat('gault:#bca97d').tint
  k.box(0, eaves / 2 - 0.17, 0, w * 2, eaves + 0.34, d * 2, wall)
  pitched(k, {
    w,
    d,
    eaves,
    ridge: garage.ridge,
    wall,
    finish: coat('slate:#5b564c').tint,
    trim: '#746553',
    over: 0.14,
    verge: 0.105,
  })
  k.at(w, 0, 0, Math.PI / 2, () => {
    garageDoor(k, 0, -0.138, 2.8, '#c4ced0', '#584b3d')
    k.box(0, 2.068, 0.032, 3.1, 0.13, 0.09, coat('brick:#8a6d53').tint)
    k.cyl(0, 3.65, 0.073, 0.446, 0.446, 0.164, coat('brick:#754938').tint, 20, Math.PI / 2)
    k.cyl(0, 3.65, 0.158, 0.318, 0.318, 0.026, 'metal:#4a4035', 20, Math.PI / 2)
    k.cyl(0, 3.65, 0.176, 0.266, 0.266, 0.016, '#b69e76', 20, Math.PI / 2)
    for (const side of [-1, 1]) k.box(side * (d - 0.064), 1.3, 0.051, 0.075, 2.85, 0.085, 'metal:#413a34')
  })
}

// Tapered pole in the foreground of Sutton 7920747. The service drop
// leaves the photograph to the left. Estimate its fixing at the near
// eave of w1087774879, entirely on the private side of the pavement.
function serviceDrop(k: Kit) {
  const [x, z] = pole
  const foot = k.ground(x, z)
  k.cyl(x, foot + 4, z, 0.094, 0.114, 8.16, '#4a3f37', 10)
  for (let i = 0; i < 11; i++) {
    const step = i % 2 ? 1 : -1
    k.box(x + step * 0.15, foot + 4.11 + i * 0.35, z, 0.13, 0.028, 0.034, web)
  }
  const h = foot + 6.85
  k.cyl(x, h, z, 0.118, 0.118, 0.08, wire, 9)
  const peg: P3 = [2734.04, 7.27, -1902.03]
  k.box(...peg, 0.095, 0.16, 0.12, web)
  const mid: P3 = [(x + peg[0]) / 2, (h + peg[1]) / 2 - 0.13, (z + peg[2]) / 2]
  k.rod(x, h, z, ...mid, 0.009, wire, 4)
  k.rod(...mid, ...peg, 0.009, wire, 4)
}

export default {
  *paint(k) {
    function beside([x, z]: Vec2, yaw: number, draw: () => void) {
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, draw))
    }
    terrain(k, () => paintBox(k))
    yield
    for (const { signal, barrier, face, inward } of units) {
      beside(signal, face, () => signals(k))
      beside(barrier, face, () => gate(k, inward))
      yield
    }
    beside(warning, landings[1].yaw + Math.PI / 2, () => heightSign(k))
    for (const { position, height } of lights) beside(position, 0, () => flood(k, height))
    yield
    absolute(k, () => supply(k))
    yield
    beside(garage.at, garage.yaw, () => garageFront(k))
    yield
    absolute(k, () => serviceDrop(k))
    boardFence(k, screen, 1.83, '#493f3d')
    yield* alongParts(k, screen, 1.83, (w) => {
      for (let i = 1; i < 10; i++) {
        const y = 0.1 + i * 0.17
        sheet(
          k,
          [
            [0.5 * w, y, -0.02],
            [-0.5 * w, y, -0.02],
            [-0.5 * w, y + 0.014, -0.02],
            [0.5 * w, y + 0.014, -0.02],
          ],
          '#2e2928'
        )
      }
    })
    hedge(k, verge, 1.65, 0.76, '#476233')
    yield* alongParts(k, returnWire, 2.8, (w) => {
      for (const side of [-1, 1]) k.box((side * w) / 2, 0.946, 0, 0.072, 2.05, 0.072, web)
      for (const y of [0.093, 1.02, 1.944]) k.box(0, y, 0, w, 0.043, 0.044, web)
      for (let x = 0.085; x < w; x += 0.105) k.box(x - w / 2, 1.017, 0, 0.012, 1.857, 0.013, flange)
    })
  },
} satisfies Place
