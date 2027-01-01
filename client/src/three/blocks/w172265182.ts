import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, panel, sheet } from '../regional/homeFinish'
import { onFacet } from '../regional/homeFronts'
import { glazed, pitched, type P3 } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// D06 B784-01. The west half of the mapped café includes a
// sheltered terrace looking north over the school playing fields.
// https://www.aandslandscape.co.uk/project/dining-area-shade-at-the-perse-school-cambridge/
const dark = 'metal:#2b393d'
const steel = 'metal:#99a5a6'
const brick = coat('brick:#ad7958')
const oak = 'weatheredOak:#bc925d'
const eaves = 2.65
const ridge = 4.37
const slate = 'slate:#857d74'

// Two high points and two low ones on a single steel standard.
// Sag the unsupported edge between the four arms.
function sail(k: Kit, side: number, y: number, finish: string) {
  k.cyl(0, y / 2, 0, 0.088, 0.088, y + 0.08, steel, 10)
  const half = side / 2
  const point = (i: number, j: number): P3 => {
    const u = i / 3,
      v = j / 3
    return [
      half * u * (0.846 + 0.154 * v * v),
      y - 0.54 * u * v - 0.03 * (u * u + v * v),
      half * v * (0.846 + 0.154 * u * u),
    ]
  }
  for (let i = -3; i < 3; i++) {
    for (let j = -3; j < 3; j++) {
      const a = point(i, j),
        b = point(i + 1, j),
        c = point(i + 1, j + 1),
        d = point(i, j + 1)
      k.tri(a, b, c, finish)
      k.tri(a, c, d, finish)
    }
  }
  for (const i of [-3, 3])
    for (const j of [-3, 3]) {
      const [x, h, z] = point(i, j)
      const collar = y - 0.49,
        tip = h - 0.023
      k.rod(0, collar, 0, x, tip, z, 0.056, steel, 7)
      k.rod(0, y - 0.86, 0, x * 0.36, collar + (tip - collar) * 0.36, z * 0.36, 0.029, steel, 6)
    }
}

function table(k: Kit) {
  k.cyl(0, 0.785, 0, 0.777, 0.777, 0.085, oak, 10)
  for (let i = 0; i < 4; i++) {
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      k.box(0, 0.41, 1.041, 0.86, 0.084, 0.33, oak)
      k.box(0, 0.31, 0.711, 0.078, 0.121, 0.97, oak)
      for (const z of [0.49, 1.036])
        k.box(0, z < 0.5 ? 0.37 : 0.199, z, 0.13, z < 0.5 ? 0.76 : 0.412, 0.13, oak, z < 0.5 ? -0.182 : 0.116)
    })
  }
}

function rail(k: Kit, width: number, height: number) {
  const n = Math.ceil(width / 2.23)
  for (let i = 0; i <= n; i++) k.box((width * i) / n, height / 2, 0, 0.056, height + 0.05, 0.053, dark)
  const bars = n * (height > 1 ? 14 : 5)
  for (let j = 0; j < bars; j++)
    k.box((width * (j + 0.5)) / bars, height / 2, 0, 0.016, height - 0.037, 0.016, dark)
  for (const h of [0.064, height - 0.048]) k.box(width / 2, h, 0, width, 0.043, 0.04, dark)
}

function terrace(k: Kit, p: Vec2[]) {
  // The mapped spur meets the gate at 6.46 m. Keep the entire
  // terrace behind its boundary, including the two closed leaves.
  onFacet(k, p[0], p[1], (w) => {
    rail(k, w, 0.981)
    k.at(0, 0, 0, Math.PI / 2, () => rail(k, 1.49, 0.981))
    for (const x of [5.31, 6.46, 7.61]) k.box(x, 0.53, 0, 0.077, 1.1, 0.074, dark)
    k.box(6.46, 0.832, 0.063, 0.24, 0.097, 0.067, steel)
    k.box(5.27, -0.124, -8.32, 10.81, 0.284, 16.71, 'castConcrete:#cfc2ad')
    const flags = 'flags:#e4d8c3'
    k.tri([-0.136, 0.032, 0.036], [10.68, 0.032, 0.036], [10.68, 0.032, -16.69], flags)
    k.tri([-0.136, 0.032, 0.036], [10.68, 0.032, -16.69], [-0.136, 0.032, -16.69], flags)
    k.at(4.43, 0, -4.9, -Math.PI / 4, () => sail(k, 6, 3.14, 'matte:#8d9b84'))
    k.at(4.5, 0, -12.42, 0, () => sail(k, 8, 3.47, 'matte:#ded8b9'))
    for (const [i, [x, v]] of [
      [2.59, 3.57],
      [6.37, 4.27],
      [3.31, 7.21],
      [6.05, 8.1],
      [2.65, 10.8],
      [6.55, 12.23],
      [3.59, 14.34],
    ].entries())
      k.at(x, 0, -v, i * 0.43, () => table(k))
    // Narrow planted border along the adjoining gable.
    k.box(0.406, 0.11, -8.29, 0.857, 0.176, 12.94, '#644539')
    for (let j = 0; j < 21; j++)
      k.cyl(
        0.28 + (j % 2) * 0.21,
        0.258,
        -2.33 - j * 0.602,
        0.19,
        0.296,
        0.356 + (j % 4) * 0.046,
        'foliage:#537644',
        6
      )
  })
  for (const i of [1, 5, 6]) onFacet(k, p[i], p[i + 1], (w) => rail(k, w, i === 1 ? 0.981 : 2.34))
}

