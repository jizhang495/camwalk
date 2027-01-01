import type { Kit } from '../kit'
import { chair, table } from '../regional/girtonReading'
import { lining } from './displayJoinery'

const cloth = 'matte:#ebdfce',
  leather = 'matte:#68483d',
  oak = 'wood:#463732'
const iron = 'metal:#333135',
  ivory = 'matte:#f4e7cd',
  brass = 'metal:#ad8149'
const steel = 'metal:#bab8b5',
  tea = 'matte:#854629',
  top = 0.751

// Leather on the inside, leaf motifs on the exposed chair backs.
function place(k: Kit, detail: boolean) {
  chair(k, leather, oak)
  k.box(0, 0.704, -0.208, 0.421, 0.44, 0.074, leather, -0.051)
  k.box(0, 0.704, -0.248, 0.416, 0.435, 0.026, 'matte:#395245', -0.051)
  for (const s of [-1, 1]) {
    for (let j = 0; j < 2; j++) {
      const y = 0.566 + j * 0.159,
        z = -0.262 - j * 0.009
      k.tri([0, y, z], [s * 0.098, y + 0.129, z - 0.012], [s * 0.186, y + 0.151, z - 0.008], 'matte:#9eac74')
      k.tri([0, y, z], [s * 0.15, y + 0.067, z - 0.016], [s * 0.186, y + 0.151, z - 0.008], 'matte:#718d51')
      k.tri(
        [s * 0.153, y - 0.039, z - 0.005],
        [s * 0.151, y + 0.038, z - 0.014],
        [s * 0.036, y + 0.067, z - 0.022],
        'matte:#4e6d48'
      )
      k.tri(
        [s * 0.153, y - 0.039, z - 0.005],
        [s * 0.036, y + 0.067, z - 0.022],
        [s * 0.064, y + 0.009, z - 0.021],
        'matte:#8c8c5d'
      )
    }
  }
  const z = detail ? 0.382 : 0.346
  k.cyl(-0.061, top + 0.011, z, 0.094, 0.063, 0.019, ivory, 9)
  k.cyl(-0.061, top + 0.048, z, 0.061, 0.043, 0.071, tea, 8)
  k.cyl(-0.061, top + 0.085, z, 0.058, 0.057, 0.005, ivory, 8)
  if (detail) {
    k.box(0.106, top + 0.008, 0.348, 0.116, 0.013, 0.219, iron)
    for (const x of [0.082, 0.124]) k.box(x, top + 0.019, 0.357, 0.011, 0.009, 0.193, steel)
    k.cyl(-0.145, top + 0.068, 0.469, 0.042, 0.029, 0.134, 'plateGlass:#cbd9d4', 7)
    k.cyl(-0.061, top + 0.089, z, 0.048, 0.048, 0.005, 'matte:#573c2c', 8)
    k.box(-0.125, top + 0.048, z, 0.029, 0.032, 0.019, tea)
    for (let i = -2; i <= 2; i++) k.box(i * 0.068, 0.728, -0.168, 0.007, 0.324, 0.007, 'matte:#4e3024', -0.051)
  }
}

function lamp(k: Kit) {
  k.cyl(0, top + 0.014, 0, 0.066, 0.077, 0.028, brass, 9)
  k.cyl(0, top + 0.129, 0, 0.009, 0.012, 0.251, brass, 6)
  k.cyl(0, top + 0.252, 0, 0.064, 0.081, 0.066, iron, 9)
  k.cyl(0, top + 0.217, 0, 0.077, 0.076, 0.012, 'light:#f6dfaa', 9)
  k.box(-0.158, top + 0.096, 0.086, 0.021, 0.198, 0.119, 'matte:#d6c38c')
}

function round(k: Kit, r: number, n: number, close: boolean) {
  k.cyl(0, 0.297, 0, 0.114, 0.201, 0.593, iron, 7)
  if (close) {
    // Slight folds at each setting. Keep a smooth, flat tabletop for cups.
    const folds = 6 * n
    k.cyl(0, top - 0.014, 0, r, r, 0.028, cloth, folds)
    const point = (i: number, hem: boolean): [number, number, number] => {
      const a = (i * 2 * Math.PI) / folds,
        d = r + (hem ? (i % 3 ? 0.018 : 0.061) : 0)
      return [d * Math.sin(a), hem ? top - 0.225 + 0.032 * Math.cos(3 * a) : top - 0.009, d * Math.cos(a)]
    }
    for (let j = 0; j < folds; j++) {
      k.tri(point(j, false), point(j, true), point(j + 1, true), cloth)
      k.tri(point(j, false), point(j + 1, true), point(j + 1, false), cloth)
    }
  } else k.cyl(0, top - 0.132, 0, r, r + 0.017, 0.264, cloth, 18)
  for (let i = 0; i < n; i++) {
    const a = (i * Math.PI * 2) / n + (close ? 0.216 : 0.136),
      d = r + (close ? 0.071 : 0.145)
    k.at(d * Math.sin(a), 0, d * Math.cos(a), a + Math.PI, () => place(k, close))
  }
  lamp(k)
}

