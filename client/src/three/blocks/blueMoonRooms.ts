import type { Kit } from '../kit'
import { bistro } from './displayJoinery'
import { bottleShelf } from './norfolkJoinery'

// Two bars and a performance room before redecoration. The instrument
// positions, fittings and design of the unusual clock are estimates.
// https://camra.org.uk/pubs/blue-moon-cambridge-131216
// https://cambridgefoodies.me.uk/2023/12/27/oscars-lockdown-pizza-the-blue-moon-pub/
const brass = 'metal:#c99558'
const steel = 'metal:#c0c0bc'
const oak = '#935c36'
const dark = '#4c2c23'
const black = '#28232a'
const ivory = '#f5dfb6'
const red = '#88393d'
const badges = ['#33939c', '#c85f44', '#eba430', '#5670a3', '#ab5584', '#529951']

function pumps(k: Kit, n: number) {
  const half = n * 0.106
  k.box(0, 1.101, 0, 2 * half + 0.15, 0.022, 0.24, steel)
  for (const s of [-1, 1]) k.cyl(s * half, 1.294, 0, 0.038, 0.038, 0.408, brass, 7)
  k.rod(-half, 1.489, 0, half, 1.489, 0, 0.05, brass, 8)
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * 0.212 - half
    k.cyl(x, 1.405, -0.05, 0.02, 0.016, 0.16, steel, 6)
    k.cyl(x, 1.49, 0.048, 0.081, 0.081, 0.055, black, 10, Math.PI / 2)
    k.cyl(x, 1.49, 0.079, 0.069, 0.069, 0.009, badges[i % badges.length], 10, Math.PI / 2)
    k.box(x, 1.49, 0.086, 0.088, 0.018, 0.005, ivory, 0, 0, 0.2)
  }
}

function bar(k: Kit, width: number, seats: number) {
  k.box(0, 0.51, 0, width, 1.02, 0.68, dark)
  k.box(0, 1.055, 0, width, 0.07, 0.8, oak)
  k.box(0, 0.904, 0.351, width, 0.032, 0.035, brass)
  for (let i = 0; i < seats; i++) {
    const x = ((i + 0.5) / seats - 0.5) * width
    k.box(x, 0.47, 0.35, width / seats - 0.085, 0.71, 0.02, '#785239')
    k.cyl(x, 0.025, 0.771, 0.153, 0.192, 0.05, black, 8)
    k.cyl(x, 0.378, 0.771, 0.039, 0.039, 0.658, steel, 6)
    k.cyl(x, 0.746, 0.771, 0.188, 0.186, 0.078, red, 10)
  }
  pumps(k, seats > 3 ? 8 : 5)
}

function clock(k: Kit) {
  k.cyl(0, 0, 0.037, 0.412, 0.412, 0.074, brass, 20, Math.PI / 2)
  k.cyl(0, 0, 0.078, 0.377, 0.377, 0.014, '#212e4a', 20, Math.PI / 2)
  k.cyl(-0.081, 0.02, 0.09, 0.24, 0.24, 0.009, '#efbc64', 16, Math.PI / 2)
  k.cyl(0.006, 0.079, 0.102, 0.233, 0.233, 0.018, '#212e4a', 16, Math.PI / 2)
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6
    k.box(0.334 * Math.sin(a), 0.334 * Math.cos(a), 0.095, 0.014, 0.04, 0.02, ivory, 0, 0, -a)
  }
  k.rod(-0.186, 0.197, 0.13, 0, 0, 0.13, 0.012, ivory, 5)
  k.rod(0.142, 0.075, 0.13, 0, 0, 0.13, 0.014, ivory, 5)
  k.cyl(0, 0, 0.136, 0.025, 0.025, 0.016, brass, 8, Math.PI / 2)
}

// A string of coloured bulbs loops from beam to beam.
function festoon(k: Kit) {
  const length = 5.38
  const n = 12
  const height = (i: number) => 2.93 - 0.43 * Math.sin((Math.PI * i) / n)
  for (let i = 0; i < n; i++) {
    const x = (i / n - 0.5) * length
    k.rod(x, height(i), 0, x + length / n, height(i + 1), 0, 0.012, black, 4)
    k.cyl(
      x,
      height(i) - 0.052,
      0,
      0.032,
      0.055,
      0.105,
      ['light:#ffce81', 'light:#ef786d', 'light:#82c3d1'][i % 3],
      7
    )
  }
}

function table(k: Kit, pizza: boolean) {
  bistro(k, oak, red)
  for (const s of [-1, 1]) {
    k.cyl(s * 0.245, 0.831, -0.085, 0.049, 0.036, 0.162, '#c78130', 7)
    k.cyl(s * 0.245, 0.92, -0.085, 0.049, 0.049, 0.016, ivory, 7)
  }
  if (pizza) {
    k.cyl(-0.072, 0.766, 0.046, 0.162, 0.162, 0.032, '#d29d57', 10)
    k.cyl(-0.072, 0.785, 0.046, 0.14, 0.14, 0.008, '#edc568', 10)
    for (const a of [0, 1.2, 2.4, 3.6, 4.8])
      k.cyl(-0.072 + 0.089 * Math.cos(a), 0.792, 0.046 + 0.089 * Math.sin(a), 0.031, 0.031, 0.007, '#a54431', 6)
  }
}

