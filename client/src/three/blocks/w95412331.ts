import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { bronze, casement, copper, downpipe, labDoors, mansard, sheet, sill, vent } from './newMuseumsSouth'

const stock = 'stock:#b89e84'
const courses = [2.12, 6.24, 10.25, 14.26]
const glass = ['glass:#657685', 'glass:#8898a1', 'glass:#3b4950', 'glass:#a6b2b7']

function dormer(k: Kit, x: number, h: number) {
  k.box(x, h + 1.49, -0.55, 1.67, 2.98, 1.15, 'metal:#547e76')
  casement(k, x, h + 1.45, 1.45, 2.61, 'glass:#516568', bronze)
  k.box(x, h + 2.99, -0.54, 1.78, 0.109, 1.46, copper)
}

// The bridge in the 2002 photograph was subsequently removed. Keep
// the blocked openings, change in brick and pale scar on the north side.
function bicycleCourt(k: Kit, w: number, h: number) {
  const pitch = w / 8
  const door = -11.187
  k.box(door + 2.9, 13.79, 0.018, 3.63, 6.4, 0.058, 'plaster:#ead7b8')
  k.box(door + 0.5, 12.32, 0.051, 2.77, 3.23, 0.089, 'brick:#ac795d')
  sheet(k, door + 0.5, 14, 0.101, 3.08, 0.22, 'stone:#cebba0')
  for (const dx of [-0.96, 1.96]) sheet(k, door + dx, 14.14, 0.109, 0.154, 0.51, bronze)
  labDoors(k, door, 1.97)
  vent(k, door, 3.52, 1.75, 0.49)
  vent(k, door, 8.03, 1.47, 0.53)
  for (let i = 0; i < 8; i++) {
    const x = (i - 3.5) * pitch
    dormer(k, x, h)
    for (let j = 0; j < courses.length; j++) {
      if ((!i && !j) || (i < 2 && j > 1)) continue
      const short = !i && j === 1
      casement(k, x, courses[j], 1.29, short ? 1.41 : 2.07, glass[(i + j * 3) % 4])
    }
  }
  downpipe(k, -w / 2 + 0.18, h)
}

function south(k: Kit, w: number, h: number) {
  const stair = 9.774
  // Glazed stair rising above the pair of dark doors at the east end.
  labDoors(k, stair, 1.91)
  k.box(stair, 3.29, 0.32, 3.12, 0.45, 0.83, 'stone:#a0917e')
  k.box(stair, 9.72, 0.061, 1.97, 11.84, 0.154, '#e0dfcf')
  sheet(k, stair, 9.72, 0.147, 1.79, 11.66, 'glass:#344952')
  k.box(stair, 9.72, 0.166, 0.068, 11.7, 0.051, '#efe9d9')
  for (let y = 5.4; y < 15.3; y += 1.65) sheet(k, stair, y, 0.166, 1.85, 0.072, '#ece7da')
  for (const x of [-8.645, 0.139]) labDoors(k, x, 1.83)
  for (const [i, x] of [-9.15, -6.01, -2.87, 0.27, 3.41, 6.55].entries()) {
    for (let j = 0; j < courses.length; j++) {
      if (!j && (i === 0 || i === 3)) continue
      casement(k, x, courses[j], 1.44, 2.19, glass[(i * 3 + j) % 4])
    }
    dormer(k, x, h)
  }
  dormer(k, stair, h)
  downpipe(k, w / 2 - 0.18, h)
  downpipe(k, -w / 2 + 0.19, h)
}

export default {
  id: 'w95412331',
  name: 'Cockcroft north elevation',
  view: [151.154, 48.529, 160.613, 71.41, 8.8],
  wall: stock,
  roof: 'metal:#636b69',
  roofRise: 0,
  facade(k, { x, z, w, h }) {
    // Balfour and Austin meet the west and north-west edges.
    if (x < 145) return true
    k.box(0, 0.29, 0.042, w, 0.6, 0.106, 'stock:#8a7865')
    k.box(0, 4.29, 0.05, w, 0.213, 0.16, 'stone:#978875')
    k.box(0, 8.32, 0.027, w, 0.067, 0.085, 'stock:#8a7762')
    k.box(0, h - 0.087, 0.047, w, 0.174, 0.158, bronze)
    if (z < 72 && x < 170) bicycleCourt(k, w, h)
    else if (w > 23) south(k, w, h)
    else if (x > 170 && w > 10) {
      // Plain east end over the passage with paired extract pipes.
      k.box(-0.4, 9.39, 0.066, 6.1, 7.93, 0.15, 'stock:#a58e75')
      for (const u of [-1.82, 1.74, 3.56]) vent(k, u, 13.75, 1.06, 0.8)
      vent(k, 3.56, 8.38, 0.74, 1.18)
      for (const u of [0.11, 0.52]) {
        k.cyl(u, 18.84, 0.19, 0.135, 0.135, 4.27, 'metal:#8e9291', 8)
        k.cyl(u, 21.02, 0.19, 0.187, 0.257, 0.14, bronze, 8)
      }
    } else if (x > 175) labDoors(k, 0.102, 1.42)
    else if (z < 75) {
      labDoors(k, 1.446, 1.51)
      for (const [j, y] of courses.entries()) {
        casement(k, -1.12, y, 1.34, 2.17, glass[j], '#e4dfd4')
        if (j) casement(k, 1.24, y, 1.25, 2.17, glass[3 - j], '#e4dfd4')
      }
    } else if (z > 92) {
      for (const u of [-2.41, 0, 2.41])
        for (const [j, y] of courses.entries()) casement(k, u, y, 1.23, 2.17, glass[j])
      downpipe(k, w / 2 - 0.21, h)
    } else {
      for (const y of [6.24, 10.25, 14.26]) casement(k, 0, y, 0.94, 1.94, glass[0])
    }
    return true
  },
  extra(k, _, h) {
    // The laboratory roof follows the long north edge, turning back at
    // the shared stair. Close the short overhang above the recessed door.
    k.at(160.59, h, 71.355, Math.atan2(9.69, 23.44), () => {
      k.box(11.56, -0.155, 12.04, 2.22, 0.31, 2.99, sill)
      k.at(-3.3, 0, 6.762, 0, () => mansard(k, 31.96, 13.524, 3.85, 1.25))
      k.at(-16.27, 0, -1.44, 0, () => mansard(k, 6.12, 6.99, 3.43, 0.84))
    })
  },
} satisfies BuildingDetail
