import { rigid, terrain } from '../../kit'
import type { Place } from '../placePainters'
import { cycleStand, hedge, pave, shrub } from '../placeParts'
import { barFence, cycleStand as occupiedStand } from '../stEdmundsCycles'
import { at, cabinet, classroomStands, hedges, railings, stands } from './plans/morleyGarden'

// Morley Memorial, looking north from Blinco Grove. The 2016 view has
// a paved space at the office and the 2018 one low planting. The stand
// count and arrangement, lawn edges, post centres and name board are
// estimates. Leave the main path clear between the two planted areas.
// https://www.geograph.org.uk/photo/4928481
// https://www.geograph.org.uk/photo/5866508
// https://www.geograph.org.uk/photo/6033377
// https://www.joonsquare.co.uk/schools/morley-memorial-primary-school-cambridge-eng
// October 2024, looking up Baldock Way. Hedges inside the railings
// and trees above them. Cut heights and the eastern return estimated.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=0pLCurFJSybpbozT6jwvFg&heading=348.3
const green = 'enamel:#305944'
const place: Place = {
  *paint(k) {
    pave(k, [at(0.86, 7.03), at(8.04, 7.03), at(8.04, 10.18), at(0.86, 10.18)], -0.033, 'pavers:#b5ad9c')
    pave(k, [at(8.84, 0.02), at(15.81, 0.02), at(15.81, 2.86), at(8.84, 2.86)], -0.037, 'flags:#c8bfaf')
    yield
    for (const u of stands) {
      const [x, z] = at(u, 8.63)
      terrain(k, () => k.at(x, 0, z, 0.17047, () => cycleStand(k, 0, 0, green)))
      yield
    }
    for (const u of [0.24, 3.69, 7.24, 10.86, 13.94, 17.49, 21.04, 24.59]) {
      const [x, z] = at(u, 10.68)
      terrain(k, () =>
        k.at(x, 0, z, 0.17047, () => {
          k.box(0, 0.689, 0, 0.082, 1.56, 0.082, green)
          k.box(0, 1.487, 0, 0.113, 0.062, 0.113, green)
          if (u === 10.86) {
            k.box(-1.781, 1.113, 0.089, 3.03, 0.846, 0.097, green)
            k.sign(-1.781, 1.272, 0.147, 2.794, 0.313, 'Morley Memorial', 'transparent', '#f3efde', 0, {
              font: 'Arial,sans-serif',
              weight: 600,
            })
            k.sign(-1.781, 0.942, 0.147, 2.164, 0.244, 'Primary School', 'transparent', '#f3efde', 0, {
              font: 'Arial,sans-serif',
              weight: 500,
            })
          }
        })
      )
    }
    yield
    for (const [, line, depth, high] of hedges) {
      hedge(k, line, high, depth, '#52733e')
      yield
    }
    // The open side of the yard and the bicycles are visible in Sutton's
    // 23 January 2025 view. Keep the existing 1.35 m flagged gate path
    // between the two patches of darker hardstanding.
    // https://www.geograph.org.uk/photo/7962942
    const tarmac = 'asphalt:#887f74'
    pave(
      k,
      [
        at(48.13, 3.91),
        at(58.59, 3.89),
        at(58.63, 5.42),
        at(61.425, 5.42),
        at(61.425, 10.68),
        at(53.22, 10.68),
        at(53.22, 9.54),
        at(48.13, 9.54),
      ],
      -0.024,
      tarmac
    )
    pave(k, [at(62.775, 5.42), at(66.5, 5.42), at(66.5, 10.68), at(62.775, 10.68)], -0.024, tarmac)
    yield
    for (const [, [a, b], , high] of railings) {
      barFence(k, a[0], a[1], b[0], b[1], high)
      yield
    }
    // Green louvred cabinet just outside the school rail. The adjacent
    // numbered pier belongs to the neighbouring garden.
    rigid(k, k.ground(...cabinet), () =>
      k.at(cabinet[0], 0, cabinet[1], 0.17047, () => {
        const skin = 'enamel:#355652'
        const dark = '#172e2d'
        k.box(0, 0.388, 0, 0.78, 0.92, 0.314, skin)
        k.box(0, 0.848, 0, 0.814, 0.05, 0.346, 'enamel:#53706c')
        for (const x of [-0.18, 0.18]) k.box(x, 0.51, 0.157, 0.332, 0.575, 0.008, dark)
        k.box(0.389, 0.51, 0, 0.009, 0.575, 0.25, dark)
        for (let i = 0; i < 7; i++) {
          const y = 0.279 + i * 0.081
          k.box(0, y, 0.168, 0.71, 0.038, 0.029, skin, 0.39)
          k.box(0.404, y, 0, 0.029, 0.038, 0.25, skin, 0, 0, -0.39)
        }
        k.box(0, 0.51, 0.175, 0.027, 0.604, 0.028, skin)
      })
    )
    yield
    for (const [i, { u, v, bikes }] of classroomStands.entries()) {
      const [x, z] = at(u, v)
      rigid(k, k.ground(x, z) - 0.024, () =>
        k.at(x, 0, z, 0.17047 + Math.PI / 2, () => occupiedStand(k, 1 + i * 3, bikes))
      )
      yield
    }
    for (const [u, v, h] of [
      [1.47, 1.21, 0.81],
      [2.34, 1.25, 0.72],
      [7.28, 1.33, 0.98],
      [8.08, 1.54, 0.83],
      [15.96, 6.6, 0.84],
      [17.11, 7.21, 0.94],
      [18.25, 7.13, 1.12],
      [19.62, 7.53, 0.79],
      [22.68, 1.26, 0.94],
      [23.71, 1.23, 0.84],
    ]) {
      shrub(k, ...at(u, v), h, h > 0.9 ? '#5a743d' : '#788963')
      yield
    }
  },
}
export default place
