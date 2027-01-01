import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { gravelUV, pave } from '../placeParts'
import { origin, turn } from './plans/sciencePark150'

function court(k: Kit) {
  // Turning apron across the three drive spurs. Keep the mapped road
  // centrelines and all three pairs of entrances open.
  pave(
    k,
    [
      [-1.43, -14.65],
      [-1.43, -35.8],
      [13.1, -35.8],
      [16.52, -39.18],
      [44.04, -39.18],
      [48.52, -35.8],
      [62.75, -35.8],
      [62.75, -14.24],
      [37.54, -14.25],
      [37.57, -28.8],
      [21.39, -28.78],
      [21.32, -14.59],
    ],
    0.022,
    'asphalt:#656569'
  )
  const gravel = 'looseGravel:#878686'
  pave(
    k,
    [
      [19.66, -14.61],
      [19.78, -30.04],
      [39.1, -30.1],
      [39.27, -14.2],
      [37.47, -14.24],
      [37.54, -28.74],
      [21.42, -28.72],
      [21.39, -14.58],
    ],
    0.028,
    gravel,
    gravelUV
  )
  for (const [x, z] of [
    [10.67, -14.65],
    [29.48, -28.8],
    [48.15, -14.26],
  ]) {
    pave(
      k,
      [
        [x - 4.1, z + 0.06],
        [x + 4.1, z + 0.06],
        [x + 4.1, z - 1.56],
        [x - 4.1, z - 1.56],
      ],
      0.033,
      'castConcrete:#c5c1b7'
    )
  }

  // Two short rows of edge-on bays beyond the windows.
  terrain(k, () => {
    for (const x of [19.78, 39.11]) k.box(x, 0.049, -22.52, 0.118, 0.056, 15.082, 'castConcrete:#b8b1a6')
    for (const x of [22.56, 36.41]) k.box(x, 0.049, -30.065, 5.55, 0.058, 0.116, 'castConcrete:#b8b1a6')
    for (const [x, z] of [
      [13.94, -32.39],
      [44.63, -28.48],
    ]) {
      for (let i = 0; i < 5; i++) k.box(x, 0.031, z + i * 2.404, 4.964, 0.012, 0.088, '#f4f2e7')
      k.box(x + (x < 29 ? 2.464 : -2.464), 0.032, z + 4.817, 0.081, 0.014, 9.63, '#f4f2e7')
    }
  })
}

function beds(k: Kit) {
  const bush = (x: number, z: number, w: number, h: number, shade: string) => {
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, 0.025, z], w, h, foliage(shade), {
        seed: x + z,
        size: h > 2 ? 0.315 : 0.436,
        cards: h > 2 ? 206 : 118,
      })
    )
  }
  for (const s of [-1, 1]) {
    const x = 29.48 + s * 8.856
    bush(29.48 + s * 4.542, -29.29, 0.578, 3.022, '#34552e')
    for (let i = 0; i < 3; i++)
      bush(29.48 + s * (6.479 + i * 0.918), -29.328, 1.132, 0.972 + 0.086 * i, '#5b732c')
    for (const z of [-16.76, -18.88, -27.98]) bush(x, z, 1.328, 1.121, '#628137')
    if (s === 1) for (let i = 0; i < 4; i++) bush(x, -21.035 - i * 0.943, 1.379, 1.063 + i * 0.054, '#719343')
    // The drive serving 154 and 155 runs particularly close to the sill.
    for (const a of [5.08, 6.06, 7.05])
      bush(
        (s === 1 ? 48.15 : 10.67) - s * a,
        s === 1 ? -14.94 : -15.03,
        s === 1 ? 1.157 : 0.763,
        1.019,
        '#658535'
      )
  }
}

export default {
  *paint(k) {
    for (const part of [court, beds]) {
      k.at(origin[0], 0, origin[1], turn, () => part(k))
      yield
    }
  },
} satisfies Place
