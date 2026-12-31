import { counter } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { cornerRoom } from './hillsDisplay'
import { panel, quad } from './millPanels'
import { disc } from './shopProps'

// The glazing follows the rebuilt corner (Geograph 6911142). The blue
// sill lights and hi-fi stacks borrow from the old branch (4147363).
const black = '#24262a',
  chrome = 'metal:#b6bdc3',
  blue = 'light:#67cbf4'

function speaker(k: Kit, x: number, z: number, wood: string) {
  k.box(x, 0.54, z, 0.31, 1.08, 0.36, wood)
  panel(k, x, 0.54, z + 0.183, 0.274, 1.035, '#1c1c1d')
  for (const y of [0.28, 0.6, 0.9]) {
    const r = y > 0.8 ? 0.052 : 0.112
    // The chrome surround rises from the baffle, then the cone
    // slopes back towards the centre. Both share the same lip.
    const point = (i: number, radius: number, depth: number): [number, number, number] => {
      const a = (i * Math.PI) / 6
      return [x + radius * Math.cos(a), y + radius * Math.sin(a), z + depth]
    }
    let edge = point(0, r, 0.184),
      lip = point(0, r * 0.86, 0.205)
    for (let i = 1; i <= 12; i++) {
      const next = point(i, r, 0.184),
        inner = point(i, r * 0.86, 0.205)
      quad(k, edge, next, inner, lip, chrome)
      k.tri([x, y, z + 0.186], lip, inner, '#393a3e')
      edge = next
      lip = inner
    }
    disc(k, x, y, z + 0.198, r * 0.43, '#151719', 8)
  }
}

// A landscape on a demonstration screen, with a slim soundbar below.
function television(k: Kit, width: number) {
  const h = (width * 9) / 16
  k.box(0, h / 2, 0, width + 0.04, h + 0.04, 0.066, '#16191e')
  panel(k, 0, h / 2, 0.036, width, h, 'light:#dc886b')
  disc(k, width * 0.21, h * 0.6, 0.043, h * 0.15, 'light:#ffda8c', 16)
  for (const [i, tint] of ['#725070', '#374268', '#1a3347'].entries()) {
    const peak = width * (i % 2 ? 0.29 : -0.23),
      z = 0.052 + 0.006 * i
    k.tri([-width / 2, h * 0.18, z], [width / 2, h * 0.18, z], [peak, h * (0.85 - 0.21 * i), z], tint)
  }
  panel(k, 0, h * 0.095, 0.075, width, h * 0.19, 'light:#417796')
  k.box(0, -0.116, 0.034, width * 0.74, 0.082, 0.11, black)
}

function stack(k: Kit) {
  for (let i = 0; i < 4; i++) {
    const y = 0.085 + i * 0.178
    k.box(0, y, 0, 0.52, 0.17, 0.4, i === 1 ? chrome : black)
    k.box(0, y, 0.204, 0.227, 0.063, 0.01, '#182424')
    panel(k, 0, y, 0.212, 0.133, 0.012, blue)
    k.cyl(0.195, y, 0.21, 0.048, 0.048, 0.044, chrome, 8, Math.PI / 2)
  }
}

// One island per bay. Leave a view past the ends towards the listening wall.
export function hiFiWindow(k: Kit, hills: boolean) {
  const bays = hills ? [1.62, 4.61, 7.26, 9.31] : [2.11, 3.82, 6.09]
  for (const [i, x] of bays.entries()) {
    const w = hills && i < 2 ? 2.27 : 1.51
    k.at(x, 0, -0.73, 0, () => {
      k.box(0, 0.24, 0, w, 0.32, 0.88, '#434349')
      k.box(0, 0.42, 0, w + 0.03, 0.04, 0.9, '#e1ddd2')
      k.box(0, 0.373, 0.449, w, 0.021, 0.02, blue)
      if (i % 2 === 0) {
        k.box(0, 0.61, -0.21, 0.083, 0.34, 0.078, black)
        k.at(0, 0.74, -0.16, 0, () => television(k, w * 0.88))
      } else {
        k.at(0, 0.44, 0, 0, () => {
          stack(k)
          for (const s of [-1, 1]) speaker(k, s * (w / 2 - 0.22), 0, i === 1 ? '#925736' : black)
        })
      }
      for (const u of [-0.32, 0, 0.32]) {
        k.box(u * w, 0.521, 0.348, 0.205, 0.166, 0.02, '#fcf7e8', -0.17)
        panel(k, u * w, 0.563, 0.364, 0.177, 0.036, '#b42e2d')
        panel(k, u * w, 0.507, 0.373, 0.103, 0.017, black)
      }
    })
  }
  const mid = hills ? 5.3 : 4.2
  k.box(mid, 3.51, 0.098, 4.81, 0.655, 0.078, '#ebe9df')
  k.box(mid, 3.823, 0.145, 4.81, 0.024, 0.064, 'light:#fff1dc')
  k.sign(mid - 1.08, 3.51, 0.144, 1.98, 0.5, 'richer', 'transparent', black, 0, { border: false, height: 0.88 })
  k.sign(mid + 1.17, 3.51, 0.144, 2.42, 0.5, 'sounds', 'transparent', '#ef473d', 0, {
    border: false,
    height: 0.88,
  })
}

export function hiFiRoom(k: Kit) {
  cornerRoom(
    k,
    [
      [0.07, -0.03],
      [10.35, -0.03],
      [11.5, -1.16],
      [11.6, -7.5],
      [0.07, -7.5],
    ],
    3,
    3,
    '#897c71',
    '#686260'
  )
  for (const x of [1.5, 4.4, 7.3, 10.2]) {
    k.box(x, 2.96, -4.13, 0.095, 0.08, 5.94, black)
    for (const z of [-1.55, -3.91, -6.45]) k.cyl(x, 2.88, z, 0.05, 0.085, 0.1, 'light:#ffe0a8', 8)
  }
  k.at(7.76, 0, -5.7, 0, () => counter(k, 3.4, '#992427', '#ccb295'))
  k.sign(7.76, 1.84, -7.46, 3.7, 0.57, 'Richer Sounds', '#a52826', '#fff9e9', 0, { border: false })
  k.at(3.25, 0.92, -7.28, 0, () => television(k, 2.55))
  for (const x of [1.42, 5.08, 9.98]) speaker(k, x, -6.83, '#8a5634')
  k.box(3.25, 0.31, -6.85, 2.72, 0.62, 0.66, '#342f2d')
  // Low listening sofa set across the room, well clear of the splay.
  k.box(3.25, 0.26, -3.7, 2.56, 0.52, 0.83, '#5a3931')
  k.box(3.25, 0.7, -3.36, 2.56, 0.58, 0.17, '#744234', 0.12)
}