function stage(k: Kit) {
  k.box(0, 0.122, 0, 5.6, 0.244, 2.45, black)
  k.box(0, 1.617, -1.16, 5.6, 2.746, 0.13, '#34263e')
  k.box(0, 2.887, -0.718, 5.23, 0.082, 0.08, black)
  for (const i of [-2, -1, 0, 1, 2]) {
    k.cyl(i * 1.18, 2.751, -0.718, 0.085, 0.126, 0.199, black, 8, -0.27)
    k.cyl(i * 1.18, 2.65, -0.69, 0.118, 0.118, 0.018, i % 2 ? 'light:#97a7ef' : 'light:#ee85c9', 8, -0.27)
  }
  // Bass drum, mounted toms, brass cymbals, PA stacks and a boom stand.
  k.cyl(0, 0.541, 0, 0.296, 0.296, 0.413, red, 12, Math.PI / 2)
  k.cyl(0, 0.541, 0.213, 0.297, 0.297, 0.018, steel, 12, Math.PI / 2)
  k.cyl(0, 0.541, 0.227, 0.269, 0.269, 0.013, black, 12, Math.PI / 2)
  for (const s of [-1, 1]) {
    k.cyl(s * 0.183, 0.865, -0.05, 0.163, 0.163, 0.23, red, 9)
    k.cyl(s * 0.183, 0.986, -0.05, 0.165, 0.165, 0.016, ivory, 9)
    k.cyl(s * 0.602, 0.784, -0.266, 0.017, 0.017, 1.08, steel, 6)
    k.cyl(s * 0.602, 1.32, -0.266, 0.04, 0.224, 0.045, brass, 11)
    k.box(s * 2.45, 0.812, 0.2, 0.5, 1.136, 0.484, black)
    for (const y of [0.552, 1.066]) k.cyl(s * 2.45, y, 0.459, 0.184, 0.184, 0.036, '#484650', 12, Math.PI / 2)
  }
  k.cyl(-0.65, 0.265, 0.69, 0.153, 0.153, 0.042, black, 8)
  k.cyl(-0.65, 0.95, 0.69, 0.016, 0.016, 1.388, steel, 6)
  k.rod(-0.65, 1.61, 0.69, -0.339, 1.81, 0.69, 0.018, black, 6)
  k.rod(-0.402, 1.775, 0.69, -0.29, 1.844, 0.69, 0.037, black, 7)
}

export function moonRooms(k: Kit) {
  // Leave a view of the drum kit between the two taprooms.
  for (const [a, b] of [
    [-5.83, -1.37],
    [1.37, 6.675],
  ]) {
    const z = -10.96
    k.box((a + b) / 2, 1.5, z, b - a, 3, 0.14, '#a87755')
    k.box((a + b) / 2, 0.492, z, b - a, 0.984, 0.21, dark)
    k.box((a + b) / 2, 1.009, z, b - a, 0.052, 0.27, oak)
  }
  k.box(0, 2.695, -10.96, 2.74, 0.61, 0.14, dark)
  for (const x of [-1.43, 1.43]) k.box(x, 1.2, -10.96, 0.13, 2.4, 0.23, dark)
  k.at(-3.6, 1.85, -10.89, 0, () => clock(k))
  for (const [i, x] of [-4.93, -2.27, 2.28, 3.38, 4.48, 5.58].entries()) {
    k.box(x, 1.811, -10.852, 0.766, 1.057, 0.071, dark)
    k.box(x, 1.811, -10.812, 0.678, 0.968, 0.016, i % 2 ? black : ivory)
    k.cyl(x, 1.835, -10.798, 0.235, 0.235, 0.018, badges[i], 10, Math.PI / 2)
    for (const y of [1.471, 2.179]) k.box(x, y, -10.795, 0.544, 0.05, 0.02, i % 2 ? ivory : black)
  }
  // The short return puts a bank of pump badges in the right-hand light.
  k.at(4.75, 0, -1.85, 0, () => bar(k, 2.6, 3))
  for (const z of [-5.1, -14.47]) {
    k.at(3.85, 0, z, -Math.PI / 2, () => bar(k, 5.7, 6))
    k.at(6.234, 0, z + 1.146, -Math.PI / 2, () => bottleShelf(k, 3.21, dark))
  }
  for (const [i, [x, z]] of [
    [-4.68, -1.61],
    [-2.16, -1.69],
    [-3.65, -4.55],
    [-0.37, -5.37],
    [-3.7, -8.32],
    [-2.75, -13.1],
    [-2.68, -15.95],
  ].entries())
    k.at(x, 0, z, i % 2 ? -0.23 : 0.086, () => table(k, i % 3 === 0))
  for (const z of [-1.43, -5.28, -13.94]) {
    k.box(0, 2.943, z, 11.18, 0.114, 0.17, dark)
    for (const x of [-2.69, 2.69]) k.at(x, 0, z, 0, () => festoon(k))
  }
  k.at(1.15, 0, -21.435, 0, () => stage(k))
}
