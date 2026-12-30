import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { bistro, counter, lining } from './displayJoinery'
import type { BuildingDetail } from './types'

// St Michael, Trinity Street. The nave and low north aisle share a long
// west wall with the tower. The survey clips the top of the bell chamber.
// https://historicengland.org.uk/listing/the-list/list-entry/1126061
// https://www.geograph.org.uk/photo/7176687
// https://www.geograph.org.uk/photo/7857734
// https://www.michaelhousecafe.com/room-hire
const rubble = 'flint:#dfd6c6'
const limestone = 'portland:#e6d9be'
const trim = '#cdbda3'
const iron = 'metal:#353334'
const glass = 'leaded:#52636b'
const sides = [-1, 1]

// A pointed opening, with hood mould and a darker chamfer inside the arch.
function opening(
  k: Kit,
  x: number,
  base: number,
  spring: number,
  r: number,
  rise: number,
  fill: string,
  glazed = false
) {
  const steps = r > 1.5 ? 10 : 6
  if (glazed) {
    for (const s of sides) k.box(x + s * 0.91, spring / 2, 0.025, 0.107, spring, 0.05, fill)
  } else k.box(x, (base + spring) / 2, 0.025, 2 * r, spring - base, 0.05, fill)
  for (const s of sides) {
    k.box(x + s * (r + 0.066), (base + spring) / 2, 0.084, 0.17, spring - base, 0.22, limestone)
    k.box(x + s * (r - 0.017), (base + spring) / 2, 0.086, 0.067, spring - base, 0.114, trim)
    k.box(x + s * (r + 0.124), spring, 0.124, 0.288, 0.142, 0.256, trim)
    let u = x + s * r,
      v = spring
    for (let j = 1; j <= steps; j++) {
      const a = (j * Math.PI) / (steps * 3)
      const X = x + s * r * (2 * Math.cos(a) - 1)
      const Y = spring + (rise * Math.sin(a) * 2) / Math.sqrt(3)
      k.tri([x, spring, 0.05], [u, v, 0.05], [X, Y, 0.05], fill)
      const angle = Math.atan2(Y - v, X - u)
      const len = Math.hypot(Y - v, X - u)
      const dx = s * Math.sin(angle),
        dy = -s * Math.cos(angle)
      k.box(
        (X + u) / 2 + dx * 0.06,
        (Y + v) / 2 + dy * 0.06,
        0.084,
        len + 0.056,
        0.205,
        0.212,
        limestone,
        0,
        0,
        angle
      )
      k.box(
        (X + u) / 2 + dx * 0.152,
        (Y + v) / 2 + dy * 0.152,
        0.154,
        len + 0.078,
        0.078,
        0.166,
        trim,
        0,
        0,
        angle
      )
      u = X
      v = Y
    }
  }
}

function windowBay(k: Kit, x: number, sill: number, top: number, w: number, lights: number, bell = false) {
  const pitch = w / lights
  const rise = w * 0.62,
    spring = top - rise
  opening(k, x, sill, spring, w / 2, rise, bell ? '#242421' : glass)
  k.box(x, sill - 0.07, 0.11, w + 0.43, 0.16, 0.37, limestone)
  if (bell) {
    for (let y = sill + 0.1; y < spring; y += 0.158) k.box(x, y, 0.071, w, 0.117, 0.098, '#5a5044', -0.4)
  } else {
    for (let y = sill + 0.44; y < spring; y += 0.48) k.box(x, y, 0.067, w, 0.029, 0.03, iron)
  }

  // Staggered rows of ogees make the zigzag net in the west window.
  const start = spring - pitch * 0.46
  const step = (top - 0.06 - start) / lights
  for (let i = 1; i < lights; i++) {
    const u = x - w / 2 + pitch * i
    k.box(u, (sill + start) / 2, 0.118, 0.117, start - sill, 0.152, limestone)
  }
  for (let row = 0; row < lights; row++) {
    for (let i = 0; i < lights - row; i++) {
      const centre = x + (i - (lights - row - 1) / 2) * pitch
      const y = start + step * row
      for (const s of sides) {
        let u = centre + s * pitch * 0.5,
          v = y
        for (const [dx, dy] of [
          [0.45, 0.32],
          [0.16, 0.67],
          [0, 1],
        ]) {
          const X = centre + s * pitch * dx,
            Y = y + step * dy
          k.rod(u, v, 0.122, X, Y, 0.122, 0.056, trim)
          u = X
          v = Y
        }
      }
    }
  }
}

