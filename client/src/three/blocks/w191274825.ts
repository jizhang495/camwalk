import type { Kit } from '../kit'
import { sheet } from '../regional/placeParts'
import { westCourt } from '../regional/places/plans/theParkCourt'
import { panel } from '../wallPanel'
import { counter, lining } from './displayJoinery'
import { revolving } from './scienceParkGatewayParts'
import { doors } from './scienceParkNorthParts'
import { clear, ribbon, silver } from './scienceParkOfficeParts'
import { restaurant } from './theParkRestaurant'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const dark = 'brick:#645f5c',
  brick = 'stock:#ce9869',
  cream = 'render:#e9e6df'
const tile = 'concreteBlock:#e1c9a8',
  trim = 'metal:#393a3c',
  zinc = 'metal:#838989'

function cladding(k: Kit, l: number, r: number, wall: string) {
  k.box((l + r) / 2, 5.865, -0.161, r - l, 5.697, 0.239, wall)
  k.box((l + r) / 2, 9.613, -0.163, r - l, 1.866, 0.265, trim)
  ribbon(k, l + 0.071, r - 0.071, 8.84, 10.183, Math.ceil((r - l) / 1.376), trim)
}
function plinth(k: Kit, l: number, r: number) {
  k.box((l + r) / 2, 1.365, -0.154, r - l, 3.393, 0.244, dark)
}

function doorsAndCanopy(k: Kit) {
  const l = 12.984,
    r = 19.099,
    w = r - l
  k.at((l + r) / 2, 0.108, -0.048, 0, () => lining(k, w, 3.027, 5.763, 'render:#beb8af', 'flags:#9e988c'))
  k.at(14.784, 0.107, -4.879, 0, () => counter(k, 2.417, 'wood:#aa8057', silver))
  k.at(l, 0.113, 0, 0, () => glazing(k, 2.751, 2.942, 2, clear, trim))
  doors(k, 14.36, trim, 2.589)
  k.at(17.407, -0.073, 0, 0, () => revolving(k, 0))
  k.box(16.035, 0.118, -0.659, 5.943, 0.022, 1.214, 'matte:#323033')
  for (const x of [13.582, 15.036]) {
    k.box(x, 1.576, 0.075, 0.202, 0.287, 0.014, 'matte:#d8cd9e')
    k.box(x, 1.471, 0.088, 0.191, 0.051, 0.018, 'matte:#408786')
  }
  k.at(l, 0, 0, 0, () => ribbon(k, 0, w, 3.033, 10.372, 5, trim))
  for (const y of [4.188, 5.251, 6.292, 7.459, 8.911]) k.box((l + r) / 2, y, 0.037, w, 0.065, 0.075, trim)
  // Keep the coloured hangings. The courses advertised in the earlier
  // photograph are not a current list of services.
  for (let i = 0; i < 4; i++) {
    const x = 13.883 + 1.354 * i
    k.box(x, 5.489, 0.088, 0.728, 1.276, 0.053, 'enamel:#087c82')
    k.box(x - 0.195, 5.49, 0.119, 0.337, 1.211, 0.033, i % 2 ? 'matte:#adae92' : 'matte:#6c8478')
    k.box(x - 0.195, 5.311, 0.143, 0.334, 0.366, 0.029, i % 2 ? 'matte:#7b6854' : 'matte:#587986')
    k.box(x - 0.196, 5.202, 0.16, 0.317, 0.129, 0.013, 'matte:#5b6a53')
    for (let j = 0; j < 3; j++)
      k.box(x + 0.123 + 0.055 * j, 5.51, 0.132, 0.018, 0.595 - 0.11 * j, 0.026, 'matte:#d0d3c6')
  }
  for (const x of [12.914, 19.173]) k.box(x, 5.264, 0.059, 0.206, 10.664, 0.239, trim)
  k.box(16.036, 3.365, 1.03, 6.842, 0.064, 2.106, 'plateGlass:#739081')
  for (let j = 0; j <= 8; j++) k.box(12.617 + j * 0.854, 3.342, 1.038, 0.062, 0.131, 2.158, trim)
  k.box(16.037, 3.223, 2.067, 6.876, 0.185, 0.147, zinc)
  k.sign(12.119, 2.023, 0.08, 1.163, 0.433, 'The Park', '#384f63', '#f1efe7')
}

function entrance(k: Kit) {
  cladding(k, 0, 13.008, cream)
  cladding(k, 19.041, 55.588, tile)
  plinth(k, 0, 12.977)
  plinth(k, 32.664, 55.588)
  ribbon(k, 1.538, 12.27, 6.121, 6.719, 5, trim)
  for (const x of [19.619, 30.771, 41.943]) ribbon(k, x, x + 9.789, 6.115, 6.743, 6, trim)
  for (const x of [3.113, 7.829]) ribbon(k, x, x + 2.574, 0.212, 2.724, 3, trim)
  for (const x of [33.184, 40.548, 47.947]) ribbon(k, x, x + 6.447, 0.541, 2.746, 5, trim)
  k.at(19.324, 0.128, 0.005, 0, () => glazing(k, 13.36, 2.864, 11, clear, trim))
  k.box(19.201, 1.431, -0.166, 0.337, 3.258, 0.399, dark)
  restaurant(k)
  doorsAndCanopy(k)
  for (const x of [6.671, 19.196, 32.749, 44.216]) k.cyl(x, 5.174, 0.145, 0.071, 0.072, 10.58, zinc, 6)
  // Close the narrow internal corner between the two wall runs.
  k.box(0.029, 5.116, -0.006, 0.119, 10.737, 0.13, zinc)
}

