import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { length } from '../streetPlan'
import { panel } from '../wallPanel'
import { pendant as shadeLamp } from './hillsShopRooms'
import { deck, flat, onSite, soffit } from './hillsVillas'
import { cup } from './shopProps'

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
  k.at(x, 0, z, 0, () => shadeLamp(k, ceiling, shade))
}

export function bottleRack(k: Kit, w: number, rows: number, timber: string) {
  const glass = ['#343b25', '#50312c', '#58462c', '#26352b']
  const n = Math.round(w / 0.39)
  const pitch = (w - 0.08) / n
  k.box(0, 0.36, 0, w, 0.72, 0.31, timber)
  const h = rows * 0.39
  panel(k, 0, 0.72 + h / 2, -0.105, w, h, '#382622')
  for (const side of [-1, 1]) k.box((side * (w - 0.036)) / 2, 0.72 + h / 2, 0, 0.036, h, 0.31, timber)
  for (let j = 0; j < rows; j++) {
    const y = 0.76 + j * 0.39
    // The case hides the ends of each shelf against its uprights.
    const end = w / 2 - 0.036
    flat(k, -end, end, y - 0.04, y, 0.155, timber)
    soffit(k, -end, end, 0.155, -0.105, y, timber)
    if (j) soffit(k, -end, end, -0.105, 0.155, y - 0.04, timber)
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5 - n / 2) * pitch
      const colour = glass[(i + 2 * j) % 4]
      const size = 0.19 + ((2 * i + j) % 3) * 0.021
      // Rotate the broad face of each prism towards its paper label.
      k.at(x, y, 0.04, -Math.PI / 6, () => {
        cup(k, 0, size / 2, 0, 0.058, 0.062, size, colour, 3)
        cup(k, 0, size + 0.046, 0, 0.022, 0.026, 0.092, colour, 3)
      })
      panel(k, x, y + 0.097, 0.073, 0.077, 0.089, (i + j) % 3 ? '#f1e2bd' : '#c28961')
    }
  }
  k.box(0, h + 0.74, 0, w, 0.04, 0.32, timber)
  soffit(k, 0.04 - w / 2, w / 2 - 0.04, 0.128, 0.152, h + 0.715, 'light:#ffe1a8')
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
