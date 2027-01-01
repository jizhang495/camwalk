import { rigid, type Kit } from '../../kit'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { along, gardenWall, hedge, pave, shrub } from '../placeParts'
import { picnic } from '../scienceParkParts'
import {
  benches,
  cars,
  hedgeLine,
  hotel,
  hotelYaw,
  ramp,
  ropes,
  sign,
  street,
  streetYaw,
} from './plans/girtonInn'

const silver = 'metal:#a1a6a8'
const stripe = '#ebe8d6'
const asphalt = 'asphalt:#948a84'
const flags = 'flags:#d4b889'

// Both photographs show a transfer strip beside an empty marked bay.
// Keep the symbol painted on the same draped surface as the hatching.
function bay(k: Kit, x: number, z: number) {
  const stroke = (a: number, b: number, c: number, d: number) => {
    const scale = 0.046 / Math.hypot(c - a, d - b),
      u = (d - b) * scale,
      v = (a - c) * scale
    pave(
      k,
      [
        hotel(x + a + u, z + b + v),
        hotel(x + c + u, z + d + v),
        hotel(x + c - u, z + d - v),
        hotel(x + a - u, z + b - v),
      ],
      0.016,
      stripe
    )
  }
  stroke(-0.207, -0.483, -0.033, -0.483)
  stroke(-0.121, -0.374, -0.059, 0.066)
  stroke(-0.082, -0.216, 0.248, -0.216)
  stroke(-0.081, 0.046, 0.276, 0.046)
  stroke(0.255, 0.029, 0.405, 0.337)
  stroke(0.38, 0.331, 0.548, 0.305)
  const wheel = (t: number) => [-0.109 + 0.318 * Math.cos(t), 0.147 + 0.318 * Math.sin(t)] as const
  for (let j = 0; j < 10; j++) stroke(...wheel(4.198 - 0.372 * j), ...wheel(3.826 - 0.372 * j))
}

function drive(k: Kit) {
  const f = hotel
  // The car park straddles the existing asphalt service lane. Stop
  // short of the parallel drive to the east. Leave the through lane clear.
  pave(
    k,
    [
      f(-4.676, -11.34),
      f(-0.036, -11.34),
      f(0, 0),
      f(40.631, 0),
      f(40.631, -1.81),
      f(44, -1.81),
      f(58.038, 0.044),
      f(58.51, -2.874),
      f(65.263, -1.887),
      f(64.91, 1.257),
      f(66.206, 5.086),
      f(69.5, 7.256),
      f(69.2, 11.954),
      f(63.626, 12.178),
      f(56.083, 11.154),
      f(49.95, 11.555),
      f(41.037, 13.896),
      f(26.64, 14.735),
      f(26.64, 10.899),
      f(16.412, 10.899),
      f(16.412, 14.735),
      f(-4.676, 14.735),
    ],
    -0.013,
    asphalt
  )
  pave(k, [f(54.283, -0.524), f(57.974, 0.016), f(57.748, 1.517), f(54.057, 0.976)], 0.009, flags)
  const line = (x: number, z: number, w: number, d: number) =>
    pave(k, [f(x, z), f(x + w, z), f(x + w, z + d), f(x, z + d)], 0.014, stripe)
  for (let i = 0; i <= 14; i++) line(2.51 + i * 2.58, 0.338, 0.061, 4.21)
  line(2.51, 0.34, 36.19, 0.064)
  for (const x of [40.09, 45.687, 47.02, 48.535, 51.017]) line(x, 0.32, 0.076, 4.238)
  for (const [x, z0] of [
    [45.756, 0.358],
    [60.867, 0.815],
  ]) {
    line(x, z0 + 4.173, 1.297, 0.078)
    line(x + 1.254, z0, 0.062, 4.21)
    if (x > 60) line(x, z0, 0.062, 4.21)
    for (let i = 0; i < 6; i++) {
      const z = z0 + 0.041 + i * 0.603
      pave(k, [f(x, z), f(x + 0.088, z), f(x + 1.307, z + 0.935), f(x + 1.307, z + 0.997)], 0.014, stripe)
    }
  }
  bay(k, 44.471, 3.13)
  bay(k, 59.537, 3.688)
  line(58.294, 0.806, 0.079, 4.22)
  pave(
    k,
    [
      f(40.595, -1.79),
      f(44.474, -1.79),
      f(44.474, -0.294),
      f(43.283, -0.294),
      f(43.283, 3.523),
      f(41.358, 3.523),
      f(41.358, -0.294),
      f(40.595, -0.294),
    ],
    0.008,
    flags
  )
  for (const x of ramp) {
    const rail = [f(x, -1.761), f(x, 3.436)]
    gardenWall(k, rail, 0.241, 'brick:#624c42', 'stone:#716a63', 0.159)
    along(k, rail, 1.36, (w, _, last) => {
      for (const y of [0.711, 1.126]) k.rod(-w / 2, y, 0, w / 2, y, 0, 0.027, silver, 6)
      k.cyl(-w / 2, 0.693, 0, 0.027, 0.027, 0.918, silver, 6)
      if (last) k.cyl(w / 2, 0.693, 0, 0.027, 0.027, 0.918, silver, 6)
    })
  }
  for (const car of cars) parkedCar(k, car)
  for (const [x, z] of [
    [-2.929, -11.615],
    [-1.583, -11.93],
    [-0.12, -12.11],
  ])
    shrub(k, ...f(x, z), 1.639, '#475f36')
}