function buttress(k: Kit, x: number, tall = false) {
  const levels = tall ? [0, 1.03, 4.86, 8.07, 11.85, 14.65] : [0, 1.03, 3.35, 5.85]
  for (let i = 1; i < levels.length; i++) {
    const y = levels[i],
      base = levels[i - 1]
    const d = (tall ? 1.25 : 0.94) - i * 0.16
    const width = (tall ? 1.07 : 0.85) - i * 0.055
    k.box(x, (y + base) / 2, d / 2 - 0.055, width, y - base, d + 0.11, limestone)
    k.box(x, y + d * 0.105, d / 2, width + 0.067, 0.17, d + 0.137, trim, 0.265)
  }
}

// The tower stair occupies the right-hand return. Look through the closed
// pair towards a stone arch, the western tables and the cake counter.
function cafe(k: Kit) {
  const timber = 'wood:#8e6548'
  k.at(-0.512, 0, 0, 0, () => lining(k, 3.94, 4.93, 8.81, '#d3c5ae', 'flags:#b9a590'))
  // Small chalkboards hung beneath the gallery.
  for (const u of [-1.441, -0.332, 0.778]) {
    k.box(u, 1.951, -8.701, 0.92, 1.078, 0.069, timber)
    k.box(u, 1.951, -8.659, 0.849, 0.998, 0.026, '#344341')
    for (let i = 0; i < 6; i++)
      panel(k, u, 2.311 - i * 0.139, -8.638, i ? 0.644 - (i % 3) * 0.041 : 0.427, i ? 0.016 : 0.042, '#ebe0bc')
  }
  for (const z of [-2.491, -4.893]) {
    k.at(-1.536, 0, z, 0.12, () => bistro(k, timber, '#894f39'))
    k.box(-0.171, 3.636, z, 0.021, 2.582, 0.021, iron)
    k.ball(-0.171, 2.271, z, 0.175, 0.175, 0.175, '!#ffe7bd')
  }
  for (const s of sides) {
    const u = -0.43 + s * 1.544
    k.cyl(u, 1.196, -3.73, 0.229, 0.229, 2.392, limestone, 8)
    k.cyl(u, 2.37, -3.73, 0.319, 0.272, 0.168, trim, 8)
    k.rod(u, 2.4, -3.73, u - s * 0.33, 3.523, -3.73, 0.192, limestone)
    k.rod(u - s * 0.33, 3.523, -3.73, -0.43, 4.569, -3.73, 0.192, limestone)
  }
  k.box(-0.512, 2.838, -8.442, 3.86, 0.293, 0.544, timber)
  for (let i = 0; i < 13; i++) k.box(-2.312 + i * 0.3, 3.445, -8.212, 0.038, 0.921, 0.047, iron)
  k.box(-0.512, 3.91, -8.215, 3.86, 0.059, 0.074, timber)
  k.at(-0.52, 0, -6.977, 0, () => counter(k, 3.064, timber, '#deb47f'))
  for (const s of sides) k.box(-1.01 + s * 0.839, 1.175, -6.958, 0.028, 0.47, 0.412, iron)
  k.box(-1.01, 1.417, -6.958, 1.714, 0.031, 0.47, iron)
  k.box(-1.01, 1.176, -6.726, 1.685, 0.447, 0.011, 'plateGlass:#9aa9a6')
  for (const [i, icing] of ['#d89356', '#e4c996', '#8e4c34'].entries()) {
    const x = -1.563 + i * 0.561
    k.cyl(x, 0.972, -6.948, 0.223, 0.2, 0.064, '#e7ddc8', 10)
    k.cyl(x, 1.091, -6.948, 0.177, 0.178, 0.179, '#955734', 10)
    k.cyl(x, 1.201, -6.948, 0.185, 0.181, 0.042, icing, 10)
  }
}

