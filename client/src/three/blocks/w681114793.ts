import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { ridge } from './nevileCourt'
import { along } from './trinityGreatHall'
import {
  age,
  ashlar,
  balusters,
  coping,
  cornice,
  downpipe,
  pediment,
  sash,
  stockStack,
  trim,
} from './trinityEssex'

// A three-bay front above the terrace, tucked between the Screens and
// the north wall of the kitchen range. Only the centre bay has a pediment.
// https://www.cambridge2000.com/cambridge2000/html/0006/P6151299.html
// https://commons.wikimedia.org/wiki/File:Nevile%27s_Court_at_Trinity_College_Cambridge.jpg
function balconies(k: Kit, w: number) {
  k.box(0, 0.085, 0.033, w, 0.925, 0.153, age)
  coping(k, w, 3)
  for (const i of [-1, 0, 1]) {
    const x = (w * i) / 3
    const width = i ? 1.518 : 1.971
    sash(k, x, 1.55, i ? 0.689 : 1.154, 1.017, 3, i ? 2 : 3)
    sash(k, x, 3.681, width - 0.433, 3.277, 6)
    sash(k, x, 9.02, 1.208, 1.076, 2)
    k.box(x, 3.392, 0.187, width + 0.303, 0.218, 0.666, age)
    k.box(x, 4.13, 0.393, width + 0.217, 0.129, 0.296, trim)
    for (const s of [-1, 1]) {
      k.box(x + (s * width) / 2, 3.786, 0.259, 0.176, 0.711, 0.511, ashlar)
      k.box(x + s * width * 0.373, 3.158, 0.161, 0.19, 0.357, 0.494, age, 0.42)
    }
    balusters(k, x, 3.487, 4.078, 0.419, width - 0.143, i ? 5 : 7)
  }

  for (let i = 0; i < 10; ++i) {
    const a = (i * Math.PI) / 10,
      b = ((i + 1) * Math.PI) / 10
    k.rod(
      1.163 * Math.cos(a),
      7.563 + 0.973 * Math.sin(a),
      0.06,
      1.163 * Math.cos(b),
      7.563 + 0.973 * Math.sin(b),
      0.06,
      0.074,
      age,
      6
    )
  }
  pediment(k, 0, 7.65, 2.112)
  downpipe(k, w / 2 - 0.102)
}

export default {
  id: 'w681114793',
  name: 'Trinity College · Allhusen balconies',
  // Mark the room itself and retain the balcony sightline from across the terrace.
  view: [-116.672, -308.167, -98.206, -305.212, 6.753],
  wall: ashlar,
  roof: 'metal:#939492',
  roofRise: 0,
  eaves: 11.007,
  facade: () => true,
  extra(k, { points: p }, h) {
    k.at(0, h - cornice, 0, 0, () => {
      along(k, p[5], p[0], (w) => {
        // The last two metres disappear into the Old Kitchen.
        const exposed = 7.982
        k.at((exposed - w) / 2, 0, 0, 0, () => balconies(k, exposed))
        k.at(-w / 2 + 0.027, 0, -0.251, 0, () => {
          ridge(k, w - 0.056, 8.206, cornice, 2.251)
          stockStack(k, w - 1.718, -1.911, 3.462)
        })
      })
    })
  },
} satisfies BuildingDetail
