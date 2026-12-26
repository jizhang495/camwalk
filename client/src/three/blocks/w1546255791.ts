import type { Kit } from '../kit'
import { brickCornice, flatArch, roofBand, type RoofSection } from './botolphBrickwork'
import { plainSash, sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// Historic England's 7 October 2025 amendment explains the apparent
// mismatch between the brick house, the jetty of No. 3 and the map.
// https://historicengland.org.uk/listing/the-list/list-entry/1076984
// https://www.greatercambridgeplanning.org/media/ekdh5zit/pembroke-street.pdf
// https://www.fitzbillies.com/cdn/shop/files/Fitzbillies-Trumpington-Street-Exterior-Bikes.jpg
// https://www.theedkins.co.uk/jo/walks/listed/marpem3.jpg
const gault = 'stock:#bfb292',
  plinth = 'stock:#8c7f68',
  ivory = '#efeada',
  stone = 'portland:#d5c8b0',
  lead = 'metal:#424140',
  slate = 'slate:#8a8782'

function lowerSash(k: Kit, x: number) {
  // Two lights above the meeting rail, four below it.
  k.box(x, 1.669, 0.016, 1.229, 2.132, 0.058, '#50493f')
  sashWindow(k, x, 1.669, 0.049, 1.134, 2.075, 2, ivory)
  k.box(x, 1.176, 0.079, 1.074, 0.028, 0.031, ivory)
  k.box(x, 0.562, 0.076, 1.333, 0.109, 0.228, ivory)
  flatArch(k, x, 2.734, 1.221, 0.248, 'stock:#ad9b83')
}

function porch(k: Kit) {
  const foot = k.scope === 'district' ? 0.161 : 0
  k.box(0, 1.282, 0.023, 1.186, 2.575, 0.086, '#202020')
  k.box(0, 1.108, 0.071, 0.948, 2.04, 0.062, '#323333')
  for (const s of [-1, 1]) {
    for (const y of [0.583, 1.575]) {
      k.box(s * 0.208, y, 0.105, 0.356, 0.779, 0.027, '#222424')
      k.box(s * 0.208, y, 0.119, 0.294, 0.694, 0.027, '#2e3030')
    }
    k.box(s * 0.607, 1.289, 0.085, 0.184, 2.576, 0.183, stone)
    k.box(s * 0.607, 0.18 - foot / 2, 0.091, 0.216, 0.384 + foot, 0.214, 'stone:#978a75')
    k.box(s * 0.607, 2.514, 0.109, 0.253, 0.104, 0.275, stone)
    k.box(s * 0.607, 2.658, 0.138, 0.172, 0.224, 0.269, stone, -0.289)
    k.box(s * 0.607, 2.775, 0.151, 0.276, 0.079, 0.331, stone)
  }
  k.box(0, 2.333, 0.067, 0.947, 0.287, 0.063, 'glass:#474541')
  k.box(0, 2.142, 0.096, 1.019, 0.092, 0.068, lead)
  k.ball(0.366, 1.047, 0.15, 0.038, 0.041, 0.052, 'metal:#aa8950')
  k.box(0, 2.675, 0.09, 1.082, 0.225, 0.215, stone)
  k.box(0, 2.887, 0.093, 1.508, 0.158, 0.355, stone)
  k.box(0, 2.986, 0.141, 1.612, 0.061, 0.437, lead)
  k.box(0, 0.051 - foot / 2, 0.067, 1.198, 0.163 + foot, 0.322, 'stone:#a0937b')
}

function upper(k: Kit, w: number, h: number) {
  // Model the projecting brickwork around the blind panels, leaving
  // the masonry of the wall visible at the back of each recess.
  const top = 6.456
  k.box(0, (h + top) / 2, -0.117, w, top - h, 0.237, gault)
  k.box(0, 3.172, 0.044, w, 0.132, 0.167, gault)
  for (const s of [-1, 1]) {
    k.box(1.907 * s, 4.755, 0.048, 0.184, 3.055, 0.161, gault)
    k.box(1.151 * s, 4.755, 0.052, 0.214, 3.055, 0.157, gault)
    for (const y of [5.394, 6.013]) {
      k.box(1.534 * s, y, 0.04, 0.572, 0.161, 0.172, gault)
      k.box(1.534 * s, y - 0.082, 0.046, 0.554, 0.042, 0.111, plinth)
    }
  }
  // Shallow segmental head, with the dark soffit separate from the face.
  const point = (i: number): [number, number, number] => {
    const a = (i / 14 - 0.5) * Math.PI
    return [1.048 * Math.sin(a), 5.262 + 0.609 * Math.cos(a), 0.132]
  }
  let run = 0
  for (let i = 0; i < 14; i++) {
    const a = point(i),
      b = point(i + 1)
    k.tri(a, b, [b[0], 6.089, b[2]], gault)
    k.tri(a, [b[0], 6.089, b[2]], [a[0], 6.089, a[2]], gault)
    const next = run + Math.hypot(b[0] - a[0], b[1] - a[1])
    k.tri(a, [a[0], a[1], 0], [b[0], b[1], 0], plinth, [
      [run, 0],
      [run, a[2]],
      [next, b[2]],
    ])
    k.tri(a, [b[0], b[1], 0], b, plinth, [
      [run, 0],
      [next, b[2]],
      [next, 0],
    ])
    run = next
  }
  k.box(0, 6.139, 0.046, w, 0.127, 0.171, gault)
  k.at(0, 0, 0.086, 0, () => brickCornice(k, w, top, gault))
  k.box(0, 4.698, 0.019, 1.706, 1.668, 0.047, '#544d42')
  sashWindow(k, 0, 4.698, 0.046, 1.602, 1.611, 2, ivory)
  for (const s of [-1, 1]) k.box(0, 4.698 + 0.377 * s, 0.093, 1.512, 0.026, 0.025, ivory)
  k.box(0, 3.824, 0.07, 1.851, 0.097, 0.199, ivory)
  flatArch(k, 0, 5.533, 1.709, 0.184, 'stock:#b5a589')

  const ridge: RoofSection = [-1.985, 1.581, 6.942, -2.156]
  roofBand(k, [-1.984, 1.921, h, -0.192], ridge, slate, h, gault)
  roofBand(k, ridge, [-1.985, 1.271, h, -4.029], slate, h, gault)
}

export default {
  id: 'w1546255791',
  name: '2 Pembroke Street brick house',
  view: [57.597, 221.974, 54.184, 215.995, 2.918],
  wall: gault,
  eaves: 5.795,
  roof: 'metal:#696860',
  roofRise: 0,
  facade(k, { z, w, h }) {
    if (z > 216) {
      upper(k, w, h)
      const foot = k.scope === 'district' ? 0.126 : 0
      k.box(0.719, 0.179 - foot / 2, 0.009, 2.534, 0.401 + foot, 0.047, plinth)
      k.at(-1.179, 0, 0, 0, () => porch(k))
      lowerSash(k, 0.822)
      k.rod(-w / 2, 3.156, 0.158, w / 2, 3.103, 0.149, 0.022, lead)
    } else if (z < 210 && w > 5) {
      k.box(0, h - 0.042, 0.046, w, 0.108, 0.162, lead)
      plainSash(k, -1.248, 4.213, 0.034, 0.992, 1.325)
      k.box(-1.248, 3.498, 0.044, 1.132, 0.111, 0.204, stone)
    }
    return true
  },
  extra(k) {
    // The eastern ground sash belongs to this house even though it is
    // below No. 3. Stop at the blank bay before its pointed shop glazing.
    k.at(55.45, 0, 215.31, Math.atan2(3.14, 5.69), () => {
      const foot = k.scope === 'district' ? 0.126 : 0
      k.box(1.047, 0.179 - foot / 2, 0.009, 2.072, 0.401 + foot, 0.047, plinth)
      lowerSash(k, 1.038)
    })
  },
} satisfies BuildingDetail
