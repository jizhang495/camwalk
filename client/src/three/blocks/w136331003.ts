import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { aged, ashlar, paint, panel, panes, pipe, sides, slate } from './oldPress'
import { basement, fireEscape, gauged, hip, landing, sash, yardBand } from './oldPressCourt'

// The extension viewed from the south, service court and Pitt court.
// https://www.greatercambridgeplanning.org/media/fe1ii40k/mill-lane-historic-environment-analysis.pdf#page=48
// https://www.greatercambridgeplanning.org/media/cc4dc5wr/mill-lane-site-analysis.pdf#page=24
const brick = 'stock:#b9a98f'
const band = 'portland:#a59479'
const eave = 13.228

function strings(k: Kit, w: number) {
  k.box(0, 0.952, 0.009, w, 1.104, 0.078, 'stock:#96826a')
  for (const y of [1.364, 5.442, 9.248]) {
    k.box(0, y - 0.114, 0.021, w, 0.143, 0.123, gauged)
    k.box(0, y + 0.019, 0.038, w, 0.153, 0.184, band)
  }
  k.box(0, 12.316, 0.022, w, 0.196, 0.203, band)
  k.box(0, 12.542, 0.076, w, 0.119, 0.253, aged)
  k.box(0, 12.661, 0.112, w, 0.141, 0.339, ashlar)
  k.box(0, eave, 0.031, w, 0.174, 0.282, aged)
}

function lane(k: Kit, w: number) {
  strings(k, w)
  hip(
    k,
    [
      [4.113, -0.299],
      [3.427, -14.982],
      [-4.876, -14.803],
      [-4.146, -0.318],
    ],
    [
      [-0.058, -3.378],
      [-0.489, -11.668],
    ],
    eave,
    1.608
  )
  k.box(-0.516, 14.597, -10.684, 0.663, 1.011, 0.723, brick)
  k.box(-0.516, 15.131, -10.684, 0.809, 0.111, 0.854, band)
  for (const s of sides) k.cyl(-0.516 + s * 0.164, 15.429, -10.684, 0.107, 0.147, 0.544, 'brick:#ac6648', 8)
  // Three large cross-framed replacements below the five-bay sash front.
  const width = 1.305
  const centre = 2.609
  for (const i of [-1, 0, 1]) {
    const x = i * centre
    panes(k, x, 2.848, width, 2.395, 2, 2, paint, 'glass:#404a54')
    k.box(x, 2.849, 0.085, 0.078, 2.411, 0.104, paint)
    k.box(x, 2.832, 0.081, width, 0.082, 0.073, paint)
    k.box(x, 1.565, 0.046, width + 0.184, 0.134, 0.2, aged)
    const t = 4.112
    k.tri([x - 0.715, t, 0.041], [x + 0.715, t, 0.041], [x + 0.938, t + 0.45, 0.041], gauged)
    k.tri([x + 0.938, t + 0.45, 0.041], [x - 0.938, t + 0.45, 0.041], [x - 0.715, t, 0.041], gauged)
  }
  basement(k, 0, 1.189, 1.376)
  for (let i = -2; i <= 2; i++) {
    const x = i * 1.552
    sash(k, x, 5.636, 2.138, i % 2 ? 'glass:#5a6370' : 'glass:#414f59', 0.937)
    sash(k, x, 9.448, 2.026, i % 2 ? 'glass:#647382' : 'glass:#788793', 0.903)
    panel(k, x - 0.547, 8.564, 0.032, 0.184, 0.137, '#5b5043')
  }
  for (let i = -14; i <= 14; i++) k.box(i * 0.289, 12.456, 0.063, 0.138, 0.173, 0.207, aged)
  pipe(k, -w / 2 + 0.348, 12.387, 0.186)
  pipe(k, -w / 2 + 0.517, 8.542, 0.188)
}

function yard(k: Kit, w: number) {
  strings(k, w)
  for (let i = -3; i <= 3; i++) {
    const x = i * 2.024
    sash(k, x, 1.876, 2.264, 'glass:#4b5763')
    sash(k, x, 5.91, 2.245, 'glass:#546168')
  }
  yardBand(k, 0, 10.656, w - 0.924, 2.248, 8)
  const turn = -w / 2
  landing(k, turn + 1.078, 5.441, 2.125)
  fireEscape(k, turn + 2.135, turn + 6.835, 5.442, 9.313, 0.987)
  landing(k, turn + 7.815, 9.315, 1.948)
  pipe(k, turn + 0.265, 12.31, -0.554)
  pipe(k, w / 2 - 0.212, 12.293, 0.036)
}

function court(k: Kit) {
  strings(k, 6.386)
  for (const i of [-1, 0, 1]) {
    sash(k, 2.011 * i, 1.769, 2.198, 'glass:#515f68', 0.987)
    sash(k, 2.011 * i, 5.732, 2.198, 'glass:#647380', 0.987)
  }
  yardBand(k, 0, 10.586, 5.986, 2.227, 4)
  pipe(k, 2.992, 12.296, -0.416)
}

export default {
  id: 'w136331003',
  name: 'Fawcett’s south extension on Mill Lane',
  view: [-0.53, 257.08, -4.178, 245.418, 6.7],
  wall: brick,
  roof: slate,
  eaves: eave,
  roofRise: 0,
  facade(k, { w, x, z }) {
    if (z > 244) lane(k, w)
    else if (x < -10) yard(k, w)
    else if (w > 12) k.at(w / 2 - 3.193, 0, 0, 0, () => court(k))
    else {
      // The west range masks all but this one narrow return.
      k.at(-w / 2 + 1.151, 0, 0, 0, () => {
        strings(k, 2.302)
        sash(k, 0, 1.769, 2.198, 'glass:#4f595e', 0.983)
        for (const y of [4.411, 7.082, 10.101]) panel(k, -0.402, y, 0.033, 0.146, 0.145, '#645748')
      })
    }
    return true
  },
} satisfies BuildingDetail
