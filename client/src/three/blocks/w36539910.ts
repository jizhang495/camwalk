import type { Kit } from '../kit'
import { foliage } from '../plants'
import { beam } from '../regional/conduitShell'
import { table } from '../regional/girtonReading'
import { atrium, columns } from '../regional/places/plans/scienceParkNorth'
import { panel, windowGlass } from '../wallPanel'
import { doors, lounge, officeRoof } from './scienceParkNorthParts'
import { clear, silver } from './scienceParkOfficeParts'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const ink = 'metal:#2a2e32',
  wall = 'metal:#ddd9c9',
  tile = 'agedClay:#e48667',
  brick = 'brick:#eab095'
const low = 7.014,
  high = 10.531

function bays(k: Kit, w: number, floors: number, doorway = false) {
  const h = floors === 2 ? low : high,
    n = Math.max(1, Math.round(w / 1.27)),
    dx = w / n
  panel(k, w / 2, (h - 0.388) / 2, -0.04, w, h + 0.388, wall)
  k.box(w / 2, 0.344, -0.016, w, 1.482, 0.224, brick)
  // Taper the brickwork below the ribbon windows. Keep the lower edge
  // shallow beside the mapped service loop and split it at glazed doors.
  if (doorway) {
    const toe = (w - 9.178) / 2
    for (const x of [toe / 2, w - toe / 2]) k.box(x, 0.512, 0.166, toe, 1.049, 0.081, brick, -0.168)
  } else k.box(w / 2, 0.512, 0.166, w, 1.049, 0.081, brick, -0.168)
  for (let i = 0; i < floors; i++) {
    const y = i * 3.475 + 1.864
    for (let j = 0; j < n; j++) {
      const x = (j + 0.5) * dx,
        entry = doorway && i === 0 && Math.abs(x - w / 2) < 4.59
      const foot = entry ? 0.063 : y - 0.787
      windowGlass(
        k,
        x,
        (foot + y + 0.79) / 2,
        0.106,
        dx,
        y + 0.79 - foot,
        j + i * 3,
        !i,
        entry ? 'glass:#222b2d' : i ? 'glass:#536269' : 'glass:#34434a'
      )
      if (j) panel(k, j * dx, (foot + y + 0.79) / 2, 0.118, 0.084, y + 0.79 - foot, ink)
      if (entry) k.box(x, 1.168, 0.124, dx, 0.048, 0.089, ink)
      if (j && j % 2 === 0) panel(k, j * dx, y + 1.721, 0.012, 0.024, 1.734, 'metal:#9c9a91')
    }
    for (const v of [-0.762, 0.768]) k.box(w / 2, y + v, 0.113, w, 0.123, 0.136, ink)
  }
  for (const x of [0.072, w - 0.072]) k.box(x, h / 2, 0.096, 0.133, h, 0.203, ink)
  for (let x = 3.536; x < w - 1.38; x += 8.86) {
    k.box(x, 3.684, 0.063, 0.264, 0.179, 0.184, ink)
    k.box(x, 3.592, 0.086, 0.226, 0.041, 0.175, 'light:#e4e1c6')
  }
}

const white = 'render:#e8e5df',
  oak = 'matte:#b78f69'

// Carter Jonas, April 2025. Timber display boxes and a planting wall
// run above the suite doors alongside the seating in the atrium.
function plantedWall(k: Kit) {
  k.box(0.14, 1.154, -2.103, 0.084, 2.164, 1.571, 'matte:#353232')
  for (const z of [-2.188, -2.018]) k.box(0.186, 1.21, z, 0.023, 1.613, 0.116, 'light:#dedbc7')
  for (let i = 0; i < 5; i++) {
    const x = 0.198,
      z = -0.436 - 1.149 * i,
      lo = i < 2 ? 2.459 : 2.07
    k.box(x, lo / 2 + 1.829, z - 0.57, 0.244, 3.658 - lo, 1.152, oak)
    for (const y of [lo, 3.184, 3.658]) k.box(0.254, y, z - 0.57, 0.356, 0.043, 1.16, ink)
    k.box(0.254, lo / 2 + 1.829, z, 0.356, 3.658 - lo, 0.035, ink)
  }
  k.box(0.177, 6.687, -3.919, 0.27, 5.649, 6.968, foliage('#748346').core)
  for (let i = 0; i < 23; i++) {
    const z = -0.914 - 0.268 * i
    k.box(
      0.325,
      6.714,
      z,
      0.057,
      5.152 + 0.361 * Math.sin(i),
      0.392,
      foliage(i % 3 ? '#7b923e' : '#536834').core,
      0.094 * Math.cos(i)
    )
  }
  for (const z of [-4.619, -7.006, -9.384]) {
    k.at(0.668, 0.042, z, Math.PI / 2, () => lounge(k, 2.138, 'matte:#20515a'))
    k.at(1.679, 0.068, z, Math.PI / 2, () => table(k, 0.696, 0.512, oak, ink, 0.414))
  }
}

