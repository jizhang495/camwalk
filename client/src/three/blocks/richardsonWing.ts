import type { Kit } from '../kit'
import { flight, railing } from '../regional/boathouseParts'
import { panel } from '../wallPanel'
import { cafe } from './richardsonCafe'
import { charcoal, clear, ribbon, silver } from './scienceParkOfficeParts'
import { glazedEntrance } from './shopDisplays'
import { glazing } from './trinityCentreParts'

const joint = '#3a414a',
  cladding = 'metal:#727780'
export const parapet = 16.2
const levels = [0.12, 3.76, 7.58, 11.47, 15.54]

// Richardson Building, SDC exterior views, 13 May 2019. The long banks
// of blades are held away from the glass. Their shorter lower runs turn
// the restaurant corner, with a further five above the tower landings.
// https://www.sdc.co.uk/projects/richardson-building/
function shade(k: Kit, l: number, r: number, y: number, count = 6) {
  const w = r - l,
    n = Math.ceil(w / 1.83),
    h = (count - 1) * 0.283
  for (let i = 0; i < count; i++) k.box((l + r) / 2, y + i * 0.283, 0.377, w, 0.051, 0.176, silver, 0.219)
  for (let j = 0; j <= n; j++) {
    const x = l + (w * j) / n
    k.box(x, y + h / 2, 0.39, 0.044, h + 0.26, 0.096, silver)
    for (const top of [y, y + h]) k.box(x, top, 0.19, 0.043, 0.049, 0.39, charcoal)
  }
}

function panels(k: Kit, l: number, r: number, low: number, high: number) {
  const w = r - l,
    h = high - low
  panel(k, (l + r) / 2, (high + low) / 2, 0, w, h, cladding)
  const n = Math.max(1, Math.round(w / 1.44))
  for (let i = 0; i < n; i++) panel(k, l + ((i + 0.01) * w) / n, (high + low) / 2, 0.012, 0.019, h, joint)
  for (let y = low + 1.43; y < high; y += 1.43) panel(k, (l + r) / 2, y, 0.014, w, 0.021, joint)
}

function bay(k: Kit, l: number, r: number, storey: number) {
  const bottom = levels[storey],
    top = levels[storey + 1],
    w = r - l
  panel(k, (l + r) / 2, (bottom + top) / 2, -0.02, w, top - bottom, cladding)
  if (storey === 0) {
    for (const [a, b] of [
      [0.046, 0.414],
      [0.524, 0.698],
      [0.779, 0.949],
    ]) {
      const from = l + w * a,
        to = l + w * b
      ribbon(k, from, to, 0.33, 3.37, Math.round((to - from) / 1.7))
      shade(k, from, to, 1.713)
    }
    return
  }
  const high = top - 0.18
  ribbon(k, l + 0.132, r - 0.132, bottom + 0.149, high, 6)
  for (const x of [l + w * 0.29, l + w * 0.633])
    panel(k, x, (top + bottom) / 2, 0.053, w * 0.104, top - bottom, cladding)
  shade(k, l + 0.18, l + w * 0.241, high - 1.72)
  shade(k, l + w * 0.348, l + w * 0.58, high - 1.72)
  shade(k, l + w * 0.69, r - 0.18, high - 1.72)
}

function cafeWindows(k: Kit, l: number, r: number, n: number) {
  k.at(l, 0.119, 0, 0, () => glazing(k, r - l, levels[2] - 0.119, n, clear, charcoal))
  for (const y of [2.443, 4.902]) k.box((l + r) / 2, y, 0.016, r - l, 0.052, 0.091, charcoal)
  for (const y of [1.746, 4.187, 6.655]) shade(k, l, r, y, 3)
}

// Facing the picnic tables. The upper windows sit between two tall
// lengths of metal cladding. Below them, three dining levels are visible.
export function west(k: Kit, w: number) {
  panel(k, w / 2, -0.44, 0, w, 1.12, charcoal)
  for (const [l, r] of [
    [0, 1.12],
    [5.38, 6.72],
    [11.64, 13.08],
    [17.38, w],
  ])
    panels(k, l, r, 0.12, levels[2])
  for (const [l, r, n] of [
    [1.12, 5.38, 3],
    [6.72, 11.64, 4],
    [13.08, 17.38, 3],
  ])
    cafeWindows(k, l, r, n)
  panels(k, 0, 5.38, levels[2], parapet)
  panels(k, 11.64, w, levels[2], parapet)
  for (const i of [2, 3]) bay(k, 5.38, 11.64, i)
  for (const y of [levels[2], levels[3], levels[4]]) k.box(8.51, y, 0.113, 6.27, 0.193, 0.394, silver)
  panel(k, 8.51, (levels[4] + parapet) / 2, 0, 6.26, parapet - levels[4], charcoal)
}

