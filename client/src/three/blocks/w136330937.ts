import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { archedHead, charcoal, cream, limestone, rainpipe, sash, sides } from './millLaneJoinery'

// Walker's August 2018 photo shows the whole recessed front. Howarth's
// completed views of the gatehouse show the renewed bars, basement lights
// and the small hipped wing seen from Chiu Court.
// https://friendsofcoleridge.com/wp-content/uploads/2025/03/06_Eric_Walker_-_The_Politics_of___Adoption_pdf_2.pdf#page=8
// https://historicengland.org.uk/listing/the-list/list-entry/1126051
// https://www.greatercambridgeplanning.org/media/fe1ii40k/mill-lane-historic-environment-analysis.pdf#page=39
// https://www.haworthtompkins.com/work/pembroke-college-cambridge
const buff = 'stock:#bea780'
const red = 'brick:#cf9075'
const tile = 'slate:#ad8067'

function venetian(k: Kit, x: number, y: number) {
  const h = 1.875
  const top = y + h / 2
  k.box(x, y, 0.027, 2.662, h + 0.153, 0.124, cream)
  k.box(x, y, 0.091, 2.472, h - 0.075, 0.041, 'glass:#53606b')
  const spring = top - 0.037
  archedHead(k, x, spring, 1.136, 0.576, 0.133, cream, 'glass:#46505b')
  // The centre pair of glazing bars curves into a small semicircle.
  // Four spokes run from that inner ring to the main arch.
  const ring = (angle: number, radius: number): [number, number, number] => [
    x + radius * Math.cos(angle),
    spring + radius * Math.sin(angle),
    0.152,
  ]
  for (let i = 1; i <= 10; i++) {
    const a = ((i - 1) * Math.PI) / 10,
      b = (i * Math.PI) / 10
    k.tri(ring(a, 0.154), ring(a, 0.184), ring(b, 0.184), cream)
    k.tri(ring(a, 0.154), ring(b, 0.184), ring(b, 0.154), cream)
    if (i % 2 === 0 && i < 10) k.rod(...ring(b, 0.172), ...ring(b, 0.533), 0.014, cream, 5)
  }
  for (const s of sides) {
    k.box(x + s * 0.561, y, 0.143, 0.132, h + 0.047, 0.131, cream)
    k.box(x + s * 0.169, y, 0.129, 0.029, h - 0.055, 0.04, cream)
    k.box(x + s * 0.941, top, 0.136, 0.851, 0.093, 0.133, cream)
    k.box(x + s * 0.998, top + 0.076, 0.122, 0.848, 0.08, 0.173, cream)
  }
  for (const s of [-1, 0, 1]) k.box(x, y + (s * h) / 4, 0.129, 2.482, s === 0 ? 0.058 : 0.034, 0.036, cream)
  k.box(x, y - h / 2 - 0.059, 0.081, 2.837, 0.122, 0.21, limestone)
}

function pediment(k: Kit, x: number, y: number, w: number) {
  k.box(x, y, 0.115, w, 0.127, 0.218, cream)
  k.tri([x - w / 2, y, 0.138], [x + w / 2, y, 0.138], [x, y + w * 0.219, 0.138], '#d0c0ad')
  for (const s of sides)
    k.box(x + s * w * 0.248, y + w * 0.111, 0.117, w * 0.559, 0.09, 0.201, cream, 0, 0, -s * 0.41)
}

