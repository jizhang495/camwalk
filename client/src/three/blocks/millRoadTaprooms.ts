import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { onEdge } from '../regional/gwydirParts'
import { counter } from './displayJoinery'

const brass = 'metal:#c6a362'
const bronze = '#4a332a'
const bottles = ['#604030', '#405949', '#855433', '#425961', '#934a34']

// The corner pubs have windows on two streets. Follow each splay with a single
// continuous floor and ceiling. Only line the blind walls at the back of the room.
export function taproom(k: Kit, plan: Vec2[], rear: Vec2[], height: number, wall: string, floor: string) {
  k.convexGround(plan, 0, floor)
  k.convexGround([...plan].reverse(), height, '#e0cfaf')
  for (let i = 1; i < rear.length; i++) {
    onEdge(k, rear[i - 1], rear[i], (w) => {
      k.box(w / 2, height / 2, -0.031, w, height, 0.06, wall)
      k.box(w / 2, 0.54, -0.079, w, 1.08, 0.037, bronze)
      k.box(w / 2, 1.1, -0.09, w, 0.058, 0.086, '#915834')
    })
  }
}

export function pendant(k: Kit, x: number, z: number, ceiling: number, shade: string, drop = 0.86) {
  k.cyl(x, ceiling - drop / 2, z, 0.013, 0.013, drop, bronze, 6)
  k.cyl(x, ceiling - drop, z, 0.086, 0.27, 0.23, shade, 10)
  k.cyl(x, ceiling - drop - 0.113, z, 0.23, 0.21, 0.029, 'light:#ffdb96', 10)
  k.cyl(x, ceiling - drop - 0.142, z, 0.058, 0.045, 0.054, 'light:#ffe5b6', 8)
}

// Customer side towards +Z. Back bar 1.45 m behind the polished bar top.
export function pumps(k: Kit, w: number, tint: string, n: number) {
  k.at(0, 0.12, 0, 0, () => counter(k, w, tint, '#936342'))
  k.box(0, 0.08, 0, w - 0.14, 0.16, 0.48, bronze)
  k.box(0, 0.26, 0.43, w - 0.22, 0.043, 0.042, brass)
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.19), 0.26, 0.36, 0.042, 0.042, 0.19, brass)
  for (let i = 0; i < n; i++) {
    const x = -0.14 * w + (i - (n - 1) / 2) * 0.235
    k.cyl(x, 1.128, 0.14, 0.069, 0.082, 0.136, brass, 8)
    k.rod(x, 1.16, 0.14, x, 1.46, 0.077, 0.023, brass, 6)
    k.cyl(x, 1.475, 0.072, 0.037, 0.026, 0.19, i % 2 ? bronze : '#25282a', 8, -0.2)
    k.cyl(x, 1.319, 0.162, 0.087, 0.087, 0.082, bottles[i % 5], 10, Math.PI / 2)
    k.cyl(x, 1.319, 0.207, 0.057, 0.061, 0.013, '#f4d797', 10, Math.PI / 2)
  }
  k.box(0, 1.19, -1.39, w, 2.38, 0.13, tint)
  k.box(0, 1.64, -1.301, w - 0.21, 1.28, 0.043, 'glass:#70655b')
  k.box(0, 2.351, -1.27, w + 0.11, 0.11, 0.41, bronze)
  k.box(0, 2.28, -1.12, w - 0.1, 0.031, 0.056, 'light:#ffe1a5')
  for (let i = -1; i <= 1; i++) k.box(i * (w / 2 - 0.046), 1.14, -1.218, 0.092, 2.28, 0.21, bronze)
  for (let row = 0; row < 3; row++) {
    const y = 1.021 + row * 0.419
    k.box(0, y, -1.195, w, 0.045, 0.204, '#8c583c')
    for (let i = 0; i < 12; i++) {
      const x = ((i - 5.5) * (w - 0.28)) / 12
      const h = 0.194 + ((row + i) % 3) * 0.027
      const colour = bottles[(i + row * 3) % bottles.length]
      k.cyl(x, y + 0.022 + h / 2, -1.177, 0.051, 0.058, h, colour, 6)
      k.cyl(x, y + h + 0.072, -1.177, 0.021, 0.027, 0.1, colour, 6)
      k.box(x, y + 0.133, -1.13, 0.075, 0.083, 0.017, (i + row) % 2 ? '#f0daac' : '#b98157')
    }
  }
}
