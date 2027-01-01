import type { Feature } from '../../geo'
import { panel } from '../blocks/botolphMasonry'
import { edge } from '../blocks/kestrelRiseFlats'
import { flatRoof } from '../blocks/sidneyCourts'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import { porches } from './places/plans/renardRiverside'
import { elevation, iron, opening, oriel, pale, pipe, rail } from './renardLights'

function entry(k: Kit, door: number, garage: number) {
  k.at(door, 0, -0.126, 0, () => {
    panel(k, 0, 1.318, 0, 1.449, 2.434, iron)
    panel(k, 0.175, 1.286, 0.012, 1.015, 2.305, 'matte:#97724d')
    panel(k, -0.534, 1.295, 0.023, 0.252, 2.281, 'glass:#4b4943')
    k.box(-0.16, 1.341, 0.093, 0.041, 0.881, 0.059, pale)
    k.box(0.17, 0.524, 0.047, 0.295, 0.069, 0.049, pale)
    k.box(-0.862, 1.705, 0.223, 0.278, 0.193, 0.236, iron)
    panel(k, -0.862, 1.731, 0.353, 0.221, 0.062, 'light:#faebcf')
  })
  k.at(garage, 0, -0.121, 0, () => {
    panel(k, 0, 1.161, 0, 2.874, 2.684, iron)
    panel(k, 0, 1.167, 0.011, 2.743, 2.437, 'matte:#865b41')
    for (let i = 1; i <= 5; i++) panel(k, 0, 0.065 + i * 0.386, 0.024, 2.744, 0.026, '#684937')
    k.box(0, 0.864, 0.051, 0.149, 0.066, 0.069, iron)
  })
}

// Seen beyond the end of the flats in the 46 Renard Way cover. The
// brick frame shades both doors, with timber between the two paths.
function canopy(k: Kit, index: number, tint: string) {
  const {
    centre: [x, z],
    yaw,
    depth: d,
  } = porches[index]
  k.at(x, 0, z, yaw, () => {
    for (const s of [-1, 1]) {
      k.box(s * 2.097, 1.328, d - 0.165, 0.344, 3.129, 0.33, tint)
      k.box(s * 2.097, 2.921, d / 2, 0.344, 0.437, d, tint)
      k.box(s * 2.097, 3.151, d / 2, 0.386, 0.066, d + 0.044, iron)
    }
    k.box(0, 2.921, d - 0.165, 4.161, 0.437, 0.33, tint)
    k.box(0, 3.151, d - 0.165, 4.323, 0.066, 0.372, iron)
    k.box(0, 2.89, d / 2, 3.85, 0.103, d, '#665f58')
    k.box(0, 1.375, d - 0.165, 0.335, 3.048, 0.33, tint)
    for (let i = 0; i < 7; i++) k.box(0, 0.206 + i * 0.174, d / 2, 0.118, 0.161, d - 0.25, 'matte:#997448')
  })
}

export function pair(k: Kit, { points: p }: Feature, i: number) {
  const pairIndex = Math.floor(i / 2)
  const screened = pairIndex >= 2
  const left = i % 2 === 0
  const brick = coat(
    [
      'brick:#b27551:#d4a785:0.56',
      'brick:#b67d61:#d5a77b:0.53',
      'gault:#d5a77b:#dcc1a2:0.53',
      'brick:#b27551:#d4a785:0.56',
    ][pairIndex]
  )
  const h = [6.77, 6.725, 6.779, 6.754, 6.671, 6.686, 6.793, 6.749][i]
  flatRoof(k, p, h - 0.032, '#69645e')
  edge(k, p[0], p[1], (w) => {
    const u = (x: number) => (left ? x : w - x)
    const door = u(w - 1.175),
      garage = u(screened ? 2.099 : 2.331)
    elevation(
      k,
      w,
      h,
      -0.428,
      brick,
      [
        opening(door, 1.437, 0.11, 2.526, 'door'),
        opening(garage, 2.872, -0.144, 2.495, 'door'),
        opening(garage, 1.903, 3.284, 5.527),
        opening(u(w - 1.473), 0.569, 3.554, 5.539),
      ],
      i + 3
    )
    pipe(k, u(0.325), h - 0.362)
    entry(k, door, garage)
    if (screened) k.at(garage, 3.293, 0.11, 0, () => rail(k, 1.93, 0, 'metal:#777c7f'))
  })
  const j = left ? 3 : 1
  edge(k, p[j], p[(j + 1) % 4], (w) => {
    const u = (f: number) => (left ? w * (1 - f) : w * f)
    if (screened) {
      const x = u(0.483)
      elevation(
        k,
        w,
        h,
        -0.432,
        brick,
        [
          opening(u(0.203), 0.553, 3.389, 5.536),
          opening(x, 1.437, 3.414, 5.499),
          opening(u(0.695), 0.743, 0.901, 2.447),
        ],
        i
      )
      oriel(k, x, 3.414, 1.436)
    } else
      elevation(
        k,
        w,
        h,
        -0.432,
        brick,
        [
          opening(u(0.336), 0.549, 3.529, 5.593),
          opening(u(0.698), 0.838, 3.361, 5.593),
          opening(u(0.716), 1.026, 1.02, 2.401),
        ],
        i
      )
  })
  edge(k, p[2], p[3], (w) => {
    elevation(
      k,
      w,
      h,
      -0.532,
      brick,
      [
        opening(w * 0.28, 2.883, 0.118, 2.552),
        opening(w * 0.774, 1.489, 0.844, 2.552),
        opening(w * 0.27, 1.728, 3.317, 5.46),
        opening(w * 0.706, 1.812, 3.317, 5.46),
      ],
      i + 4
    )
    pipe(k, left ? w - 0.254 : 0.254, h - 0.327)
  })
  if (left) canopy(k, pairIndex, brick.tint)
}
