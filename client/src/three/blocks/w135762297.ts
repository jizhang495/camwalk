import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { shadedReveal } from '../trinityReveal'
import { laneFooting } from './caiusLane'
import { archedHead, hopper } from './caiusCourts'

// Compare the original five upper and five lower openings with the
// northern lobby, remaining four lower lights and East Room in 1936.
// https://archive.org/details/architecturalhis04will/page/n104/mode/2up
// https://www.usmodernist.org/AJUK/AJUK-1936-10-29.pdf#page=13
const ashlar = 'portland:#d7cbb6'
const trim = 'portland:#e1d8c3'
const plinth = 'stone:#ac9b83'
const sash = '#e3dbca'
const reveal = 'stone:#ac9f8c'
const glazing = 'glass:#4e5965'

function fanlight(k: Kit, radius: number) {
  archedHead(k, 0, 0, 0.052, radius, radius, 0.146, trim, glazing)
  for (let i = 1; i < 8; i++) {
    const theta = (i * Math.PI) / 8
    k.rod(0, 0, 0.071, radius * Math.cos(theta), radius * Math.sin(theta), 0.071, 0.021, sash, 5)
  }
  k.box(0, radius + 0.091, 0.124, 0.242, 0.29, 0.241, trim)
}

// The East Room has five lights towards the court. The centre light
// is wider than its fellows, without the side lights of the lawn front.
function windowBay(k: Kit, x: number, upper: boolean, centre: boolean) {
  const w = upper ? (centre ? 1.906 : 1.414) : 1.876
  const h = upper ? 4.172 : 2.932
  const arched = upper && centre
  const rows = upper ? 8 : 6,
    panes = upper && !centre ? 3 : 4
  k.at(x, upper ? 6.218 : 1.09, 0, 0, () => {
    panel(k, 0, h / 2, 0.034, w, h, glazing)
    // Splayed returns and a meeting rail forward of the fine glazing bars.
    shadedReveal(k, 0, [w / 2, 0.042], [w / 2 + 0.109, 0.163], h, reveal, 0.32)
    for (let i = 1; i < panes; i++) panel(k, w * (i / panes - 0.5), h / 2, 0.048, 0.031, h, sash)
    for (let row = 1; row < rows; row++) {
      if (row === rows / 2) k.box(0, h / 2, 0.078, w, 0.086, 0.082, sash)
      else panel(k, 0, (h * row) / rows, 0.054, w, 0.03, sash)
    }
    for (const s of [-1, 1]) {
      const dx = s * (w / 2 + 0.163)
      k.box(s * (w / 2 - 0.018), h / 2, 0.057, 0.059, h, 0.074, sash)
      k.box(dx, h / 2, 0.097, 0.139, h + 0.068, 0.173, trim)
      if (arched) k.box(dx, h - 0.017, 0.122, 0.339, 0.148, 0.241, trim)
    }
    k.box(0, h - 0.016, 0.078, w + 0.054, 0.096, 0.071, sash)
    k.box(0, -0.092, 0.103, w + 0.676, 0.192, 0.268, trim)
    if (arched) k.at(0, h, 0, 0, () => fanlight(k, w / 2))
    else {
      k.box(0, h + 0.114, 0.091, w + 0.465, 0.222, 0.196, trim)
      if (upper) {
        k.box(0, h + 0.302, 0.118, w + 0.721, 0.165, 0.371, plinth)
        k.box(0, h + 0.412, 0.159, w + 0.782, 0.084, 0.409, trim)
      } else k.box(0, h + 0.117, 0.12, 0.288, 0.369, 0.222, ashlar)
    }
  })
}

