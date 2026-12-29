import type { Kit } from '../kit'
import { walls } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// Mr Ignavy, 12 August 2026, https://www.geograph.org.uk/photo/8383167
// Geometry of the six recessed screens and the other three elevations
// is in regional/streets/w834716398.ts. X starts at the left street corner.
const stock = 'stock:#deccb4:#afa18d:0.74'
const stripe = 'brick:#b3917e:#9d8d7e:0.7'
const casing = 'enamel:#59616a'
const shadow = 'enamel:#292e34'

function pier(k: Kit, x: number, base: number, w: number) {
  k.box(x, (3.62 + base) / 2, 0.088, w, 3.62 - base, 0.16, stock)
  for (const y of [0.69, 2.01, 3.36]) k.box(x, y, 0.177, w, 0.14, 0.026, stripe)
  k.box(x, 5.18, 0.088, w, 1.52, 0.16, stock)
  k.box(x, 4.84, 0.176, w, 0.19, 0.03, stripe)
  k.box(x, 5.5, 0.19, w, 0.84, 0.075, 'stone:#bba886')
  // Small round relief set into the head of each pier.
  k.cyl(x, 5.54, 0.24, 0.215, 0.215, 0.038, 'stone:#837459', 12, Math.PI / 2)
  k.cyl(x, 5.54, 0.264, 0.177, 0.177, 0.024, 'stone:#baa687', 12, Math.PI / 2)
}

// A continuous shallow reveal behind the clear street screens. The source
// shows ceiling strips and low rails. Keep the fittings in shade and avoid
// guessing brands or the layout deeper in the shop.
function displays(k: Kit, w: number, base: number) {
  const recess = '#171b1c'
  k.box(w / 2, 1.95, -1.43, w - 1.24, 3.9, 0.08, recess)
  for (const x of [0.64, w - 0.64]) k.box(x, 1.95, -0.81, 0.04, 3.9, 1.17, recess)
  for (const y of [0.06, 3.84]) k.box(w / 2, y, -0.81, w - 1.32, 0.12, 1.17, '#30302b')
  // The lamp housings are set behind the fanlights. The projecting
  // canopy shades the upper row, leaving occasional highlights visible.
  k.box(w / 2, 3.59, -0.97, w - 1.32, 0.35, 0.121, recess)
  for (let i = 0; i < 15; i++) {
    const x = 2.01 + i * 2.56
    k.box(x, 3.37, -0.97, 1.52, 0.105, 0.23, '#464944')
    k.box(x, 3.317, -0.951, 1.37, 0.029, 0.207, '#ece9d9')
  }
  for (const [x, length, h] of [
    [3.28, 3.93, 1.11],
    [10.39, 4.45, 0.93],
    [17.25, 3.48, 1.28],
    [22.37, 3.92, 1.03],
    [30.26, 4.15, 0.88],
    [35.46, 3.98, 1.16],
  ]) {
    k.box(x, h / 2 + 0.12, -0.95, length, h, 0.71, '#303533')
    k.box(x, h + 0.13, -0.94, length + 0.06, 0.047, 0.76, '#5b5c53')
    k.box(x, h - 0.27, -0.577, length, 0.054, 0.04, '#595448')
  }
  // Low bright protective rail just outside the middle run of glass.
  const rail = 'metal:#adaea7'
  for (const x of [16.45, 22.97, 29.62]) {
    k.box(x, 0.55, 0.136, 5.37, 0.05, 0.05, rail)
    for (const dx of [-2.54, -0.85, 0.85, 2.54])
      k.box(x + dx, (0.53 + base) / 2, 0.136, 0.046, 0.53 - base, 0.046, rail)
  }
}

function frontage(k: Kit, w: number, base: number) {
  displays(k, w, base)
  for (const x of [0.46, 6.84, 13.24, 19.64, 26.29, 32.94, w - 0.46])
    pier(k, x, base, x < 1 || x > w - 1 ? 0.92 : 0.96)
  // The upper shadow line is a separate, much shallower projection.
  k.box(w / 2, 6.6, 0.21, w + 0.55, 1.24, 0.43, 'enamel:#394049')
  k.box(w / 2, 5.94, 0.23, w + 0.5, 0.1, 0.51, shadow)
  k.box(w / 2, 7.24, 0.33, w + 0.91, 0.16, 0.69, shadow)
  k.box(w / 2, 7.39, 0.34, w + 1.16, 0.14, 0.74, casing)

  // Join the overhang above the parking approach to the long panelled
  // fascia. Leave the corner beneath it open. The return depth is estimated.
  const tip = w + 3.66
  const soffit = 'metal:#aca89e'
  k.box(tip / 2, 3.67, 0.99, tip, 0.1, 2.04, soffit)
  k.box(tip / 2, 4.055, 1.015, tip, 0.67, 2.08, casing)
  k.box(tip / 2, 4.43, 1.035, tip, 0.08, 2.13, 'metal:#7d8387')
  for (let i = 1; i < 13; i++) k.box((tip * i) / 13, 4.04, 2.062, 0.046, 0.74, 0.026, shadow)
  k.box(w + 1.83, 3.67, -5.48, 3.66, 0.1, 10.9, soffit)
  k.box(w + 1.83, 4.055, -5.475, 3.66, 0.67, 10.9, casing)
  k.box(w + 1.83, 4.43, -5.48, 3.66, 0.08, 10.9, 'metal:#7d8387')
}

export default {
  id: 'w3875475',
  name: 'Aldi, Newmarket Road',
  aliases: ['Aldi'],
  // Through the gap between the shelter and the car park sign.
  view: [2064.74, -858.86, 2053.48, -863.54, 3.47],
  extra(k, site, h) {
    walls(k, site, h, ({ w }, base, i) => {
      if (i === 0) k.at(-w / 2, 0, 0, 0, () => frontage(k, w, base))
    })
  },
} satisfies BuildingDetail
