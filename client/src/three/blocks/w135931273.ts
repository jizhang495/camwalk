import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import {
  balcony,
  brick,
  cap,
  coping,
  crown,
  metal,
  pier,
  solar,
  window,
  zinc,
  zincBay,
} from '../regional/novoDental'
import { end, origin, party, setback, yaw } from '../regional/places/plans/novoDental'
import type { BuildingDetail } from './types'

// D10 B262. The four recessed balconies face the car court. The metal
// storey stops short of the adjoining pair of red brick houses.
// https://www.onthemarket.com/details/17580813/
// https://democracy.cambridge.gov.uk/documents/b17374/29%20Mar%20Plans%20Pack%2029th-Mar-2023%2010.00%20Planning.pdf?T=9#page=8
const width = end - party
function court(k: Kit) {
  const dx = 3.056
  for (const x of [5.497, 5.497 + dx]) {
    pier(k, x, dx, -0.241, 0.172)
    pier(k, x, dx, 2.357, 3.275)
    pier(k, x, dx, 5.46)
    for (const y of [0.172, 3.275]) balcony(k, x, dx, y, 1.349)
  }
  const endSpan = width - 10.081
  pier(k, 1.9845, 3.969, -0.241, 6.981, 1.698)
  pier(k, width - endSpan / 2 - 0.043, endSpan - 0.086, -0.241, 6.981, 1.698)
  for (const y of [0.196, 3.285]) {
    window(k, 0.661, 0.69, y, 2.192, false)
    window(k, 2.481, 2.158, y)
    window(k, 11.483, 1.995, y)
  }
  coping(k, width)
  k.cyl(0.144, 3.311, 0.091, 0.049, 0.059, 6.753, metal, 7)
}

function rear(k: Kit) {
  pier(k, width / 2, width)
  // Rear screens to the cycle storage under the apartments. These are
  // closed doors, not additional parking spaces.
  for (const x of [7.316, 9.586, 11.856]) {
    k.box(x, 1.148, 0.029, 2.173, 2.383, 0.077, 'metal:#716d63')
    for (let i = 0; i < 14; i++) panel(k, x - 1.007 + 0.154 * i, 1.14, 0.073, 0.094, 2.285, metal)
  }
  for (const x of [5.38, 8.778, 12.06]) window(k, x, x === 5.38 ? 0.867 : 1.932, 3.284, 2.194, x !== 5.38)
  coping(k, width)
}

function upper(k: Kit) {
  k.box(3.42, 7.769, 3.71, 6.84, 2.161, 7.213, zinc)
  k.box(1.956, 7.769, 8.418, 3.912, 2.161, 2.393, zinc)
  k.at(0, 0, setback, 0, () => zincBay(k, 4.034, 2.097))
  k.at(4.034, 0, setback, Math.PI / 2, () => zincBay(k, setback - 7.422))
  k.at(4.034, 0, 7.422, 0, () => zincBay(k, 2.894, 1.729))
  k.at(6.928, 0, 7.422, Math.PI / 2, () => zincBay(k, 7.422))
  k.at(6.928, 0, 0, Math.PI, () => {
    zincBay(k, 3.973)
    k.at(3.973, 0, 0, 0, () => zincBay(k, 2.955, 0.807))
  })
  k.box(3.464, crown - 0.027, 3.71, 6.931, 0.054, 7.421, cap)
  k.box(2.017, crown - 0.027, 8.56, 4.034, 0.054, 2.298, cap)
  solar(k, 3.52, 1.373)
}

export default {
  id: 'w135931273',
  name: '198 Green End Road',
  partOf: 'w135931275',
  view: [1974.052, -1811.112, 1982.533, -1816.38, 3.4],
  wall: brick,
  roof: zinc,
  eaves: 6.981,
  roofRise: 1.949,
  mass(k, site) {
    if (site.points.length !== 4) return false
    k.at(origin[0], 0, origin[1], yaw, () =>
      k.at(party, 0, 0, 0, () => {
        // The end is two storeys, including the parapet around the lower roof.
        k.box(width / 2 - 0.056, 3.245, 4.109, width - 0.112, 6.961, 7.914, brick)
        k.box(width / 2 - 0.041, 6.742, setback / 2, width - 0.082, 0.094, setback - 0.124, 'matte:#868674')
        k.at(0, 0, setback, 0, () => court(k))
        k.at(width, 0, 0, Math.PI, () => rear(k))
        k.at(width, 0, setback, Math.PI / 2, () => {
          pier(k, setback / 2, setback)
          coping(k, setback)
          k.box(4.831, 1.073, 0.04, 1.078, 2.217, 0.102, metal)
          panel(k, 4.831, 1.184, 0.101, 0.947, 1.866, 'glass:#747873')
          k.box(4.486, 1.073, 0.142, 0.041, 0.449, 0.071, cap)
          window(k, 2.664, 0.807, 0.779, 1.502, false)
        })
        upper(k)
      })
    )
    return true
  },
} satisfies BuildingDetail
