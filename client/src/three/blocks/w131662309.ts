import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { laboratoryFront } from './pembrokeLaboratories'
import { downpipe, sheet, vent } from './newMuseumsSouth'

const brick = 'brick:#ab674f'
const stone = 'portland:#c8b393'
const cornice = 'stone:#958476'
const iron = 'metal:#603e34'
const frames = '#47423c'
const glass = ['glass:#43484b', 'glass:#747978', 'glass:#42464c', 'glass:#605c58']

function yardLight(k: Kit, x: number, y: number, w: number, h: number, pane: string) {
  k.box(x, y, 0.043, w + 0.153, h + 0.14, 0.116, frames)
  sheet(k, x, y, 0.11, w, h, pane)
  sheet(k, x, y + 0.13 * h, 0.124, w, 0.092, '#bbb4a3')
  if (w > 1.21) sheet(k, x, y, 0.128, 0.087, h, frames)
  k.box(x, y + h / 2 + 0.137, 0.078, w + 0.364, 0.157, 0.173, cornice)
  k.box(x, y - h / 2 - 0.136, 0.095, w + 0.33, 0.135, 0.223, stone)
}

// The escape winds around the red-brick projection facing the Phoenix.
// Model the exposed arcs above head height, with the post against the wall.
// The ground-level sweep is omitted to keep the mapped alley clear.
function escapeStair(k: Kit, x: number) {
  const r = 1.124
  k.cyl(x, 7.131, 0.171, 0.076, 0.076, 14.262, iron, 7)
  for (const landing of [4.68, 8.85, 13.02]) {
    k.box(x + 0.6, landing, 0.431, 1.43, 0.112, 0.934, iron)
    k.box(x + 0.83, landing + 0.961, 0.895, 1.09, 0.048, 0.038, iron)
    for (let i = 0; i <= 4; i++) k.box(x + 0.37 + 0.24 * i, landing + 0.505, 0.894, 0.026, 0.969, 0.027, iron)
    for (let j = 0; j < 10; j++) {
      const a = (j * Math.PI) / 10,
        b = ((j + 1) * Math.PI) / 10
      const y = landing - (10 - j) * 0.206
      const u = x - r * Math.cos(a),
        z = 0.171 + r * Math.sin(a)
      const v = x - r * Math.cos(b),
        t = 0.171 + r * Math.sin(b)
      k.tri([x, y, 0.171], [u, y, z], [v, y, t], iron)
      k.tri([u, y, z], [u, y - 0.079, z], [v, y - 0.079, t], iron)
      k.tri([u, y, z], [v, y - 0.079, t], [v, y, t], iron)
      k.box(u, y + 0.47, z, 0.025, 0.966, 0.025, iron)
      k.rod(u, y + 0.95, z, v, y + 1.156, t, 0.024, iron, 5)
    }
  }
}

function rear(k: Kit, w: number, h: number, x: number, z: number) {
  k.box(0, 0.283, 0.05, w, 0.589, 0.124, 'brick:#744c3c')
  for (const y of [5.705, 9.89, h - 0.69]) {
    k.box(0, y, 0.052, w, 0.224, 0.157, stone)
    k.box(0, y + 0.165, 0.086, w, 0.128, 0.195, cornice)
  }
  k.box(0, h - 0.047, 0.068, w, 0.104, 0.162, stone)
  if (w < 3) {
    yardLight(k, 0, 2.859, 0.886, 2.325, glass[2])
    yardLight(k, 0, 7.8, 0.816, 1.596, glass[0])
    yardLight(k, 0, 12.644, 0.894, 2.226, glass[1])
    if (x < 144) downpipe(k, -0.878, h)
    return
  }
  if (z < 102) {
    for (const [i, u] of [-6.44, -3.556, -0.66, 2.18, 4.458, 6.74].entries()) {
      yardLight(k, u, 2.899, 1.455, 2.877, glass[i % 4])
      yardLight(k, u, 7.823, 1.21, 1.87, glass[(i + 2) % 4])
      yardLight(k, u, 12.652, 1.327, 2.299, glass[(i + 1) % 4])
    }
    downpipe(k, 0.846, h)
  } else if (z < 120) {
    for (const [i, u] of [-5.32, -2.04, 1.31, 4.603, 7.794].entries()) {
      yardLight(k, u, 2.728, 1.78, 2.968, glass[i % 4])
      yardLight(k, u, 7.68, 1.533, 2.023, glass[(i + 1) % 4])
      yardLight(k, u, 12.763, 1.675, 2.617, glass[(i + 3) % 4])
    }
    downpipe(k, 2.954, h)
    escapeStair(k, -8.042)
    for (const y of [3.273, 7.559, 11.724]) yardLight(k, -7.548, y, 0.94, 1.948, glass[1])
  } else {
    for (const u of [-2.254, 0, 2.254]) {
      vent(k, u, 1.216, 1.105, 0.661)
      for (const y of [3.682, 7.828, 12.61]) yardLight(k, u, y, 1.045, 1.928, glass[1])
    }
    downpipe(k, -w / 2 + 0.166, h)
  }
}

