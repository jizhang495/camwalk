import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet, type P3 } from '../regional/placeParts'
import { workshop as workshopFrame } from '../regional/places/plans/alliaCourt'
import { panel } from '../wallPanel'
import { louvres, strip } from './alliaParts'
import { doors } from './scienceParkNorthParts'
import { charcoal, silver } from './scienceParkOfficeParts'
import { along } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const rib = 'ribbedMetal:#92989c',
  pink = 'enamel:#b6235a',
  zinc = 'metal:#969391'
const office: Vec2[] = [
  [-16.86, 3.738],
  [0.15, 6.263],
  [0, 0],
  [0, -25.878],
  [-11.32, -26.296],
]
const top = 11.075

function teaching(k: Kit) {
  for (let i = 0; i < office.length; i++) {
    const a = office[i],
      b = office[(i + 1) % office.length]
    along(k, a, b, (w) => {
      if (i === 2) {
        k.box(w / 2, 8.946, -0.133, w, 4.266, 0.219, zinc)
        k.box(3.118, 9.697, 0.013, 6.236, 2.579, 0.044, pink)
        strip(k, 0.211, 6.104, 7.268, 1.049, 5)
        strip(k, 7.555, w - 1.45, 8.139, 1.726, 12)
        k.box(7.384, 10.076, -1.603, 2.377, 2.926, 2.761, 'metal:#4d4850')
        for (let j = 0; j < 3; j++)
          k.cyl(10.817 + j * 0.743, 9.913, 0.228, 0.072, 0.101, 4.734 - j * 0.291, silver, 7)
      } else {
        k.box(w / 2, (top - 0.297) / 2, -0.128, w, top + 0.297, 0.211, zinc)
        if (i === 1) {
          k.box(0.066, 5.395, 0.036, 0.183, 11.147, 0.144, pink)
          strip(k, 1.133, 4.023, 0.127, 2.36, 3, charcoal)
          strip(k, 1.677, 3.368, 4.062, 1.216, 3)
          strip(k, 2.307, 3.128, 6.449, 2.013, 1)
          for (const y of [3.478, 6.224]) k.box(w / 2, y, -0.016, w, 0.027, 0.021, 'metal:#635d5a')
        } else {
          if (i === 0) k.box(w - 0.388, 5.438, -0.014, 0.774, 11.131, 0.051, pink)
          for (let floor = 0; floor < 3; floor++) {
            const n = Math.round(w / 5.516)
            for (let j = 0; j < n; j++) {
              const l = (w * j) / n + 0.561,
                r = (w * (j + 1)) / n - 0.673,
                y = 0.71 + floor * 3.662
              const entry = i === 0 && j === n - 1
              if (entry && !floor) {
                strip(k, l, r, 0.116, 2.902, 4, charcoal)
                k.at((l + r) / 2, 0.127, 0.083, 0, () => doors(k, 0, charcoal))
              } else {
                strip(k, l, r, y, 2.187, 3, charcoal)
                if (i === 0 && floor) louvres(k, l - 0.11, r + 0.313, y - 0.914, y + 2.589, 12, silver)
              }
            }
          }
        }
      }
      k.box(w / 2, top - 0.035, 0, w + 0.082, 0.157, 0.292, silver)
    })
  }
  const cap = office.map(([x, z]): P3 => [x, top - 0.142, z])
  sheet(k, [cap[0], cap[1], cap[2], cap[4]], zinc)
  sheet(k, [cap[2], cap[3], cap[4]], zinc)
}

// The former renewables workshop retains the north lights and the
// low ridges behind the tall fascia facing the service court.
function factoryRoof(k: Kit) {
  const span = 11.449,
    eave = 6.976,
    high = 8.096
  for (let i = 0; i < 4; i++) {
    const front = -i * 6.459,
      back = front - 6.459,
      ridge = back + 0.41
    sheet(
      k,
      [
        [0, eave, front],
        [span, eave, front],
        [span, high, ridge],
        [0, high, ridge],
      ],
      zinc
    )
    sheet(
      k,
      [
        [0, high, ridge],
        [span, high, ridge],
        [span, eave, back],
        [0, eave, back],
      ],
      'glass:#628695'
    )
    k.tri([span, eave, front], [span, eave, back], [span, high, ridge], rib)
    k.box(span / 2, high, 0.012 + ridge, span + 0.043, 0.065, 0.087, silver)
    for (let j = 1; j < 6; j++) k.rod(j * 1.914, eave, back, j * 1.914, high, ridge, 0.033, charcoal, 6)
  }
}

function workshop(k: Kit) {
  const span = 11.449
  k.box(span / 2, 3.52, -0.156, span, 7.591, 0.281, rib)
  k.box(span / 2, 7.336, -0.142, span + 0.095, 0.102, 0.37, silver)
  // The workshop glazing has five large lights below a slender canopy.
  // Leave the older SmartLIFE lettering off the ribbed wall.
  for (let i = 0; i < 5; i++) {
    const x = 4.842 + i * 1.307
    panel(k, x, 1.512, 0.02, 1.312, 2.816, i === 1 ? 'metal:#909ba9' : 'glass:#59827c')
    k.box(x - 0.654, 1.512, 0.039, 0.059, 2.854, 0.184, charcoal)
    if (i !== 1)
      for (const y of [0.918, 1.452])
        for (let j = -4; j < 5; j++) panel(k, x + 0.127 * j, y, 0.063, 0.032, 0.031, 'matte:#adc1b6')
  }
  k.box(11.348, 1.441, 0.047, 0.108, 2.912, 0.133, pink)
  k.box(8.107, 2.964, 0.651, 8.482, 0.123, 1.795, zinc)
  k.box(8.107, 3.042, 1.541, 8.528, 0.061, 0.102, silver)
  for (const x of [7.284, 11.066]) {
    k.box(x, 6.143, 0.054, 0.133, 0.266, 0.144, zinc)
    k.cyl(x, 6.192, 0.247, 0.185, 0.183, 0.117, silver, 8)
  }
  k.box(5.431, 7.063, -25.665, 12.118, 0.281, 0.456, zinc)
  along(k, [span, 0], [11.435, -25.448], (w) => {
    k.box(w / 2, 3.37, -0.107, w, 7.338, 0.215, rib)
    strip(k, 1.035, w - 0.668, 4.412, 1.339, 15)
    for (let j = 0; j < 5; j++) strip(k, 1.23 + 4.19 * j, 1.95 + 4.19 * j, 0.667, 2.867, 1)
  })
  along(k, [11.435, -25.448], [0, -25.878], (w) => {
    k.box(w / 2, 3.363, -0.119, w, 7.361, 0.231, rib)
    strip(k, 1.56, w - 1.542, 4.568, 1.248, 6)
  })
  factoryRoof(k)
}

export default {
  id: 'w262729746',
  name: 'Allia Future Business Centre, Building 2',
  view: [859.961, -3450.279, 864.953, -3477.781, 4.669],
  wall: rib,
  roof: '#979794',
  eaves: 6.976,
  roofRise: 5.328,
  mass(k) {
    k.at(...workshopFrame, () => {
      teaching(k)
      workshop(k)
    })
    return true
  },
} satisfies BuildingDetail
