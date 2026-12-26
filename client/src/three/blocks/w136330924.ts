import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { aged, arch, ashlar, iron, paint, panel, panes, pipe, quad, sides, slate } from './oldPress'
import { basement, railing } from './oldPressCourt'

// Fawcett's 1893 Board Room, raised by Troup in 1927. Five bays on each
// long side, the entrance and lightwell steps facing into the Press court.
// https://www.greatercambridgeplanning.org/media/fe1ii40k/mill-lane-historic-environment-analysis.pdf#page=49
// https://www.greatercambridgeplanning.org/media/cc4dc5wr/mill-lane-site-analysis.pdf#page=22
// https://www.greatercambridgeplanning.org/media/cc4dc5wr/mill-lane-site-analysis.pdf#page=24
const brick = 'brick:#c17b5e'
const rubbed = 'brick:#ce7859'
const deep = 'brick:#884638'
const red = 'brick:#b26b54'
const stone = 'portland:#b69477'
const high = 9.674
const door = 3.315

function cornice(k: Kit, w: number) {
  k.box(0, 5.212, 0.026, w, 0.288, 0.194, deep)
  k.box(0, 5.423, 0.076, w, 0.138, 0.315, stone)
  k.box(0, 5.531, 0.079, w, 0.092, 0.391, 'metal:#706964')
  k.box(0, 9.345, 0.013, w, 0.286, 0.229, red)
  k.box(0, 9.583, 0.074, w, 0.189, 0.313, deep)
}

function chimney(k: Kit) {
  // Original central shaft survives above the later upper storey.
  k.at(-0.27, 0, -4.999, 0, () => {
    k.box(0, 11.596, 0, 1.184, 4.248, 1.032, red)
    for (const s of sides) {
      k.box(s * 0.569, 11.872, 0, 0.244, 3.821, 1.214, rubbed)
      k.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => {
        panel(k, 0, 11.632, 0.561, 0.496, 2.276, deep)
        arch(k, 0, 12.761, 0.562, 0.496, 0.25, deep)
      })
    }
    for (const y of [13.185, 13.587, 13.917]) k.box(0, y, 0, 1.593, 0.175, 1.426, deep)
    k.box(0, 13.676, 0, 1.372, 0.522, 1.237, rubbed)
    for (const x of [-0.291, 0.291]) {
      k.cyl(x, 14.289, 0, 0.132, 0.194, 0.668, 'brick:#aa604c', 8)
      k.cyl(x, 14.626, 0, 0.172, 0.176, 0.146, deep, 8)
    }
  })
}

function portal(k: Kit) {
  const blue = 'enamel:#202e4e'
  const spring = 3.515
  k.box(0, 2.219, 0.068, 1.638, 2.679, 0.079, '#493325')
  k.box(0, 2.311, 0.111, 1.385, 2.464, 0.061, blue)
  const point = (i: number, r: number, z: number): [number, number, number] => [
    r * Math.cos((i * Math.PI) / 16),
    spring + r * Math.sin((i * Math.PI) / 16),
    z,
  ]
  for (let i = 0; i < 16; i++) {
    k.tri([0, spring, 0.125], point(i, 0.709, 0.125), point(i + 1, 0.709, 0.125), 'glass:#3d4d5c')
    quad(
      k,
      point(i, 0.711, 0.191),
      point(i, 0.951, 0.191),
      point(i + 1, 0.951, 0.191),
      point(i + 1, 0.711, 0.191),
      i % 2 ? rubbed : red
    )
    if (i % 2 === 0) k.rod(0, spring, 0.149, ...point(i, 0.694, 0.158), 0.018, '#b4a182', 5)
  }
  for (const s of sides) {
    k.box(s * 0.349, 1.517, 0.157, 0.561, 0.662, 0.051, '#2b3f60')
    k.box(s * 0.349, 2.691, 0.161, 0.547, 1.391, 0.039, '#283954')
    k.box(s * 0.36, 2.003, 0.202, 0.331, 0.106, 0.053, 'metal:#b49167')
    k.box(s * 0.093, 1.976, 0.202, 0.067, 0.156, 0.069, 'metal:#cfb37f')
    k.box(s * 0.849, 2.139, 0.093, 0.265, 2.862, 0.197, rubbed)
    k.box(s * 1.107, 2.942, 0.073, 0.271, 3.509, 0.191, red)
    k.box(s * 1.097, 4.324, 0.12, 0.493, 0.174, 0.204, deep)
    k.box(s * 0.591, 4.714, 0.126, 1.364, 0.133, 0.214, rubbed, 0, 0, -s * 0.118)
    k.box(s * 0.956, 1.056, 0.16, 0.078, 1.438, 0.144, iron)
  }
  k.box(0, 2.322, 0.165, 0.043, 2.483, 0.071, blue)
  k.box(0, 3.534, 0.133, 1.416, 0.088, 0.11, blue)
  k.box(0, 4.481, 0.116, 0.247, 0.371, 0.189, stone)
  k.box(0, 4.494, 0.216, 0.308, 0.109, 0.204, iron)
  k.box(0, 4.431, 0.297, 0.242, 0.116, 0.092, paint)
  k.box(0, 4.587, 0.059, 2.563, 0.125, 0.247, deep)
  for (let i = 0; i < 7; i++)
    k.box(0, -0.211 + 0.197 * i, 0.096 - 0.011 * i, 1.882, 0.205, 0.28 - 0.025 * i, aged)
  k.box(1.259, 2.648, 0.185, 0.227, 0.364, 0.062, ashlar)
}

