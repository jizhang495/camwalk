import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { flatBlocks } from '../homeBlockPaint'
import { tube } from '../homeBlockProfiles'
import { sheet } from '../homeFinish'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { garden } from './plans/hillHouse'

// Jo Edkins, Chesterton, 2019. Notice the three iron flower boxes and
// the older doorway against the plain, painted early nineteenth-century wall.
// https://www.theedkins.co.uk/jo/walks/listed/echest.htm
// https://historicengland.org.uk/listing/the-list/list-entry/1331847
const ivory = '#f0ede6'
const iron = '#2b2727'

function porch(k: Kit) {
  // Six raised panels fill the older doorway. The small plaque sits above
  // the join of the two top panels.
  k.box(0, 1.27, -0.025, 1.068, 2.286, 0.041, '#211f22')
  for (const x of [-0.242, 0.242])
    for (const [y, h] of [
      [0.589, 0.64],
      [1.362, 0.656],
      [2.048, 0.384],
    ]) {
      k.box(x, y, 0.003, 0.393, h, 0.023, '#353033')
      k.box(x, y, 0.019, 0.338, h - 0.061, 0.026, '#29262b')
    }
  k.sign(0, 2.22, 0.038, 0.138, 0.117, '81', ivory, '#242748', 0, { height: 0.82, border: true })
  k.box(0, 1.031, 0.027, 0.281, 0.054, 0.038, 'metal:#ad9265')
  for (const x of [-0.833, 0.833]) {
    k.box(x, 0.127, 0.12, 0.344, 0.254, 0.33, '#cfccc4')
    tube(k, x, 0.113, 0.25, 0.32, 0.167, 0.141, 10, ivory)
    tube(k, x, 0.113, 0.32, 2.442, 0.131, 0.111, 12, ivory)
    tube(k, x, 0.113, 2.442, 2.586, 0.118, 0.169, 10, ivory)
    for (const side of [-1, 1]) k.box(x + side * 0.142, 2.548, 0.239, 0.115, 0.121, 0.117, '#ddd9d1')
    k.box(x, 2.627, 0.128, 0.398, 0.081, 0.353, ivory)
    k.box(x, 2.772, 0.127, 0.306, 0.214, 0.273, '#e6e2da')
  }
  k.box(0, 2.648, 0.054, 2.1, 0.084, 0.18, ivory)
  k.box(0, 2.919, 0.082, 2.25, 0.1, 0.267, '#e0dbd1')
  for (let j = -7; j <= 7; j++) k.box(j * 0.143, 2.982, 0.208, 0.086, 0.092, 0.113, ivory)
  k.box(0, 3.07, 0.098, 2.318, 0.118, 0.347, ivory)
  for (const s of [-1, 1]) k.box(s * 0.51, 3.39, 0.104, 1.255, 0.082, 0.121, ivory, 0, 0, -s * 0.53)
}

function sash(k: Kit, x: number, low: number) {
  for (let i = 1; i < 6; i++) {
    const y = low + (1.96 * i) / 6
    const h = i === 3 ? 0.035 : 0.013
    sheet(k, x - 0.568, x + 0.568, y - h, y + h, -0.027, ivory)
  }
  if (low < 3) return
  for (const y of [low, low + 0.317]) {
    k.box(x, y, 0.239, 1.39, 0.024, 0.021, iron)
    for (const j of [-1, 1]) k.box(x + j * 0.684, y, 0.115, 0.022, 0.022, 0.24, iron)
  }
  for (let i = -6; i <= 6; i++)
    sheet(k, x + i * 0.114 - 0.009, x + i * 0.114 + 0.009, low, low + 0.403, 0.246, iron)
}

function details(k: Kit, b: Feature) {
  const [[x, z], [u, v]] = b.points
  k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
    k.box(5.62, 0.147, 0.02, 11.24, 0.32, 0.058, iron)
    k.box(5.62, 6.782, 0.011, 11.24, 0.578, 0.35, 'paintedStock:#e9e4d9')
    k.box(5.62, 7.087, 0.011, 11.3, 0.071, 0.405, '#c7c0b3')
    for (const x of [2.135, 5.62, 9.105]) {
      sash(k, x, 4.07)
      if (x !== 5.62) sash(k, x, 0.78)
    }
    k.at(5.62, 0, 1.85, 0, () => porch(k))
    // The small mansard over the open bays has one broad projecting light.
    // https://www.rightmove.co.uk/house-prices/details/849efb4d-c82b-4e69-935e-c0c9af6fc015
    k.box(15.16, 3.011, -3.113, 7.84, 1.094, 0.106, 'stock:#c2a482')
    k.box(15.16, 2.393, -3.113, 7.88, 0.148, 0.162, ivory)
    k.box(15.15, 3.767, -3.357, 2.226, 2.467, 0.953, ivory)
    for (const x of [14.607, 15.693]) sheet(k, x - 0.488, x + 0.488, 3.43, 4.9, -2.872, 'glass:#737b7e')
    k.box(15.15, 5.064, -3.357, 2.31, 0.138, 1.071, '#5f6064')
  })
}

export default {
  paint: (k) => paintYard(k, garden),
  homes: { w108259577: (k, b) => flatBlocks(k, b, details) },
} satisfies Place
