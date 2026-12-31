import type { Vec2 } from '../../../geo'
import { guard } from '../../blocks/trinityCentreParts'
import { rigid, terrain, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { along, gravelUV, pave } from '../placeParts'
import { lamp, lights, marker, origin, rail, turn } from './plans/trinityCentre'

// The approach from w4013827 is in the visitor directions. Dimensions
// of the drop-off, lights and gravel bed are fitted to the colonnade.
// https://www.cambridgesciencecentre.org/directions/
const dark = 'enamel:#343c3c',
  silver = 'metal:#a0a49f'
function approach(k: Kit) {
  const kerb: Vec2[] = [
    [34, 2.46],
    [33.99, 3.55],
    [33.92, 4.51],
    [34.04, 5.2],
    [34.55, 5.69],
    [35.27, 5.94],
    [38.61, 5.99],
    [40.76, 5.62],
  ]
  pave(
    k,
    [
      [25.4, -12.42],
      [33.85, -11.6],
      [34, 2.46],
      [31.1, 2.19],
      [28.6, 0.72],
      [25.4, 0.66],
    ],
    0.019,
    'flags:#d6cab4'
  )
  pave(k, [...kerb, [45.1, 5.9], [42.5, -13.06], [33.85, -11.6]], 0.013, 'asphalt:#938d83')
  along(k, kerb, 1.05, (w) => k.box(0, 0.018, 0, w, 0.103, 0.131, 'stone:#aaa592'))
  const chips: Vec2[] = [
    [29.89, 10.31],
    [30.71, 8.41],
    [32.02, 7.08],
    [33.52, 6.98],
    [34.62, 7.17],
    [35.52, 7.49],
    [36.37, 8.08],
    [37.41, 9.48],
    [38.32, 10.83],
    [39.1, 12.52],
    [39.56, 13.78],
    [39.56, 15.47],
    [37.95, 17.09],
    [34.13, 17.44],
    [31.51, 15.46],
  ]
  pave(k, chips, 0.016, 'looseGravel:#aa916f', gravelUV)
  chips.slice(1, 10).forEach(([x, z], i) => {
    const [u, v] = chips[i]
    for (let j = 0; j < 4; j++) {
      const t = j / 4,
        a = u + t * (x - u),
        b = v + t * (z - v)
      rigid(k, k.ground(a, b), () =>
        clump(k, [a, 0.012, b], 0.091 + 0.05 * Math.sin(i + j), 0.41, '#83854f', { cards: 6, seed: a })
      )
    }
  })

  terrain(k, () => {
    for (const [x, z] of lights) {
      k.cyl(x, 0.369, z, 0.085, 0.085, 0.75, dark)
      k.cyl(x, 0.786, z, 0.081, 0.081, 0.126, '#f5e9c8')
      for (const y of [0.767, 0.805]) k.cyl(x, y, z, 0.084, 0.084, 0.012, dark)
      k.cyl(x, 0.881, z, 0.094, 0.094, 0.071, dark)
      k.box(x, 0.025, z, 0.314, 0.049, 0.314, 'stone:#868379')
    }
    const [x, z] = lamp
    k.cyl(x, 2.467, z, 0.041, 0.061, 4.98, silver, 8)
    k.box(x, 4.929, z, 1.374, 0.058, 0.064, silver)
    for (const s of [-1, 1]) {
      k.cyl(x + s * 0.633, 5.053, z, 0.082, 0.049, 0.241, dark, 8)
      k.ball(x + s * 0.633, 5.253, z, 0.197, 0.197, 0.197, 'glass:#c2c2ac')
    }
    k.at(marker[0], 0, marker[1], 0.916, () => {
      const trim = 'enamel:#325778'
      for (const s of [-1, 1]) k.box(s * 0.498, 0.801, 0, 0.067, 1.624, 0.059, trim)
      k.box(0, 1.076, 0, 0.966, 1.045, 0.054, '#d5d5c9')
      k.sign(0, 1.447, 0.033, 0.902, 0.198, 'TRINITY CENTRE', '#d5d5c9', '#2d3c48')
      k.sign(0, 1.238, 0.034, 0.923, 0.125, 'CAMBRIDGE SCIENCE PARK', '#2f4b67', '#e0dfd5', 0, {
        font: 'Arial,sans-serif',
      })
      k.sign(0, 0.816, 0.034, 0.837, 0.154, '←  Entrance', '#26313c', '#ebe7d8', 0, {
        font: 'Arial,sans-serif',
      })
    })
  })
}

// The shared scooters in the entrance photo are temporary. Keep them
// against the service return, away from the double doors.
// https://www.visitcambridge.org/place/cambridge-science-centre/
function scooters(k: Kit) {
  for (const [x, z, a] of [
    [26.53, -10.79, 3.31],
    [26.63, -11.44, 3.46],
    [26.48, -12.04, 2.91],
  ]) {
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, a, () => {
        const coral = 'enamel:#df5844'
        for (const s of [-1, 1]) {
          k.cyl(s * 0.455, 0.132, 0, 0.136, 0.136, 0.085, '#27272b', 10, Math.PI / 2)
          k.cyl(s * 0.455, 0.132, 0, 0.062, 0.062, 0.101, silver, 8, Math.PI / 2)
        }
        k.box(-0.029, 0.125, 0, 0.757, 0.095, 0.166, coral)
        k.box(-0.018, 0.178, 0, 0.656, 0.026, 0.174, dark)
        k.rod(0.455, 0.133, 0, 0.29, 1.147, 0, 0.037, coral, 6)
        k.rod(-0.049, 0.143, 0, 0.399, 0.473, 0, 0.046, coral, 6)
        k.rod(-0.204, 0.132, 0, -0.179, 0.04, 0.122, 0.017, dark, 6)
        k.box(0.292, 1.15, 0, 0.069, 0.069, 0.498, dark)
        k.box(0.292, 1.13, 0, 0.117, 0.17, 0.094, dark)
      })
    )
  }
}