// Oxfordian Kissuth, 9 February 2015. Keep the clipped shrubs
// and cobalt pots inside the projection of the entrance step.
// https://commons.wikimedia.org/wiki/File:Michaelhouse_Caf%C3%A9_-_Cambridge.jpg
function topiary(k: Kit, u: number) {
  const blue = '#243f77'
  k.box(u, 0.214, 0.341, 0.366, 0.428, 0.295, blue)
  for (const y of [0.043, 0.423]) k.box(u, y, 0.341, 0.393, 0.046, 0.333, '#2e4c89')
  k.box(u, 0.447, 0.341, 0.341, 0.018, 0.287, '#4a3525')
  k.cyl(u, 0.938, 0.312, 0.035, 0.044, 0.97, '#694431', 6)
  for (let i = 0; i < 6; i++) {
    const r = 0.184 - i * 0.022
    k.cyl(u, 0.618 + i * 0.158, 0.312, r * 0.56, r, 0.197, i % 2 ? '#486431' : '#324a29', 9, 0, 0, -0.159)
  }
}

function door(k: Kit, x: number, glazed: boolean) {
  opening(k, x, 0, 2.2, 0.963, 1.076, '#312820', glazed)
  if (glazed) k.at(x, 0.122, 0.003, 0, () => cafe(k))
  for (const s of sides) {
    const u = x + s * 0.45
    if (glazed) {
      topiary(k, x + s * 1.397)
      k.cyl(x + s * 1.069, 1.422, 0.197, 0.052, 0.052, 1.568, limestone, 8)
      k.box(u, 0.307, 0.087, 0.866, 0.536, 0.062, '#74503b')
      k.box(u, 2.166, 0.087, 0.866, 0.11, 0.062, '#74503b')
      for (const side of sides) k.box(u + side * 0.396, 1.34, 0.087, 0.074, 1.555, 0.062, '#74503b')
      k.box(u, 1.34, 0.111, 0.723, 1.555, 0.014, 'plateGlass:#b4bfbd')
      for (const y of [0.785, 1.255]) k.box(x + s * 0.16, y, 0.164, 0.031, 0.033, 0.104, 'metal:#b59a68')
    } else {
      k.box(u, 1.13, 0.087, 0.866, 2.175, 0.062, '#74503b')
      k.box(u, 1.34, 0.131, 0.723, 1.555, 0.037, 'glass:#424445')
    }
    k.box(x + s * 0.16, 1.02, 0.211, 0.034, 0.557, 0.077, 'metal:#b59a68')
  }
  k.box(x, 0.061, 0.198, 2.31, 0.122, 0.64, limestone)
  k.sign(x, 2.391, 0.132, 1.47, 0.264, 'MICHAELHOUSE', '#262627', '#f1e5d0')
}

function plinth(k: Kit, left: number, right: number) {
  const x = (left + right) / 2
  k.box(x, 0.342, 0.029, right - left, 0.684, 0.145, limestone)
  k.box(x, 0.734, 0.068, right - left, 0.122, 0.192, trim)
}