function wing(k: Kit) {
  plinth(k, 3.813, 17.94)
  cladding(k, 3.813, 17.94, cream)
  k.box(2.696, 5.117, -0.146, 2.317, 10.885, 0.201, trim)
  k.box(0.767, 5.057, -0.121, 1.557, 10.782, 0.334, brick)
  ribbon(k, 1.559, 3.831, 0.242, 10.263, 2, trim)
  for (let j = 0; j < 8; j++) k.box(2.706, 1.346 + 1.215 * j, 0.04, 2.328, 0.057, 0.093, trim)
  for (const x of [4.73, 9.245, 13.373]) ribbon(k, x, x + 3.537, 6.075, 6.624, 2, trim)
  for (const x of [5.184, 14.984]) {
    k.box(x + 0.732, 1.3, 0.039, 1.519, 2.649, 0.116, trim)
    k.box(x + 0.734, 1.123, 0.122, 0.022, 2.246, 0.064, zinc)
    k.box(x + 0.557, 1.126, 0.136, 0.125, 0.036, 0.077, silver)
  }
  for (const x of [8.86, 11.87]) ribbon(k, x, x + 1.849, 1.22, 2.823, 2, trim)
  for (const x of [0.163, 13.437]) k.cyl(x, 5.235, 0.112, 0.073, 0.076, 10.733, zinc, 6)
  k.box(0.818, 6.817, 0.281, 0.122, 0.151, 0.411, 'metal:#d7d4ce', 0.244)
}

// The ribbon, slit windows and pale wall sign also appear beyond the
// staircase in the owner's elevated view of 418 Cambridge Science Park.
function outside(k: Kit, w: number, street = false) {
  cladding(k, 0, w, street ? tile : brick)
  plinth(k, 0, w)
  const n = Math.round(w / 10.622)
  for (let i = 0; i < n; i++) {
    const l = (w * i) / n,
      r = (w * (i + 1)) / n
    ribbon(k, l + 0.635, r - 0.746, 5.347, 5.942, 5, trim)
    ribbon(k, l + 1.21, r - 0.532, 0.651, 2.688, 6, trim)
    k.box(l + 0.048, 5.138, 0.048, 0.129, 10.459, 0.164, trim)
  }
  if (street) {
    k.box(17.106, 3.322, 0.159, 4.357, 1.275, 0.164, 'metal:#e9ebe4')
    k.sign(17.106, 3.207, 0.249, 3.477, 0.681, 'the park', 'transparent', '#27747d')
  }
}

// Local Z runs down the roof towards each long wall. The high ridges
// face both ways with a lower plant zone between them.
function roof(k: Kit, l: number, r: number) {
  const profile = [
    [0.582, 10.681],
    [-9.137, 13.954],
    [-11.98, 11.057],
    [-15.724, 11.057],
    [-18.372, 13.87],
    [-25.083, 10.76],
  ]
  for (let i = 1; i < profile.length; i++) {
    const [z, y] = profile[i - 1],
      [v, h] = profile[i]
    sheet(
      k,
      [
        [l, y, z],
        [r, y, z],
        [r, h, v],
        [l, h, v],
      ],
      i === 5 ? 'metal:#527087' : 'ribbedMetal:#81898d'
    )
    for (const x of [l, r]) {
      k.tri([x, y, z], [x, h, v], [x, 10.093, v], zinc)
      k.tri([x, y, z], [x, 10.093, v], [x, 10.093, z], zinc)
    }
  }
  for (const [z, y] of [profile[0], profile[5]]) {
    k.box((l + r) / 2, y - 0.127, z, r - l, 0.246, 0.201, trim)
    k.box((l + r) / 2, y - 0.247, z > 0 ? 0.206 : -24.776, r - l, 0.124, 0.788, trim)
  }
}

export default {
  id: 'w191274825',
  name: 'The Park, Cambridge Regional College',
  aliases: ['CRC Block J', 'The Park Restaurant'],
  view: [1261.72, -3568.48, 1291.686, -3577.2, 5.75],
  wall: cream,
  roof: '#888b90',
  eaves: 10.525,
  roofRise: 3.471,
  mass(k) {
    k.at(...westCourt, () => {
      entrance(k)
      along(k, [0.026, 17.941], [0, 0], () => wing(k))
      along(k, [55.558, -24.653], [-24.843, -24.545], (w) => outside(k, w, true))
      along(k, [-24.843, -24.545], [-24.715, 18.002], (w) => outside(k, w))
      along(k, [-24.715, 18.002], [0.026, 17.941], (w) => outside(k, w))
      along(k, [55.571, 0], [55.558, -24.653], (w) => outside(k, w))
      roof(k, -25.059, 55.913)
      k.at(0, 0, 18.312, Math.PI / 2, () => roof(k, -0.117, 18.346))
      for (const x of [-12.441, 3.383, 42.776])
        k.box(x, 13.021, -13.723, 4.763, 3.822, 4.297, 'ribbedMetal:#989d9f')
    })
    return true
  },
} satisfies BuildingDetail
