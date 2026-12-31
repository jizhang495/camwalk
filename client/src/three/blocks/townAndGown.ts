import type { Kit } from '../kit'
import { bistro } from './displayJoinery'
import { stool } from './regentBars'
import { pubBar } from './stAndrewBar'

const oak = 'weatheredOak:#a2693c'
const walnut = '#543224'
const brass = 'metal:#cf9a52'
const wine = '#883040'
const honey = 'light:#ffd796'
const sides = [-1, 1]

// McMullen’s photographs show red stools, the lit bank of bottles and
// pendant lights. The right-hand bar and split-level seating follow the
// visitor account. Heights and the barrel booth positions are estimates.
// https://www.mcmullens.co.uk/app/uploads/2024/11/TG-Function-Pack-1.pdf
// https://www.pubsgalore.co.uk/pubs/69038/
// https://cambsedition.co.uk/arts-culture/the-town-and-gown/
function barrelBooth(k: Kit) {
  // Two binding hoops around the oak stave roof. Open below the spring
  // line so the seats remain visible through the glazed entrance.
  for (const s of sides) {
    k.box(s * 1.059, 0.617, 0, 0.087, 1.234, 1.802, oak)
    k.box(s * 0.804, 0.219, 0, 0.42, 0.438, 1.703, walnut)
    k.box(s * 0.799, 0.476, 0, 0.453, 0.078, 1.717, wine)
    k.box(s * 0.978, 0.754, 0, 0.109, 0.514, 1.725, wine, 0, 0, -s * 0.113)
  }
  for (let i = -6; i <= 6; i++) {
    const a = (Math.PI * i) / 13
    k.box(1.059 * Math.sin(a), 1.231 + 1.059 * Math.cos(a), 0, 0.268, 0.094, 1.802, oak, 0, 0, -a)
    for (const z of [-0.657, 0.657])
      k.box(1.011 * Math.sin(a), 1.231 + 1.011 * Math.cos(a), z, 0.254, 0.03, 0.068, brass, 0, 0, -a)
  }
  k.cyl(0, 1.983, 0, 0.016, 0.016, 0.494, brass, 6)
  k.ball(0, 1.732, 0, 0.112, 0.123, 0.112, honey)
  k.box(0, 0.362, 0, 0.142, 0.724, 0.62, walnut)
  k.box(0, 0.756, 0, 0.657, 0.064, 1.537, oak)
}

export function townAndGown(k: Kit, w: number) {
  const depth = 8.25
  const rise = 0.372
  const left = -w / 2
  k.box(0, -0.029, -depth / 2, w, 0.058, depth, walnut)
  k.box(0, 3.851, -depth / 2, w, 0.092, depth, '#382929')
  k.box(0, 1.9, 0.04 - depth, w, 3.81, 0.08, '#313634')
  for (const s of sides) k.box(s * (w / 2 - 0.041), 1.9, -depth / 2, 0.082, 3.81, depth, 'brick:#8e6152')
  // Raised dining floor at the left. Return the lower step to the doorway.
  const platform = -left - 1.476
  k.box(left + platform / 2, rise / 2, -4.383, platform, rise, 7.572, oak)
  k.box(left + platform / 2, rise / 4, -0.437, platform, rise / 2, 0.32, oak)
  k.box(-1.316, rise / 4, -4.223, 0.32, rise / 2, 7.892, oak)
  for (const x of [-5.17, -2.776]) {
    k.at(x, rise, -6.9, 0, () => barrelBooth(k))
    k.at(x, rise, -2.243, 0, () => bistro(k, oak, '#75536f'))
  }

  k.at(3.081, 0, -6.516, 0, () => pubBar(k, 6.29, walnut))
  for (let i = 0; i < 7; i++) stool(k, 0.503 + 0.868 * i, -5.586, 0.731, wine)
  for (const x of [1.871, 4.966]) {
    k.at(x, 0, -1.583, 0, () => bistro(k, oak, wine))
    k.cyl(x, 2.874, -7.57, 0.396, 0.396, 1.45, 'metal:#b26c41', 12, 0, 0, Math.PI / 2)
    for (const s of sides) k.cyl(x + s * 0.473, 2.874, -7.57, 0.407, 0.407, 0.064, brass, 12, 0, 0, Math.PI / 2)
  }
  for (const x of [-5.17, -2.776, 0.578, 2.726, 5.047]) {
    const z = x < 0 ? -2.243 : -4.653
    k.box(x, 3.075, z, 0.018, 1.473, 0.018, brass)
    k.cyl(x, 2.288, z, 0.067, 0.232, 0.191, brass, 10)
    k.ball(x, 2.184, z, 0.092, 0.105, 0.092, honey)
  }
}
