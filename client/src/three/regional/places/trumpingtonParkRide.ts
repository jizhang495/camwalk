import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { clump } from '../../plants'
import { tuft } from '../ruralParts'
import { absolute, rigid, type Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { parkedDecker } from '../parkedDecker'
import type { Place } from '../placePainters'
import { along, pave, sheet, type P3 } from '../placeParts'
import { stationSeat } from '../trumpingtonParkRide'
import {
  backRail,
  benches,
  bins,
  bollards,
  bus,
  divider,
  help,
  lamps,
  machines,
  north,
  rails,
  railZ,
  screens,
  shades,
  shelter,
  sides,
  south,
  stand,
  terminal,
  verge,
} from './plans/trumpingtonParkRide'

const p = terminal.at
const steel = 'metal:#929696',
  blue = 'enamel:#1477b1',
  black = 'enamel:#242727',
  ink = '#152340',
  cream = '#f3edda'

function level(k: Kit, [x, z]: Vec2, paint: () => void, yaw = terminal.yaw) {
  rigid(k, k.ground(x, z) + 0.014, () => k.at(x, 0, z, yaw, paint))
}

function surface(k: Kit) {
  // Taper to the surveyed busways and leave the three pedestrian
  // routes continuous. The east end is the stopping bay, the west
  // end has the footway running beside the stop.
  const rear = [p(-26.763, 8.124), p(-20.34, 8.145), p(-20.322, -2.733), p(33.46, -2.065)]
  const kerb = [p(-26.763, 19.511), p(4.053, 20.182), p(8.004, 18.77), p(33.472, 19.384)]
  const flags = 'flags:#c1b8a7'
  pave(k, [...rear, ...kerb.slice().reverse()], 0.013, flags)
  const room = [...sides, [divider, north], [divider, south]] as Vec2[]
  pave(
    k,
    room.map(([x, z]) => p(x, z)),
    0.024,
    'flags:#948d80'
  )
  const lip = [p(-26.763, 19.365), p(4.053, 20.036), p(8.004, 18.624), p(33.472, 19.238)]
  for (let i = 1; i < kerb.length; i++)
    pave(k, [kerb[i - 1], lip[i - 1], lip[i], kerb[i]], 0.021, 'castConcrete:#b4ab9b')
  // The two bus lanes remain part of the street network. Extend the
  // surface to the platform and the far pavement.
  const lane = [p(-26.763, 21.296), p(4.053, 21.915), p(8.004, 21.99), p(33.472, 22.618)]
  for (let i = 1; i < kerb.length; i++)
    pave(k, [kerb[i - 1], kerb[i], lane[i], lane[i - 1]], 0.011, 'asphalt:#8c6860')
  pave(
    k,
    [
      p(-26.763, 24.702),
      p(8.004, 25.396),
      p(33.472, 25.999),
      p(33.472, 27.861),
      p(3.764, 27.4),
      p(-26.763, 27.07),
    ],
    0.011,
    'asphalt:#696761'
  )
}

function shade(k: Kit, { w, d, h, top }: (typeof shades)[number]) {
  for (const x of [-w / 2, w / 2]) {
    for (const z of [-d / 2, d / 2]) {
      k.box(x, h / 2 - 0.055, z, 0.143, h + 0.11, 0.143, blue)
      k.rod(x, h - 0.509, z, x * 0.567, h - 0.111, z, 0.026, blue, 6)
    }
    k.box(x, h - 0.068, 0, 0.113, 0.137, d, blue)
  }
  for (const z of [-d / 2, d / 2]) k.box(0, h - 0.068, z, w, 0.137, 0.107, blue)
  // The fabric is taut along the frame but rounds into a small cap.
  const corner: P3[] = [
    [-w / 2, h, d / 2],
    [w / 2, h, d / 2],
    [w / 2, h, -d / 2],
    [-w / 2, h, -d / 2],
  ]
  const hem: P3[] = []
  corner.forEach(([x, , z], i) => {
    const [u, , v] = corner[(i + 1) % 4]
    for (let j = 0; j < 4; j++) hem.push([x + ((u - x) * j) / 4, h, z + ((v - z) * j) / 4])
  })
  let last = hem
  for (const [r, t] of [
    [0.55, 0.2],
    [0.238, 0.49],
    [0.083, 0.828],
    [0.042, 0.971],
  ]) {
    const ring: P3[] = hem.map(([x, , z]) => {
      const scale = r * (1 - t + (t * d * 0.5) / Math.hypot(x, z))
      return [x * scale, h + (top - h) * t, z * scale]
    })
    ring.forEach((b, i) => {
      const j = (i + 1) % ring.length
      const q = [last[i], last[j], ring[j], b]
      sheet(k, q, '#f6f4ed')
      sheet(k, q.reverse(), '#c6c4b8')
    })
    last = ring
  }
  k.cyl(0, top - 0.048, 0, 0.044, 0.115, 0.103, cream, 9)
}

function shelterBay(k: Kit) {
  k.box(0, 2.393, 0, 4.312, 0.166, 1.691, steel)
  k.box(0, 2.5, 0, 4.183, 0.082, 1.595, 'ribbedMetal:#c3c4c0')
  for (const x of [-2.066, 0, 2.066]) {
    for (const z of x === 0 ? [-0.757] : [-0.757, 0.757]) k.box(x, 1.139, z, 0.071, 2.443, 0.071, steel)
  }
  panel(k, 0, 1.217, -0.757, 4.159, 2.21, 'plateGlass:#a7b0af')
  k.at(-2.066, 0, 0, -Math.PI / 2, () => panel(k, 0, 1.217, 0, 1.51, 2.21, 'plateGlass:#a7b0af'))
  k.at(2.063, 0, 0, Math.PI / 2, () => {
    k.box(0, 1.227, 0, 1.497, 2.221, 0.131, black)
    // A removable poster faces the bus queue.
    panel(k, 0, 1.237, 0.069, 1.314, 1.99, '#db9e52')
    k.sign(0, 1.469, 0.073, 1.15, 0.239, 'Cambridge', '#db9e52', ink)
    k.sign(0, 1.187, 0.073, 1.15, 0.226, 'park & ride', '#db9e52', ink)
  })
  k.at(0, 0, -0.333, 0, () => stationSeat(k))
}

function lights(k: Kit) {
  k.cyl(0, 3.857, 0, 0.042, 0.081, 7.948, steel, 8)
  for (const s of [-1, 1]) {
    k.rod(0, 7.707, 0, 0.514 * s, 7.758, 0, 0.029, steel, 6)
    k.ball(0.493 * s, 7.749, 0, 0.277, 0.091, 0.153, steel)
    k.box(0.493 * s, 7.672, 0, 0.327, 0.026, 0.168, '#e8dfce')
  }
}

function welcome(k: Kit) {
  for (const x of [-0.417, 0.417]) {
    k.cyl(x, 0.961, 0, 0.031, 0.033, 2.1, steel, 7)
    k.rod(x, 2.005, 0, x * 0.788, 2.113, 0, 0.031, steel, 7)
  }
  k.rod(-0.34, 2.113, 0, 0.34, 2.113, 0, 0.031, steel, 7)
  k.box(0, 1.38, 0, 0.769, 1.158, 0.063, 'enamel:#2e4453')
  k.sign(0, 1.838, 0.034, 0.526, 0.093, 'WELCOME TO', 'transparent', cream, 0, { border: false })
  k.sign(0, 1.738, 0.034, 0.588, 0.118, 'CAMBRIDGE', 'transparent', cream, 0, { border: false })
  for (let i = 0; i < 4; i++) panel(k, 0, 1.62 - 0.041 * i, 0.034, 0.483 - 0.066 * (i % 2), 0.014, '#c7c7bd')
  k.box(0, 1.069, 0.234, 0.479, 0.527, 0.398, 'enamel:#214485')
  k.box(0, 1.341, 0.22, 0.505, 0.057, 0.425, 'enamel:#2d5299', 0.261)
  panel(k, 0, 1.147, 0.436, 0.298, 0.058, ink)
  panel(k, 0, 0.994, 0.436, 0.233, 0.193, '#c4d2d0')
  for (const side of [-1, 1])
    k.at(0.243 * side, 1.066, 0.239, (side * Math.PI) / 2, () => {
      panel(k, 0, 0, 0.001, 0.302, 0.372, '#111f56')
      panel(k, 0, 0.017, 0.006, 0.207, 0.323, '#a4bbc0')
    })
}

function board(k: Kit) {
  for (const x of [-0.812, 0.812]) k.box(x, 1.197, 0, 0.062, 2.668, 0.062, steel)
  k.box(0, 1.713, 0, 1.878, 1.621, 0.097, ink)
  k.sign(0, 2.306, 0.053, 1.658, 0.287, 'Trumpington', ink, cream)
  for (const s of [-1, 1]) {
    k.sign(0.437 * s, 1.994, 0.053, 0.799, 0.217, s === -1 ? 'Bus stops' : 'park & ride', ink, cream, 0, {
      border: true,
    })
    for (let n = 0; n < 10; n++)
      panel(
        k,
        0.433 * s,
        1.791 - 0.082 * n,
        0.053,
        0.572 - 0.05 * (n % 4),
        0.023,
        n === 5 ? '#8fbe94' : '#c7c8c0'
      )
  }
}

function furniture(k: Kit) {
  for (const [a, b] of rails) {
    level(k, p((a + b) / 2, railZ), () => {
      const w = b - a
      k.box(0, 0.022, 0, w, 0.296, 0.784, 'setts:#887f6c')
      for (const side of [-1, 1]) k.box(0, 0.169, side * 0.214, w, 0.072, 0.448, 'setts:#8c8676', side * 0.598)
      k.box(0, 0.281, 0, w, 0.091, 0.201, 'setts:#857f70')
      for (const s of [-1, 1])
        k.rod((w / 2 - 0.301) * s, 0.206, 0, (w / 2 - 0.301) * s, 0.716, 0.09, 0.049, steel, 5)
      k.rod(-w / 2, 0.728, 0.091, w / 2, 0.728, 0.091, 0.028, steel, 7)
    })
  }
  for (const [x, z] of bollards) level(k, p(x, z), () => k.box(0, 0.391, 0, 0.156, 0.991, 0.156, blue))
  for (const [x, z] of bins)
    level(k, p(x, z), () => {
      k.cyl(0, 0.453, 0, 0.282, 0.267, 0.963, black, 10)
      k.cyl(0, 1.003, 0, 0.19, 0.294, 0.141, black, 10)
      k.cyl(0, 0.935, 0, 0.287, 0.288, 0.027, steel, 10)
      panel(k, 0, 0.82, 0.279, 0.233, 0.146, '#141512')
    })
  for (const [i, [x, z]] of benches.entries())
    level(k, p(x, z), () => stationSeat(k, true), terminal.yaw + (i === 0 ? -Math.PI * 0.25 : 0))
  for (const [x, z] of lamps) level(k, p(x, z), () => lights(k), terminal.yaw - 0.682)
}

function vergeGrass(k: Kit) {
  // The short post-and-rail turns around the west side. The taller
  // fence is visible beyond the bus in the January 2024 photograph.
  for (const [i, line] of [verge, backRail].entries()) {
    const h = i ? 1.123 : 0.641,
      oak = i ? 'weatheredOak:#988d79' : 'weatheredOak:#79684e'
    along(k, line, i ? 2.172 : 2.319, (w, _, last) => {
      k.box(-w / 2, h / 2 - 0.057, 0, 0.115, h + 0.114, 0.121, oak)
      if (last) k.box(w / 2, h / 2 - 0.057, 0, 0.115, h + 0.114, 0.121, oak)
      k.box(0, h - 0.208, 0.06, w, 0.19, 0.053, oak)
      if (i) k.box(0, 0.463, 0.06, w, 0.129, 0.053, oak)
    })
  }
  // Low, broken stands of grass in the turning loop. Leave the
  // clipped margin seen beside the timber fence.
  const random = rng(840501101)
  for (let i = 0; i < 186; i++) {
    const [x, z] = p(-42.117 + random(20.3), 32.102 + random(11.117))
    tuft(k, x, z, 0.298 + random(0.568), i % 4 ? '#788348' : '#b29e69')
  }
  absolute(k, () => {
    for (let i = 0; i < 147; i++) {
      const [x, z] = p(-41.88 + random(19), 32.775 + random(10.212))
      const h = 0.365 + random(0.563)
      clump(k, [x, k.ground(x, z) - 0.035, z], h, 1.153 + random(0.731), i % 3 ? '#899454' : '#b6a573', {
        cards: 6,
        seed: i,
      })
    }
  })
}

export default {
  *paint(k) {
    surface(k)
    yield
    for (const roof of shades) level(k, roof.frame.origin, () => shade(k, roof), roof.frame.yaw)
    for (const [x, z, yaw] of screens) level(k, p(x, z), () => board(k), terminal.yaw + yaw)
    yield
    level(
      k,
      stand,
      () => {
        k.cyl(0, 1.171, 0, 0.046, 0.059, 2.565, steel, 7)
        k.box(0, 1.612, 0, 0.634, 1.366, 0.123, cream)
        k.sign(0, 2.136, 0.069, 0.589, 0.191, 'park & ride', ink, cream)
        for (let i = 0; i < 6; i++) panel(k, 0, 1.929 - i * 0.137, 0.068, 0.414, 0.038, '#6a717c')
      },
      terminal.yaw - 0.42
    )
    level(k, help, () => welcome(k), terminal.yaw - 2.2)
    for (const [x, z] of machines)
      level(k, p(x, z), () => {
        k.box(0, 0.842, 0, 0.627, 1.784, 0.509, black)
        k.sign(0, 1.518, 0.263, 0.243, 0.237, 'P', '#315c8d', cream)
        panel(k, 0, 1.167, 0.257, 0.283, 0.16, 'glass:#808c91')
        panel(k, 0, 0.947, 0.257, 0.242, 0.065, steel)
      })
    yield
    furniture(k)
    yield
    level(k, shelter, () => shelterBay(k))
    parkedDecker(k, bus, 0.011)
    yield
    vergeGrass(k)
  },
} satisfies Place
