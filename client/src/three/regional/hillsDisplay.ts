import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length } from '../streetPlan'
import { panel } from '../wallPanel'
import { deck, flat, onSite } from './hillsVillas'

// The first edges run along the windows and their returns, with the floor
// to the right. Line the remaining edges inwards, including the party wall.
export function cornerRoom(
  k: Kit,
  ring: Vec2[],
  glazedEdges: number,
  height: number,
  wall: string,
  floor: string
) {
  deck(k, ring, 0, floor)
  deck(k, ring, height, '#e8e2d7', true)
  for (let i = glazedEdges; i < ring.length; i++) {
    const a = ring[i],
      b = ring[(i + 1) % ring.length]
    onSite(k, b, a, () => {
      const w = length(a, b)
      flat(k, 0, w, 0, height, 0, wall)
      flat(k, 0, w, 0, 0.12, 0.01, '#51463c')
    })
  }
}

export function pendant(k: Kit, x: number, z: number, ceiling: number, shade: string) {
  const drop = ceiling - 2.25
  k.box(x, ceiling - drop / 2, z, 0.016, drop, 0.016, '#322b26')
  k.cyl(x, 2.16, z, 0.059, 0.188, 0.18, shade, 10)
  k.cyl(x, 2.063, z, 0.17, 0.165, 0.018, 'light:#ffdda1', 10)
}

export function bottleRack(k: Kit, w: number, rows: number, timber: string) {
  const glass = ['#343b25', '#50312c', '#58462c', '#26352b']
  const n = Math.floor(w / 0.21)
  const pitch = (w - 0.08) / n
  k.box(0, 0.36, 0, w, 0.72, 0.31, timber)
  const h = rows * 0.39
  k.box(0, 0.72 + h / 2, -0.13, w, h, 0.05, '#382622')
  for (const side of [-1, 1]) k.box((side * (w - 0.036)) / 2, 0.72 + h / 2, 0, 0.036, h, 0.31, timber)
  for (let j = 0; j < rows; j++) {
    const y = 0.76 + j * 0.39
    k.box(0, y - 0.02, 0, w - 0.072, 0.04, 0.31, timber)
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5 - n / 2) * pitch
      const colour = glass[(i + 2 * j) % 4]
      const size = 0.19 + ((2 * i + j) % 3) * 0.021
      k.cyl(x, y + size / 2, 0.04, 0.05, 0.055, size, colour, 6)
      k.cyl(x, y + size + 0.046, 0.04, 0.022, 0.026, 0.092, colour, 6)
      panel(k, x, y + 0.097, 0.096, 0.077, 0.089, (i + j) % 3 ? '#f1e2bd' : '#c28961')
    }
  }
  k.box(0, h + 0.74, 0, w, 0.04, 0.32, timber)
  k.box(0, h + 0.71, 0.14, w - 0.08, 0.018, 0.023, 'light:#ffe1a8')
}

export function booth(k: Kit, width: number, fabric: string) {
  k.box(0, 0.19, 0, width, 0.38, 0.55, '#53372a')
  k.box(0, 0.43, 0, width, 0.1, 0.6, fabric)
  k.box(0, 0.72, -0.25, width, 0.48, 0.12, fabric, -0.1)
  for (const side of [-1, 1]) {
    k.box(side * width * 0.32, 0.37, 0.72, 0.065, 0.74, 0.34, '#312d27')
  }
  k.box(0, 0.77, 0.72, width - 0.08, 0.06, 0.68, '#ac754a')
}
