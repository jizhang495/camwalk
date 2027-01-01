import type { Kit } from '../kit'
import { flight, railing } from '../regional/boathouseParts'
import { beam, prism, slope } from '../regional/conduitShell'
import { posts } from '../regional/places/plans/thomasGrahamHouse'
import { panel } from '../wallPanel'
import { charcoal, clear, silver } from './scienceParkOfficeParts'
import { glazing } from './trinityCentreParts'

export const blue = 'metal:#163e71',
  white = 'enamel:#eeede6',
  brick = 'stock:#eac08d'
const glass = 'plateGlass:#9bafb8'

// Andy Mabbett, 2 October 2014. The shield, star and two supporters are
// small raised silhouettes. The lettering on the ribbon is below this scale.
function arms(k: Kit) {
  const gold = 'metal:#e4bd6e'
  prism(
    k,
    [
      [-0.106, 0.092],
      [-0.095, -0.06],
      [0, -0.13],
      [0.095, -0.06],
      [0.106, 0.092],
    ],
    0,
    0.026,
    gold
  )
  prism(
    k,
    [
      [-0.092, 0.081],
      [-0.083, -0.048],
      [0, -0.109],
      [0, 0.081],
    ],
    0.026,
    0.035,
    '#8b2731'
  )
  prism(
    k,
    [
      [0, 0.081],
      [0, -0.109],
      [0.083, -0.048],
      [0.092, 0.081],
    ],
    0.026,
    0.035,
    '#223d6a'
  )
  for (const s of [-1, 1]) {
    const coat = s < 0 ? '#9d3440' : '#bdc2c4'
    k.ball(s * 0.155, 0.01, 0.018, 0.041, 0.064, 0.022, coat)
    k.ball(s * 0.172, 0.1, 0.018, 0.041, 0.036, 0.022, coat)
    for (const y of [-0.036, 0.059]) k.rod(s * 0.17, y, 0.023, s * 0.106, y - 0.034, 0.029, 0.013, coat, 5)
    k.box(s * 0.17, 0.137, 0.017, 0.054, 0.02, 0.029, gold)
    k.box(s * 0.112, -0.135, 0.02, 0.138, 0.035, 0.028, '#b8bac6', 0, 0, s * 0.17)
  }
  for (let i = 0; i < 7; i++) k.box(0, -0.012, 0.038, 0.107, 0.009, 0.01, gold, 0, 0, (i * Math.PI) / 7)
  k.ball(0, -0.012, 0.04, 0.033, 0.033, 0.014, gold)
  k.ball(0, 0.136, 0.016, 0.056, 0.048, 0.039, charcoal)
  k.box(0, 0.179, 0.023, 0.113, 0.014, 0.035, gold)
}

// The two handles form a single ring around the meeting stiles.
function doors(k: Kit) {
  panel(k, 0, 1.19, 0, 1.8, 2.38, glass)
  for (const s of [-1, 1]) {
    for (const x of [0.048, 0.84]) k.box(s * x, 1.19, 0.035, 0.1, 2.38, 0.091, blue)
    for (const [y, h] of [
      [0.104, 0.184],
      [1.915, 0.116],
      [2.334, 0.096],
    ])
      k.box(s * 0.45, y, 0.041, 0.9, h, 0.095, blue)
    for (let i = 0; i < 9; i++) {
      const a = Math.PI * (i / 9 - 0.5),
        b = a + Math.PI / 9
      k.rod(
        s * (0.032 + 0.2 * Math.cos(a)),
        0.852 + 0.2 * Math.sin(a),
        0.163,
        s * (0.032 + 0.2 * Math.cos(b)),
        0.852 + 0.2 * Math.sin(b),
        0.163,
        0.015,
        silver,
        6
      )
    }
    for (const y of [0.652, 1.052]) k.rod(s * 0.032, y, 0.085, s * 0.032, y, 0.163, 0.014, silver, 6)
  }
  k.box(-0.041, 1.194, 0.089, 0.086, 0.2, 0.009, silver)
  k.box(0.39, 0.089, 0.098, 0.34, 0.048, 0.036, charcoal)
  k.box(0, 2.521, 0.059, 3.45, 0.14, 0.119, blue)
  k.box(0, 2.533, 0.16, 0.336, 0.137, 0.101, 'light:#ebe8d5')
  prism(
    k,
    [
      [-1.718, 2.59],
      [1.718, 2.59],
      [0, 3.453],
    ],
    -0.012,
    0.094,
    'render:#ebe7df'
  )
  for (const s of [-1, 1]) beam(k, [s * 1.72, 2.576, 0.121], [0, 3.456, 0.121], 0.091, 0.116, blue)
  k.at(0, 2.98, 0.098, 0, () => arms(k))
}

