import { rigid, terrain, type Kit } from '../../kit'
import { layPavement, layRoad, noWaiting } from '../laidPavement'
import type { Place } from '../placePainters'
import { cycleStand, hedge, pave } from '../placeParts'
import { lightBicycle } from '../stEdmundsCycles'
import { paintYard, stripe } from '../yardParts'
import {
  back,
  kerb,
  shoulder,
  board,
  cover,
  fence,
  hedges,
  lights,
  office436,
  stands,
  vergeLamp,
  yard,
} from './plans/astexCourt'

const zinc = 'metal:#e5e6e2',
  steel = 'metal:#757775',
  post = 'metal:#333439'
const stone = 'flags:#bfb3a5',
  tarmac = 'asphalt:#928c87'

function entrance(k: Kit) {
  // Start clear of the service spur w53017273. The path turns past
  // two clipped hedges to the doors in the recessed centre bay.
  pave(
    k,
    [
      [-28.27, 4.726],
      [-20.227, 3.868],
      [-14.731, 2.744],
      [-10.076, -0.854],
      [-10.076, -7.449],
      [-11.667, -7.449],
      [-11.667, -11.514],
      [-5.463, -11.514],
      [-5.351, -0.884],
      [0.084, -0.857],
      [0.074, -0.012],
      [8.869, -0.012],
      [8.869, 3.141],
      [-4.444, 3.141],
      [-5.446, 1.276],
      [-10.029, 1.276],
      [-13.815, 4.357],
      [-20.438, 6.429],
      [-28.27, 7.87],
    ],
    0.048,
    stone
  )
  pave(
    k,
    [
      [-27.414, -6.399],
      [-25.901, -6.399],
      [-25.901, 4.603],
      [-27.414, 4.603],
    ],
    0.044,
    stone
  )
  for (const [x, z, w, d] of hedges) {
    if (w > d)
      hedge(
        k,
        [
          [x - w / 2, z],
          [x + w / 2, z],
        ],
        0.844,
        d,
        '#597535'
      )
    else
      hedge(
        k,
        [
          [x, z - d / 2],
          [x, z + d / 2],
        ],
        0.861,
        w,
        '#657b3e'
      )
  }
  const [l, r, z] = fence
  terrain(k, () => {
    for (let i = 0; i <= 22; i++) k.box(l + ((r - l) * i) / 22, 0.507, z, 0.097, 1.161, 0.11, 'matte:#93745a')
    for (const y of [0.368, 0.827]) k.box((l + r) / 2, y, z - 0.053, r - l, 0.122, 0.071, 'matte:#af9173')
  })
}

function coveredRacks(k: Kit) {
  const [l, r, b, f] = cover
  const span = (r - l) / 5
  rigid(k, k.ground((l + r) / 2, (b + f) / 2), () => {
    for (let i = 0; i <= 5; i++) {
      const x = l + span * i
      for (const z of [b, f]) k.box(x, 1.144, z, 0.082, 2.551, 0.093, zinc)
      k.box(x, 2.354, (b + f) / 2, 0.091, 0.108, f - b, zinc)
      if (i === 5) break
      for (let j = 0; j < 6; j++) {
        const arc = (v: number) => 2.386 + 0.423 * Math.sin((Math.PI * v) / 6)
        const y = arc(j),
          top = arc(j + 1),
          u = x + (j * span) / 6,
          dx = span / 6
        k.box(
          u + dx / 2,
          (y + top) / 2,
          (b + f) / 2,
          Math.hypot(dx, top - y) + 0.007,
          0.043,
          f - b,
          'plateGlass:#afc0c4',
          0,
          0,
          Math.atan2(top - y, dx)
        )
        for (const z of [b, (b + f) / 2, f]) k.rod(u, y, z, u + dx, top, z, 0.027, zinc, 5)
      }
    }
    for (const z of [b, f]) k.box((l + r) / 2, 2.337, z, r - l, 0.108, 0.123, zinc)
  })
  for (const [row, z] of stands.entries()) {
    for (let i = 0; i < 10; i++) {
      const x = l + 0.546 + (i * span) / 2
      rigid(k, k.ground(x, z), () =>
        k.at(x, 0.026, z, 0, () => {
          cycleStand(k, 0, 0)
          if ((i + row * 2) % 5 < 2)
            k.at(0.158, 0, -0.046, i % 2 ? -1.493 : 1.596, () => lightBicycle(k, i + row * 3))
        })
      )
    }
  }
}