function tower(k: Kit, h: number) {
  const width = 6.08,
    depth = 6.38,
    top = 16.15
  k.box(0, (top + h) / 2, -depth / 2, width, top - h, depth, rubble)
  for (let i = 0; i < 4; i++) {
    const yaw = (i * Math.PI) / 2
    const w = i % 2 ? depth : width,
      d = i % 2 ? width : depth
    k.at((Math.sin(yaw) * d) / 2, 0, (Math.cos(yaw) * d) / 2 - depth / 2, yaw, () => {
      for (const y of [7.08, 11.46, 15.48, top]) {
        k.box(0, y - 0.103, 0.028, w + 0.11, 0.106, 0.143, '#978873')
        k.box(0, y, 0.069, w + 0.224, 0.15, 0.244, limestone)
      }
      windowBay(k, 0, 12.12, 14.79, 1.46, 2, true)
      if (i === 0 || i === 1) windowBay(k, 0, 8.46, 9.94, 0.471, 1)
      if (i === 0) {
        windowBay(k, 0, 1.74, 5.96, 2.54, 3)
        buttress(k, -width / 2 + 0.49, true)
        k.at(width / 2 - 0.235, 0, -0.231, Math.PI / 4, () => buttress(k, 0, true))
      }
    })
  }
  // Polygonal stair turret against the south-east return.
  k.cyl(width / 2 - 0.46, 7.65, -depth + 0.342, 0.926, 0.926, 15.3, limestone, 8)
  for (const y of [7.09, 11.48, 15.36]) k.cyl(width / 2 - 0.46, y, -depth + 0.342, 1.028, 1.028, 0.151, trim, 8)
}

function endWall(k: Kit, w: number, h: number, west: boolean) {
  const centre = west ? -1.04 : 1.06
  const width = 8.11
  const top = west ? 10.42 : 10.17
  k.box(centre, (h + top) / 2, -0.267, width, top - h, 0.535, rubble)
  k.box(centre, top, -0.22, width + 0.21, 0.187, 0.75, limestone)
  k.box(centre, top - 0.551, 0.045, width, 0.137, 0.185, trim)
  windowBay(k, centre, 1.89, top - 1.023, 4.688, 5)
  const aisle = (west ? -1 : 1) * (w / 2 - 2.102)
  windowBay(k, aisle, 1.65, 5.72, 1.969, 2)
  for (const x of [-1.84, 1.84]) buttress(k, aisle + x)
  if (west) {
    k.at(w / 2 - 3.04, 0, 0, 0, () => tower(k, h))
    k.box(-3.42, 1.311, 0.157, 1.698, 0.75, 0.079, iron)
    k.sign(-3.42, 1.311, 0.207, 1.593, 0.643, 'Michaelhouse Café', '#272627', '#eadfcc')
  } else {
    // The former vestry's east window is blocked.
    opening(k, -6.55, 1.66, 4.27, 1.015, 1.27, 'portland:#b2a791')
    for (const x of [-8.39, -4.782]) buttress(k, x)
  }
}

export default {
  id: 'w95406730',
  shopOpenings: [{ from: [41.62, -214.78], to: [46.91, -214.29], span: [0.494, 0.81], head: 2.16 }],
  name: 'Michaelhouse',
  view: [35.1, -211.2, 42.53, -222.1, 5.15],
  wall: rubble,
  roof: 'slate:#adaea9',
  facade(k, { x, z, w, h, yaw }) {
    const south = Math.cos(yaw) > 0.9
    const west = x < 44
    if (west || x > 73) {
      plinth(k, -w / 2, w / 2)
      endWall(k, w, h, west)
      return true
    }
    const towerBay = south && x < 55
    const entrance = south ? (towerBay ? 3.464 : 1.72) - w / 2 : z < -232 && w > 4 ? 0 : undefined
    if (entrance === undefined) plinth(k, -w / 2, w / 2)
    else {
      plinth(k, -w / 2, entrance - 1.051)
      plinth(k, entrance + 1.051, w / 2)
      door(k, entrance, towerBay)
    }
    k.box(0, h - 0.108, 0.042, w + 0.09, 0.202, 0.254, limestone)
    if (z < -232) {
      if (w > 4) for (const s of sides) buttress(k, s * (w / 2 - 0.374))
      return true
    }
    const offset = towerBay ? 6.42 : 0
    const bays = Math.round((w - offset) / 6.17)
    for (let i = 0; i < bays; i++) {
      const pitch = (w - offset) / bays
      const u = offset - w / 2 + i * pitch
      buttress(k, u + 0.37)
      const narrow = south && x > 60 && i === 0
      windowBay(k, u + pitch * (narrow ? 0.718 : 0.541), 1.675, 5.94, narrow ? 1.957 : 2.647, narrow ? 2 : 3)
    }
    return true
  },
} satisfies BuildingDetail
