import { rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { strip } from '../ruralParts'
import { courts, lodge } from '../southGreenCollege'
import { innisfree, terrace } from '../southGreenTerrace'
import { paintYard, stand } from '../yardParts'
import { gardens, homes, lamp, lawn, passage, row, seats, yaw } from './plans/southGreenRoad'

// The carriageway widens into an unmarked parking apron alongside the field.
// Fit its edges to the surveyed front gardens and hedge before tapering back
// to the mapped width through the trees on the Grantchester Meadows approach.
const ribbon: NonNullable<Place['ribbon']> = (k, _f, i, section) => {
  const tar = 'asphalt:#b8ada1'
  const { half } = section
  if (!i) {
    strip(k, section, -half, half, tar, -0.013)
    return
  }
  // Distance from the bend, then offsets to the field and the gardens.
  const points = [
    [0, -half, half],
    [14.1, -3.95, half],
    [36, -6.81, 3.95],
    [51, -7.46, 3.44],
    [54.1, -7.54, 2.196],
    [98.02, -8.52, 1.213],
    [107.4, -8.73, 2.59],
    [section.d, -4.2, 4.4],
  ]
  for (let j = 1; j < points.length; j++) {
    const [a, l, r] = points[j - 1],
      [b, L, R] = points[j]
    const from = a / section.d,
      to = b / section.d
    strip(k, section, [l, L], [r, R], tar, -0.012, from, to)
    if (j === 1) continue
    strip(k, section, [l, L], [l + 0.129, L + 0.129], 'aggregate:#867c75', -0.006, from, to)
    if (j === 5) strip(k, section, [r - 0.117, R - 0.117], [r, R], 'stone:#cec2a8', -0.005, from, to)
  }
}

// Historic England 1393949 and Smb1001, 22 January 2022. Octagonal foot,
// flutes and the two stages of the cap below the ladder rest. Model the
// controller on the shaft separately from the tapered glass lantern.
function gasLamp(k: Kit) {
  const iron = 'enamel:#2a292b'
  const [x, z] = lamp
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      k.cyl(0, 0.052, 0, 0.159, 0.186, 0.148, 'stone:#998c77', 8)
      k.cyl(0, 0.167, 0, 0.096, 0.127, 0.111, iron)
      k.cyl(0, 1.633, 0, 0.054, 0.088, 2.901, iron)
      for (let i = 0; i < 10; i++) {
        const a = i * Math.PI * 0.2,
          c = Math.cos(a),
          s = Math.sin(a)
        k.rod(0.088 * c, 0.216, 0.088 * s, 0.056 * c, 3.046, 0.056 * s, 0.009, 'enamel:#484343', 5)
      }
      for (const y of [0.24, 3.063, 3.198, 3.563]) k.cyl(0, y, 0, 0.094, 0.095, 0.051, iron)
      k.cyl(0, 3.139, 0, 0.096, 0.057, 0.092, iron)
      k.cyl(0, 3.366, 0, 0.056, 0.063, 0.353, iron)
      k.box(0, 3.393, 0.063, 0.211, 0.281, 0.113, iron)
      k.cyl(0, 3.366, 0.128, 0.022, 0.022, 0.028, 'metal:#716459', 8, Math.PI / 2)
      k.rod(-0.381, 3.561, 0, 0.388, 3.561, 0, 0.018, iron)
      for (const a of [-1, 1])
        for (const b of [-1, 1]) {
          k.rod(0, 3.585, 0, 0.118 * a, 3.641, 0.118 * b, 0.012, iron, 5)
          k.rod(0.118 * a, 3.641, 0.118 * b, 0.094 * a, 3.772, 0.094 * b, 0.012, iron, 5)
          k.rod(0.094 * a, 3.772, 0.094 * b, 0.232 * a, 4.295, 0.232 * b, 0.017, iron, 5)
        }
      k.box(0, 3.764, 0, 0.224, 0.045, 0.224, iron)
      k.cyl(0, 4.032, 0, 0.323, 0.137, 0.521, 'glass:#c5c5ae', 4, 0, Math.PI / 4)
      k.box(0, 4.296, 0, 0.511, 0.052, 0.511, iron)
      k.cyl(0, 4.39, 0, 0.061, 0.347, 0.159, iron, 4, 0, Math.PI / 4)
      k.cyl(0, 4.513, 0, 0.064, 0.051, 0.122, iron, 8)
      k.ball(0, 4.596, 0, 0.071, 0.071, 0.071, iron)
      k.cyl(0, 4.67, 0, 0.011, 0.054, 0.116, iron, 8)
    })
  )
}