function bushes(k: Kit) {
  for (const [x, z, h, w] of [
    [38.29, 12.01, 1.12, 1.36],
    [36.46, 10.7, 0.97, 1.35],
    [35.91, 8.67, 1.15, 1.21],
    [31.96, 7.67, 1.05, 1.04],
    [32.05, 9.21, 1.11, 1.24],
    [33.9, 10.24, 1.05, 1.26],
    [34.52, 14.8, 0.71, 0.84],
    [34.92, 16.2, 0.57, 0.64],
    [32.68, 12.7, 1.66, 1.97],
    [36.55, 14.9, 0.72, 0.71],
    [31.63, 5.97, 2.29, 1.31],
  ]) {
    const tint = h > 1.2 ? '#66813b' : '#618340'
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 0.28, z, 0.043, 0.086, 0.548, 'bark:#705b44', 6)
      for (const side of [-1, 1])
        k.rod(x, 0.24, z, x + side * w * 0.193, h * 0.53, z - 0.08, 0.024, '#706149', 5)
      leafyShrub(k, [x, 0.361, z], w, h - 0.218, foliage(tint), { seed: x, size: 0.27, cards: 124 })
      clump(k, [x, 0.027, z], 0.157, w * 0.57, '#778337', { cards: 6, seed: z })
    })
  }
}

function banks(k: Kit) {
  // The bank on w53025330 has reeds between it and r1810252. Keep
  // them low in front of the view, with the higher scrub to each side.
  for (let i = 0; i < 28; i++) {
    const x = -62.94 + 0.284 * Math.sin(i * 2.2),
      z = 5.36 + i * 0.283
    rigid(k, k.ground(x, z), () => {
      clump(k, [x, -0.029, z], 1.21 + 0.254 * Math.cos(i * 1.3), 1.047, '#889658', {
        seed: i * 0.84,
        spikes: i % 3 === 2,
      })
      if (i % 3 === 0)
        leafyShrub(k, [x, 0, z], 1.36, 1.43 + 0.14 * Math.sin(i), foliage('#708c48'), { cards: 71, seed: i })
    })
  }
  // Break up the visible edge of w37479115 and w674265075. Positions
  // estimated from the venue's lake view, not individual tree records.
  for (const [x, z, h] of [
    [-29, 9.27, 2.27],
    [-27.19, 7.58, 2.35],
    [-23.17, 6.97, 1.48],
    [-27.9, 11.24, 3.06],
    [-26.64, 13.08, 3.43],
    [-25.77, 15.44, 2.92],
    [-33.61, -27.86, 4.26],
    [-32.11, -26.5, 3.49],
    [-38.12, -27.13, 2.91],
    [-36.86, -26.05, 2.22],
  ]) {
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, 0, z], 2.83, h, foliage('#588037'), { cards: 115, seed: z })
    )
  }
}

export default {
  *paint(k) {
    const part = (f: (k: Kit) => void) => k.at(origin[0], 0, origin[1], turn, () => f(k))
    part(approach)
    yield
    part(scooters)
    yield
    part(bushes)
    yield
    part(banks)
    yield
    part(() => {
      terrain(k, () => guard(k, rail, 0.036))
      along(k, rail, 1.75, (w) => k.box(0, -0.116, 0, w, 0.311, 0.21, 'stock:#d0ac7b'))
    })
  },
} satisfies Place
