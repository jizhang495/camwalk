import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { arch, doubleDoor, limestone, weathered } from './studentServices'
import type { BuildingDetail } from './types'

// Bennetts Associates, Cambridge Student Services Centre (2019).
// https://www.bennettsassociates.com/projects/cambridge-student-services-centre/
// RIBA East 2021, south elevation and first-floor plan.
// https://www.riba.org/explore/awards/uk-awards/regional-awards/2021/east/cambridge-student-services-centre/
const gault = 'stock:#e2c99d'
const concrete = '#ebe7dc'
const soffit = '#cfc9bc'
const glazing = 'glass:#426071'
const bronze = 'metal:#5b5148'
const vent = '#433d3a'
const floor = [4.85, 8.8, 12.75, 16.7]

// Run the glass and the metal subframe behind a single course of projecting
// brick fins. The west return reverses the handing of the vertical louvres.
function offices(k: Kit, w: number, bays: number, first: number, front = false, reverse = false) {
  const pier = front ? 0.325 : 0.38
  const step = (w - pier) / bays
  const height = floor[3] - floor[first]
  const depth = front ? 0.65 : 0.35
  for (let i = 0; i <= bays; i++) {
    const u = (i - bays / 2) * step
    k.box(u, floor[first] + height / 2, depth / 2 - 0.01, pier, height, depth + 0.04, gault)
  }
  for (let level = first; level < 3; level++) {
    const base = floor[level]
    k.box(0, base + 1.465, 0.04, w - 2 * pier, 2.84, 0.085, bronze)
    panel(k, 0, base + 1.45, 0.095, w - 2 * pier, 2.57, glazing)
    panel(k, 0, base + 3.4, 0.081, w - 2 * pier, 1.06, soffit)
    // The floor edges project past the outside faces of the brick piers.
    k.box(0, base, depth / 2, w + 0.052, 0.205, depth + 0.11, concrete)
    for (let i = 0; i < bays; i++) {
      const x = (i - (bays - 1) / 2) * step
      const side = reverse ? 1 : -1
      const width = step - pier
      const louvre = Math.min(0.45, width * 0.42)
      const u = x + (side * (width - louvre)) / 2
      panel(k, u, base + 1.45, 0.105, louvre, 2.57, vent)
      for (let j = -2; j <= 2; j++)
        panel(k, u + (j * louvre) / 5, base + 1.45, 0.119, 0.037, 2.57, 'metal:#a39481')
      if (front) k.box(x, base + 2.08, 0.33, width + 0.04, 0.075, 0.52, bronze)
    }
    if (!front) k.box(0, base + 2.08, 0.11, w - 2 * pier, 0.067, 0.14, bronze)
  }
  k.box(0, floor[3], depth / 2, w + 0.052, 0.205, depth + 0.11, concrete)
  k.box(0, floor[3] + 0.14, depth / 2, w + 0.085, 0.064, depth + 0.13, 'metal:#867e74')
}

function glassDoors(k: Kit, x: number, w: number, tall = false) {
  const h = tall ? 7.48 : 3.44
  k.box(x, h / 2, 0.037, w, h, 0.103, bronze)
  panel(k, x, h / 2, 0.096, w - 0.16, h - 0.19, glazing)
  k.box(x, 1.284, 0.112, 0.102, 2.53, 0.083, bronze)
  k.box(x, 2.53, 0.113, w, 0.096, 0.096, bronze)
  for (const side of [-1, 1]) {
    k.box(x + side * w * 0.368, 1.69, 0.111, 0.064, 3.35, 0.066, bronze)
    k.box(x + side * 0.106, 1.1, 0.177, 0.03, 0.53, 0.039, 'metal:#d1cebf')
    for (const y of [0.844, 1.356]) panel(k, x + side * w * 0.189, y, 0.105, w * 0.31, 0.018, '#bab9ac')
  }
  if (tall) {
    for (const y of [3.46, 4.87]) k.box(x, y, 0.109, w, 0.105, 0.092, bronze)
    panel(k, x, 4.16, 0.104, w - 0.16, 1.3, 'glass:#2c353e')
  }
}