function display(k: Kit) {
  // Shelves of awards, folding screen and long curtains at the far end.
  for (let i = 0; i < 7; i++) {
    k.box(
      19.958,
      1.341,
      -0.59 - 0.451 * i,
      0.077,
      2.683,
      0.477,
      i % 2 ? 'matte:#a89e94' : 'matte:#b6aca1',
      0,
      (i % 2 ? 1 : -1) * 0.279
    )
  }
  // Behind the awards and the nearest tables the daylight in the
  // dining photograph is softened by pale blinds. Keep the end bays clear.
  for (let i = 0; i < 26; i++) {
    const x = 20.036 + 0.292 * i
    k.box(
      x,
      1.553,
      -0.244,
      0.309,
      2.82,
      0.035,
      i % 2 ? 'matte:#fffaea' : 'matte:#e9e6dd',
      0,
      i % 2 ? 0.337 : -0.337
    )
  }
  for (let i = 0; i <= 4; i++) {
    k.box(20.24, 0.887, -0.414 - 0.509 * i, 0.343, 1.774, 0.064, iron)
    k.box(20.24, 0.444 * i, -1.434, 0.334, 0.052, 2.098, iron)
  }
  for (const z of [-0.692, -1.203, -1.712, -2.214]) {
    for (const y of [0.466, 0.91, 1.354]) {
      k.box(20.221, y + 0.031, z, 0.126, 0.061, 0.146, iron)
      k.cyl(20.221, y + 0.121, z, 0.029, 0.062, 0.128, brass, 6)
      k.cyl(20.221, y + 0.227, z, 0.084, 0.022, 0.126, brass, 7)
    }
  }
  for (const z of [-0.967, -1.982]) {
    k.cyl(20.258, 1.836, z, 0.041, 0.076, 0.113, brass, 7)
    k.cyl(20.258, 1.946, z, 0.067, 0.026, 0.135, brass, 7)
  }
  for (let i = 0; i < 6; i++) {
    const z = -3.114 - i * 0.413
    k.box(20.428, 0.879, z, 0.068, 1.764, 0.451, iron, 0, (i % 2 ? 1 : -1) * 0.394)
    k.ball(20.428, 1.746, z, 0.063, 0.064, 0.207, iron)
  }
  for (const z of [-0.673, -5.786]) {
    k.box(20.982, 0.221, z, 0.353, 0.444, 0.352, 'matte:#ac9d81')
    for (let i = 0; i < 4; i++)
      k.ball(
        20.982 + 0.069 * i,
        0.616 + i * 0.193,
        z + 0.112 * Math.sin(i),
        0.149,
        0.261,
        0.18,
        i % 2 ? '#4a652e' : '#587343'
      )
  }
  for (const x of [20.978, 23.077, 25.176, 27.275, 29.374, 31.473]) {
    k.box(x, 1.498, -0.242, 0.214, 2.988, 0.317, 'render:#ded9cd')
  }
  for (const z of [-2.961, -4.614]) {
    k.cyl(21.72, 2.777, z, 0.272, 0.273, 0.086, steel, 11)
    for (let j = 0; j < 7; j++) {
      const a = (2 * j * Math.PI) / 7
      k.cyl(
        21.72 + 0.197 * Math.cos(a),
        2.616,
        z + 0.197 * Math.sin(a),
        0.023,
        0.037,
        0.238,
        'light:#f2e4cc',
        6
      )
    }
  }
}

export function restaurant(k: Kit) {
  // A close match for the furnishings. Their position along the window
  // wall is estimated. Leave the dining room closed behind the glass.
  k.at(0, 0.108, 0, 0, () => {
    k.at(26.069, 0, -0.087, 0, () => lining(k, 13.221, 2.943, 8.248, 'render:#c4beb5', 'herringbone:#ffdc9e'))
    for (const [x, z, r, count] of [
      [28.177, -5.445, 0.689, 7],
      [25.29, -4.37, 0.738, 7],
      [27.801, -2.703, 0.561, 5],
      [22.212, -4.047, 0.653, 5],
    ]) {
      k.at(x, 0, z, 0, () => round(k, r, count, x > 28))
    }
    k.at(24.209, 0, -1.782, 0, () => {
      table(k, 3.43, 0.927, cloth, oak, top)
      k.box(0, top - 0.133, 0, 3.424, 0.248, 0.92, cloth)
      for (const s of [-1, 1])
        for (let i = 0; i < 4; i++) {
          k.at(-1.244 + 0.828 * i, 0, s * 0.63, s > 0 ? Math.PI : 0, () => place(k, false))
        }
      lamp(k)
    })
    display(k)
  })
}