// Carter Jonas, March 2026, pp. 4 and 10. Dark carpet, pale stair
// strings and an oak rail. Only the rooms in the sightline are furnished.
function lobby(k: Kit) {
  const ink = '#343c50',
    wood = '#c4905d'
  k.box(0, -0.106, -6.49, 5.73, 0.212, 13, ink)
  k.box(0, 3.53, -13, 5.73, 7.15, 0.14, 'render:#85847d')
  k.box(0, 3.734, -12.672, 3.165, 0.222, 0.688, ink)
  for (const y of [1.249, 5.221])
    k.at(-2.733, y, -12.914, 0, () => glazing(k, 5.466, 1.823, 4, 'glass:#516065', blue))
  for (const s of [-1, 1]) {
    k.box(s * 2.827, 3.53, -6.49, 0.115, 7.15, 13, 'render:#aaa692')
    k.box(s * 2.195, 3.699, -7.37, 1.26, 0.301, 11.2, white)
    railing(k, [s * 1.618, 3.85, 1.877], [s * 1.618, 3.85, 12.339], { tint: wood, bay: 1.69 })
    for (const z of [-3.61, -6.827, -10.24]) {
      k.box(s * 2.752, 5.074, z, 0.077, 2.449, 1.697, blue)
      k.box(s * 2.703, 5.269, z, 0.042, 1.925, 1.546, 'glass:#3c4f52')
    }
    const x = s * 0.783
    flight(k, [x, 1.876, 9.63], [x, 3.84, 12.56], 1.431, white, ink)
    railing(k, [s * 1.462, 1.876, 9.63], [s * 1.462, 3.84, 12.56], { tint: wood, bay: 1.51 })
    for (let i = 0; i < 5; i++) k.box(s * 1.94, 6.902, -2.1 - i * 2.3, 0.184, 0.045, 0.47, 'light:#fff1d6')
  }
  flight(k, [0, 0, 5.02], [0, 1.876, 8.12], 1.48, white, ink)
  for (const x of [-0.706, 0.706]) railing(k, [x, 0, 5.02], [x, 1.876, 8.12], { tint: wood, bay: 1.12 })
  k.box(0, 1.777, -8.864, 3.021, 0.198, 1.52, ink)
  k.box(-1.469, 0.429, -3.27, 2.42, 0.858, 0.72, wood)
  k.box(-1.469, 0.896, -3.27, 2.52, 0.071, 0.789, white)
  k.box(-1.858, 1.134, -3.306, 0.53, 0.331, 0.048, charcoal)
  k.box(2.204, 0.223, -3.91, 0.966, 0.446, 1.986, '#506276')
  k.box(2.598, 0.62, -3.91, 0.178, 0.462, 1.986, '#52677d')
  k.box(0, 7.054, -6.406, 5.724, 0.134, 13, white)
}

export function entrance(k: Kit) {
  lobby(k)
  doors(k)
  for (const [x, z] of posts) k.box(x - 8.652, 1.333, z - 0.136, 0.161, 2.986, 0.161, blue)
  for (const s of [-1, 1]) {
    const x = s * 1.837
    panel(k, x, -0.05, 0, 1.874, 1.76, brick)
    k.at(x - 0.937, 0.826, 0, 0, () => glazing(k, 1.874, 1.554, 2, glass, blue))
    k.box(x, 1.53, 0.049, 1.874, 0.049, 0.056, blue)
    k.box(x, 2.491, 0, 1.874, 0.222, 0.11, white)
    // Glazed ends of the long pitched shelter sit over the two posts.
    k.box(s * 2.134, 2.818, 2.118, 0.135, 0.163, 4.31, blue)
    slope(
      k,
      [
        [0, 4.02, 4.31],
        [s * 2.231, 2.893, 4.31],
        [s * 2.231, 2.893, 0.02],
        [0, 4.02, 0.02],
      ],
      clear,
      clear
    )
    for (const z of [0.25, 1.6, 2.96, 4.31]) beam(k, [s * 2.236, 2.89, z], [0, 4.028, z], 0.087, 0.087, white)
    for (const u of [0.63, 1.264]) {
      const h = 1.122 - u * 0.5
      k.box(s * u, 2.87 + h / 2, 4.317, 0.05, h, 0.058, white)
    }
  }
  k.tri([-2.2, 2.873, 4.298], [2.2, 2.873, 4.298], [0, 4.01, 4.298], clear)
  k.box(0, 2.834, 4.312, 4.563, 0.111, 0.144, white)
  k.box(0, 3.443, 4.311, 0.054, 1.121, 0.062, white)
  k.box(0, 4.013, 2.108, 0.09, 0.115, 4.493, blue)
  k.at(-2.774, 2.593, -0.118, 0, () => glazing(k, 5.548, 4.465, 6, glass, charcoal))
  for (const y of [3.945, 5.016, 6.034]) k.box(0, y, -0.054, 5.548, 0.078, 0.101, charcoal)
}