function fiveBays(k: Kit, w: number, court: boolean) {
  cornice(k, w)
  k.box(0, 0.657, -0.013, w, 2.393, 0.081, 'brick:#94523f')
  k.box(0, 1.919, 0.026, w, 0.198, 0.168, deep)
  k.box(0, 9.74, -0.083, w, 0.206, 0.382, red)
  k.box(0, 10.619, -0.101, w, 0.137, 0.352, deep)
  const pitch = w / 5
  for (let i = -2; i <= 2; i++) {
    const x = court && i === 1 ? door : i * pitch
    panes(k, x, 7.501, 1.377, 1.881, 4, 4, paint, 'glass:#7a8893')
    k.box(x, 7.492, 0.059, 0.112, 1.944, 0.144, paint)
    k.box(x, 6.447, 0.043, 1.555, 0.127, 0.249, deep)
    k.box(x, 8.62, 0.034, 1.697, 0.231, 0.172, rubbed)
    if (court && i === 1) k.at(door, 0, 0, 0, () => portal(k))
    else {
      panes(k, x, 3.482, 1.453, 2.604, 4, 6, paint, 'glass:#485867')
      k.box(x, 3.473, 0.077, 0.113, 2.628, 0.122, paint)
      k.box(x, 3.919, 0.069, 1.472, 0.109, 0.142, paint)
      k.box(x, 2.105, 0.058, 1.623, 0.135, 0.204, aged)
      k.box(x, 4.926, 0.039, 1.776, 0.176, 0.177, rubbed)
      k.box(x, 4.896, 0.097, 0.196, 0.298, 0.128, stone)
      if (court && i === 0) {
        k.box(x, 0.367, 0.061, 1.412, 0.941, 0.126, '#372d28')
        panel(k, x, 0.36, 0.139, 1.189, 0.811, 'enamel:#273857')
        k.box(x, 0.879, 0.081, 1.524, 0.122, 0.184, aged)
      } else basement(k, x, 0.88, 1.348)
      if (!court) {
        for (let j = -3; j <= 3; j++) panel(k, x + j * 0.177, 0.421, 0.21, 0.039, 0.902, iron)
        k.box(x, 0.643, 0.204, 1.392, 0.049, 0.048, iron)
      }
    }
    // Open terracotta balustrade above the attic windows.
    const centre = i * pitch
    for (let j = -3; j <= 3; j++) {
      const u = centre + j * 0.282
      k.cyl(u, 10.041, -0.077, 0.052, 0.101, 0.392, rubbed, 6)
      k.cyl(u, 10.368, -0.077, 0.092, 0.061, 0.365, rubbed, 6)
    }
    k.box(centre - pitch / 2 + 0.181, 10.211, -0.069, 0.591, 0.805, 0.327, brick)
  }
  k.box(w / 2 - 0.186, 10.211, -0.069, 0.516, 0.797, 0.327, brick)
  if (court) {
    railing(k, -2.429, 9.393, -0.218, 1.153)
    railing(k, 5.753, 2.807, -0.378, 1.173)
  } else {
    chimney(k)
    for (const s of sides) pipe(k, s * (w / 2 - 0.229), 9.188)
  }
}

function returnWall(k: Kit, w: number) {
  cornice(k, w)
  k.box(0, 7.529, 0.018, w - 0.571, 3.004, 0.085, 'brick:#a25c49')
  for (const s of sides) k.box(s * (w / 2 - 0.171), 7.526, 0.023, 0.359, 3.918, 0.175, rubbed)
  pipe(k, -w / 2 + 1.026, 9.121, 2.725)
  k.rod(-w / 2 + 1.026, 2.753, 0.151, -w / 2 + 0.587, 2.271, 0.151, 0.067, 'metal:#777d80')
  k.box(-w / 2 + 0.587, 1.113, 0.146, 0.129, 2.381, 0.132, 'metal:#777d80')
}

export default {
  id: 'w136330924',
  name: 'Old University Press Board Room',
  view: [0.375, 217.024, 5.983, 230.786, 4.952],
  wall: brick,
  roof: slate,
  eaves: high,
  roofRise: 0,
  facade(k, { x, z, w }) {
    if (w > 10) fiveBays(k, w, z < 232)
    else if (x > 13) returnWall(k, w)
    else if (w < 4) {
      cornice(k, w)
      for (const y of [3.435, 7.466]) {
        const narrow = z > 239 && y < 4
        const width = narrow ? 1.307 : 2.142
        panes(k, 0, y, width, 1.972, narrow ? 4 : 6, 4, paint, 'glass:#546371')
        k.box(0, y - 1.082, 0.03, width + 0.165, 0.168, 0.223, deep)
      }
    }
    return true
  },
} satisfies BuildingDetail
