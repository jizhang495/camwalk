import type { BuildingDetail } from './types'
import { buildingLevel } from '../foundations'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { along } from './trinityGreatHall'
import { age, ashlar, cornice, courtBands, courtBay, downpipe, iron, pediment, trim } from './trinityEssex'

// The projecting centre of Essex's Great Court front. The first-floor room
// is entered from inside, with the S staircase door in the middle below.
// Richard Glauert's view of the Hall, Trinity College Annual Record 2009.
// https://www.trin.cam.ac.uk/download/trinity-college-annual-record-2009/?wpdmdl=29302#page=55
function staircase(k: Kit) {
  const sill = k.scope === 'district' ? k.ground(0, 0.176) - buildingLevel('w166155974') + 0.199 : 0.173
  const height = 3.285 - sill
  const centre = sill + height / 2
  k.box(0, sill - 0.193, 0.079, 2.348, 0.386, 0.351, age)
  k.box(0, sill - 0.039, 0.071, 2.114, 0.129, 0.284, trim)
  k.box(0, centre, 0.076, 1.487, height, 0.161, '#402a20')
  for (const s of [-1, 1]) {
    k.box(s * 0.846, centre, 0.075, 0.255, height + 0.134, 0.288, ashlar)
    k.box(s * 1.013, centre, 0.074, 0.114, height + 0.126, 0.263, trim)
    for (let j = 0; j < 3; ++j) {
      const x = s * 0.343,
        y = sill + ((j + 0.5) * height) / 3
      panel(k, x, y, 0.16, 0.514, height / 3 - 0.157, '#261b16')
      panel(k, x, y, 0.168, 0.444, height / 3 - 0.246, '#543624')
    }
  }
  k.box(0, centre, 0.171, 0.057, height, 0.032, '#2b1c16')
  k.box(0.127, sill + 1.135, 0.189, 0.094, 0.246, 0.063, iron)
  k.cyl(0.127, sill + 1.183, 0.217, 0.048, 0.036, 0.082, 'metal:#c49d54', 6, Math.PI / 2)
  k.box(0, 3.553, 0.079, 2.029, 0.515, 0.274, age)
  k.box(0, 3.34, 0.105, 1.679, 0.163, 0.266, trim)
  pediment(k, 0, 3.911, 2.886)
  k.box(0, 3.788, 0.27, 0.052, 0.053, 0.59, iron)
  k.cyl(0, 3.675, 0.473, 0.03, 0.173, 0.182, iron, 4)
  k.cyl(0, 3.457, 0.473, 0.146, 0.086, 0.255, 'glass:#ebdaae', 4)
  k.cyl(0, 3.279, 0.473, 0.101, 0.044, 0.122, iron, 4)
}

export default {
  id: 'w681114794',
  name: 'Trinity College · Old Combination Room bay and S stair',
  view: [-78.451, -292.626, -89.899, -294.228, 5.04],
  wall: ashlar,
  // The north-south ridge of w166155974 continues behind this parapet.
  roof: 'metal:#939492',
  roofRise: 0,
  eaves: 11.022,
  facade: () => true,
  extra(k, { points: p }, h) {
    k.at(0, h - cornice, 0, 0, () => {
      along(k, p[6], p[5], (w) => {
        courtBands(k, w, 3)
        for (const i of [-1, 0, 1]) courtBay(k, (i * w) / 3, !i)
        staircase(k)
        for (const s of [-1, 1]) downpipe(k, s * (w / 2 - 0.164))
      })
      along(k, p[5], [-91.17, -299.05], (w) => courtBands(k, w, 1))
      along(k, p[0], p[6], (w) => courtBands(k, w, 1))
    })
  },
} satisfies BuildingDetail
