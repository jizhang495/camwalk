import type { Kit } from '../kit'
import { foliage, leafCard } from '../plants'
import { apron, ashlar, attic, cornice, iron, lights, stack } from './cathsCourts'
import { drain } from './garretWindows'
import type { BuildingDetail } from './types'

// Hobson's Building. Look towards the Bull from the Main Court screen.
// https://www.cambridge2000.com/cambridge2000/html/0006/P6171364.html
// https://darkhearttravel.com/st-catharines-college/ (DSC 0059 and 0067)
function creeper(k: Kit, x: number, height: number, side: number) {
  // Dense below the transoms. Leave the upper lights and most brick visible.
  const { core, tints } = foliage('#667e42')
  let a: [number, number, number] = [x - 0.186, 0.159, 0.06]
  let b: [number, number, number] = [x + 0.164, 0.16, 0.06]
  for (let i = 1; i <= 6; i++) {
    const y = (height * i) / 6
    const u = x + Math.sin(i * 2.7) * side * 0.111
    const width = i === 6 ? 0.091 : i === 1 ? 0.273 : 0.384
    const c: [number, number, number] = [u - width, y, 0.081]
    const d: [number, number, number] = [u + width, y, 0.09]
    k.tri(a, b, c, core)
    k.tri(c, b, d, core)
    for (let j = 0; j < 7; j++) {
      const direction = j % 2 ? 1 : -1
      const reach = direction * (i === 1 ? 0.265 : 0.407)
      leafCard(
        k,
        (a, b) => [
          u + direction * width * 0.621 + reach * b + a * 0.197,
          y - 1.11 + j * 0.163 + b * 0.454,
          0.127 + b * 0.043 + j * 0.003,
        ],
        tints[(i + j) % 4]
      )
    }
    a = c
    b = d
  }
}

function hobsonBay(k: Kit, x: number, narrow = false) {
  lights(k, x, 2.246, 1.359, 1.764, 2, ashlar, false)
  for (const side of [-1, 1]) k.box(x + side * 0.339, 2.246, 0.14, 0.033, 1.766, 0.035, '#c6c0ac')
  for (const y of [1.933, 2.557]) k.box(x, y, 0.14, 1.353, 0.034, 0.038, '#c6c0ac')
  lights(k, x, 5.675, 1.397, 2.266, 2, ashlar, true, 'leaded:#546473')
  k.box(x, 7.048, 0.093, 1.977, 0.151, 0.278, ashlar)
  lights(k, x, 8.957, narrow ? 0.845 : 1.342, 1.583, 1, ashlar, false)
}

export default {
  id: 'w157588868',
  name: 'St Catharine’s Hobson’s Building',
  view: [6.42, 104.73, -4.71, 91.99, 5.48],
  wall: 'brick:#d59a80',
  roof: 'slate:#ac8068',
  facade(k, { w, h, x, z, yaw }) {
    if (w > 14) {
      const garden = Math.cos(yaw) > 0.9
      cornice(k, w, h, ashlar, true)
      apron(k, w, h, 2.233, true, garden)
      k.box(0, 0.312, 0.012, w, 0.655, 0.159, 'brick:#9e725f')
      k.box(0, 0.682, 0.052, w, 0.111, 0.161, ashlar)
      for (let i = -2; i <= 2; i++) {
        hobsonBay(k, (w / 5) * i)
        if (!garden) k.box((w / 5) * i, 0.342, 0.122, 0.937, 0.385, 0.095, 'metal:#433e3c')
      }
      for (let i = 0; i < 4; i++) attic(k, (i - 1.5) * 3.143, h, garden && i < 2 ? 'round' : 'flat', 3)
      if (garden) {
        for (let i = 0; i < 4; i++)
          creeper(k, ((i - 1.5) * w) / 5, [6.971, 7.489, 6.029, 7.105][i], i % 2 ? 1 : -1)
        for (const u of [-5.734, 0.871, 4.226]) {
          stack(k, u, 15.262, -4.076, 0)
          k.box(u, 12.846, -4.076, 1.557, 0.143, 1.012, ashlar)
        }
      } else for (const s of [-1, 1]) drain(k, s * w * 0.297, h)
    } else if (x < -18) {
      cornice(k, w, h, ashlar, true)
      apron(k, w, h, 2.233, true, true)
      lights(k, 2.367, 5.675, 1.391, 2.26, 2, ashlar)
      lights(k, 2.367, 8.954, 0.849, 1.585, 1, ashlar)
      attic(k, 2.367, h, 'flat')
      k.box(3.655, 4.882, 0.212, 0.13, 0.121, 0.497, iron)
      k.box(3.655, 4.514, 0.417, 0.289, 0.447, 0.286, 'glass:#d7bf86')
      k.box(3.655, 4.757, 0.418, 0.378, 0.075, 0.382, iron)
    } else if (z < 82 && x < -12) {
      for (const s of [-1, 1]) hobsonBay(k, s * 1.337, true)
      cornice(k, w, h, ashlar)
      drain(k, -2.442, h)
    } else if (x < -16) {
      // The entrance is at the survey break on the inside of the L.
      cornice(k, w, h, ashlar)
      k.box(-1.436, 1.611, 0.063, 1.813, 3.241, 0.156, ashlar)
      k.box(-1.436, 1.522, 0.146, 1.428, 3.09, 0.07, 'wood:#4e2d23')
      k.box(-1.436, 2.017, 0.191, 1.132, 1.593, 0.067, 'leaded:#605653')
      k.box(-0.897, 1.077, 0.203, 0.064, 0.318, 0.073, 'metal:#e0bc79')
      hobsonBay(k, 0.92, true)
    }
    return true
  },
} satisfies BuildingDetail
