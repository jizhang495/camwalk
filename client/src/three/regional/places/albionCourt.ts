import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { footwayBack, forecourt } from '../footwayBack'
import { sheet } from '../homeFinish'
import { noWaiting } from '../laidPavement'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { cycleStand, lightBicycle } from '../stEdmundsCycles'
import { at, bicycle, hoops, posts, trailer, yaw } from './plans/albionCourt'

// The club yard in July 2024. The narrow posts are confined to the
// serving side of a mobile kitchen. The brand and menu can change.
// https://www.geograph.org.uk/photo/7831969
const steel = 'metal:#bcbcb9'
const painted = 'enamel:#212a36'
const rubber = '#1b1b20'
const tar = 'asphalt:#b9b4ab'

function level(k: Kit, [x, z]: Vec2, draw: () => void) {
  rigid(k, k.ground(x, z), () => k.at(x, 0.014, z, yaw, draw))
}

function kitchen(k: Kit) {
  // The body stops short of the serving hatch, leaving space for the
  // shadowed preparation surface, the pans and the service shelf.
  k.box(0, 1.454, -0.243, 3.68, 2.094, 1.326, painted)
  for (const [y, h] of [
    [0.808, 0.804],
    [2.347, 0.31],
  ])
    k.box(0, y, 0.674, 3.678, h, 0.508, painted)
  for (const [x, w] of [
    [-1.605, 0.47],
    [1.324, 1.036],
  ])
    k.box(x, 1.701, 0.674, w, 0.986, 0.508, painted)
  for (let i = 0; i < 6; i++) sheet(k, -1.838, 1.838, 0.483 + i * 0.122, 0.49 + i * 0.122, 0.929, '#363d45')
  for (const x of [-1.824, 1.824]) k.box(x, 1.457, 0.934, 0.044, 2.116, 0.04, steel)
  for (const y of [0.424, 2.505]) k.box(0, y, 0.013, 3.71, 0.041, 1.869, steel)
  for (const x of [-1.36, 0.794]) {
    k.box(x, 1.692, 0.94, 0.036, 1.008, 0.039, steel)
    k.rod(x, 1.71, 0.939, x, 2.103, 1.234, 0.011, steel, 4)
  }
  k.box(-0.28, 2.139, 1.163, 2.213, 0.058, 0.513, steel, 0.206)
  k.box(-0.28, 1.202, 0.88, 2.307, 0.049, 0.89, steel)
  k.box(-0.28, 1.698, 0.464, 2.134, 0.964, 0.061, '#151821')
  k.box(-0.28, 1.688, 0.547, 2.123, 0.057, 0.138, steel)
  for (let i = 0; i < 4; i++) {
    const x = -1.066 + i * 0.317
    k.box(x, 1.316, 0.733, 0.273, 0.167, 0.32, 'metal:#717676')
    k.box(x, 1.41, 0.732, 0.306, 0.028, 0.347, steel)
    k.box(x, 1.436, 0.745, 0.085, 0.026, 0.043, rubber)
  }
  for (const [i, paint] of ['#cf9241', '#d3b981', '#b55035', '#b3c168'].entries()) {
    k.cyl(0.152 + i * 0.136, 1.381, 0.732, 0.052, 0.054, 0.312, paint, 7)
    k.cyl(0.152 + i * 0.136, 1.567, 0.732, 0.018, 0.036, 0.064, '#f0eadc', 6)
  }
  for (const x of [1.103, 1.514]) {
    k.box(x, 1.725, 0.956, 0.354, 1.11, 0.028, rubber)
    for (let i = 0; i < 11; i++)
      sheet(
        k,
        x - 0.138,
        x + (i % 2 ? 0.137 : 0.079),
        2.158 - i * 0.086,
        2.176 - i * 0.086,
        0.974,
        i % 4 ? '#cfcfcf' : '#eaae52'
      )
  }
  // Tandem wheels, drawbar and the silver service cabinet at the other end.
  k.box(0, 0.382, 0, 3.55, 0.144, 1.573, rubber)
  for (const s of [-1, 1]) {
    for (const x of [-0.389, 0.316]) {
      k.cyl(x, 0.284, s * 0.887, 0.284, 0.284, 0.165, rubber, 16, Math.PI / 2)
      k.cyl(x, 0.284, s * 0.976, 0.16, 0.16, 0.029, steel, 12, Math.PI / 2)
      k.cyl(x, 0.284, s * 0.998, 0.058, 0.058, 0.043, 'metal:#797976', 9, Math.PI / 2)
    }
    k.box(-0.04, 0.62, s * 0.957, 1.44, 0.051, 0.131, painted)
    k.rod(-1.684, 0.373, s * 0.483, -2.432, 0.361, 0, 0.049, steel, 4)
  }
  k.cyl(-2.28, 0.282, 0, 0.028, 0.028, 0.55, steel, 6)
  k.box(2.192, 1.273, -0.116, 0.702, 1.79, 1.424, 'metal:#9c9b98')
}

export default {
  *paint(k) {
    const back = footwayBack('w44367572', -1)
    terrain(k, () => forecourt(back, [at(0, 8.38), at(17.357, 8.38)], (a, b, c) => k.tri(a, b, c, tar)))
    for (let i = 0; i < 4; i++) {
      const l = i * 4.34,
        r = l + 4.34
      pave(k, [at(l, -0.047), at(r, -0.047), at(r, 9.377), at(l, 9.377)], 0.012, tar)
    }
    noWaiting(k, [at(0, 11.173), at(7.05, 11.207), at(17.36, 11.36)], 1)
    yield
    level(k, trailer, () => kitchen(k))
    yield
    for (const p of hoops) level(k, p, () => cycleStand(k, 0, 0))
    level(k, bicycle, () => k.at(0, 0, 0, -0.052, () => lightBicycle(k, 3)))
    for (const p of posts) level(k, p, () => k.cyl(0, 0.48, 0, 0.039, 0.039, 1.06, 'metal:#656867', 7))
  },
} satisfies Place