function dining(k: Kit, p: Vec2[]) {
  const cabinet = 'weatheredOak:#b2825e'
  for (const [i, j] of [
    [2, 3],
    [3, 4],
    [5, 6],
    [6, 2],
  ]) {
    onFacet(k, p[i], p[j], (w) => {
      panel(k, 0, w, -0.49, eaves, 0, brick)
      if (i === 5) return
      for (let n = 0; n < 3; n++) {
        const mid = ((n + 0.5) * w) / 3
        if (i === 6 && n === 2) {
          k.box(mid, 1.17, 0.019, 2.1, 2.36, 0.103, dark)
          for (const offset of [-0.501, 0.501])
            sheet(k, mid + offset - 0.45, mid + offset + 0.45, 0.37, 2.19, 0.076, 'glass:#63808a')
          continue
        }
        glazed(k, mid, 0.772, 2.74, 1.52, {
          frame: dark,
          glass: 'streetWindow:#70848c',
          lights: 3,
          transom: 0.73,
        })
      }
    })
  }
  onFacet(k, p[4], p[5], (w) => {
    panel(k, 0, w, -0.48, 0.63, 0, brick)
    panel(k, 0, w, 2.37, eaves, 0, brick)
    for (const x of [0, w - 0.95]) panel(k, x, x + 0.95, 0.63, 2.37, 0, brick)
    sheet(k, 0.95, w - 0.95, 0.63, 2.37, -0.016, 'plateGlass:#a7babc')
    for (let i = 0; i <= 12; i++) k.box(0.95 + ((w - 1.9) * i) / 12, 1.5, 0.017, 0.076, 1.78, 0.131, dark)
    for (const y of [0.661, 1.963, 2.351]) k.box(w / 2, y, 0.017, w - 1.82, 0.074, 0.13, dark)
    k.box(w / 2, 0.608, 0.031, w - 1.61, 0.096, 0.237, 'castConcrete:#d5cbb7')
    // A shallow sightline from the field into the café.
    k.box(w / 2, 0.01, -6.61, w, 0.091, 13.19, '#af967d')
    k.box(w / 2, eaves - 0.045, -6.61, w, 0.084, 13.19, '#ded9cd')
    k.box(w / 2, 1.341, -10.84, w, 2.695, 0.126, 'render:#e3decf')
    k.box(w / 2, 0.536, -8.832, 7.83, 1.103, 0.872, cabinet)
    k.box(w / 2, 1.107, -8.832, 7.967, 0.075, 0.986, '#dbd7cd')
    for (const x of [2.62, 6.82, 10.95]) {
      k.box(x, 0.836, -3.107, 2.15, 0.059, 0.924, '#d9be9e')
      for (const z of [-2.3, -3.95]) {
        k.box(x, 0.488, z, 2.15, 0.124, 0.379, cabinet)
        for (const d of [-0.819, 0.819]) k.box(x + d, 0.24, z, 0.082, 0.417, 0.31, dark)
      }
      for (const d of [-0.819, 0.819]) k.box(x + d, 0.429, -3.107, 0.079, 0.824, 0.84, dark)
      k.cyl(x, 2.541, -3.107, 0.27, 0.27, 0.06, '#fff2d9', 9)
    }
  })
  onFacet(k, p[0], p[1], () => {
    // Two shallow ridges over the room, crossing at about 4.3 m.
    const pitch = { w: 7.08, d: 6.76, eaves, ridge, finish: slate, wall: brick.tint, trim: steel, over: 0.32 }
    k.at(17.85, 0, -12.31, 0, () => pitched(k, pitch))
    k.at(17.85, 0, -12.31, Math.PI / 2, () => pitched(k, { ...pitch, d: 7.11, w: 6.71 }))
  })
}

export default {
  id: 'w172265182',
  name: 'Sixth Form Café',
  partOf: 'w648181527',
  view: [1440.98, 2527.28, 1433.51, 2517.46, 1.76],
  wall: brick.tint,
  roof: slate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, b) {
    terrace(k, b.points)
    dining(k, b.points)
    return true
  },
} satisfies BuildingDetail