function tower(k: Kit) {
  const l = 46.4,
    r = 54.83,
    top = 19.84
  // Stair enclosure projects just beyond the glazed return at the
  // second entrance. The four stair flights use the full height.
  k.box((l + r) / 2, (parapet + top) / 2, -8.07, r - l, top - parapet, 15.49, cladding)
  k.box(56.32, 17.21, -8.21, 2.98, 2.02, 14.73, cladding)
  k.box(50.67, 8.28, -4.86, 8.3, 16.85, 0.127, '#d5dbdc')
  for (const x of [l + 0.08, r - 0.08]) k.box(x, 8.29, -2.377, 0.16, 16.61, 4.92, cladding)
  for (const [a, b] of [
    [l, 48.48],
    [53.24, r],
  ])
    panels(k, a, b, 0.104, top)
  k.box(50.61, top - 0.053, -0.28, r - l, 0.105, 0.895, silver)
  for (let i = 0; i < 4; i++) {
    const base = levels[i],
      upper = levels[i + 1],
      mid = (base + upper) / 2
    flight(k, [48.96, base, 1.33], [52.52, mid, 1.33], 1.4, charcoal, silver)
    flight(k, [52.52, mid, 2.92], [48.96, upper, 2.92], 1.4, charcoal, silver)
    railing(k, [48.96, base, 0.61], [52.52, mid, 0.61], { tint: silver, bars: [0.47] })
    k.box(53.17, mid - 0.074, -2.11, 1.38, 0.152, 3.07, charcoal)
    k.box(48.2, base - 0.066, -2.11, 1.61, 0.135, 3.07, charcoal)
  }
  k.at(48.48, 0.12, 0.081, 0, () => glazing(k, 3.34, 3.62, 2, clear, charcoal))
  k.at(52.53, 0.12, 0.019, 0, () => glazedEntrance(k, 1.42, 3.62, charcoal, false, true))
  k.at(48.48, 3.74, 0.081, 0, () => glazing(k, 4.76, top - 3.74, 3, clear, charcoal))
  for (let i = 0; i < 5; i++) {
    const y = [...levels, top][i + 1]
    k.box(50.86, y - 0.07, 0.104, 4.76, 0.139, 0.138, silver)
    shade(k, 48.45, i === 0 ? 51.84 : 53.26, y - 1.95)
  }
  // The return between tower and side door reads as a dark vertical
  // slot from the lawn. Three undivided lights align with the door.
  k.at(r, 0, 0.032, 0, () => {
    const w = 3.41,
      inset = 0.496
    k.box(inset / 2, 8.81, -0.074, inset, 18.82, 0.128, charcoal)
    panels(k, 2.29, w, 0.113, 18.22)
    panels(k, inset, 2.29, 2.56, 18.22)
    for (const y of [levels[1], levels[2], levels[3]])
      k.at(inset, y, 0.033, 0, () => glazing(k, 2.29 - inset, 3.08, 1, 'glass:#3e596a', charcoal))
    k.at(1.393, 0.12, 0, 0, () => glazedEntrance(k, 2.29 - inset, 2.44, silver, true))
    k.box(1.39, 2.599, 0.29, 2.1, 0.091, 0.686, silver)
    k.box(w / 2, (18.22 + parapet) / 2, -0.471, w, 18.22 - parapet, 0.895, cladding)
    k.box(w / 2, -0.444, 0, w, 1.128, 0.096, cladding)
  })
}

export function south(k: Kit) {
  cafe(k)
  panel(k, 27.415, -0.44, 0, 54.83, 1.12, charcoal)
  panels(k, 0, 0.68, 0.12, levels[2])
  cafeWindows(k, 0.68, 9.78, 7)
  panels(k, 9.78, 9.96, 0.12, levels[2])
  const divisions = [0, 9.96, 19.07, 28.18, 37.29, 46.4]
  for (const [i, l] of divisions.slice(0, -1).entries()) {
    const r = divisions[i + 1]
    for (let j = i ? 0 : 2; j < 4; j++) {
      if (i === 1 && j === 1) panels(k, l, r, levels[1], levels[2])
      else bay(k, l, r, j)
    }
    const y = i ? 0.12 : levels[2]
    k.box(l + 0.098, (y + 15.54) / 2, 0.078, 0.211, 15.54 - y, 0.336, charcoal)
  }
  for (const i of [1, 2, 3, 4]) {
    const l = i === 1 ? 9.83 : 0
    k.box((l + 46.4) / 2, levels[i], 0.124, 46.4 - l, 0.281, 0.435, silver)
  }
  k.at(14.322, 0.107, 0.041, 0, () => glazedEntrance(k, 1.324, 2.374, charcoal, false))
  panel(k, 23.2, 15.87, 0, 46.4, 0.66, charcoal)
  tower(k)
}
