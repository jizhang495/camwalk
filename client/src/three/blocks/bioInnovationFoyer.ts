import type { Kit } from '../kit'
import { chair, table } from '../regional/girtonReading'
import { panel } from '../wallPanel'
import { clear, silver, charcoal } from './scienceParkOfficeParts'
import { glazedEntrance } from './shopDisplays'
import { glazing } from './trinityCentreParts'

// The public listing puts VG Coffee in the ground-floor lobby. Keep
// the shutters and visitor entrance closed. Table locations and
// counter layout are estimates, visible through the lower lights.
// https://cambridgesciencepark.co.uk/amenities/vg-coffee/
const wood = 'wood:#ac7a4e',
  chalk = '#dad9d2'

function service(k: Kit) {
  k.box(0, 0.578, 0, 4.022, 0.933, 0.781, wood)
  k.box(0, 1.068, 0, 4.109, 0.069, 0.899, '#ded5bc')
  // The glass case and two rows of baked goods.
  k.box(-0.938, 1.393, 0.052, 1.896, 0.582, 0.635, clear)
  for (const y of [1.115, 1.38, 1.681]) {
    k.box(-0.938, y, 0.051, 1.911, 0.027, 0.638, silver)
    if (y < 1.6)
      for (let i = 0; i < 7; i++) {
        k.cyl(-1.69 + i * 0.251, y + 0.069, 0.174, 0.072, 0.097, 0.115, i % 3 ? '#ad6e35' : '#d1a361', 7)
      }
  }
  k.box(1.347, 1.403, 0.012, 0.826, 0.486, 0.491, charcoal)
  k.box(1.348, 1.133, 0.036, 0.914, 0.055, 0.601, silver)
  for (const x of [1.126, 1.541]) k.cyl(x, 1.768, 0.064, 0.097, 0.087, 0.23, '#eee3cc', 9)
}

export function foyer(k: Kit, w: number) {
  const top = 4.097,
    door = w / 2
  k.box(door, -0.054, -4.92, w, 0.375, 9.82, 'castConcrete:#aaa69f')
  k.box(door, 3.948, -4.921, w, 0.136, 9.844, chalk)
  k.box(door, 1.964, -9.68, w, 4.152, 0.164, '#888983')
  for (const x of [0.01, w - 0.01]) k.box(x, 1.917, -4.82, 0.097, 4.168, 9.66, '#9d9e93')
  const glassWidth = door - 1.585
  for (const x of [0, door + 1.585])
    k.at(x, 0.139, 0, 0, () => glazing(k, glassWidth, top - 0.139, 6, clear, charcoal))
  // A silver frame around the dark doorway. Doors behind the frame
  // are separate from the tall row of lights.
  k.box(door, 3.184, 0.283, 6.21, 0.128, 1.02, charcoal)
  for (const s of [-1, 1]) k.box(door + s * 3.059, 1.4, 0.263, 0.098, 3.58, 1.061, charcoal)
  k.at(door, 0.14, 0.136, 0, () => glazedEntrance(k, 3.17, 2.965, charcoal, true, true))
  panel(k, door, 3.563, 0.071, 6.16, 0.897, 'glass:#425467')
  k.at(w * 0.246, 0.13, -6.67, 0, () => service(k))
  for (const [x, z] of [
    [2.103, -2.57],
    [5.226, -2.786],
    [w - 5.14, -3.39],
    [w - 1.995, -2.221],
  ]) {
    k.at(x, 0.136, z, 0, () => {
      table(k, 1.517, 0.75, wood, charcoal)
      for (const s of [-1, 1])
        for (const d of [-1, 1]) {
          k.at(s * 0.398, 0, d * 0.721, d > 0 ? Math.PI : 0, () =>
            chair(k, s > 0 ? '#849596' : '#bdaa8e', charcoal)
          )
        }
    })
    k.box(x, 3.841, z, 1.57, 0.079, 0.242, 'light:#fff5d8')
  }
  k.at(w * 0.749, 0.13, -7.02, 0, () => {
    k.box(0, 0.519, 0, 3.674, 1.044, 0.813, '#cec9bf')
    k.box(0, 1.065, 0, 3.82, 0.076, 0.977, wood)
    k.box(0.426, 1.369, -0.135, 0.577, 0.382, 0.079, charcoal)
  })
}
