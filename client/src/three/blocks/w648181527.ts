import type { Vec2 } from '../../geo'
import { climber } from '../climber'
import type { Kit } from '../kit'
import { coat, panel, sheet } from '../regional/homeFinish'
import { onFacet } from '../regional/homeFronts'
import type { BuildingDetail } from './types'

// D06 B784-01. The theatre addresses the courtyard along edge 7.
// 2022 EA composite TL4555 gives the audience block and plant heights.
// https://www.pricemyers.com/projects/peter-hall-performing-arts-centre-45
const brick = coat('gault:#caaf93')
const concrete = 'castConcrete:#d1c9be'
const oak = 'weatheredOak:#d5a874'
const bronze = 'metal:#383532'
const dark = 'metal:#252527'
const glass = 'plateGlass:#b0c6cc'
const coping = 'metal:#8c8984'
const span = 23.82
const foyer = 9.05
const hall = 10.18
const spine = 11.39

const iroko = 'weatheredOak:#a26b41'

// At the top of each run the small dark sashes tip out from the head.
// The upright rails and posts continue through to the coping.
// https://ehsmithclayproducts.co.uk/case_studies/perse-school-performing-arts-centre/
function lantern(k: Kit, width: number, bays: number, corner: number) {
  const step = (width - 2 * corner) / bays
  const vent = width > 2
  sheet(k, 0, width, 3.03, vent ? 7.93 : 8.92, 0, glass)
  if (vent) {
    for (const x of [0, width - corner]) sheet(k, x, x + corner, 7.93, 8.92, 0, glass)
    for (let i = 0; i < bays; i++) {
      const x = corner + step * (i + 0.5)
      // A dark top-hung hopper, slightly open over the main glass.
      k.box(x, 8.53, 0.112, step - 0.035, 0.739, 0.039, dark, -0.233)
      k.box(x, 8.528, 0.139, step - 0.116, 0.651, 0.021, 'glass:#617288', -0.233)
    }
  }
  for (const h of [3.09, 4.17, 7.93, 8.92]) k.box(width / 2, h, 0.009, width, 0.054, 0.131, iroko)
  for (let i = 0; i <= bays; i++) {
    const x = corner + step * i
    k.box(x, 6.01, 0.015, 0.051, 5.85, 0.122, iroko)
    if (i % 2 === 0) k.box(x, 5.91, -0.19, 0.166, 5.62, 0.303, oak)
  }
  for (const x of [0, width]) k.box(x, 6.01, 0, 0.071, 5.85, 0.126, iroko)
  k.box(width / 2, foyer - 0.04, 0, width + 0.048, 0.147, 0.27, coping)
}

function entranceBeam(k: Kit, width: number) {
  k.box(width / 2, 2.895, -0.09, width, 0.375, 0.46, concrete)
  k.box(width / 2, -0.243, -0.144, width, 0.51, 0.34, concrete)
  sheet(k, 0, width, 0.01, 2.715, -0.131, glass)
}

function namePier(k: Kit, x: number) {
  k.box(x, 1.351, -0.083, 1.34, 2.73, 0.45, concrete)
  for (const [i, t] of ['Peter Hall', 'Performing', 'Arts Centre'].entries())
    k.sign(x, 2.21 - i * 0.156, 0.147, 1.01, 0.157, t, '#d1c9be', '#302e2a', 0, {
      font: 'Arial',
      height: 0.87,
      border: false,
    })
}

function doors(k: Kit, x: number) {
  for (const d of [-1.083, -0.864, 0, 0.864, 1.083]) k.box(x + d, 1.365, -0.082, 0.067, 2.701, 0.12, bronze)
  for (const y of [0.103, 2.28, 2.651]) k.box(x, y, -0.082, 2.2, y === 0.103 ? 0.18 : 0.078, 0.12, bronze)
  for (const d of [-0.127, 0.127]) k.box(x + d, 1.19, 0.023, 0.026, 0.774, 0.042, 'metal:#b9b4a7')
}

function forecourtDoors(k: Kit) {
  entranceBeam(k, span)
  namePier(k, 4.035)
  for (const x of [1.54, span - 1.54]) k.box(x, 1.351, -0.083, 0.59, 2.73, 0.45, concrete)
  k.box(span - 4.035, 1.351, -0.083, 1.34, 2.73, 0.45, concrete)
  for (let i = 0; i < 6; i++) {
    const x = span / 2 + (i - 2.5) * 2.4
    if (i) k.box(x - 1.2, 1.356, -0.072, 0.203, 2.71, 0.327, concrete)
    doors(k, x)
  }
  for (const d of [0, 2.58, span - 2.58, span]) k.box(d, 1.352, -0.068, 0.069, 2.72, 0.143, bronze)
  lantern(k, span, 18, 0.88)
}