function windowBar(k: Kit, x: number) {
  k.box(x, 1.087, -0.366, 3.652, 0.076, 0.62, oak)
  k.box(x, 0.574, -0.262, 3.591, 0.953, 0.313, 'matte:#8f704f')
  for (let i = -2; i <= 2; i++) {
    const u = x + 0.747 * i
    k.box(u, 0.815, -0.988, 0.386, 0.058, 0.369, oak)
    k.box(u, 0.996, -1.135, 0.373, 0.323, 0.036, oak, 0.116)
    for (const v of [-1, 1]) {
      k.rod(u + 0.205 * v, 0.067, -1.118, u + 0.119 * v, 0.789, -0.942, 0.021, ink, 5)
      k.rod(u + 0.205 * v, 0.067, -0.754, u + 0.119 * v, 0.789, -0.935, 0.021, ink, 5)
    }
  }
}

function gallery(k: Kit, w: number) {
  k.cyl(1.19, 1.722, -4.081, 0.187, 0.199, 3.394, white, 9)
  for (const y of [3.347, 6.668]) {
    k.box(2.616, y - 0.184, -5.617, 3.112, 0.372, 3.776, white)
    k.box(5.019, y - 0.184, -4.382, 1.711, 0.372, 1.306, white)
    k.box(7.921, y - 0.184, -4.193, 4.154, 0.372, 0.928, white)
    k.box(w / 2, y - 0.184, -11.547, w, 0.372, 8.211, white)
    k.box(w / 2, y + 0.462, -7.461, w, 0.918, 0.063, clear)
    k.box(w / 2, y + 0.926, -7.461, w, 0.047, 0.061, silver)
  }
  const x = 6.137
  for (let i = 0; i < 2; i++) {
    const s = i ? 1 : -1,
      u = x + 1.373 * i
    for (let j = 0; j < 10; j++)
      k.box(u, 0.161 + i * 1.664 + 0.166 * j, -5.827 + s * 0.268 * (j - 4.5), 1.344, 0.206, 0.273, white)
    k.box(u - 0.654, 1.306 + 1.664 * i, -5.827, 0.047, 0.935, 3.129, clear, -0.557 * s)
    k.rod(
      u - 0.654,
      0.976 + i * 1.664,
      -5.827 - 1.329 * s,
      u - 0.654,
      2.622 + i * 1.664,
      -5.827 + 1.329 * s,
      0.033,
      silver,
      7
    )
  }
  k.box(x + 0.686, 1.602, -7.273, 2.724, 0.142, 0.619, white)
  k.box(4.408, 0.561, -5.92, 1.817, 0.968, 2.169, 'matte:#aaa9a4')
  k.box(4.408, 1.063, -5.92, 1.928, 0.066, 2.274, 'matte:#e3e0de')
  for (let i = 0; i < 9; i++) {
    const x = 2.468 + i * 0.414,
      z = -4.14 + 0.376 * Math.cos(i * 3.919),
      y = 2.132 + 0.215 * (i % 4)
    k.box(x, (y + 3.152) / 2, z, 0.016, 3.152 - y, 0.014, ink)
    k.cyl(x, y, z, 0.066, 0.068, 0.273, 'metal:#76543a', 5)
    k.cyl(x, y - 0.146, z, 0.045, 0.044, 0.059, 'light:#fff8da', 5)
  }
}

