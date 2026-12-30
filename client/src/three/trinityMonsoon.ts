import type { Kit } from './kit'
import { dressForm } from './blocks/displayForms'
import { clothingRail } from './trinityCases'

// Tilman2007, 23 May 2026. Four individual hoops behind straight glass,
// with a separate orange recess alongside the left display.
// https://commons.wikimedia.org/wiki/File:1356545_II_32,_TRINITY_STREET_Cambridge_20260523_0003.jpg
const wood = '#57342c',
  dark = '#332423',
  gold = 'metal:#d7ac62',
  brass = 'metal:#be9151'
const glass = 'plateGlass:#bdcdd1',
  stone = 'honedStone:#302e31'
const orange = '#d95022',
  oak = 'weatheredOak:#bb8550',
  plaster = 'render:#e1c5a4'
const top = 2.93,
  sill = 0.49,
  entrance = 1.34,
  recess = -0.88
const sides = [-1, 1]

function displayPlant(k: Kit, x: number) {
  type Point = [number, number, number]
  const z = 0.363
  k.cyl(x, 0.655, z, 0.161, 0.116, 0.328, '#ba7953', 10)
  k.cyl(x, 0.811, z, 0.178, 0.17, 0.056, '#df9864', 10)
  k.cyl(x, 0.841, z, 0.154, 0.154, 0.009, '#604133', 10)
  for (const [i, side] of [-1, 1, -1, 1, 0].entries()) {
    const dx = side * (0.216 - 0.027 * i)
    const top = 1.14 + 0.157 * i
    const depth = 0.29 + (i % 3) * 0.074
    k.rod(x, 0.827, z, x + dx, top, depth, 0.008, '#637345', 4)
    // Two folded blades on each shoot. Keep the leaves inside the shallow case.
    for (const s of [-1, 1]) {
      const drop = s === side ? 0.119 : 0.012
      const u = x + dx * (1 - drop / (top - 0.827))
      const v = top - drop
      const reach = 0.16 + 0.031 * Math.sin(1.63 * i + s)
      const root: Point = [u, v, depth]
      const crown: Point = [u + s * reach, v + 0.211, depth + 0.049]
      const vein: Point = [u + s * reach * 0.51, v + 0.14, depth + 0.074]
      for (const t of [-1, 1]) {
        const wing: Point = [u + s * (reach * 0.51 + t * 0.061), v + 0.131 - t * 0.043, depth]
        const paint = t < 0 ? '#759453' : '#355b3f'
        if (s === t) {
          k.tri(root, wing, vein, paint)
          k.tri(vein, wing, crown, paint)
        } else {
          k.tri(root, vein, wing, paint)
          k.tri(vein, crown, wing, paint)
        }
      }
    }
  }
}

// The arches stand on timber drums around the forms, inside the glazing.
function hoop(k: Kit, x: number, index: number) {
  const jacket = index === 2
  const cloth = ['#30273d', '#91bfae', '#34517a', '#c7523a'][index]
  const z = -0.37,
    light = '!#ffe3a3'
  k.cyl(x, 0.573, z, 0.419, 0.419, 0.167, oak, 20)
  k.cyl(x, 0.65, z, 0.423, 0.423, 0.024, brass, 20)
  for (const side of sides) k.rod(x + side * 0.385, 0.656, z, x + side * 0.385, 2.31, z, 0.018, light, 6)
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 12,
      b = ((i + 1) * Math.PI) / 12
    k.rod(
      x + 0.385 * Math.cos(a),
      2.31 + 0.385 * Math.sin(a),
      z,
      x + 0.385 * Math.cos(b),
      2.31 + 0.385 * Math.sin(b),
      z,
      0.018,
      light,
      6
    )
  }
  k.at(0, 0.662, z - 0.22, 0, () => dressForm(k, x, 0, cloth, jacket ? 'breton' : 'skirt'))
  if (!jacket) {
    // Extend the shared skirt to the ankle. Gold and ivory border prints.
    k.cyl(x, 1.018, z, 0.236, 0.281, 0.32, cloth, 18)
    for (const y of [0.89, 0.955]) k.cyl(x, y, z, 0.28, 0.282, 0.023, index === 1 ? '#ffe5ad' : '#f4c593', 18)
  }
}

function windowBay(k: Kit, left: number, right: number, index: number) {
  const x = (left + right) / 2,
    w = right - left
  const mid = (top + sill) / 2,
    h = top - sill
  k.box(x, 0.123, -0.356, w, 0.692, 1.062, stone)
  k.box(x, 0.468, -0.358, w + 0.03, 0.044, 1.095, 'metal:#bba688')
  k.box(x, mid, 0.151, w, h, 0.008, glass)
  for (const side of sides) {
    const u = x + (side * w) / 2
    k.box(u, mid, 0.147, 0.036, h, 0.047, brass)
    k.box(u, mid, -0.364, 0.008, h, 1.03, glass)
    k.box(u, mid, recess, 0.038, h, 0.04, brass)
    hoop(k, x + side * 0.49, index + (side > 0 ? 1 : 0))
  }
}