function eastDoors(k: Kit, width: number) {
  entranceBeam(k, width)
  k.box(2.39, 1.356, -0.072, 0.203, 2.71, 0.327, concrete)
  namePier(k, 5.406)
  for (const x of [1.19, 3.59, 7.214]) doors(k, x)
  lantern(k, width, 7, 0.056)
}

// The roof is a two-way grid of laminated beech. Clip each diagonal
// to the glazed rectangle, including the short runs at the corners.
function roofLights(k: Kit) {
  const depth = 12.2
  k.box(span / 2, 8.76, -depth / 2, span, 0.2, depth, 'weatheredOak:#ae8159')
  for (let i = 0; i < 15; i++) {
    const intercept = 0.88 + i * 2.45
    const lo = Math.max(0, intercept - depth),
      hi = Math.min(span, intercept),
      mid = (lo + hi) / 2
    for (const side of [-1, 1])
      k.box(
        side < 0 ? mid : span - mid,
        8.44,
        mid - intercept,
        (hi - lo) * Math.SQRT2,
        0.45,
        0.122,
        oak,
        0,
        (side * Math.PI) / 4
      )
  }
  for (let row = 0; row < 3; row++) {
    for (let j = 0; j < 7; j++) {
      const x = 2.21 + j * 2.15 + (row % 2) * 0.64,
        z = -2.15 - row * 2.68
      const y = 5.53 + ((row * 2 + j * 5) % 7) * 0.28
      k.box(x, (8.61 + y) / 2, z, 0.015, 8.61 - y, 0.015, dark)
      k.cyl(x, y, z, 0.103, 0.103, 0.404, dark, 7)
      k.cyl(x, y - 0.205, z, 0.095, 0.095, 0.02, '#ffe4a9', 7)
    }
  }
}

function stair(k: Kit) {
  const mid = 13.11
  const landing = 1.19
  const run = 2.6
  const rise = 1.55
  k.box(mid, rise - 0.084, -(1.63 + run + landing / 2), 2.05, 0.168, landing, oak)
  for (const i of [0, 1]) {
    const bottom = i * rise
    const start = 1.63 + i * (run + landing)
    for (let j = 0; j < 9; j++) {
      const h = ((j + 1) * rise) / 9
      k.box(mid, bottom + h / 2, -start - ((j + 0.5) * run) / 9, 2.037, h, run / 9 + 0.002, oak)
    }
    for (const side of [-1, 1]) {
      const x = mid + 1.025 * side,
        z = -start - run / 2
      k.box(x, bottom + rise / 2 + 0.43, z, 0.105, 1.066, Math.hypot(run, rise), oak, Math.atan2(rise, run))
      k.rod(
        x - side * 0.093,
        bottom + 0.938,
        -start,
        x - side * 0.093,
        bottom + rise + 0.938,
        -start - run,
        0.033,
        '#a0693e',
        6
      )
      if (!i) k.box(x, bottom + rise + 0.46, -start - run - landing / 2, 0.103, 1.1, landing, oak)
    }
  }
}