function bench(k: Kit, u: number) {
  stand(k, row(u, 1.49), yaw, () => {
    const timber = u === 33.52 ? 'enamel:#93ae9b' : 'weatheredOak:#826953'
    for (const x of [-0.604, 0.604]) {
      for (const s of [-1, 1]) k.box(x, 0.26, 0.177 * s, 0.061, 0.664, 0.061, timber)
      k.box(x, 0.61, 0, 0.074, 0.068, 0.513, timber)
    }
    for (const z of [-0.179, -0.062, 0.061, 0.178]) k.box(0, 0.437, z, 1.283, 0.054, 0.101, timber)
    for (const y of [0.525, 0.871]) k.box(0, y, -0.208, 1.365, 0.059, 0.063, timber)
    for (let i = 0; i < 9; i++)
      k.box((i - 4) * 0.153, 0.685, -0.209, 0.062, 0.346, 0.043, timber, 0, 0, i % 2 ? -0.302 : 0.302)
  })
}

function garden(k: Kit) {
  const [x, z] = row(35.02, 1.81)
  rigid(k, k.ground(x, z), () =>
    leafyShrub(k, [x, 0, z], 1.867, 2.264, foliage('#567036'), { seed: 32, size: 0.321, sides: 10, cards: 181 })
  )
  for (const [start, end, v] of [
    [29.96, 31.4, 2.674],
    [32.43, 35.51, 2.505],
    [38.77, 41.63, 2.507],
  ]) {
    for (let i = 0; i < (end - start) * 5; i++) {
      const [x, z] = row(start + i * 0.196, v + Math.sin(i * 2.3) * 0.153)
      rigid(k, k.ground(x, z), () =>
        clump(k, [x, 0, z], 0.306 + Math.cos(i) * 0.044, 0.293, i % 4 ? '#9ba178' : '#b999a0', {
          seed: i * 3,
          spikes: true,
          cards: 6,
        })
      )
    }
  }
}

export default {
  homes: { w175266561: terrace, w175266562: innisfree, w263621285: lodge, w263621286: courts },
  ribbon,
  *paint(k) {
    yield* paintYard(k, gardens)
    gasLamp(k)
    for (const u of seats) bench(k, u)
    yield
    const plot = (a: number, b: number, near: number, far: number) => [
      row(a, near),
      row(b, near),
      row(b, far),
      row(a, far),
    ]
    pave(k, plot(0, 9.38, 0, 2.53), -0.019, 'grass:#7d9355')
    pave(k, plot(4.02, 5.06, 0, 2.62), -0.009, 'aggregate:#9f9285')
    pave(k, plot(9.38, 53.36, 0, lawn + 0.048), -0.019, 'grass:#84984d')
    pave(k, plot(53.43, 64.18, -1.71, 2.893), -0.008, 'aggregate:#ad9e87')
    pave(k, plot(passage - 0.51, passage + 0.51, -0.13, lawn), -0.008, 'aggregate:#a69378')
    for (const { entry, number } of homes) {
      pave(
        k,
        plot(entry - 0.495, entry + 0.495, 0, lawn),
        -0.007,
        number === 3 ? 'brick:#bc8068' : 'flags:#af9982'
      )
    }
    yield
    garden(k)
  },
} satisfies Place
