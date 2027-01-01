import type { Kit } from '../kit'
import { beam } from '../regional/conduitShell'
import { sheet } from '../regional/placeParts'
import { campus, pierLine, piers } from '../regional/places/plans/regionalCollege'
import { panel } from '../wallPanel'
import { lantern, slate, stock, teaching } from './regionalCollegeReception'
import { doors } from './scienceParkNorthParts'
import { charcoal, ribbon, silver } from './scienceParkOfficeParts'
import { along } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const timber = 'wood:#845235',
  concrete = 'castConcrete:#baa893'
const lead = 'metal:#908d88',
  trim = 'metal:#453f3e'

function colonnade(k: Kit) {
  // From across the pond the eaves project well beyond the brickwork.
  // Keep a clear walking route beneath the timber beams.
  k.box(28.284, 2.932, -0.166, 56.566, 6.408, 0.285, stock)
  for (const x of [1.281, 7.331, 14.191]) {
    ribbon(k, x, x + 4.85, 0.744, 2.794, 4, trim)
    ribbon(k, x, x + 4.85, 3.713, 5.212, 4, trim)
  }
  k.box(44.66, 3.629, 0.071, 4.717, 1.141, 0.154, 'enamel:#056e78')
  for (const [y, text] of [
    [3.878, 'CAMBRIDGE'],
    [3.44, 'REGIONAL COLLEGE'],
  ] as const)
    k.sign(44.66, y, 0.161, 4.142, 0.441, text, 'transparent', '#eee7d9', 0, {
      font: 'Arial,sans-serif',
      height: 1.1,
    })
  for (let i = 0; i < 9; i++) k.cyl(1.554 + i * 6.447, 2.952, 0.063, 0.067, 0.072, 6.067, silver, 7)
  for (const x of piers) {
    k.box(x, 2.587, pierLine, 0.251, 5.881, 0.262, concrete)
    k.box(x, 5.334, 3.101, 0.163, 0.454, 6.336, timber)
    k.box(x, 5.296, pierLine, 0.277, 0.37, 0.273, trim)
  }
  k.box(31.152, 5.348, 5.834, 62.233, 0.482, 0.229, timber)
  k.box(28.255, 5.638, 3.054, 56.637, 0.122, 6.161, 'wood:#977456')
  beam(k, [56.766, 3.63, pierLine], [61.412, 5.384, pierLine], 0.229, 0.217, timber)
  k.box(31.146, 5.703, 6.354, 62.295, 0.16, 0.121, charcoal)
  for (let j = 0; j < 24; j++) k.cyl(1.975 + 2.432 * j, 5.597, 6.026, 0.054, 0.054, 0.061, 'light:#f6f0df', 7)
}

function longRoof(k: Kit) {
  const l = -0.062,
    r = 56.787,
    h = 10.239,
    e = 5.774,
    f = 6.418,
    back = -24.146
  sheet(
    k,
    [
      [l, e, f],
      [62.302, e, f],
      [r, h, -5.76],
      [l, h, -5.76],
    ],
    slate
  )
  sheet(
    k,
    [
      [r, 6.238, back],
      [l, 6.238, back],
      [l, h, -14.075],
      [r, h, -14.075],
    ],
    slate
  )
  k.box((l + r) / 2, h - 0.119, -9.914, r - l, 0.241, 8.316, lead)
  for (const x of [l, r]) {
    k.tri([x, e, f], [x, h, -5.76], [x, e, -5.76], lead)
    k.box(x, 5.749, 0.334, 0.144, 0.113, 12.21, trim)
    k.box(x, 8.174, -9.91, 0.129, 4.292, 8.361, lead)
    k.tri([x, 6.204, back], [x, 6.204, -14.075], [x, h, -14.075], lead)
  }
  // A clear passage continues beneath the western return.
  k.box(3.582, 6.103, -14.862, 7.429, 0.164, 17.981, 'wood:#907453')
  for (const z of [-6.112, -11.976, -17.956, -23.741]) {
    k.box(3.562, 5.916, z, 7.452, 0.281, 0.164, timber)
    beam(k, [7.011, 4.416, z], [2.123, 5.945, z], 0.157, 0.151, timber)
  }
  // Lead dividers break the long slate slope into regular bays.
  for (let i = 0; i < 7; i++) {
    const x = 4.019 + i * 8.022
    beam(k, [x, e + 0.024, f], [x, h + 0.024, -5.76], 0.073, 0.186, lead)
  }
  lantern(k, 15.375, 50.362, -13.088, -6.835, h)
}

function halls(k: Kit) {
  const west = 7.34,
    east = 56.552,
    back = -52.154,
    front = -29.931
  const mid = (west + east) / 2,
    w = east - west
  k.box(mid, 4.634, (back + front) / 2, w, 9.665, front - back, stock)
  for (const z of [front, back]) {
    const d = z === front ? 1 : -1
    k.at(mid, 0, z + d * 0.041, d === 1 ? 0 : Math.PI, () => {
      for (let i = 0; i < 8; i++) {
        const x = -w / 2 + (w * i) / 8
        ribbon(k, x + 0.529, x + w / 8 - 0.542, 6.746, 8.598, 4, charcoal)
        k.box(x + 0.112, 4.632, 0.036, 0.175, 9.597, 0.138, lead)
      }
    })
    sheet(
      k,
      [
        [west - 0.117, 9.416, z],
        [east + 0.117, 9.416, z],
        [east + 0.117, 10.118, -41.022],
        [west - 0.117, 10.118, -41.022],
      ],
      'ribbedMetal:#888b8c'
    )
  }
  for (const x of [west, east]) {
    k.tri([x, 9.418, back], [x, 9.418, front], [x, 10.122, -41.022], lead)
    for (let j = 0; j <= 4; j++) k.box(x, 4.658, front - j * 5.526, 0.358, 9.694, 0.263, stock)
  }
  // A lower passage links the two large ranges.
  k.box(mid, 5.155, -23.779, w, 2.226, 0.237, stock)
  k.box(mid, 1.912, -26.873, w, 4.191, 6.244, stock)
  k.box(mid, 4.163, -26.873, w + 0.218, 0.353, 6.378, 'ribbedMetal:#99948a')
}

export default {
  id: 'w45867575',
  name: 'Cambridge Regional College, Block A',
  aliases: ['The Park Gym and Sports Centre'],
  view: [1200.704, -3381.228, 1220.671, -3439.345, 5.197],
  wall: stock,
  roof: '#76706c',
  eaves: 6.261,
  roofRise: 6.876,
  mass(k) {
    k.at(...campus, () => {
      colonnade(k)
      longRoof(k)
      along(k, [56.537, 0], [56.552, -23.806], (w) => teaching(k, w))
      along(k, [7.34, -23.767], [6.96, -5.897], (w) => {
        k.box(w / 2, 2.979, -0.107, w, 6.442, 0.178, stock)
        ribbon(k, 0.893, w - 0.657, 3.748, 5.444, 12, trim)
        panel(k, 7.76, 1.293, 0.043, 2.324, 2.559, 'glass:#425556')
        k.at(7.76, 0.049, 0.076, 0, () => doors(k, 0, trim))
      })
      along(k, [6.96, -5.897], [0.025, -5.994], (w) => teaching(k, w))
      along(k, [0.025, -5.994], [0, 0], (w) => k.box(w / 2, 2.908, -0.102, w, 6.564, 0.171, stock))
      halls(k)
    })
    return true
  },
} satisfies BuildingDetail