function front(k: Kit, w: number) {
  // The upper storey of the set-back house is taller than the red house
  // to its north. The range at the back drops again to one storey.
  k.box(0, 9.079, -2.994, w - 0.028, 3.78, 5.991, buff)
  k.box(0, 3.367, -0.049, w - 0.018, 7.908, 0.111, buff)
  k.box(0, 4.943, 0.043, w, 0.116, 0.138, 'stock:#af946f')
  for (const s of sides) {
    const x = 3.486 * s
    sash(k, x, 0.86, 1.589, 1.12, 6, 4)
    venetian(k, x, 3.071)
    venetian(k, x, 6.298)
  }
  for (const x of [-3.486, 0.07, 3.486]) sash(k, x, 8.987, 1.262, 1.101, 3, 2)
  k.box(0, 9.941, 0.037, w, 0.202, 0.175, cream)
  k.box(0, 10.098, 0.079, w + 0.086, 0.127, 0.255, cream)
  k.box(0, 10.965, 0.039, w + 0.033, 0.106, 0.152, limestone)
  sash(k, 0.067, 6.281, 1.283, 1.968)
  pediment(k, 0.067, 7.542, 1.574)

  // Mapped threshold on the centreline between the paired standards.
  k.at(0.067, 0, 0, 0, () => {
    k.box(0, 2.873, 0.014, 1.757, 2.624, 0.089, cream)
    k.box(0, 2.815, 0.081, 1.249, 2.461, 0.106, '#272829')
    for (const s of sides) {
      k.box(s * 0.808, 2.865, 0.104, 0.282, 2.573, 0.17, cream)
      k.box(s * 0.808, 4.109, 0.103, 0.384, 0.13, 0.19, cream)
      for (const [y, h] of [
        [2.092, 0.648],
        [2.997, 0.84],
        [3.739, 0.34],
      ])
        k.box(s * 0.294, y, 0.143, 0.465, h, 0.042, '#393b39')
      k.box(s * 1.156, 0.481, 0.216, 0.043, 1.138, 0.047, charcoal)
      k.rod(s * 1.156, 1.042, 0.215, s * 1.156, 2.401, 0.042, 0.027, charcoal, 6)
    }
    k.box(0, 4.227, 0.089, 2.001, 0.201, 0.193, cream)
    pediment(k, 0, 4.39, 2.267)
    for (let i = -6; i <= 6; i++) k.box(i * 0.158, 4.291, 0.189, 0.068, 0.083, 0.082, cream)
    k.cyl(0.462, 2.672, 0.163, 0.054, 0.054, 0.08, 'metal:#ac8a4e', 8, Math.PI / 2)
    // Keep the risers inside the private threshold's collision allowance.
    for (let i = 0; i < 9; i++) {
      const depth = 0.219 - 0.019 * i
      const tread = 0.18 + i * 0.177
      k.box(0, tread - 0.0885, depth / 2, 2.21, 0.177, depth, 'stone:#978e81')
      k.box(0, tread - 0.013, depth + 0.004, 2.238, 0.036, 0.036, 'stone:#d4c6ae')
    }
    k.box(0, -0.097, 0.108, 2.266, 0.212, 0.244, 'stone:#978e81')
  })
  k.box(-0.172, 9.121, -7.397, w - 0.875, 0.123, 4.657, tile, -0.9)
  for (const s of sides) {
    const end = -0.172 + (s * (w - 0.976)) / 2
    if (s > 0)
      k.tri([end, 7.283, -8.834], [end, 10.939, -5.951], [end, 7.283, -5.951], buff, [
        [0, 0],
        [2.883, 3.656],
        [2.883, 0],
      ])
    else
      k.tri([end, 7.283, -8.834], [end, 7.283, -5.951], [end, 10.939, -5.951], buff, [
        [0, 0],
        [2.883, 0],
        [2.883, 3.656],
      ])
  }
  k.box(-0.172, 10.944, -5.985, w - 0.83, 0.142, 0.225, 'slate:#b5967f')
  for (const x of [-4.692, 4.78]) {
    k.box(x, 10.869, -4.893, 1.277, 1.992, 0.761, buff)
    k.box(x, 11.809, -4.893, 1.461, 0.131, 0.915, limestone)
    for (const s of sides) k.cyl(x + s * 0.299, 12.091, -4.893, 0.14, 0.195, 0.536, '#a96b53', 8)
  }
}

function northHouse(k: Kit, w: number) {
  k.box(0, 3.43, -0.032, w, 7.728, 0.092, red)
  k.box(0, 6.746, 0.061, w, 0.16, 0.175, limestone)
  k.box(0, 7.305, 0.04, w, 0.087, 0.174, limestone)
  for (const x of [-2.337, 0, 2.337]) {
    sash(k, x, 5.051, 1.083, 1.883)
    if (x) sash(k, x, 1.781, 1.081, 1.91)
  }
  k.box(0, 1.239, 0.034, 1.048, 2.751, 0.109, '#452f28')
  k.box(0, 1.139, 0.103, 0.88, 2.459, 0.079, '#382f29')
  archedHead(k, 0, 2.452, 1.097, 0.559, 0.15, 'brick:#b5795f', 'glass:#4b5158', 0.117, 4)
  k.box(0, 2.46, 0.114, 1.183, 0.093, 0.106, charcoal)
  rainpipe(k, -3.883, 6.736)
}

