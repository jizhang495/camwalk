import type { Kit } from '../kit'
import type { P3 } from './placeParts'
import { stand } from './parkerFurniture'
import { dome, poles, spinner } from './places/plans/lammasPlay'

// The arms, rubber collars and suspended discs are visible in the
// BookPlay photo of 30 July 2023. Green paint wears away at the centre.
// https://cdn.bookplay.co.uk/venues/lammas-land-playground-cambridge/3-1f2vx1s.jpg
const green = 'metal:#51624a'
const black = 'matte:#302f30'
const zinc = 'metal:#909495'
const red = '#964333'

export function spinnerSeats(k: Kit) {
  stand(k, ...spinner, () => {
    k.cyl(0, 0.811, 0, 0.087, 0.091, 1.73, 'metal:#777c76', 10)
    k.cyl(0, 1.98, 0, 0.088, 0.087, 0.638, green, 10)
    k.cyl(0, 2.526, 0, 0.124, 0.124, 0.532, black, 10)
    k.cyl(0, 2.321, 0, 0.182, 0.163, 0.154, black, 12)
    k.cyl(0, 2.34, 0, 0.185, 0.185, 0.042, red, 12)
    for (const side of [-1, 1]) {
      const x = 1.502 * side
      const arm = (n: number): P3 => [x * n, 2.666 - 0.245 * n * n, 0]
      for (let i = 0; i < 4; i++) k.rod(...arm(i / 4), ...arm((i + 1) / 4), 0.043, green, 8)
      k.rod(0.083 * side, 2.34, 0, 0.435 * side, 2.379, 0, 0.031, green, 7)
      k.rod(0.435 * side, 2.379, 0, 0.944 * side, 2.566, 0, 0.031, green, 7)
      k.cyl(0.638 * side, 2.524, 0, 0.061, 0.061, 0.143, green, 7)
      k.box(x, 2.402, 0, 0.17, 0.098, 0.086, black)
      k.cyl(x, 2.314, 0, 0.034, 0.034, 0.126, zinc, 7)
      k.rod(x, 2.267, 0, x, 0.683, 0, 0.014, red, 6)
      k.cyl(x, 1.443, 0, 0.025, 0.026, 0.86, black, 6)
      k.cyl(x, 0.713, 0, 0.048, 0.156, 0.085, black, 10)
      k.cyl(x, 0.646, 0, 0.156, 0.098, 0.066, black, 10)
    }
  })
}

// The eastern timber frame has two bays with green crossbars. The
// western one has a single bent steel frame, in turquoise.
export function swingSeats(k: Kit, frame: (typeof poles)[number]) {
  const { at, yaw, span, spread, pairs, high } = frame
  const steel = pairs === 1
  const paint = steel ? 'metal:#429c85' : 'metal:#354d35'
  stand(k, at, yaw, () => {
    const end = span / 2
    k.rod(-end, high, 0, end, high, 0, steel ? 0.042 : 0.067, paint, 8)
    for (let i = 0; i <= pairs; i++) {
      const u = span * (i / pairs - 0.5)
      for (const t of [-1, 1]) {
        const tip = steel ? 0.083 : 0
        k.rod(
          u,
          -0.054,
          t * spread,
          u,
          high,
          t * tip,
          steel ? 0.038 : 0.073,
          steel ? paint : 'matte:#908171',
          8
        )
        if (steel) k.rod(u, high, t * tip, u, high, 0, 0.042, paint, 8)
      }
      if (!steel) k.cyl(u, high, 0, 0.081, 0.084, 0.204, zinc, 7)
    }
    for (let j = 0; j < 2 * pairs; j++) {
      const x = span * ((j + 0.5) / (2 * pairs) - 0.5)
      for (const side of [-1, 1]) {
        const hook = x + side * 0.249
        k.cyl(hook, high, 0, 0.078, 0.078, 0.051, black, 7, 0, 0, Math.PI / 2)
        k.rod(hook, high - 0.029, 0, x + side * 0.188, 0.52, 0, 0.009, 'metal:#686a62', 4)
        k.box(x + 0.104 * side, 0.503, 0, 0.215, 0.041, 0.191, black, 0, 0, 0.118 * side)
      }
    }
  })
}

// The arched cage, unlike the swings, carries a rope bridge and a
// net only on some faces. Leave the upper spans against the sky open.
export function climbingNet(k: Kit) {
  stand(k, ...dome, () => {
    const bow = (leg: number, t: number): P3 => {
      const a = (leg * Math.PI) / 3,
        b = (t * Math.PI) / 2,
        r = 3.24 * Math.sin(b)
      return [r * Math.cos(a), 3.59 * Math.cos(b) + 0.024, r * Math.sin(a)]
    }
    const cord = 'matte:#aea696'
    for (let i = 0; i < 6; i++) {
      for (let j = 0; j < 7; j++) k.rod(...bow(i, j / 7), ...bow(i, (j + 1) / 7), 0.054, zinc, 7)
      if (i === 3 || i === 5) continue
      const net = (along: number, level: number): P3 => {
        const t = 0.429 + 0.429 * level,
          p = bow(i, t),
          q = bow(i + 1, t)
        return [
          p[0] + along * (q[0] - p[0]),
          p[1] - 0.24 * Math.sin(along * Math.PI),
          p[2] + along * (q[2] - p[2]),
        ]
      }
      for (let n = 0; n <= 3; n++) {
        const u = n / 3
        k.rod(...net(0, u), ...net(0.5, u), 0.014, cord, 4)
        k.rod(...net(0.5, u), ...net(1, u), 0.014, cord, 4)
        const v = (n + 1) / 5
        k.rod(...net(v, 0), ...net(v, 0.5), 0.013, '#546778', 4)
        k.rod(...net(v, 0.5), ...net(v, 1), 0.013, '#546778', 4)
      }
    }
    k.cyl(0, 3.593, 0, 0.135, 0.135, 0.112, zinc, 9)
    // Horizontal ropes under the centre of the bridge.
    for (const x of [-0.344, 0, 0.344]) {
      k.rod(x, 1.134, -2.414, x, 0.764, 0, 0.034, '#736b5a', 5)
      k.rod(x, 0.764, 0, x, 1.134, 2.414, 0.034, '#736b5a', 5)
    }
    for (const sign of [-1, 1]) {
      for (const side of [-1, 1])
        k.rod(0.344 * side, 1.134, 2.414 * sign, 1.54 * side, 1.134, 2.668 * sign, 0.026, cord, 5)
      for (const z of [1.095, 2.414])
        k.rod(-0.344, 0.764 + 0.153 * z, z * sign, 0.344, 0.764 + 0.153 * z, z * sign, 0.036, cord, 5)
    }
  })
}
