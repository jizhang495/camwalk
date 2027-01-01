import type { Kit } from '../kit'
import { lining } from '../blocks/displayJoinery'
import { panel } from '../wallPanel'
import { pubBar, pubSnug } from './kiteTaprooms'
import { plate } from './magdaleneRiver'
import { outline } from './quaysideParts'

const walnut = 'weatheredOak:#5e3724'
const brass = 'metal:#b88a54'
const dark = 'enamel:#22292b'
const cream = '#e6dbc0'

export function pickerelWindow(k: Kit, l: number, r: number) {
  const c = (l + r) / 2,
    w = r - l
  k.box(c, 1.385, -0.156, w, 0.076, 0.278, dark)
  k.box(c, 1.259, 0.06, w + 0.102, 0.085, 0.23, dark)
  k.box(c, 0.692, 0.037, w, 1.173, 0.111, dark)
  k.box(c, 0.726, 0.11, w - 0.164, 0.804, 0.055, 'enamel:#38403d')
  k.box(c, 1.885, -0.057, w, 1.194, 0.009, 'plateGlass:#a0aaa3')
  // Frame the curved window heads individually, as in Capturing Cambridge.
  for (const x of [l, c, r]) k.box(x, 1.895, 0.018, 0.064, 1.184, 0.105, cream)
  for (const x of [(l + c) / 2, (c + r) / 2]) {
    const head = outline({ x, sill: 1.3, w: w / 2, h: 1.134, arch: 0.059 }).slice(2)
    plate(k, [[x - w / 4, 2.48], [x + w / 4, 2.48], ...head], [], cream, 0.034)
  }
  k.box(c, 1.329, 0.033, w, 0.07, 0.141, cream)
}

function pendant(k: Kit, x: number, z: number) {
  k.cyl(x, 2.236, z, 0.009, 0.009, 0.336, brass, 6)
  k.cyl(x, 2.048, z, 0.061, 0.106, 0.082, brass, 9)
  k.cyl(x, 1.958, z, 0.093, 0.179, 0.124, 'light:#ffda93', 10)
  k.cyl(x, 1.867, z, 0.169, 0.068, 0.074, 'light:#ffbc61', 10)
}

function highTable(k: Kit, x: number) {
  k.cyl(x, 1.036, -0.643, 0.362, 0.36, 0.048, walnut, 12)
  k.cyl(x, 0.516, -0.643, 0.048, 0.089, 1.016, walnut, 7)
  k.cyl(x, 0.031, -0.643, 0.154, 0.224, 0.062, brass, 8)
  k.box(x + 0.107, 1.223, -0.524, 0.206, 0.335, 0.027, '#21453a')
  for (const side of [-1, 1]) {
    const u = x + 0.447 * side
    k.cyl(u, 0.767, -1.024, 0.169, 0.17, 0.118, side === 1 ? '#8e392c' : '#c5883e', 10)
    k.cyl(u, 0.695, -1.024, 0.163, 0.141, 0.055, walnut, 9)
    for (const a of [-1, 1])
      for (const b of [-1, 1]) k.box(u + a * 0.105, 0.345, -1.024 + b * 0.104, 0.043, 0.683, 0.043, walnut)
  }
}

// Greene King's refurbished rooms. Use the dark counter, low red ceiling,
// brass pendants, varied chairs and framed pictures. The visible depth
// and turns into the yard are estimates, kept clear of the arch.
// https://www.greeneking.co.uk/pubs/cambridgeshire/pickerel-inn
export function pickerelRoom(k: Kit) {
  k.at(0, 0.124, 0, 0, () => {
    k.at(6.112, 0, -0.113, 0, () => lining(k, 8.191, 2.516, 5.029, '#37553e', 'weatheredOak:#986244'))
    k.box(6.098, 2.478, -2.62, 8.055, 0.053, 4.989, '#822c23')
    for (const z of [-0.766, -2.213, -4.382]) k.box(6.088, 2.372, z, 8.066, 0.157, 0.174, walnut)
    k.box(6.086, 1.573, -5.039, 7.975, 1.642, 0.044, '#713632')
    k.at(8.699, 0, -3.15, -Math.PI / 2, () => pubBar(k, 3.137, '#503332', 4))
    for (const x of [3.528, 5.853]) k.at(x, 0, -4.267, 0, () => pubSnug(k, '#656342'))
    for (const x of [4.71, 7.647]) highTable(k, x)
    for (const x of [4.123, 5.386, 7.38, 8.514]) pendant(k, x, -0.76)
    for (const z of [-2.411, -3.981]) pendant(k, 8.297, z)
    for (let i = 0; i < 7; i++) {
      const x = 2.845 + 0.694 * i,
        y = 1.627 + (i % 2) * 0.18,
        h = i % 2 ? 0.497 : 0.641
      k.box(x, y, -4.983, 0.575, h, 0.046, brass)
      panel(k, x, y, -4.956, 0.49, h - 0.08, cream)
      panel(k, x, y, -4.951, 0.363, h - 0.197, i % 3 ? '#674534' : '#655d48')
    }
  })
}
