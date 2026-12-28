import type { Kit } from '../kit'
import { alloy, brick, casement, entrance, frame, glass, roofBox } from './lernerCourt'
import type { BuildingDetail } from './types'

// Lerner Court. Brick below vertical western red cedar, and a second roof
// rising behind the timber edge. The north side looks down Burrell’s Walk.
// https://vhh.co.uk/project/clare-college/
// https://commons.wikimedia.org/wiki/File:Clare_College,_Cambridge_-_Lerner_Court.jpg
const eaves = 9.55
const wood = ['#bfb5a7', '#d0c5b4', '#c6bbaa', '#d8cfbd', '#c5baaa', '#cfc1ad', '#cac0b1']
const upper = [4.83, 7.82]

function cedar(k: Kit, left: number, right: number) {
  const w = right - left,
    x = (left + right) / 2
  k.box(x, 3.19, 0.044, w, 0.14, 0.15, frame)
  k.box(x, 6.4, 0.046, w, 6.3, 0.121, '#847c75')
  // Shade the arris across each board. A real 6 mm open seam broke into
  // dashed lines at the distance of the car park.
  const n = Math.round(w / 0.158)
  for (let i = 0; i < n; i++) {
    const l = left + (i * w) / n,
      r = left + ((i + 1) * w) / n
    const c = wood[(i * 3 + Math.floor(i / 6)) % wood.length]
    k.tri([l, 3.25, 0.12], [r, 3.25, 0.12], [r, eaves, 0.12], c, undefined, [0.88, 1.08, 1.04])
    k.tri([l, 3.25, 0.12], [r, eaves, 0.12], [l, eaves, 0.12], c, undefined, [0.88, 1.04, 0.84])
  }
  k.box(x, eaves, 0.02, w, 0.076, 0.275, 'metal:#817259')
}

// The two planes of each projecting window look in opposite directions.
// Keep the low office bays within the existing wall clearance.
function oriel(k: Kit, x: number, y: number, i: number, office = false) {
  const base = office ? 0.012 : 0.132,
    depth = office ? 0.16 : 0.58
  const half = office ? 1.17 : 1.08,
    h = office ? 1.67 : 1.6
  const offset = i < 5 ? -0.35 : 0.35
  for (const s of [-1, 1]) {
    const run = half - s * offset
    const length = Math.hypot(run, depth)
    k.at(x + (s * half + offset) / 2, y, base + depth / 2, s * Math.atan2(depth, run), () => {
      k.box(0, 0, 0, length, h, 0.055, frame)
      k.box(0, 0, 0.037, length - 0.075, h - 0.115, 0.03, glass[(i + s + 2) % 4])
      k.box(0, -h / 2, 0.018, length + 0.032, 0.064, 0.102, alloy)
    })
    const level = y + (s * h) / 2
    k.tri([x - s * half, level, base], [x + offset, level, base + depth], [x + s * half, level, base], alloy)
  }
  k.box(x + offset, y, base + depth, 0.081, h, 0.094, frame)
}

function walk(k: Kit, w: number) {
  cedar(k, -w / 2, w / 2)
  for (let i = 0; i < 10; i++) {
    const x = -w / 2 + 2.28 + i * 3.53
    for (const [j, y] of upper.entries()) oriel(k, x, y, i + j)
    if (i < 9) oriel(k, x, 1.61, i, true)
  }
  // Return the two corner lights all the way round to the library face.
  for (const [i, y] of upper.entries())
    casement(k, w / 2 - 1.15, y, 2.61, 1.67, i ? 'glass:#909fa7' : 'glass:#6a7778', 0.146, 0.34)
  // A band of high glazing above the iron fence, just below the cedar.
  casement(k, w / 2 - 3.46, 2.77, 5.24, 0.68, 'glass:#41555c', 0.025, 0.57)
  k.box(w / 2 - 5.42, 2.77, 0.078, 0.065, 0.63, 0.049, frame)
  k.cyl(w / 2 - 0.72, 2.96, 0.061, 0.083, 0.083, 0.13, 'enamel:#c7cece', 8, Math.PI / 2)
}

function courtyard(k: Kit, w: number) {
  // Start the brickwork at the return of the lower Gillespie Centre.
  const join = 10.26 - w / 2,
    stair = w / 2 - 2.2
  cedar(k, -w / 2, w / 2)
  for (let i = 0; i < 7; i++) {
    const x = join + 2.02 + 3.47 * i
    for (const [j, y] of upper.entries()) casement(k, x, y, 1.94, 1.63, glass[(i + 2 * j) % 4], 0.146, 0.68)
  }
  for (const x of [join + 2.15, join + 5.37, join + 9.63, join + 14.9]) {
    casement(k, x, 1.5, 1.51, 1.86, glass[1], 0.031, 0.63)
    for (const s of [-1, 1]) k.box(x + s * 0.817, 1.5, 0.081, 0.12, 1.91, 0.183, brick)
  }
  entrance(k, stair, 0.046, 1.67)
  for (const s of [-1, 1]) k.box(stair + s * 0.947, 1.31, 0.087, 0.22, 2.87, 0.211, brick)
  k.box(stair, 2.79, 0.095, 2.11, 0.21, 0.22, brick)
  k.box(stair, 2.95, 0.22, 2.35, 0.099, 0.56, alloy)
  k.box(stair + 1.21, 1.12, 0.06, 0.114, 0.186, 0.14, frame)
}

export default {
  id: 'w139285982',
  name: 'Lerner Court accommodation, Clare College',
  partOf: 'w87201084',
  view: [-595, -192, -578, -180.7, 4.5],
  wall: brick,
  roof: alloy,
  eaves,
  roofRise: 0,
  extra(k) {
    k.at(-564.94, eaves, -175.2, 0.0027, () => roofBox(k, 32.9, 7.76, 1.77, false))
  },
  facade(k, { w, x, z }) {
    if (w > 30) {
      if (z < -179) walk(k, w)
      else courtyard(k, w)
      return true
    }
    cedar(k, -w / 2, w / 2)
    if (x < -580) {
      // The 2014 car park view puts the narrow pane on the right.
      // https://www.geograph.org.uk/photo/3922423
      k.box(-w / 2 + 0.64, 1.53, 0, 0.017, 3.18, 0.018, '#665b53')
      for (const [i, y] of upper.entries()) {
        casement(k, -w / 2 + 1.15, y, 2.61, 1.67, i ? 'glass:#729199' : 'glass:#565850', 0.146, 0.79)
        k.box(-w / 2 - 0.147, y, 0.147, 0.079, 1.67, 0.079, frame)
        casement(k, 0.17, y, 0.86, 1.63, glass[1], 0.146, 0)
        casement(k, 3.49, y, 1.53, 1.63, glass[2 - i], 0.146, 0.4)
      }
    } else if (w < 3) {
      // Narrow return facing the path in the north-east corner.
      entrance(k, 0, 0.058, 1.72)
      k.box(0, 2.76, 0.094, w, 0.092, 0.243, alloy)
    } else if (w > 6) {
      for (const y of [1.55, ...upper]) {
        casement(k, -1.71, y, 1.39, 1.71, glass[0], y < 3 ? 0.025 : 0.146)
        casement(k, 1.33, y, 0.78, 1.71, glass[1], y < 3 ? 0.025 : 0.146, 0)
      }
    } else {
      for (const y of upper) casement(k, 0.89, y, 2.38, 1.67, glass[2], 0.146, 0.71)
      casement(k, -0.28, 1.63, 1.52, 1.6, glass[3])
    }
    return true
  },
} satisfies BuildingDetail
