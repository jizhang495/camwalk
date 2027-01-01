import { foliage, leafyShrub } from '../../plants'
import type { Kit } from '../../kit'
import { bistro } from '../../blocks/displayJoinery'
import { festoon } from '../festoon'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { bead, cup } from '../shopProps'
import { squareYaw } from '../quaysidePlazaPlan'
import { tubs, troughs, screens, supports, menu, restaurantTables, wineTables } from './plans/quayDining'

const blue = '#08558c',
  ink = 'metal:#2c2b29',
  light = '#aed4e4'
const font = { border: false, weight: 650, height: 0.88, pixelsPerMetre: 420 }

function table(k: Kit, wine: boolean) {
  bistro(k, wine ? 'metal:#7b7d7b' : '#8e654c', wine ? 'metal:#4f5558' : '#795035')
  if (wine) {
    cup(k, -0.151, 0.814, -0.039, 0.016, 0.026, 0.127, 'metal:#8a8778')
    cup(k, -0.151, 0.921, -0.039, 0.043, 0.049, 0.121, '#662532', 8)
    cup(k, -0.151, 0.982, -0.039, 0.05, 0.051, 0.024, 'plateGlass:#e1e1d6', 8)
  } else {
    cup(k, -0.19, 0.808, 0.039, 0.061, 0.049, 0.113, '#d19c87', 7)
    for (let i = 0; i < 5; i++) {
      const x = -0.19 + 0.051 * Math.cos(i * 1.195),
        z = 0.039 + 0.052 * Math.sin(i * 1.195)
      bead(k, x, 0.902, z, 0.037, 0.047, 0.039, '#516646')
      bead(k, x, 0.962, z, 0.029, 0.037, 0.033, i % 2 ? '#cc5365' : '#f3b4ae')
    }
  }
}

function panel(k: Kit, w: number) {
  k.box(0, 0.462, 0, w - 0.066, 0.748, 0.041, light)
  for (const s of [-1, 1]) {
    k.box(0, 0.464 + s * 0.369, 0, w, 0.033, 0.059, ink)
    k.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => {
      k.sign(0, 0.504, 0.026, 0.806, 0.175, 'PREZZO', 'transparent', blue, 0, font)
      k.sign(0, 0.356, 0.026, 0.443, 0.082, 'ITALIAN', 'transparent', blue, 0, font)
    })
  }
}

// Two illuminated signs among the planting in the 2026 Cheffins view.
function planter(k: Kit, i: number) {
  for (let row = 0; row < 4; row++) k.box(0, 0.067 + row * 0.097, 0, 1.163, 0.089, 0.412, '#493627')
  k.box(0, 0.402, 0, 1.139, 0.038, 0.391, '#362c24')
  for (let j = 0; j < 15; j++) {
    const a = j * 2.381,
      x = (j - 7) * 0.064,
      z = 0.082 * Math.sin(a)
    const h = j % 3 ? 0.294 : 0.847
    k.box(
      x,
      0.414 + h / 2,
      z,
      0.069,
      h,
      0.057,
      j % 2 ? '#527042' : '#778e3b',
      Math.sin(a) * 0.454,
      a,
      Math.cos(a) * 0.588
    )
    bead(k, x, 0.521, z + 0.064, 0.155, 0.124, 0.127, j % 3 ? '#687e32' : '#436342')
  }
  for (const s of [-1, 1]) k.box(s * 0.361, 0.723, 0.137, 0.022, 0.614, 0.026, ink)
  k.box(0, 1.012, 0.155, 1.042, 0.283, 0.045, '#39231d')
  k.sign(0, 1.008, 0.181, 0.944, 0.213, i ? 'TRIPOTS' : 'VarsiTea', 'transparent', '#fff2ce', 0, font)
}

function terraceTub(k: Kit, w: number, index: number) {
  k.box(0, 0.314, 0, w - 0.018, 0.584, 0.394, '#9d5752')
  const n = Math.round(w / 0.156)
  for (let i = 0; i < n; i++)
    k.box(w * ((i + 0.5) / n - 0.5), 0.31, 0, w / n - 0.014, 0.559, 0.403, i % 2 ? '#af6662' : '#b56f69')
  for (const side of [-1, 1]) {
    k.box(((w - 0.044) * side) / 2, 0.325, 0, 0.043, 0.647, 0.421, ink)
    k.box(0, 0.309 + 0.278 * side, 0, w, 0.032, 0.422, ink)
  }
  k.box(0, 0.603, 0, w - 0.066, 0.026, 0.346, '#3f392e')
  for (let i = 0; i < n; i += 2)
    leafyShrub(
      k,
      [w * ((i + 0.79) / n - 0.5), 0.71, 0.015],
      0.46,
      0.326,
      foliage((i + index) % 3 ? '#537348' : '#597d70'),
      { seed: 3 * index + i, size: 0.115, cards: 16 }
    )
}

export default {
  paint(k) {
    tubs.forEach(({ at, yaw, width }, i) => stand(k, at, yaw, () => terraceTub(k, width, i)))
    troughs.forEach((p, i) => stand(k, p, squareYaw, () => planter(k, i)))
    for (const { at, yaw } of wineTables) stand(k, at, yaw, () => table(k, true))
    for (const { at, yaw } of restaurantTables) stand(k, at, yaw, () => table(k, false))
    for (const { at, yaw, width } of screens) stand(k, at, yaw, () => panel(k, width))
    for (const points of supports) {
      for (const p of points)
        stand(k, p, 0, () => {
          k.cyl(0, 0.029, 0, 0.086, 0.108, 0.059, ink, 7)
          k.cyl(0, 1.057, 0, 0.017, 0.024, 2.113, ink, 6)
        })
      festoon(
        k,
        points.map((p) => [p, 2.101])
      )
    }
    stand(k, menu.at, menu.yaw, () => {
      k.cyl(0, 0.041, 0, 0.149, 0.174, 0.082, blue, 9)
      k.box(0, 0.406, 0, 0.036, 0.798, 0.036, blue)
      k.box(0, 0.901, 0, 0.544, 0.283, 0.051, blue, -0.329)
      for (const s of [-1, 1]) k.box(0.127 * s, 0.907, 0.032, 0.214, 0.217, 0.025, '#f4e2bf', -0.329)
    })
  },
} satisfies Place
