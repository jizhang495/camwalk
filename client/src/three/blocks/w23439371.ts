import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { plainSash, sashWindow } from './sashWindow'
import { pitched, sheet, walls } from '../regional/placeParts'
import { deck, dome, doubleDoor } from '../regional/observatoryParts'

// https://historicengland.org.uk/listing/the-list/list-entry/1126156
// The stair line w137226470 aims at the porch, not at the centre
// of the bounding box. Leave points 6 and 7 open below the pediment.
const ashlar = 'stone:#d6c8ae',
  light = 'portland:#ece3ce',
  coping = 'stone:#c3b59e'
const copper = 'metal:#649e86'
function portico(k: Kit) {
  k.box(0, 0.22, 2.72, 8.35, 0.62, 5.54, coping)
  k.box(0, 0.59, 2.72, 8.45, 0.13, 5.58, light)
  k.at(0, 0.65, 0, 0, () => doubleDoor(k, 1.94, 2.82, light))
  for (const x of [-3.44, -1.17, 1.17, 3.44]) {
    k.box(x, 0.745, 4.88, 1.01, 0.19, 1.01, ashlar)
    k.cyl(x, 3.37, 4.88, 0.36, 0.46, 5.1, light, 20)
    k.cyl(x, 5.9, 4.88, 0.4, 0.39, 0.11, coping, 20)
    k.cyl(x, 6.035, 4.88, 0.51, 0.38, 0.17, light, 20)
    k.box(x, 6.2, 4.88, 1.03, 0.16, 1.03, ashlar)
  }
  k.box(0, 6.695, 2.7, 8.24, 0.83, 5.58, ashlar)
  k.box(0, 6.57, 2.7, 8.4, 0.09, 5.72, light)
  for (let i = -6; i <= 6; i++) k.box(i * 0.62, 6.82, 5.53, 0.21, 0.4, 0.13, coping)
  k.box(0, 7.085, 2.7, 8.64, 0.19, 5.94, light)
  sheet(
    k,
    [
      [-4.18, 7.16, 5.48],
      [4.18, 7.16, 5.48],
      [0, 8.59, 5.48],
    ],
    coping
  )
  for (const sign of [-1, 1]) {
    k.box(sign * 2.14, 7.9, 2.6, 4.62, 0.18, 6.1, light, 0, 0, -sign * 0.328)
    k.box(sign * 2.14, 8.006, 2.6, 4.62, 0.061, 6.12, 'metal:#777973', 0, 0, -sign * 0.328)
  }
}
function lantern(k: Kit) {
  k.cyl(0, 0.9, 0, 3.26, 3.26, 1.8, ashlar, 32)
  k.cyl(0, 1.45, 0, 3.33, 3.33, 0.12, light, 32)
  // Gilt stars around the drum.
  for (let i = 0; i < 16; i++) {
    const angle = (Math.PI * i) / 8
    k.at(3.269 * Math.sin(angle), 1, 3.269 * Math.cos(angle), angle, () => {
      for (const tilt of [0, Math.PI / 4]) k.box(0, 0, 0, 0.205, 0.205, 0.021, 'metal:#bc9142', 0, 0, tilt)
    })
  }
  k.at(0, 1.98, 0, 0, () => dome(k, 3.32, 2.82, copper, 'metal:#477562'))
  k.cyl(0, 5.37, 0, 0.028, 0.038, 1.16, 'metal:#4c4739', 8)
  k.box(0.03, 5.73, 0, 1.32, 0.05, 0.047, 'metal:#4c4739')
  sheet(
    k,
    [
      [0.29, 5.74, 0],
      [0.72, 5.52, 0],
      [0.72, 5.96, 0],
    ],
    'metal:#b09055'
  )
}
const model: BuildingDetail = {
  id: 'w23439371',
  name: 'Cambridge Observatory',
  aliases: ['Institute of Astronomy Library', 'University Observatory'],
  // Look north from permissive Observatory Drive, short of the private loop.
  view: [-1516.61, -1127.8, -1516.9, -1167.5, 5.6],
  eaves: 6.8,
  roofRise: 1.9,
  mass(k, site) {
    const ring = site.points.filter((_, i) => i !== 6 && i !== 7)
    const height = 6.8
    walls(
      k,
      site,
      height,
      ({ w }, bottom, i) => {
        k.box(0, (bottom + height) / 2, -0.12, w + 0.026, height - bottom, 0.24, ashlar)
        k.box(0, 0.38, 0, w + 0.05, 0.37, 0.17, coping)
        k.box(0, 6.36, 0, w + 0.16, 0.18, 0.23, light)
        k.box(0, 6.73, 0, w + 0.25, 0.18, 0.32, coping)
        if (i === 5) return portico(k)
        if (i === 16 || w < 2.55) return
        const bays = Math.max(1, Math.round(w / 3.56))
        for (let j = 0; j < bays; j++) {
          const x = w * ((j + 0.5) / bays - 0.5)
          // The public library rooms on the south have tall lights.
          if (i <= 6) {
            sashWindow(k, x, 2.75, 0.015, 1.44, 3.08, 3)
            for (const s of [-1, 1]) k.box(x + s * 0.8, 2.75, 0.081, 0.156, 3.16, 0.218, light)
            k.box(x, 1.15, 0.093, 1.9, 0.14, 0.32, coping)
            k.box(x, 4.41, 0.06, 1.92, 0.22, 0.26, light)
          } else
            for (const y of [1.89, 4.96]) {
              plainSash(k, x, y, 0, 1.18, 1.92)
              k.box(x, y - 1, 0.065, 1.42, 0.128, 0.216, light)
            }
        }
      },
      ring
    )
    deck(k, ring, height)
    const hip = (x: number, z: number, w: number, d: number, yaw: number) =>
      k.at(x, 0, z, yaw, () => {
        pitched(k, {
          w,
          d,
          eaves: 6.74,
          ridge: 8.6,
          wall: ashlar,
          finish: 'slate:#777c80',
          hips: [d, d],
          over: 0.05,
        })
      })
    hip(-1516.9, -1177.4, 25.72, 4.13, 0.006)
    hip(-1538, -1182.1, 8.81, 3.97, Math.PI / 2)
    hip(-1499.4, -1185.6, 10.99, 5.75, Math.PI / 2)
    k.at(-1516.9, 7.2, -1177.5, 0, () => lantern(k))
    return true
  },
}
export default model
