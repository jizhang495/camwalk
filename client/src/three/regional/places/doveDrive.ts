import { panel } from '../../blocks/botolphMasonry'
import { clearPane } from '../../blocks/norfolkJoinery'
import { rigid, type Kit } from '../../kit'
import { doveHouse, garages } from '../doveHouses'
import { garageIds, houses } from '../dovePlots'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { studioAt, studioYaw, studioWidth, studioDepth, yards } from './plans/doveDrive'

// Cedar boards, two tall panes and a worktop in the return.
// https://www.onthemarket.com/details/20818066/#/photos/20
function studio(k: Kit) {
  const w = studioWidth,
    d = studioDepth
  const x = w / 2,
    z = d / 2,
    timber = 'matte:#99765d',
    iron = 'metal:#464548'
  k.box(0, -0.029, 0, w, 0.328, d, 'matte:#ad9379')
  k.box(0, 2.734, 0, w + 0.105, 0.193, d + 0.109, iron)
  k.box(0, 1.389, -z + 0.051, w, 2.571, 0.105, timber)
  for (const s of [-1, 1]) {
    k.box(s * (x - 0.053), 1.398, 0, 0.116, 2.56, d, timber)
    const u = s * (x - 0.787)
    panel(k, u, 1.386, z - 0.079, 1.287, 2.541, clearPane)
    for (const side of [-1, 1]) {
      k.box(u, 1.391 + side * 1.187, z - 0.046, 1.33, 0.094, 0.141, iron)
      k.box(u + side * 0.612, 1.386, z - 0.049, 0.086, 2.391, 0.136, iron)
    }
  }
  for (let i = 0; i < 9; i++) {
    k.box((i - 4) * 0.145, 1.391, z - 0.064, 0.143, 2.535, 0.138, i % 3 ? timber : 'matte:#aa8971')
  }
  k.box(0, 1.002, 0.683, w - 0.182, 0.066, 0.686, 'matte:#ba9870')
  for (const s of [-1, 1]) {
    k.box(s * 1.569, 0.57, 0.655, 0.069, 0.904, 0.618, iron)
    k.box(s * 1.154, 0.598, 0.047, 0.476, 0.105, 0.478, iron)
    k.box(s * 1.154, 0.886, -0.175, 0.476, 0.573, 0.055, iron)
    k.cyl(s * 1.154, 0.336, 0.047, 0.035, 0.061, 0.464, iron, 6)
  }
  k.box(-1.187, 1.371, 0.793, 0.522, 0.351, 0.064, iron)
  k.box(-1.187, 1.161, 0.796, 0.06, 0.269, 0.059, iron)
}

const homes: NonNullable<Place['homes']> = {}
for (const h of houses) homes[h.id] = (k) => doveHouse(k, h)
for (const [i, id] of garageIds.entries()) homes[id] = (k, f) => garages(k, f, i === 1)
export default {
  homes,
  *paint(k) {
    yield* paintYard(k, yards)
    const [x, z] = studioAt
    rigid(k, k.ground(x, z), () => k.at(x, 0, z, studioYaw, () => studio(k)))
  },
} satisfies Place