function hall(k: Kit, w: number) {
  const peak = 11.881
  k.box(w / 2, -0.079, -7.847, w, 0.278, 15.691, 'matte:#afa497')
  for (let i = 1; i < 12; i++) k.box(i * 0.93, 0.061, -1.793, 0.014, 0.003, 3.566, 'matte:#817f79')
  for (let i = 1; i < 5; i++) k.box(w / 2, 0.061, -i * 0.888, w, 0.003, 0.014, 'matte:#817f79')
  k.cyl(5.443, 0.056, -7.424, 4.023, 4.023, 0.024, 'matte:#cdb098', 14)
  k.box(w / 2, 5.276, -15.684, w, 10.484, 0.154, 'glass:#39444a')
  for (const x of [0.016, w - 0.016]) k.box(x, 5.17, -7.847, 0.132, 10.462, 15.692, white)
  k.box(w / 2, 10.304, -7.847, w, 0.23, 15.691, white)
  glazing(k, w, 9.128, 6, clear, ink)
  for (const y of [3.016, 6.027, 8.974]) k.box(w / 2, y, 0.015, w, 0.089, 0.111, ink)
  doors(k, w * 0.502, ink)
  k.box(w / 2, 0.079, -1.132, 3.395, 0.022, 2.094, 'matte:#373634')
  for (const x of [w / 6, (w * 2) / 6, (w * 4) / 6, (w * 5) / 6]) {
    k.box(x, 4.622, -0.332, 0.082, 9.26, 0.098, ink)
    for (let i = 1; i < 8; i++) k.rod(x, i * 1.174, -0.321, x, (i - 1) * 1.174, 0, 0.024, ink, 5)
  }
  for (const x of [2.119, w - 2.119]) windowBar(k, x)
  plantedWall(k)
  gallery(k, w)
  // A shallow white gable crosses the top of the curtain wall.
  panel(k, w / 2, 9.739, 0, w, 1.315, wall)
  k.tri([0, 10.396, 0], [w, 10.396, 0], [w / 2, peak, 0], wall)
  for (const x of [-0.861, w + 0.861])
    beam(k, [x, 10.327, 0.49], [w / 2, peak, 0.49], 0.279, 1.62, 'metal:#efede4')
}

export default {
  id: 'w36539910',
  name: '270 Cambridge Science Park',
  aliases: ['Parallax Building'],
  view: [1753.62, -3599.63, 1718.34, -3626.29, 5.309],
  wall,
  roof: tile,
  eaves: low,
  roofRise: 6.211,
  mass(k) {
    k.at(...atrium, () => {
      // Two low ranges flank a three-storey transverse core. Keep the
      // narrow rear notch open underneath the main roof.
      along(k, [-16.762, 31.664], [0.199, 31.562], (w) => bays(k, w, 2, true))
      along(k, [0.199, 31.562], [0, 0], (w) => bays(k, w, 2))
      along(k, [-16.904, 0], [-16.762, 31.664], (w) => bays(k, w, 2))
      along(k, [0, 0], [0.286, 0], (w) => bays(k, w, 3))
      along(k, [0.286, 0], [11.688, 0], (w) => hall(k, w))
      along(k, [11.688, 0], [25.741, 0], (w) => bays(k, w, 3))
      along(k, [25.741, 0], [25.616, -27.944], (w) => bays(k, w, 3))
      along(k, [25.616, -27.944], [25.475, -59.243], (w) => bays(k, w, 2))
      along(k, [25.475, -59.243], [7.675, -59.268], (w) => bays(k, w, 2, true))
      along(k, [7.675, -59.268], [7.898, -27.944], (w) => bays(k, w, 2))
      along(k, [7.898, -27.944], [7.898, -22.625], (w) => bays(k, w, 3))
      along(k, [7.898, -22.625], [0.738, -22.555], (w) => {
        bays(k, w, 3)
        for (const y of [5.338, 8.813]) {
          panel(k, w / 2, y, 0.215, 2.045, 2.102, wall)
          k.box(w / 2, y, 0.233, 0.98, 0.98, 0.042, ink, 0, 0, Math.PI / 4)
          k.box(w / 2, y, 0.259, 0.821, 0.821, 0.024, 'glass:#697782', 0, 0, Math.PI / 4)
        }
      })
      along(k, [0.738, -22.555], [0.696, -27.996], (w) => bays(k, w, 3))
      along(k, [0.696, -27.996], [-17.045, -27.94], (w) => bays(k, w, 3, true))
      along(k, [-17.045, -27.94], [-16.904, 0], (w) => bays(k, w, 3))
      panel(k, -8.452, 8.586, 0, 16.904, 4.15, wall)
      k.at(25.616, 0, -27.944, Math.PI, () => panel(k, 8.859, 8.586, 0, 17.718, 4.15, wall))
      // Both hips run up to the core. Stop the soffit at its facade
      // to keep the double-height glass and planted wall unobstructed.
      officeRoof(k, -18.138, 1.538, 0.014, 33.228, low, 9.657, tile, 8.723)
      officeRoof(k, 6.444, 26.833, -60.42, -27.963, low, 9.661, tile, 8.748)
      officeRoof(k, -17.989, 26.826, -28.972, 1.22, high, 13.225, tile, 10.401)
      for (let i = 0; i < 5; i++) {
        const x = 1.488 + i * 1.063
        k.cyl(x, 13.231, -18.088, 0.366, 0.366, 1.532, 'metal:#616160', 7)
        k.cyl(x, 13.983, -18.088, 0.273, 0.428, 0.142, silver, 7)
      }
      for (const x of columns) k.box(x, 3.231, 32.04, 0.322, 7.29, 0.321, ink)
    })
    return true
  },
} satisfies BuildingDetail