export default {
  id: 'w131662309',
  name: 'Old Metallurgy on Pembroke Street',
  view: [159.933, 156.882, 164.962, 141.605, 7.36],
  wall: brick,
  roof: 'metal:#696562',
  roofRise: 0,
  facade(k, { w, h, x, z }) {
    if (z > 140) laboratoryFront(k, w, h, 'old')
    else if (w > 40) {
      // The first thirteen metres meet Shell. Only the upper lights
      // look out above the narrow laboratory alongside the return.
      for (const u of [-5.78, -2.47, 0.84, 4.15, 7.46, 10.77, 14.08, 17.39, 20.1])
        yardLight(k, u, 12.466, 1.531, 2.534, glass[0])
      for (const u of [18.18, 20.424]) {
        yardLight(k, u, 7.663, 1.061, 1.993, glass[1])
        yardLight(k, u, 2.839, 1.061, 2.397, glass[2])
      }
      for (const y of [9.89, h - 0.696]) k.box(6.36, y, 0.046, 30.91, 0.215, 0.153, stone)
    } else if (z > 135) {
      // Party wall above the lower Heycock range.
      k.box(0, 13.079, 0.022, w, 6.202, 0.067, 'portland:#cbb597')
      k.box(0, h - 0.238, 0.093, w, 0.189, 0.244, stone)
    } else rear(k, w, h, x, z)
    return true
  },
  extra(k, _, h) {
    k.at(154.08, h, 146.14, Math.atan2(8.96, 21.81), () => {
      // The later plant box stands back from the three curved pediments.
      k.box(3.446, 2.346, -8.013, 5.789, 4.735, 13.327, 'plaster:#c3ae91')
      k.box(3.446, 4.758, -8.013, 5.923, 0.147, 13.522, 'metal:#494a48')
      k.at(3.446, 0, -1.349, 0, () => {
        for (const dx of [-1.53, 0, 1.53]) vent(k, dx, 3.757, 1.193, 0.868)
      })
      k.box(14.436, 1.373, -3.886, 16.36, 0.167, 5.91, 'slate:#995e4a', 0.483)
      k.box(14.436, 1.376, -9.103, 16.36, 0.17, 5.91, 'slate:#805347', -0.483)
      k.box(14.436, 2.756, -6.496, 16.47, 0.216, 0.246, cornice)
      // The plant box closes the west end of this pitch.
      k.tri([22.607, 0, -1.264], [22.607, 0, -11.705], [22.607, 2.741, -6.496], brick, [
        [0, 0],
        [10.441, 0],
        [5.232, 2.741],
      ])
      k.box(18.914, 1.94, -24.552, 6.33, 3.902, 26.513, 'metal:#8c8780')
      k.box(18.914, 3.938, -24.552, 6.449, 0.194, 26.704, 'metal:#676768')
      for (let i = 0; i < 6; i++) {
        k.box(14.566, 1.257, -14.24 - i * 4.03, 2.37, 2.549, 3.202, 'metal:#716e68')
        k.box(14.566, 2.553, -14.24 - i * 4.03, 2.434, 0.127, 3.287, 'glass:#899799')
      }
    })
  },
} satisfies BuildingDetail