// Three wider spaces next to the walk are marked in the elevated view.
function accessMark(k: Kit, x: number) {
  const stroke = (u: number, v: number, a: number, b: number, width = 0.076) =>
    stripe(
      k,
      [
        [x + u, -1.56 + v],
        [x + a, -1.56 + b],
      ],
      [0, Math.hypot(a - u, b - v)],
      0,
      { wide: width, y: 0.034 }
    )
  for (let i = 0; i < 12; i++) {
    const a = 0.271 + i * 0.361,
      b = a + 0.364
    stroke(
      -0.137 + 0.376 * Math.cos(a),
      0.121 + 0.376 * Math.sin(a),
      -0.137 + 0.376 * Math.cos(b),
      0.121 + 0.376 * Math.sin(b)
    )
  }
  stroke(-0.136, -0.516, -0.138, -0.434, 0.174)
  stroke(-0.143, -0.375, -0.093, 0.121)
  stroke(-0.123, -0.234, 0.261, -0.23)
  stroke(-0.093, 0.121, 0.348, 0.121)
  stroke(0.339, 0.103, 0.517, 0.481)
}

function cars(k: Kit) {
  // Keep the one-way loop and the entire width of the short spur.
  pave(
    k,
    [
      [-47.119, -14.755],
      [-45.147, -19.973],
      [-36.221, -19.973],
      [-36.221, -16.415],
      [-45.097, -16.415],
      [-45.097, -12.067],
      [-32.319, -12.067],
      [-32.319, -6.523],
      [-28.251, -6.523],
      [-28.251, 4.991],
      [-49.026, 4.991],
    ],
    0.022,
    tarmac
  )
  pave(
    k,
    [
      [-45.186, 8.041],
      [-28.221, 8.041],
      [-28.221, 13.446],
      [-37.673, 13.446],
      [-37.673, 14.889],
      [-43.094, 14.889],
      [-44.97, 13.64],
    ],
    0.022,
    tarmac
  )
  for (let i = 0; i <= 5; i++) {
    const x = -43.51 + i * 3.043
    stripe(
      k,
      [
        [x, -6.126],
        [x, -0.292],
      ],
      [0, 5.834],
      0,
      { wide: 0.084, y: 0.032 }
    )
  }
  for (let i = 2; i < 5; i++) accessMark(k, -43.51 + (i + 0.5) * 3.043)
  for (let i = 0; i <= 3; i++) {
    const x = -43.53 + i * 3.039
    stripe(
      k,
      [
        [x, 9.871],
        [x, 14.025],
      ],
      [0, 4.154],
      0,
      { wide: 0.079, y: 0.034 }
    )
  }
}

function marker(k: Kit) {
  const [x, z, a] = board
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, a, () => {
      for (const u of [-1.17, 1.17]) k.box(u, 0.898, 0, 0.062, 2.033, 0.067, zinc)
      k.box(0, 1.552, 0, 2.368, 0.746, 0.07, 'enamel:#f7f8f4')
      k.tri([-1.061, 1.411, 0.04], [-0.653, 1.411, 0.04], [-0.872, 1.769, 0.04], 'enamel:#b42d36')
      k.tri([-0.987, 1.416, 0.043], [-0.853, 1.412, 0.043], [-0.875, 1.61, 0.043], zinc)
      k.sign(-0.058, 1.593, 0.047, 1.114, 0.546, 'astex', 'transparent', '#4b4353', 0, {
        weight: 500,
        font: 'Arial,sans-serif',
        height: 0.924,
      })
      k.sign(0.927, 1.294, 0.046, 0.214, 0.111, '436', 'transparent', '#4b4353')
    })
  )
  for (const [x, z] of lights)
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 2.62, z, 0.042, 0.073, 5.463, post, 6)
      k.cyl(x, 5.374, z, 0.275, 0.093, 0.253, 'light:#ebe2cd', 8)
      k.cyl(x, 5.54, z, 0.041, 0.354, 0.125, steel, 8)
    })
  const [u, v] = vergeLamp
  rigid(k, k.ground(u, v), () => {
    k.cyl(u, 3.834, v, 0.058, 0.091, 7.889, post, 8)
    k.box(u - 0.242, 7.804, v, 0.612, 0.136, 0.266, steel)
    k.box(u - 0.326, 7.735, v, 0.386, 0.031, 0.188, 'light:#f0e6cc')
  })
}

export default {
  *paint(k) {
    layRoad(k, shoulder)
    yield* layPavement(k, {
      kerb,
      back,
      yaw: office436[3],
      finish: 'tar',
      drops: [kerb[0], kerb[kerb.length - 1]],
    })
    noWaiting(k, kerb)
    k.at(...office436, () => {
      entrance(k)
      cars(k)
      marker(k)
    })
    yield
    k.at(...office436, () => coveredRacks(k))
    yield* paintYard(k, yard)
  },
} satisfies Place