function gardenWing(k: Kit) {
  // Hipped roof with the tall stack to the right of a single new light.
  const stock = 'stock:#c6ae8a'
  // The wing narrows by 0.38 m at the junction with the house.
  // Follow the splayed north wall from (28.01,264.04) to (32.93,261.78).
  k.box(0.232, 2.238, -2.805, 4.441, 5.859, 5.647, stock)
  k.box(-2.055, 2.228, -2.728, 0.444, 5.866, 5.492, stock, 0, -0.071)
  k.box(0, 5.152, 0.026, 5.092, 0.117, 0.211, charcoal)
  k.box(-1.488, 2.417, 0.069, 0.836, 2.216, 0.146, limestone)
  k.box(-1.488, 2.417, 0.145, 0.674, 2.024, 0.053, 'glass:#5a615d')
  k.box(-0.003, 4.327, 0.008, 1.561, 9.778, 0.352, stock)
  k.box(-0.003, 9.254, 0.015, 1.723, 0.145, 0.541, limestone)
  for (const s of sides) {
    k.cyl(s * 0.368, 9.505, 0.015, 0.141, 0.165, 0.407, '#bd7d5b', 8)
    const e = 2.541 * s
    const u = s > 0 ? 0.068 : -5.678,
      v = s > 0 ? -5.678 : 0.068
    k.tri([e, 5.172, u], [e, 5.172, v], [0, 7.097, -2.102], tile, [
      [u, 0],
      [v, 0],
      [-2.102, 3.19],
    ])
    const a = s > 0 ? -5.678 : -2.102,
      b = s > 0 ? -2.102 : -5.678
    k.tri([e, 5.172, -5.678], [0, 7.097, a], [0, 7.097, b], tile, [
      [-5.678, 0],
      [a, 3.19],
      [b, 3.19],
    ])
  }
  k.tri([-2.541, 5.172, 0.068], [2.541, 5.172, 0.068], [0, 7.097, -2.102], tile, [
    [0, 0],
    [5.082, 0],
    [2.541, 2.913],
  ])
}

export default {
  id: 'w136330937',
  name: 'Kenmare House Venetian windows',
  // Keep the Venetian window sightline clear of the Kenmare entrance pin.
  view: [50.354, 250.952, 34.723, 259.797, 7.293],
  wall: buff,
  roof: tile,
  eaves: 7.302,
  roofRise: 0,
  shell(b) {
    // The low garden wing is drawn separately over the same ground line.
    return { ...b, points: [...b.points.slice(0, 12), [35.16, 265.95], ...b.points.slice(14)] }
  },
  facade(k, { w, x, z }) {
    if (x > 40 && w > 10) front(k, w)
    else if (x > 39 && z < 248) northHouse(k, w)
    else if (x > 38 && z < 251) {
      k.box(0, 3.452, 0.004, w, 7.678, 0.048, red)
      k.box(0, 6.746, 0.048, w, 0.17, 0.122, limestone)
    } else if (x < 31 && z > 250 && z < 260) {
      if (w > 3.1) {
        for (const y of [1.806, 4.927]) {
          sash(k, -0.852, y, 0.862, 1.795, 2, 4)
          sash(k, 0.895, y, 0.862, 1.795, 2, 4)
        }
      } else if (z > 255) {
        k.box(0, 1.137, 0.036, 1.178, 2.889, 0.123, '#443832')
        sash(k, 0, 4.588, 1.11, 2.647, 2, 4)
      }
      for (const s of sides)
        for (let i = 0; i < 11; i++)
          k.box(s * (w / 2 - 0.193), 0.357 + i * 0.621, 0.02, 0.352, 0.218, 0.069, 'brick:#bc7d61')
    }
    return true
  },
  extra(k) {
    k.at(29.195, 0, 266.2, -1.069, () => gardenWing(k))
  },
} satisfies BuildingDetail