function northLobby(k: Kit, x: number, base: number) {
  const oak = '#44372b'
  k.at(x, 0, 0, 0, () => {
    // The old northern passage meets a lobby on the 1936 plan. Keep
    // this closed at the mapped wall. The public door is on the far side.
    shadedReveal(k, 0, [0.89, 0.032], [1.027, 0.194], 3.125, reveal, 0.19)
    panel(k, 0, 1.565, 0.027, 1.796, 3.13, oak)
    for (const s of [-1, 1]) {
      k.box(s * 1.115, 1.627, 0.097, 0.226, 3.234, 0.234, trim)
      k.box(s * 1.115, 0.241, 0.096, 0.329, 0.498, 0.282, plinth)
      k.box(s * 1.115, 3.088, 0.147, 0.409, 0.163, 0.282, trim)
      const u = s * 0.441
      panel(k, u, 0.615, 0.048, 0.659, 0.693, '#31251e')
      panel(k, u, 0.614, 0.06, 0.568, 0.591, '#5d4838')
      panel(k, u, 2.016, 0.044, 0.648, 1.718, 'glass:#414c58')
      panel(k, u, 2.016, 0.061, 0.032, 1.718, oak)
      for (const y of [1.581, 2.019, 2.459]) panel(k, u, y, 0.067, 0.647, 0.04, oak)
      k.box(0.119 * s, 1.184, 0.117, 0.037, 0.293, 0.083, 'metal:#ae9161')
    }
    k.box(0, 1.57, 0.051, 0.04, 3.11, 0.067, '#2a211a')
    k.box(0, (base + 0.106) / 2, 0.077, 2.19, 0.106 - base, 0.313, plinth)
    k.box(0, 3.049, 0.098, 1.973, 0.144, 0.124, oak)
    k.at(0, 3.121, 0, 0, () => fanlight(k, 1.023))
  })
}

export default {
  id: 'w135762297',
  name: 'Old Schools east range · Cobble Court',
  view: [-55.452, -140.527, -40.63, -141.584, 5.985],
  wall: ashlar,
  roof: 'slate:#73767a',
  facade(k, face) {
    // A011.2 is the depth behind the loggia. SenateHill owns the
    // projecting arcade on A011 and the adjoining return elevations.
    if (face.x > -40) return true
    const { w, h } = face
    const base = laneFooting(k, 'w135762297', face)
    const bay = w / 5
    // Break the plinth at the north lobby jambs.
    for (const [a, b] of [
      [-w / 2, -2 * bay - 1.1],
      [-2 * bay + 1.1, w / 2],
    ]) {
      k.box((a + b) / 2, (0.633 + base) / 2, 0.069, b - a, 0.633 - base, 0.164, plinth)
      k.box((a + b) / 2, 0.669, 0.097, b - a, 0.126, 0.193, trim)
    }
    // Four stepped wall piers shown on both nineteenth- and twentieth-century plans.
    for (const n of [-1.5, -0.5, 0.5, 1.5]) {
      const x = n * bay,
        width = Math.abs(n) < 1 ? 2.217 : 1.917
      k.box(x, (12.13 + base) / 2, 0.042, width, 12.13 - base, 0.136, ashlar)
      k.box(x, 8.63, 0.085, width * 0.603, 6.719, 0.19, 'portland:#cdbfa7')
      k.box(x, 5.466, 0.127, width * 0.709, 0.273, 0.251, trim)
      k.box(x, 11.914, 0.134, width * 0.736, 0.239, 0.277, trim)
    }
    for (let n = -2; n <= 2; n++) {
      const x = n * bay
      if (n === -2) northLobby(k, x, base)
      else windowBay(k, x, false, n === 0)
      windowBay(k, x, true, n === 0)
    }
    for (const y of [4.941, 5.187, 12.117, 12.872]) k.box(0, y, 0.115, w - 0.323, 0.151, 0.328, trim)
    k.box(0, 5.056, 0.089, w - 0.323, 0.137, 0.286, plinth)
    k.box(0, h - 0.186, 0.041, w, 0.237, 0.359, plinth)
    k.box(0, h - 0.055, 0.098, w + 0.038, 0.118, 0.528, trim)
    for (const s of [-1, 1]) hopper(k, s * (w / 2 - 0.486), h - 0.404, base)
    return true
  },
} satisfies BuildingDetail
