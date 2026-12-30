import type { Kit } from '../kit'
import { sheet } from './botolphMasonry'
import { panel } from '../wallPanel'

const oak = 'weatheredOak:#ab7544'
const steel = 'metal:#aea99e'
const dark = '#2f302f'
const ivory = '#f7eddb'

// On both sides of Bene’t Street the party walls converge behind the windows.
// The front and back widths are measured from the left edge of each facade.
export function taperedRoom(
  k: Kit,
  front: [number, number, number],
  rear: [number, number, number],
  y: number,
  h: number,
  wall: string,
  floor: string
) {
  const [a, b, z] = front,
    [l, r, d] = rear
  sheet(k, [a, y, z], [b, y, z], [r, y, d], [l, y, d], floor)
  sheet(k, [a, h, z], [l, h, d], [r, h, d], [b, h, z], wall)
  sheet(k, [a, y, z], [l, y, d], [l, h, d], [a, h, z], wall)
  sheet(k, [r, y, d], [b, y, z], [b, h, z], [r, h, d], wall)
  sheet(k, [l, y, d], [r, y, d], [r, h, d], [l, h, d], wall)
  for (const v of [0.29, 0.72]) {
    const x = l + (r - l) * v
    k.box(x, h - 0.027, (d + z) / 2, 0.113, 0.054, (z - d) * 0.771, dark)
    k.box(x, h - 0.061, (d + z) / 2, 0.095, 0.017, (z - d) * 0.757, '!#ffedc0')
  }
}

// Two ranks of tubs, raised name cards and stacks of nested waffle cones.
// The long Peas Hill vitrine and the narrower freestanding case at Jack's
// use the same chilled pans. Local zero is the floor below the centre.
export function gelatoCase(k: Kit, w: number, paint: string) {
  const n = Math.floor(w / 0.274)
  const flavours = ['#e0bea4', '#9cab64', '#cb7961', '#f8e4ba', '#663b2c', '#dfad42', '#de97a0']
  k.box(0, 0.354, 0, w, 0.708, 0.876, paint)
  k.box(0, 0.708, 0, w + 0.036, 0.071, 0.91, steel)
  for (const s of [-1, 1]) {
    k.box(s * (w / 2 - 0.02), 1.006, 0, 0.045, 0.57, 0.861, steel)
    k.box(0, 1.283, 0.385 * s, w, 0.048, 0.047, steel)
  }
  panel(k, 0, 0.993, 0.428, w, 0.538, 'plateGlass:#b5c7c5')
  k.box(0, 1.285, 0, w - 0.046, 0.017, 0.726, 'plateGlass:#b5c7c5')
  k.box(0, 1.248, 0.389, w - 0.052, 0.028, 0.031, '!#ffeed0')
  const pitch = (w - 0.12) / n
  for (let i = 0; i < n; i++) {
    const x = pitch * (i + 0.5 - n / 2)
    for (const row of [0, 1]) {
      const y = 0.796 + 0.104 * row,
        z = 0.17 - 0.366 * row
      k.box(x, y - row * 0.051, z, pitch - 0.012, 0.113 + row * 0.104, 0.335, steel)
      k.box(x, y + 0.063, z, pitch - 0.043, 0.054, 0.305, flavours[(i + row * 3) % 7])
      k.box(x, y + 0.074, z + 0.157, 0.137, 0.076, 0.015, ivory, -0.229)
    }
  }
  for (let j = -1; j <= 1; j++) {
    const x = -0.257 * w + 0.118 * j
    k.cyl(x, 1.406, -0.056, 0.049, 0.008, 0.211, '#cf9457', 8)
    for (let i = 0; i < 4 + j; i++)
      k.cyl(x, 1.521 + i * 0.024, -0.056, 0.053, 0.048, 0.024, i % 2 ? '#cf9457' : '#e3b47c', 8)
  }
}

export function jacks(k: Kit) {
  taperedRoom(k, [0.154, 3.117, -0.593], [0.613, 2.485, -4.196], 0.123, 2.96, '#c5c2ad', '#886a51')
  k.at(1.67, 0.123, -1.863, 0, () => gelatoCase(k, 2.251, '#446c70'))
  k.box(1.546, 0.581, -3.845, 1.813, 0.915, 0.661, oak)
  k.box(1.546, 1.067, -3.845, 1.813, 0.057, 0.679, ivory)
  for (let j = 0; j < 2; j++) {
    const x = 1.101 + 0.884 * j
    k.box(x, 1.949, -4.163, 0.81, 1.173, 0.052, dark)
    for (let i = 0; i < 8; i++) {
      const y = 2.27 - i * 0.106
      panel(k, x - 0.077, y, -4.133, i % 3 ? 0.484 : 0.411, 0.027, ivory)
      panel(k, x + 0.287, y, -4.133, 0.079, 0.03, '#dfb37c')
    }
    k.sign(x, 2.416, -4.129, 0.639, 0.105, j ? 'SORBET' : 'GELATO', 'transparent', '#d8af75', 0, {
      border: false,
    })
    k.cyl(x, 2.613, -1.229, 0.008, 0.008, 0.691, dark, 6)
    k.cyl(x, 2.217, -1.229, 0.056, 0.145, 0.139, 'metal:#b99365', 9)
    k.ball(x, 2.131, -1.229, 0.054, 0.061, 0.054, '!#ffdfa9')
  }
}