function signs(k: Kit) {
  const [x, z] = sign
  const purple = '#49234f'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, hotelYaw + Math.PI / 2, () => {
      k.box(0, 1.243, 0, 1.814, 0.849, 0.058, purple)
      for (const side of [-1, 1]) k.box(side * 0.919, 0.746, 0, 0.057, 1.836, 0.065, silver)
      k.sign(0.12, 1.441, 0.034, 1.344, 0.194, 'Reception', purple, '#f4f4e8', 0, { border: false })
      k.sign(0.12, 1.104, 0.034, 1.344, 0.194, 'Parking   P', purple, '#f4f4e8', 0, { border: false })
      k.box(-0.687, 1.29, 0.033, 0.044, 0.422, 0.021, stripe)
      for (const s of [-1, 1])
        k.box(-0.687 + 0.062 * s, 1.457, 0.033, 0.046, 0.227, 0.021, stripe, 0, 0, s * 0.655)
    })
  )
  gardenWall(
    k,
    [hotel(50.464, 11.67), hotel(56.082, 11.207), hotel(63.497, 12.202)],
    0.089,
    'stone:#a8a692',
    'stone:#c7c3ac',
    0.139
  )
  hedge(k, hedgeLine, 2.114, 0.721, '#395629')
  for (const [u, v] of [
    [52.994, 12.615],
    [51.784, 13.772],
    [56.466, 13.822],
  ])
    shrub(k, ...hotel(u, v), 0.839, '#455c36')
}

function terrace(k: Kit) {
  const f = street
  pave(
    k,
    [f(-3.719, -0.28), f(16.278, -0.28), f(16.278, 5.144), f(-2.236, 5.144), f(-3.719, 3.918)],
    -0.009,
    'flags:#aba085'
  )
  pave(k, [f(-2.34, 5.131), f(16.278, 5.131), f(16.278, 6.612), f(-2.34, 7.915)], -0.009, asphalt)
  for (const p of benches) picnic(k, ...p, streetYaw + Math.PI / 2)
  for (const line of ropes)
    along(k, line, 1.73, (w, _, last) => {
      const post = (x: number) => k.box(x, 0.338, 0, 0.119, 1.016, 0.119, '#755139')
      post(-w / 2)
      if (last) post(w / 2)
      for (const s of [-1, 1]) k.rod(0, 0.572, 0, (s * w) / 2, 0.712, 0, 0.02, '#c0af87', 5)
    })
}
export default {
  *paint(k) {
    drive(k)
    yield
    signs(k)
    terrace(k)
  },
} satisfies Place