function frontage(k: Kit, w: number, jamb: number) {
  const left = -w / 2 + jamb,
    right = w / 2,
    c = jamb / 2
  k.box(c, 3.738, 0.069, w - jamb, 1.626, 0.207, wood)
  k.box(c, 3.357, 0.183, w - jamb - 0.29, 0.842, 0.039, '#252b37')
  for (const y of [2.934, 3.78, 4.504]) k.box(c, y, 0.188, w - jamb, 0.062, 0.135, dark)
  for (const side of sides) {
    const x = side === -1 ? left + 0.12 : right - 0.12
    k.box(x, 2.13, 0.14, 0.263, 4.62, 0.323, wood)
    k.box(x, 0.126, 0.162, 0.272, 0.703, 0.344, stone)
    for (const y of [2.94, 3.803, 4.411]) k.box(x, y, 0.18, 0.294, 0.061, 0.299, dark)
    k.sign(c + side * 2.88, 4.149, 0.186, 0.335, 0.23, '32', 'transparent', '#f0c17f', 0, {
      font: 'Georgia',
      border: false,
      raised: true,
    })
  }
  k.sign(c, 4.144, 0.188, 3.199, 0.469, 'MONSOON', 'transparent', '#f3ce88', 0, {
    font: 'Georgia',
    height: 0.91,
    tracking: 0.119,
    weight: 500,
    raised: true,
    border: false,
  })
  // Orange double-sided sign above the fascia.
  k.rod(0.536, 6.242, 0.143, 0.536, 6.242, 1.036, 0.026, iron)
  k.rod(0.536, 6.587, 0.141, 0.536, 6.242, 0.593, 0.018, iron)
  k.box(0.536, 5.81, 0.617, 0.038, 0.821, 0.806, orange)
  for (const side of sides)
    k.at(0.536, 5.81, 0.617, (side * Math.PI) / 2, () =>
      k.sign(0, 0, 0.022, 0.746, 0.139, 'MONSOON', 'transparent', dark, 0, { tracking: 0.08, border: false })
    )

  windowBay(k, -1.82, 0.63, 0)
  windowBay(k, 2.05, right - 0.27, 2)
  // The tiled recess beside the private door is distinct from the public entry.
  k.box(-2.382, 1.46, recess, 1.14, 2.94, 0.065, orange)
  k.box(-2.929, 1.46, -0.37, 0.053, 2.94, 1.08, orange)
  k.box(-2.93, 0.147, -0.38, 0.065, 0.622, 1.09, stone)
  k.box(right - 0.281, 1.458, -0.374, 0.067, 2.94, 1.073, wood)
  k.box(c, 2.949, -0.369, w - jamb - 0.39, 0.089, 1.109, dark)
  for (const [x, width] of [
    [-2.37, 1.1],
    [entrance, 1.42],
  ])
    k.box(x, -0.064, -0.356, width, 0.37, 1.062, 'honedStone:#a88f77')
  k.box(entrance, 1.529, recess, 1.411, 2.812, 0.008, glass)
  k.box(entrance, 2.482, recess, 1.419, 0.063, 0.085, dark)
  k.box(entrance, 1.31, recess, 0.049, 2.36, 0.071, brass)
  k.box(entrance, 0.174, recess, 1.418, 0.102, 0.075, brass)
  for (const side of sides) {
    const u = entrance + side * 0.114
    for (const depth of [-0.08, 0.08]) k.cyl(u, 1.245, recess + depth, 0.014, 0.014, 0.591, gold, 8)
    for (const y of [1.001, 1.497]) k.box(u, y, recess, 0.026, 0.027, 0.166, gold)
  }
}

const iron = 'metal:#312d30'
function rail(k: Kit, x: number, z: number, yaw: number, colour: number) {
  const shades = ['#62354c', '#c05034', '#e7c091', '#b99248', '#488673', '#9fb8bf', '#203458', '#ece3cc']
  k.at(x, 0, z, yaw, () => {
    k.box(0, 0.294, 0, 1.731, 0.364, 0.441, oak)
    for (const side of sides)
      clothingRail(
        k,
        side * 0.386,
        0,
        Array.from({ length: 6 }, (_, i) => shades[(colour + i + (side > 0 ? 2 : 0)) % shades.length])
      )
  })
}

export function monsoon(k: Kit, w: number, jamb: number) {
  frontage(k, w, jamb)
  // The rails, house monogram and plant are visible in the opening.
  // Fit the unobserved sales floor inside both surveyed party walls.
  k.box(0.62, 0.018, -4.174, 7.18, 0.206, 6.604, 'weatheredOak:#c9a682')
  k.box(0.62, 3.279, -4.157, 7.197, 0.146, 6.625, plaster)
  k.box(0.62, 3.013, -0.957, 7.183, 0.391, 0.175, wood)
  k.box(0.62, 1.638, -7.411, 7.196, 3.27, 0.127, plaster)
  for (const [x, yaw] of [
    [-2.947, Math.PI / 2],
    [4.181, -Math.PI / 2],
  ]) {
    k.box(x, 1.64, -4.18, 0.108, 3.27, 6.611, plaster)
    k.box(x, 1.542, -0.419, 0.107, 2.955, 0.958, wood)
    for (const [i, z] of [-2.312, -4.291, -6.242].entries()) rail(k, x + Math.sin(yaw) * 0.415, z, yaw, i * 2)
  }
  k.box(-0.362, 1.651, -5.138, 2.752, 3.18, 0.121, 'render:#b86944')
  k.sign(-0.362, 2.439, -5.073, 0.719, 0.747, '𝓜', 'transparent', dark, 0, {
    font: 'cursive',
    height: 1,
    border: false,
  })
  rail(k, -0.421, -4.748, 0, 4)
  k.at(0.415, -0.368, -4.111, 0, () => displayPlant(k, 0))
  k.box(2.497, 0.602, -5.846, 2.052, 0.96, 0.764, oak)
  k.box(2.497, 1.106, -5.846, 2.142, 0.052, 0.816, 'stone:#e5c898')
  k.box(2.943, 1.295, -5.847, 0.395, 0.356, 0.219, dark)
  for (const z of [-1.708, -3.824, -5.964])
    for (const x of [-1.287, 1.435, 3.042]) {
      k.cyl(x, 3.167, z, 0.092, 0.096, 0.075, iron, 8)
      k.cyl(x, 3.128, z, 0.081, 0.081, 0.012, '!#ffdfa0', 8)
    }
}