// Reused Examination Halls doorway between the two tall lights.
// https://www.phase-trans.msm.cam.ac.uk/2021/Dept/index.html (12 September 2020)
function portal(k: Kit) {
  k.box(0, 1.93, 0.053, 3.18, 3.92, 0.15, limestone)
  doubleDoor(k, 0, 0.115, 1.48, 2.18, '#d69b4f', '#a2682b')
  for (const s of [-1, 1]) {
    const x = s * 1.43
    k.box(s * 0.866, 1.14, 0.16, 0.135, 2.28, 0.103, weathered)
    k.box(x, 0.157, 0.105, 0.48, 0.314, 0.27, weathered)
    k.cyl(x, 1.95, 0.071, 0.161, 0.161, 3.29, limestone, 12)
    for (const y of [0.33, 3.53]) k.cyl(x, y, 0.056, 0.196, 0.196, 0.112, weathered, 12)
    k.box(x, 3.69, 0.107, 0.438, 0.172, 0.323, limestone)
    k.box(x, 3.82, 0.146, 0.515, 0.093, 0.336, weathered)
  }
  for (const y of [2.28, 2.404, 3.46]) k.box(0, y, 0.151, y === 2.28 ? 1.89 : 2.04, 0.105, 0.158, limestone)
  for (const x of [-0.55, 0, 0.55]) {
    panel(k, x, 2.942, 0.141, 0.439, 0.772, bronze)
    panel(k, x, 2.942, 0.15, 0.346, 0.67, 'glass:#44525b')
    panel(k, x, 2.942, 0.16, 0.024, 0.67, bronze)
    for (const y of [2.825, 3.052]) panel(k, x, y, 0.165, 0.346, 0.023, bronze)
  }
  arch(k, 0, 3.85, 0.194, 1.558, 0.804, 0.125, weathered, weathered)
  arch(k, 0, 3.85, 0.25, 1.665, 0.895, 0.077, limestone)
  // The shield, flanking scrolls and crown are simplified in low relief.
  for (const s of [-1, 1]) {
    k.cyl(s * 0.61, 4.018, 0.173, 0.214, 0.214, 0.091, limestone, 10, Math.PI / 2)
    k.cyl(s * 0.61, 4.018, 0.203, 0.126, 0.126, 0.052, weathered, 10, Math.PI / 2)
    k.box(s * 0.437, 3.728, 0.199, 0.75, 0.108, 0.121, limestone, 0, 0, s * 0.23)
  }
  k.box(0, 4.126, 0.226, 0.603, 0.59, 0.18, limestone)
  k.tri([-0.301, 3.836, 0.316], [0, 3.671, 0.316], [0.301, 3.836, 0.316], limestone)
  k.box(0, 4.447, 0.246, 0.754, 0.084, 0.176, weathered)
}

// The mapped pavement runs right up to the entrance. Keep the four uprights
// engaged against that line and span the entire recess with the upper floors.
function portico(k: Kit, w: number) {
  k.box(0, 3.78, 0.004, 3.99, 7.62, 0.091, concrete)
  k.at(0.116, 0, 0, 0, () => portal(k))
  for (const side of [-1, 1]) glassDoors(k, side * 3.81, 2.865, true)
  const depth = 4.944
  k.box(0, 12.59, depth / 2 - 0.052, w - 0.032, 8.19, depth + 0.104, gault)
  k.box(0, 8.05, depth / 2, w + 0.024, 1.294, depth + 0.08, soffit)
  k.box(0, 8.087, depth + 0.233, w + 0.056, 1.23, 0.432, concrete)
  for (let i = 0; i < 4; i++) {
    const x = ((i - 1.5) * (w - 0.239)) / 3
    k.box(x, 3.685, 0.092, 0.358, 7.6, 0.306, concrete)
    k.box(x, 8.038, depth / 2 + 0.302, 0.358, 1.356, depth + 0.643, concrete)
  }
  for (const s of [-1, 1]) {
    k.box(3.72 * s, 7.38, depth / 2, 1.618, 0.072, depth, 'metal:#746c61')
    for (const z of [0.7, 2.35, 4.0]) k.cyl(3.72 * s, 7.335, z, 0.102, 0.102, 0.032, '#fff3cc', 8)
  }
  k.at(0, 0, depth, 0, () => offices(k, w, 6, 1, true))
  k.at(-w / 2, 0, depth / 2, -Math.PI / 2, () => offices(k, depth, 2, 1, false, true))
}

