import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { glass, iron, light, pairedDoor, panel, stone } from './physiologyLabs'

// D015. Both long fronts have a tall central balcony opening.
// The approach from the main court has the much lower, panelled doorway.
const wall = 'stock:#ac948e'
const trim = 'stone:#d5bfa3'
const steel = '#212128'
const oak = '#432e30'

function grille(k: Kit, x: number, y: number) {
  panel(k, x, y, 0.022, 0.896, 0.452, '#bdb7a7')
  panel(k, x, y, 0.031, 0.817, 0.377, '#44474b')
  for (let i = 0; i < 4; i++) panel(k, x, y - 0.141 + 0.09 * i, 0.047, 0.809, 0.024, '#80878a')
}

function bay(k: Kit, x: number, i: number, above = false) {
  for (const y of [1.103, 4.403, 7.675, 10.911]) {
    if (above && y < 2) continue
    const attic = y > 10
    const h = attic ? 1.356 : 1.994
    const pane = (Math.abs(i) * 5 + Math.floor(y)) % 4 === 1 ? 'glass:#8393a0' : 'glass:#53616f'
    light(k, x, y, 1.373, h, attic ? 2 : 4, attic ? 1 : 5, { paint: steel, pane, sill: 'stone:#867967' })
    panel(k, x, y + h * (attic ? 0.757 : 0.605), 0.103, 1.348, 0.086, steel)
    panel(k, x, y + h / 2, 0.107, 0.069, h, steel)
    panel(k, x, y + h + 0.131, 0.02, 1.55, 0.278, 'brick:#a26951')
    if (y > 7 && y < 9) k.box(x, y + h + 0.148, 0.033, 0.212, 0.321, 0.102, stone)
    if ((y < 6 || attic) && i % 3 === 1) {
      const u = x + 0.341,
        v = y + h * (attic ? 0.462 : 0.811)
      panel(k, u, v, 0.111, 0.568, attic ? 0.82 : 0.618, '#6f777b')
      k.cyl(u, v, 0.139, 0.165, 0.165, 0.09, trim, 10, Math.PI / 2)
      k.cyl(u, v, 0.187, 0.114, 0.114, 0.028, '#3d4244', 10, Math.PI / 2)
    }
  }
}

function entrance(k: Kit) {
  k.box(0, 1.787, 0.035, 3.223, 3.592, 0.164, trim)
  k.box(0, 1.39, 0.091, 2.397, 2.82, 0.121, stone)
  k.box(0, 1.226, 0.122, 1.658, 2.417, 0.11, '#34292b')
  for (const s of [-1, 1]) {
    const x = s * 0.359
    k.box(x, 1.176, 0.15, 0.707, 2.315, 0.088, oak)
    for (const y of [0.552, 1.21, 1.876]) {
      panel(k, x, y, 0.199, 0.519, 0.514, '#281e21')
      panel(k, x, y, 0.21, 0.446, 0.438, y === 1.21 ? glass : '#523638')
    }
    k.box(s * 0.059, 1.209, 0.226, 0.046, 0.273, 0.042, 'metal:#d5b66f')
    k.box(s * 1.101, 0.172, 0.102, 0.648, 0.36, 0.193, 'stone:#a9a08d')
  }
  k.box(0, 0.04, 0.101, 1.711, 0.099, 0.278, 'stone:#d4cbb5')
  k.box(-2.151, 1.594, 0.072, 0.705, 0.397, 0.109, '#526670')
  for (const [i, text] of ['CRAIK', 'MARSHALL', 'BUILDING'].entries())
    k.sign(-2.151, 1.707 - i * 0.113, 0.136, 0.628, 0.109, text, '#526670', '#eee7d6', 0, {
      font: 'serif',
      weight: 500,
    })
}

