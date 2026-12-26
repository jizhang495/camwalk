import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { panel } from './pembrokeCourts'
import { iron, worn } from './pembrokeWaterhouse'

// This tiny square meets only the corner of the library. The 2014 view
// across Red Buildings lawn shows a low brick boundary disappearing into
// shrubs here. The taller stack behind belongs to Peterhouse Brewhouse.
// https://www.geograph.org.uk/photo/3925967
const wall = 'brick:#aa735a'
const coping = 'stone:#b6aa92'
const frame = 'enamel:#42473c'

function leaves(k: Kit) {
  k.box(0, 1.052, 0.019, 1.491, 2.116, 0.059, '#292523')
  for (const s of [-1, 1]) {
    const u = s * 0.332
    for (let i = 0; i < 5; i++) {
      const colour = i % 2 ? '#4e5446' : '#535744'
      panel(k, u + (i - 2) * 0.128, 1.046, 0.058, 0.119, 1.872, colour)
    }
    k.box(s * 0.705, 1.023, 0.071, 0.086, 2.052, 0.084, frame)
    for (const y of [0.363, 1.712]) {
      k.box(s * 0.516, y, 0.074, 0.383, 0.045, 0.028, iron)
      k.cyl(s * 0.665, y, 0.092, 0.022, 0.022, 0.139, iron, 6)
    }
    panel(k, u, 0.179, 0.066, 0.641, 0.135, frame)
  }
  k.box(0, 2.039, 0.062, 1.507, 0.112, 0.116, frame)
  k.box(0, 2.147, 0.044, 1.753, 0.142, 0.161, worn)
  k.box(0, 0.042, 0.097, 1.613, 0.086, 0.244, coping)
  k.box(0.023, 1.072, 0.087, 0.337, 0.071, 0.042, iron)
  k.box(-0.056, 1.017, 0.118, 0.054, 0.153, 0.064, 'metal:#837962')
}

export default {
  id: 'w136601305',
  name: 'Pembroke College garden corner by the library',
  view: [111.399, 290.263, 116.953, 287.332, 1.396],
  wall,
  eaves: 2.444,
  roof: 'metal:#575753',
  roofRise: 0,
  facade(k, { x, z, w, h }) {
    k.box(0, 0.148, 0.013, w, 0.32, 0.041, 'brick:#8e6858')
    k.box(0, h - 0.188, 0.021, w + 0.059, 0.109, 0.113, 'brick:#905a46')
    k.box(0, h - 0.08, 0.044, w + 0.146, 0.118, 0.163, coping)
    if (x < 117) {
      leaves(k)
    } else if (x > 118.8) {
      // A small opening faces the space beside the brewhouse.
      k.box(0.297, 1.749, 0.042, 0.788, 0.447, 0.106, frame)
      for (let i = -2; i <= 2; i++) k.box(0.297, 1.749 + i * 0.074, 0.119, 0.69, 0.049, 0.087, iron, 0.261)
      k.cyl(-0.859, 1.167, 0.107, 0.047, 0.047, 2.352, iron, 8)
      for (const y of [0.32, 1.916]) k.box(-0.859, y, 0.085, 0.16, 0.044, 0.162, iron)
    } else if (z > 287) {
      k.box(-0.795, 1.151, 0.054, 0.365, 2.327, 0.102, 'brick:#b77e63')
      k.box(-0.795, 2.346, 0.091, 0.433, 0.121, 0.159, worn)
    }
    return true
  },
} satisfies BuildingDetail
