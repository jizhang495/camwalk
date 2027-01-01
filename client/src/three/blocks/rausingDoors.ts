import type { Kit } from '../kit'
import { quad, steel } from '../regional/mathsCentreParts'
import {
  entryBays,
  entryHead,
  entryLeaf,
  entryNotice,
  entryReader,
  entryRibbon,
  lobbyFloor,
  matEdge,
} from './mathsPavilionDoors'

// Pavilion B, w12861611. The paired doors sit behind the brickwork at
// both ends. The mast beside each left jamb returns over the eaves.
// AccessAble, 15 August 2024. The photograph of the green hall is undated.
// https://www.accessable.co.uk/university-of-cambridge/clarkson-road/access-guides/mathematics-pavilion-b
const pale = 'enamel:#c1ccd0',
  black = 'enamel:#303239',
  lining = '#9dbb32',
  screen = 'plateGlass:#6f8e8c'

function mast(k: Kit) {
  const foot = k.ground(-1.84, 0.46)
  for (const x of [-1.879, -1.799]) k.box(x, (11.671 + foot) / 2, 0.46, 0.032, 11.671 - foot, 0.073, pale)
  for (const y of [7.76, 9.61, 11.248]) {
    k.box(-1.817, y, 0.057, 0.329, 0.093, 0.116, pale)
    k.box(-1.836, y, 0.272, 0.059, 0.062, 0.401, steel)
    k.rod(-1.836, y + 0.013, 0.143, -1.836, y + 0.32, 0.451, 0.016, pale, 5)
  }
  // Keep the crook outside the 1.3 m overhang.
  k.rod(-1.839, 11.627, 0.46, -1.839, 11.666, 1.414, 0.04, pale, 6)
  k.rod(-1.839, 11.666, 1.414, -1.839, 12.04, 1.414, 0.039, pale, 6)
  k.rod(-1.839, 12.04, 1.414, -1.762, 12.31, 1.414, 0.03, pale, 6)
  k.rod(-1.762, 12.31, 1.414, -1.517, 12.418, 1.414, 0.03, pale, 6)
  k.rod(-1.517, 12.418, 1.414, -1.095, 12.392, 1.414, 0.022, pale, 6)
}

// Two automatic leaves with a narrow safety strip near each closer.
function pair(k: Kit, clear: number, inside: boolean, square = false) {
  const half = (clear + 0.132) / 2,
    finish = inside ? black : pale
  entryLeaf(k, -half, -0.002, true, finish)
  entryLeaf(k, 0.002, half, false, finish)
  for (const s of [-1, 1]) {
    k.at((s * half) / 2, 2.019, inside ? -0.079 : 0.079, inside ? Math.PI : 0, () => {
      k.box(0, 0, 0, half - 0.068, 0.079, 0.087, black)
      k.box(0, 0, 0.046, half - 0.106, 0.025, 0.009, pale)
    })
    k.at(
      (square ? 0.293 : 0.125) * s,
      square ? 1.486 : 1.57,
      inside ? -0.016 : 0.016,
      inside ? Math.PI : 0,
      () => {
        k.box(0, square ? 0.073 : 0, 0, 0.144, square ? 0.212 : 0.353, 0.014, 'enamel:#eae9da')
        k.cyl(0, 0.109, 0.01, 0.058, 0.058, 0.01, 'enamel:#23497b', 12, Math.PI / 2)
        k.box(0, 0.122, 0.019, 0.011, 0.054, 0.007, '#ffffff')
        k.box(0, 0.079, 0.019, 0.011, 0.011, 0.007, '#ffffff')
        k.box(0, 0.016, 0.012, 0.121, 0.028, 0.009, '#23497b')
        if (square) return
        k.sign(0, -0.052, 0.014, 0.106, 0.024, 'Automatic', 'transparent', '#343337', 0, { border: false })
        k.sign(0, -0.094, 0.014, 0.069, 0.024, 'door', 'transparent', '#343337', 0, { border: false })
      }
    )
    if (inside) {
      k.rod(0.063 * s, 0.775, -0.113, 0.063 * s, 1.401, -0.113, 0.014, pale, 6)
      for (const y of [0.775, 1.401]) k.rod(0.063 * s, y, -0.113, 0.063 * s, y, -0.031, 0.014, pale, 6)
    }
  }
}

function vestibule(k: Kit, h: number, lawn: boolean) {
  quad(k, -1.176, 1.176, 0.042, 2.166, 0, screen)
  quad(k, -1.176, 1.176, 2.166, h, 0, 'glass:#536262')
  for (const x of [-1.142, -0.769, 0.769, 1.142]) k.box(x, h / 2, 0, 0.073, h, 0.111, pale)
  for (const y of [0.029, 2.163, h - 0.038]) k.box(0, y, 0, 2.367, 0.074, 0.109, pale)
  k.box(0.941, 1.064, 0, 0.336, 0.299, 0.078, pale)
  entryNotice(k, 0.943, 1.362)
  if (!lawn) k.at(0, 0, 0.059, 0, () => entryReader(k, -1.134, 1.1))
  k.at(0, 0, 0.035, 0, () => pair(k, 1.33, false, lawn))
  lobbyFloor(k, 6.8)
  k.box(0, 0.009, -1.161, 1.694, 0.018, 1.906, 'matte:#6a4c38')
  for (const z of [-2.156, -0.164]) matEdge(k, z)
  k.box(0, h + 0.056, -3.344, 2.42, 0.123, 6.739, '#dfdccc')
  k.box(0, h / 2, -6.706, 2.388, h, 0.106, 'castConcrete:#928a7e')
  for (const s of [-1, 1]) {
    k.box(1.216 * s, h / 2, -3.348, 0.107, h, 6.71, lining)
    k.box(1.148 * s, 0.061, -3.331, 0.039, 0.122, 6.657, '#728522')
    k.cyl(1.129 * s, 1.968, -4.233, 0.183, 0.183, 0.081, 'light:#fff4d9', 12, 0, 0, Math.PI / 2)
    k.box(0.952 * s, 1.069, -3.072, 0.473, 2.141, 0.104, lining)
  }
  k.box(0, (h + 2.119) / 2, -3.072, 2.391, h - 2.119, 0.105, lining)
  k.box(0, 2.228, -3.152, 1.562, 0.108, 0.061, pale)
  k.at(0, 0, -3.07, 0, () => {
    quad(k, -0.711, 0.711, 0.057, 2.091, 0, screen)
    pair(k, 1.29, true)
  })
  // Exit notices on the inside wall and the red cabinet next to the reader.
  k.box(-1.129, 1.437, -4.086, 0.057, 0.649, 1.139, 'matte:#976c46')
  for (const z of [-4.368, -3.818]) k.box(-1.093, 1.438, z, 0.019, 0.539, 0.418, '#deddd1')
  k.box(-1.077, 1.479, -3.818, 0.015, 0.119, 0.363, '#56706b')
  k.box(-1.093, 0.779, -0.925, 0.149, 0.609, 0.541, 'enamel:#9c3b32')
}

export function rausingDoors(k: Kit, half: number, low: number, lawn: boolean) {
  entryBays(k, half, low)
  const sill = k.ground(0, 0.05) + 0.047
  k.at(0, sill, -0.195, 0, () => vestibule(k, 7.79 - sill, lawn))
  entryHead(k, lawn, true)
  entryRibbon(k, half, low)
  mast(k)
}