// Only the visible foyer and rehearsal room. Use dark doors at the
// back wall in place of hidden rooms behind the auditorium grille.
function gallery(k: Kit) {
  k.box(span / 2, -0.132, -6.1, span, 0.297, 12.2, 'herringbone:#bd927a')
  k.box(span / 2, 4.31, -12.16, span, 8.71, 0.18, concrete)
  for (const x of [2.31, 8.51, 13.11, 20.75]) {
    for (const h of [1.21, 4.31]) {
      k.box(x, h, -12.024, 2.11, 2.42, 0.12, 'weatheredOak:#755039')
      for (const d of [-0.5, 0.5]) sheet(k, x + d - 0.43, x + d + 0.43, h - 1.13, h + 1.12, -11.956, '#422f25')
    }
  }
  k.box(7.16, 2.975, -10.08, 14.32, 0.25, 4.15, concrete)
  for (const y of [3.13, 4.158]) k.box(6.015, y, -7.978, 12.03, 0.066, 0.094, oak)
  for (let i = 0; i < 72; i++) k.box(0.13 + i * 0.166, 3.646, -7.985, 0.043, 1.056, 0.086, oak)
  k.box(14.36, 4.31, -6.12, 0.26, 8.69, 11.62, concrete)
  k.box(19.11, 2.975, -6.11, 9.55, 0.25, 11.89, concrete)
  // The gallery has a tall textile hanging. Indicate its scale and
  // position with original blocks of colour, leaving the art itself out.
  k.box(10.91, 4.783, -11.91, 1.96, 5.725, 0.041, '#805543')
  sheet(k, 10.12, 11.69, 2.56, 5.571, -11.882, '#9c7057')
  sheet(k, 10.34, 11.353, 4.17, 6.941, -11.875, '#456364')
  sheet(k, 10.12, 10.746, 3.376, 4.582, -11.869, '#c3905a')
  // Folded acoustic curtains at the far end of the rehearsal space.
  for (let j = 0; j < 16; j++)
    k.box(
      14.9 + j * 0.542,
      5.74,
      -10.4,
      0.589,
      5.218,
      0.12,
      j % 2 ? '#856f64' : '#736058',
      0,
      j % 2 ? 0.32 : -0.32
    )
  stair(k)
  roofLights(k)
  // Café counter, reading tables and oak benches used during the school day.
  k.box(4.94, 0.53, -9.11, 5.58, 1.06, 1.32, 'weatheredOak:#ac805c')
  k.box(4.94, 1.087, -9.11, 5.72, 0.097, 1.45, concrete)
  k.box(3.82, 1.33, -9.177, 0.834, 0.432, 0.56, bronze)
  k.box(3.82, 1.479, -8.88, 0.842, 0.157, 0.056, coping)
  for (const x of [4.62, 4.832, 5.044]) k.cyl(x, 1.226, -9.016, 0.077, 0.058, 0.179, '#eee6d6', 7)
  for (const x of [4.23, 9.01, 17.84, 21.43]) {
    k.box(x, 0.79, -4.25, 2.64, 0.09, 0.98, oak)
    for (const s of [-1, 1]) {
      k.box(x + 0.88 * s, 0.382, -4.25, 0.064, 0.763, 0.793, bronze)
      k.box(x, 0.462, -4.25 + s * 0.89, 2.39, 0.08, 0.359, oak)
      for (const d of [-0.84, 0.84]) k.box(x + d, 0.239, -4.25 + s * 0.89, 0.061, 0.408, 0.312, bronze)
    }
  }
}

function shaft(k: Kit, x: number) {
  k.at(x, 0, -13.98, 0, () => {
    for (let side = 0; side < 4; side++) {
      k.at(0, 0, 0, (side * Math.PI) / 2, () => {
        panel(k, -1.61, 1.61, spine, 15.68, 1.61, brick)
        // A recessed dark grille is seen through the brick screen.
        sheet(k, -1.425, 1.425, 13.49, 15.44, 1.621, '#42382f')
        for (let j = -6; j <= 6; j++) {
          const mid = j * 0.204
          sheet(k, mid - 0.056, mid + 0.056, 13.49, 15.44, 1.652, '#c0a38c')
        }
        for (let j = 1; j < 13; j++) {
          const h = 13.49 + j * 0.15
          sheet(k, -1.425, 1.425, h - 0.042, h + 0.042, 1.655, '#d0b69c')
        }
      })
    }
    k.box(0, 15.68, 0, 3.32, 0.085, 3.32, coping)
  })
}

