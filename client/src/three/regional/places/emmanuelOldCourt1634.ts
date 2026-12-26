import type { Place } from '../placePainters'
import type { Kit } from '../../kit'
import { type Hole, archBand, band, lining, panel, pierced } from '../libraryParts'
import { grid } from '../parkSideLights'
import { type P3, sheet, threshold, walls } from '../placeParts'

// The red brick range of 1633–34 between Front Court and South Court.
// Two arched entries and white timber lights in the April 2000 photograph.
// https://www.cambridge2000.com/cambridge2000/html/0004/P4060472.html
// Dutch gables described by the Cambridgeshire Gardens Trust, May 2017, p.15.
// https://cambridgeshiregardenstrust.org.uk/wp-content/uploads/2019/11/cambridgeshire_gardens_trust_newsletter_2017_05-1.pdf#page=15
// Approximate stepped coping, hearth groups, rear openings and door colours.
// Leave the north-west join to Front Court solid.
const brick = 'brick:#aa664f',
  tile = 'slate:#915543',
  stone = 'stone:#d9c6a6',
  frame = '#efeadb'

function entry(k: Kit, holes: Hole[], x: number, y: number) {
  const hole: Hole = [x - 0.737, x + 0.737, y, 2.97]
  holes.push(hole)
  lining(k, hole, 0, -0.296, stone)
  const arc = { x, w: 1.474, spring: 2.233, rise: 0.737 }
  archBand(k, arc, 0.211, 0.104, -0.296, stone, { fill: brick, n: 10 })
  archBand(k, { ...arc, w: 1.94, rise: 0.97 }, 0.074, 0.172, 0, 'brick:#834c38', { n: 10 })
  panel(k, ...hole, '#273a35', -0.296)
  panel(k, x - 0.7, x + 0.7, 2.2, 2.96, 'glass:#495257', -0.276)
  for (const side of [-1, 1]) {
    k.box(x + side * 0.842, (y + 2.233) / 2, -0.022, 0.21, 2.233 - y, 0.28, stone)
    k.box(x + side * 0.842, 2.192, 0.051, 0.351, 0.168, 0.23, stone)
    for (const h of [0.59, 1.61]) k.box(x + side * 0.346, y + h, -0.258, 0.564, 0.804, 0.052, '#344b43')
    k.box(x + side * 0.102, y + 1.08, -0.203, 0.072, 0.082, 0.109, 'metal:#b49c58')
  }
  k.box(x, y, -0.029, 1.73, 0.082, 0.682, stone)
}

function gable(k: Kit, w: number) {
  // The coping follows the deep shoulders, ogee and short pedestal.
  const h = w / 2
  const steps = [
    [h, 9.9],
    [h, 10.24],
    [h * 0.85, 10.24],
    [h * 0.8, 10.57],
    [h * 0.67, 10.79],
    [h * 0.55, 10.92],
    [h * 0.48, 11.13],
    [h * 0.43, 11.56],
    [h * 0.34, 11.86],
    [h * 0.22, 12.03],
    [h * 0.16, 12.15],
    [h * 0.16, 12.59],
    [0, 12.91],
  ]
  for (const side of [-1, 1]) {
    for (let n = 1; n < steps.length; n++) {
      const [a, b] = steps[n - 1],
        [c, d] = steps[n]
      const u = a * side,
        v = c * side
      if (a !== c) {
        const p: P3[] = [
          [u, 9.89, 0.014],
          [u, b, 0.014],
          [v, d, 0.014],
          [v, 9.89, 0.014],
        ]
        sheet(k, side > 0 ? p : p.reverse(), brick)
      }
      k.box(
        (u + v) / 2,
        (b + d) / 2,
        -0.027,
        Math.hypot(c - a, d - b) + 0.067,
        0.119,
        0.34,
        stone,
        0,
        0,
        Math.atan2(d - b, v - u)
      )
    }
  }
  band(k, -0.398, 0.398, 10.59, 11.89, 0.071, stone)
  panel(k, -0.29, 0.29, 10.69, 11.78, 'glass:#444a4f', 0.083)
  panel(k, -0.024, 0.024, 10.69, 11.78, frame, 0.095)
}

export default {
  homes: {
    w161131057(k, site) {
      const corners = site.points.map(([x, z]): P3 => [x, 9.9, z])
      const centre = (i: number, j: number): P3 => [
        (corners[i][0] + corners[j][0]) / 2,
        12.4,
        (corners[i][2] + corners[j][2]) / 2,
      ]
      const a = centre(0, 3),
        b = centre(1, 2)
      sheet(k, [corners[0], corners[1], b, a], tile)
      sheet(k, [corners[2], corners[3], a, b], tile)
      sheet(k, [corners[3], corners[4], a], brick)
      sheet(k, [corners[4], corners[0], a], brick)
      k.rod(...a, ...b, 0.093, tile, 6)
      walls(k, site, 9.9, (face, base, i) => {
        const { w } = face,
          holes: Hole[] = []
        if (i === 0 || i === 2) {
          const n = i === 0 ? 16 : 15
          for (let j = 0; j < n; j++) {
            const x = w * ((j + 0.5) / n - 0.5)
            for (let floor = 0; floor < 3; floor++) {
              if (floor === 0 && i === 0 && (j === 4 || j === 11)) {
                entry(k, holes, x, threshold(k, site, face, x))
                continue
              }
              const y = 0.783 + floor * 3.244,
                t = y + (floor === 2 ? 1.43 : 1.82)
              const half = j % 5 === 0 ? 0.565 : 0.834
              grid(
                k,
                holes,
                [x - half, x + half, y, t],
                j % 5 === 0 ? 2 : 3,
                4,
                frame,
                brick,
                j % 3 ? 'glass:#43505a' : 'glass:#52606a'
              )
              band(k, x - half - 0.07, x + half + 0.07, y - 0.091, y, 0.088, stone)
              panel(k, x - half - 0.118, x + half + 0.118, t, t + 0.231, 'brick:#99543e', 0.013)
            }
          }
          if (i === 0) {
            for (const x of [-20.95, -10.87, -0.38, 9.91, 19.64]) {
              k.box(x, 12.23, -3.84, 1.37, 3.58, 0.891, brick)
              k.box(x, 13.89, -3.84, 1.584, 0.176, 1.08, 'brick:#80503d')
              k.box(x, 14.049, -3.84, 1.461, 0.136, 0.937, stone)
              for (const shift of [-0.45, 0, 0.45])
                k.cyl(x + shift, 14.339, -3.84, 0.131, 0.159, 0.51, 'brick:#a9583d', 6)
            }
          }
        } else if (i === 1) {
          gable(k, w)
          for (let f = 0; f < 3; f++)
            for (const side of [-1, 1]) {
              const x = side * 1.764,
                y = 0.783 + f * 3.244
              grid(k, holes, [x - 0.672, x + 0.672, y, y + 1.69], 2, 4, frame, brick)
            }
        }
        pierced(k, [-w / 2, w / 2], [base, 9.9], holes, brick)
        if (i < 3) for (const h of [3.32, 6.55, 9.68]) band(k, -w / 2, w / 2, h, h + 0.116, 0.073, stone)
      })
    },
  },
} satisfies Place