function balcony(k: Kit, west: boolean) {
  const sill = west ? 3.794 : 5.432
  if (west) entrance(k)
  else {
    k.box(0, sill / 2, 0.031, 2.492, sill, 0.121, trim)
    k.at(0, 0, 0.086, 0, () => light(k, 0, 0.886, 1.467, 3.226, 4, 8, { paint: steel, surround: stone }))
  }
  k.box(0, (sill + 9.931) / 2, 0.028, 2.963, 9.931 - sill, 0.156, stone)
  for (const s of [-1, 1]) {
    k.box(s * 1.296, (sill + 9.912) / 2, 0.096, 0.302, 9.912 - sill, 0.146, trim)
    k.box(s * 1.049, sill - 0.345, 0.237, 0.277, 0.524, 0.536, trim)
  }
  k.box(0, (sill + 9.411) / 2, 0.09, 1.791, 9.411 - sill, 0.137, steel)
  k.at(0, 0, 0.153, 0, () => {
    if (west) {
      light(k, 0, sill, 1.693, 2.448, 5, 6, { paint: steel })
      light(k, 0, 7.46, 1.693, 1.961, 5, 5, { paint: steel })
      grille(k, 0, 6.883)
    } else light(k, 0, sill, 1.671, 4.023, 4, 10, { paint: steel })
  })
  // Iron rails on cantilevered brackets, with returns into the jambs.
  k.box(0, sill - 0.069, 0.427, 2.925, 0.189, 1.038, trim)
  for (const y of [sill + 0.119, sill + 0.693, sill + 0.843]) {
    k.box(0, y, 0.873, 2.882, 0.044, 0.044, iron)
    for (const s of [-1, 1]) k.box(s * 1.414, y, 0.489, 0.041, 0.045, 0.769, iron)
  }
  for (let i = -8; i <= 8; i++)
    k.box(i * 0.176, sill + 0.458, 0.878, i % 4 === 0 ? 0.057 : 0.029, 0.902, 0.037, iron)
  if (west) {
    k.box(0, 9.954, 0.121, 0.379, 0.422, 0.204, 'stone:#907c61')
    k.tri([-0.188, 9.761, 0.221], [0, 9.581, 0.221], [0.188, 9.761, 0.221], trim)
    for (const s of [-1, 1]) k.cyl(s * 0.216, 10.137, 0.167, 0.103, 0.103, 0.118, trim, 8, Math.PI / 2)
  }
  light(k, 0, 10.911, 1.373, 1.356, 2, 1, { paint: steel, sill: trim })
  panel(k, 0, 11.91, 0.112, 1.35, 0.078, steel)
}

function endDoor(k: Kit, x: number) {
  k.box(x, 1.481, 0.032, 1.959, 3.009, 0.1, trim)
  k.at(x, 0, 0.046, 0, () => {
    pairedDoor(k, 0, 0.029, 1.32, 2.162, '#302326', 1.31)
    light(k, 0, 2.204, 1.331, 0.497, 1, 2, { paint: steel })
    for (const u of [-0.332, 0.332])
      for (let i = 0; i < 3; i++)
        for (const s of [-1, 1]) {
          k.box(u, 0.921 + i * 0.434, 0.15, 0.622, 0.031, 0.031, oak, 0, 0, s * 0.797)
        }
  })
}

const model: BuildingDetail = {
  id: 'w28342851',
  name: 'Craik-Marshall west balcony',
  view: [318.65, 244.96, 331.61, 233.16, 6.498],
  wall,
  roof: 'metal:#868584',
  roofRise: 0,
  facade(k, { x, z, w, h }) {
    k.box(0, 0.303, 0.032, w + 0.08, 0.657, 0.147, trim)
    for (let i = 0; i < 6; i++) k.box(0, 0.759 + 0.477 * i, 0.009, w, 0.054, 0.045, 'brick:#704737')
    for (const y of [3.573, 12.665]) k.box(0, y, 0.031, w + 0.129, 0.312, 0.16, trim)
    k.box(0, h, 0.01, w + 0.171, 0.121, 0.221, 'stone:#76695d')
    if (w > 20) {
      const west = x < 340
      for (const s of [-1, 1]) {
        for (let i = 1; i <= 4; i++) {
          const u = s * (0.535 + i * 3.032)
          bay(k, u, i + (s > 0 ? 1 : 0))
          if ((i === 1 && s < 0) || i === 3) grille(k, u, 7.018)
        }
        k.box(s * 8.013, 6.156, 0.11, 0.115, 12.28, 0.133, iron)
        k.box(s * 8.013, 12.091, 0.113, 0.333, 0.458, 0.231, iron)
      }
      balcony(k, west)
    } else {
      for (const i of [-1, 0, 1]) bay(k, 4.273 * i, Math.abs(i), i === 0 && z > 230)
      if (z > 230) endDoor(k, -0.514)
    }
    return true
  },
}
export default model