// Square dark vents, a closed service leaf, rainwater pipes and
// climbing stems punctuate an otherwise blank south wall.
// https://ehsmithclayproducts.co.uk/case_studies/perse-school-performing-arts-centre/
function rear(k: Kit, p: Vec2[]) {
  function vent(x: number) {
    k.box(x, 1.617, 0.018, 1.141, 1.107, 0.071, dark)
    sheet(k, x - 0.416, x + 0.416, 1.194, 2.028, 0.059, 'glass:#759195')
    k.box(x, 1.04, 0.079, 1.224, 0.056, 0.18, bronze)
  }
  function pipe(x: number, h: number) {
    k.cyl(x, h / 2, 0.096, 0.064, 0.064, h + 0.12, bronze, 7)
    k.box(x, h, 0.089, 0.33, 0.129, 0.27, bronze)
  }
  onFacet(k, p[0], p[14], () => {
    vent(7.63)
    vent(11.42)
    pipe(13.17, 3.25)
    for (const x of [5.82, 9.32, 12.58])
      climber(k, [
        [x, 0.03],
        [x - 0.15, 1.05],
        [x + 0.27, 2.14],
      ])
  })
  onFacet(k, p[14], p[1], () => {
    k.box(4.88, 1.145, 0.014, 1.577, 2.319, 0.106, dark)
    for (const x of [4.516, 5.244]) sheet(k, x - 0.354, x + 0.354, 0.025, 2.154, 0.071, 'metal:#554537')
    pipe(6.14, 9.61)
    vent(9.13)
    climber(k, [
      [3.26, 0.04],
      [3.48, 1.096],
      [3.27, 2.63],
    ])
    climber(k, [
      [7.42, 0.03],
      [7.64, 1.61],
      [7.25, 2.45],
    ])
  })
  onFacet(k, p[1], p[2], () => pipe(2.07, 9.61))
}

function theatre(k: Kit, ring: Vec2[]) {
  // New points 11–14 split the mapped perimeter at each roof step.
  function split(i: number, t: number): Vec2 {
    const [x, z] = ring[i],
      [a, b] = ring[i + 1]
    return [x + (a - x) * t, z + (b - z) * t]
  }
  const p = [...ring, split(4, 0.3645), split(8, 0.4625), split(8, 0.6299), split(0, 0.5549)]
  function roof(h: number, indices: number[], finish: string) {
    const corners = indices.map((i) => p[i])
    const x = corners.reduce((s, [x]) => s + x, 0) / corners.length
    const z = corners.reduce((s, [, z]) => s + z, 0) / corners.length
    for (const [i, [a, b]] of corners.entries()) {
      const [c, d] = corners[(i + 1) % corners.length]
      k.tri([x, h, z], [a, h, b], [c, h, d], finish)
    }
  }
  roof(foyer, [11, 5, 6, 7, 8, 12], 'matte:#a09885')
  roof(spine, [3, 4, 11, 12, 13], 'matte:#838383')
  roof(hall, [1, 2, 3, 13, 9, 14], 'matte:#859065')
  roof(3.55, [0, 14, 9, 10], 'matte:#91887b')
  function wall(i: number, j: number, h: number, base = -0.56) {
    onFacet(k, p[i], p[j], (w) => {
      panel(k, 0, w, base, h, 0, brick)
      k.box(w / 2, h, 0, w + 0.032, 0.079, 0.172, coping)
    })
  }
  // Lower dressing rooms to the southwest. No public entrance.
  wall(9, 10, 3.55)
  wall(10, 0, 3.55)
  wall(0, 14, 3.55)
  wall(9, 14, hall, 3.55)
  wall(14, 1, hall)
  wall(1, 2, hall)
  wall(2, 3, hall)
  wall(13, 9, hall)
  wall(3, 4, spine)
  wall(4, 11, spine)
  wall(11, 12, spine, foyer)
  wall(12, 13, spine)
  wall(13, 3, spine, hall)
  wall(11, 5, foyer)
  onFacet(k, p[5], p[6], (w) => eastDoors(k, w))
  onFacet(k, p[6], p[7], (w) => {
    entranceBeam(k, w)
    k.box(0.281, 1.351, -0.083, 0.551, 2.73, 0.45, concrete)
    lantern(k, w, 1, 0.21)
  })
  onFacet(k, p[8], p[12], (w) => {
    panel(k, 0, w, -0.55, 3.075, 0, brick)
    lantern(k, w, Math.round(w / 1.23), 0.25)
  })
  rear(k, p)
  onFacet(k, p[7], p[8], () => {
    forecourtDoors(k)
    gallery(k)
    shaft(k, 3.02)
    shaft(k, 20.85)
    for (let i = 0; i < 6; i++) k.box(11.95, hall + 0.138, -19 - i * 2.96, 15.12, 0.26, 1.41, 'metal:#64696d')
  })
}

export default {
  id: 'w648181527',
  name: 'Peter Hall Performing Arts Centre',
  view: [1452.91, 2623.07, 1463.15, 2648.85, 5.55],
  wall: brick.tint,
  roof: 'matte:#859065',
  eaves: hall,
  roofRise: 0,
  mass(k, b) {
    theatre(k, b.points)
    return true
  },
} satisfies BuildingDetail