function court(k: Kit, w: number) {
  const glazed = w - 2.52
  k.at((glazed - w) / 2, 0, 0, 0, () => {
    const step = (glazed - 0.324) / 5
    for (let i = 0; i <= 5; i++) k.box((i - 2.5) * step, 2.36, 0.092, 0.324, 5.035, 0.302, concrete)
    for (let i = 0; i < 5; i++) glassDoors(k, (i - 2) * step, step - 0.329)
    k.box(0, 4.082, 0.117, glazed - 0.32, 1.274, 0.153, soffit)
    k.box(0, 3.482, 0.092, glazed - 0.32, 0.106, 0.278, concrete)
    offices(k, glazed, 10, 0, true)
  })
  const x = w / 2 - 1.26
  for (const y of floor) k.box(x, y, 0.04, 2.52, 0.176, 0.147, concrete)
  k.box(x, 1.259, 0.072, 1.397, 2.558, 0.164, bronze)
  for (let j = 0; j < 13; j++) panel(k, x, 0.219 + j * 0.178, 0.166, 1.241, 0.073, vent)
}

export default {
  id: 'w665152264',
  name: 'New Museums Site examination portal',
  view: [149.96, 46.58, 140.08, 27.69, 7],
  wall: gault,
  roof: '#8f9090',
  roofRise: 0,
  facade(k, { a, w }) {
    switch (a[0]) {
      case 131.12:
        portico(k, w)
        break
      case 141.37:
        k.box(0, 3.72, 0.03, w, 7.58, 0.12, concrete)
        panel(k, 1.18, 5.929, 0.11, 1.78, 2.842, glazing)
        k.box(1.18, 4.561, 0.103, 1.92, 0.124, 0.13, bronze)
        break
      case 143.46:
        court(k, w)
        break
      case 159.65:
        // Stair at the court end and the near-blank east service wall below the offices.
        k.at(3.97, 0, 0, 0, () => offices(k, w - 7.94, 7, 0))
        k.box(0, 0.308, 0.027, w, 0.629, 0.108, weathered)
        for (const y of floor) k.box(-w / 2 + 3.967, y, 0.036, 7.94, 0.206, 0.183, concrete)
        break
      case 146.1:
        offices(k, w, 2, 0)
        break
      case 142.86:
        offices(k, w, 10, 0, false, true)
        break
      case 126.98:
        k.box(0, 16.703, 0.047, w, 0.201, 0.166, concrete)
        break
      case 118.15:
        k.at(-w / 2 + 2.48, 0, 0, 0, () => offices(k, 4.96, 2, 0, false, true))
        break
      case 125.29:
        // Clear of the lower lecture theatre roof on the Arts School side.
        k.at(w / 2 - 5.445, 0, 0, 0, () => offices(k, 10.89, 4, 0, false, true))
        break
    }
    return true
  },
  extra(k) {
    // Positions of the two raised roof strips from the EA one-metre profile.
    k.at(131.12, 0, 30.87, 0.435, () => {
      k.box(11.09, 17.578, -20.55, 8.62, 1.912, 5.946, 'metal:#aaa8a1')
      k.box(11.09, 18.583, -20.55, 8.83, 0.126, 6.008, 'metal:#747578')
      k.box(13.62, 17.342, -8.61, 4.61, 1.43, 11.26, soffit)
      k.box(13.65, 18.204, -8.61, 4.41, 0.41, 11.24, 'glass:#778892')
      for (let i = 0; i < 8; i++) k.box(13.65, 18.43, -13.98 + i * 1.53, 4.62, 0.073, 0.106, bronze)
    })
  },
} satisfies BuildingDetail
