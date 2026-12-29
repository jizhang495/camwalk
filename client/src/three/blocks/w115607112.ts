import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { sheet } from '../regional/homeFinish'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Pye Building, from inside the museum yard. Chris Allen, 23 October 2022.
// https://commons.wikimedia.org/wiki/File:Cambridge_Museum_of_Technology_-_Pye_Building_-_geograph.org.uk_-_7330149.jpg
// Local x runs southwards along the 20 m elevation. The shared street
// plan supplies the dark wall between the laps, gabled shell and roof ribs.
const black = '#14171c'
const iron = 'metal:#292b2e'
const door = 13.625

function boarding(k: Kit, width: number) {
  // The lower edge of each board laps over the next. Leave the two deep
  // jambs clear all the way down to the yard, including the sloped apron.
  for (let i = 0; i < 18; i++) {
    const low = 0.085 + 0.17 * i
    const tint = ['#252b31', '#2b3035', '#22272c', '#272d32'][i % 4]
    const lap = (l: number, r: number) => {
      const top = low + 0.153
      k.tri([l, low, 0.063], [r, low, 0.063], [r, top, 0.031], tint)
      k.tri([l, low, 0.063], [r, top, 0.031], [l, top, 0.031], tint)
      sheet(k, l, r, low - 0.017, low, 0.029, '#0d1015')
    }
    if (low < 2.32) {
      lap(0, door - 1.17)
      lap(door + 1.17, width)
    } else lap(0, width)
  }
  for (const x of [0.05, width - 0.05]) k.box(x, 1.59, 0.045, 0.1, 3.08, 0.083, black)
  // Short offsets tuck the drainpipes under the gutter. A cast socket
  // joins each offset to the underside of the projecting channel.
  for (const x of [14.89, width - 0.49]) {
    k.cyl(x, 1.425, 0.116, 0.043, 0.043, 3.12, 'metal:#46484a', 8)
    k.rod(x, 2.955, 0.116, x, 3.109, 0.221, 0.047, iron, 8)
    k.cyl(x, 3.122, 0.221, 0.076, 0.058, 0.098, iron, 8)
    for (const y of [0.38, 2.31]) k.box(x, y, 0.109, 0.132, 0.036, 0.121, '#414340')
  }
}

// The original has a pale inset in a broad, dark glazed case. Keep
// the contents blank, with the weather seal and latch in front of it.
function noticeCase(k: Kit) {
  const x = 16.83
  const y = 1.688
  k.box(x, y, 0.072, 1.337, 1.044, 0.086, '#343b3d')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.616, y, 0.147, 0.104, 1.044, 0.094, iron)
    k.box(x + s * 0.555, y, 0.137, 0.02, 0.848, 0.034, '#797e7b')
    k.box(x, y + s * 0.467, 0.147, 1.128, 0.109, 0.094, black)
  }
  sheet(k, x - 0.55, x + 0.55, y - 0.419, y + 0.419, 0.124, '#dce0de')
  sheet(k, x - 0.559, x + 0.559, y - 0.417, y + 0.417, 0.166, 'plateGlass:#c0c8cc')
  k.box(x + 0.497, y - 0.275, 0.179, 0.07, 0.152, 0.027, 'metal:#baad55')
}

function entrance(k: Kit, sill: number) {
  const top = 2.29
  const mid = (top + sill) / 2
  const high = top - sill
  k.box(door, sill - 0.052, 0.065, 2.35, 0.13, 0.165, 'stone:#a29782')
  k.box(door, top, 0.065, 2.45, 0.139, 0.202, black)
  k.box(door, top - 0.083, 0.081, 2.201, 0.028, 0.147, '#080d11')
  k.box(door, top + 0.18, 0.096, 0.198, 0.073, 0.111, iron)
  for (const s of [-1, 1]) {
    const x = door + s * 0.575
    sheet(k, x - 0.57, x + 0.57, sill + 0.03, top - 0.06, 0.011, s < 0 ? 'glass:#22303a' : 'glass:#12191e')
    k.box(door + s * 1.145, mid, 0.066, 0.098, high, 0.158, '#24272b')
    k.box(door + s * 1.081, mid, 0.052, 0.034, high, 0.082, '#0b1117')
    k.box(door + s * 0.024, mid, 0.035, 0.044, high, 0.052, 'metal:#626364')
    k.box(x, sill + 0.092, 0.029, 1.102, 0.136, 0.041, '#363a3c')
    for (const y of [0.45, 1.82]) k.box(door + s * 1.098, sill + y, 0.069, 0.029, 0.115, 0.034, '#7b7972')
    const handle = door + s * 0.113
    k.cyl(handle, sill + 1.073, 0.102, 0.021, 0.021, 0.42, 'metal:#d1cdc0', 8)
    for (const y of [0.91, 1.23]) k.box(handle, sill + y, 0.062, 0.028, 0.029, 0.087, iron)
  }
  // Shielded wall lamp, small nameplate and pale display case. The
  // contents of the board and the temporary rail banners are uncertain.
  k.box(11.27, 2.48, 0.117, 0.35, 0.068, 0.235, iron)
  k.cyl(11.27, 2.389, 0.133, 0.145, 0.069, 0.135, '!#ffe8b4', 8)
  k.box(11.27, 2.383, 0.268, 0.019, 0.144, 0.019, black)
  k.sign(15.47, 1.49, 0.082, 0.644, 0.194, 'Pye Building', '#d9dbd8', '#343b43', 0, { border: false })
  noticeCase(k)
}

function roofLights(k: Kit, eaves: number) {
  // 11.5 m span in w3875409. The long, glinting strip near the ridge
  // and the single lower light are visible obliquely. Divisions estimated.
  const slope = (4.32 - eaves) / 5.75
  const pitch = Math.atan(slope)
  function light(x: number, depth: number, w: number, d: number, tint: string) {
    const y = eaves + depth * slope
    k.box(x, y + 0.047, -depth, w, 0.089, d, iron, pitch)
    k.box(x, y + 0.097, -depth, w - 0.078, 0.025, d - 0.08, tint, pitch)
  }
  for (let i = 0; i < 6; i++) light(6.01 + i * 1.84, 4.709, 1.826, 1.31, 'glass:#909faa')
  light(11.89, 2.72, 1.025, 0.823, 'glass:#46525e')
}

export default {
  id: 'w115607112',
  name: 'Museum of Technology Pye Building',
  partOf: 'w115607786',
  view: [1784.41, -940.02, 1801.365, -941.645, 1.59],
  extra(k, site, eaves) {
    const p = site.points
    along(k, p[2], p[3], (w) => {
      const sill = k.scope === 'district' ? k.ground(door, 0.09) - foundationLevel(site) : 0
      boarding(k, w)
      entrance(k, sill)
      roofLights(k, eaves)
    })
  },
} satisfies BuildingDetail
