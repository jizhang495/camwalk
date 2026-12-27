import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/observatoryParts'
import { pitched, sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { fieldDoor, instrumentWindow, rainpipe, telescopeRoof } from './solarInstruments'
import type { BuildingDetail } from './types'

// The pediment over three tall sashes faces south. The other gable has the
// entrance. A glazed lean-to wraps its west corner. Commons, 29 Sep 2026.
// https://commons.wikimedia.org/wiki/File:Institute_of_Astronomy,_Cambridge_2026_05.jpg
// https://commons.wikimedia.org/wiki/File:Institute_of_Astronomy,_Cambridge_2026_11.jpg
const brick = 'brick:#ab8062',
  white = '#eeeade',
  grey = 'metal:#a7a9a3'
const slate = 'slate:#92948d',
  blue = 'enamel:#184a6b',
  trim = 'portland:#e3dac6'
const eaves = 4.14,
  ridge = 6.61

function gable(k: Kit, w: number, front: boolean) {
  sheet(
    k,
    [
      [-w / 2, eaves, 0],
      [w / 2, eaves, 0],
      [0, ridge, 0],
    ],
    brick
  )
  const angle = Math.atan2(ridge - eaves, w / 2)
  for (const s of [-1, 1]) {
    const run = Math.hypot(w / 2, ridge - eaves)
    k.box((s * w) / 4, (ridge + eaves) / 2, 0.07, run + 0.22, 0.187, 0.236, white, 0, 0, -s * angle)
    k.box((s * w) / 4, (ridge + eaves) / 2 - 0.145, 0.05, run - 0.14, 0.101, 0.164, trim, 0, 0, -s * angle)
  }
  k.box(0, 5.58, 0.024, 0.478, 0.5, 0.085, 'metal:#585958')
  for (let i = 0; i < 5; i++) k.box(0, 5.41 + i * 0.084, 0.085, 0.446, 0.045, 0.065, grey, 0.28)
  if (front) {
    k.box(0, 4.04, 0.059, w + 0.29, 0.17, 0.27, white)
    k.box(0, 3.914, 0.037, w + 0.16, 0.085, 0.19, trim)
    for (const x of [-2.36, 0, 2.36]) instrumentWindow(k, x, 1.05, 1.236, 2.68, 3, 6)
  } else {
    k.box(0, 5.052, 0.04, 1.865, 0.407, 0.14, trim)
    k.box(0, 4.834, 0.056, 1.931, 0.061, 0.166, 'stone:#b1a695')
    // Shallow segmental hood over the doorway.
    for (let i = -4; i <= 4; i++) {
      const a = i * 0.242
      k.box(0.973 * Math.sin(a), 2.758 + 0.973 * Math.cos(a), 0.119, 0.264, 0.195, 0.295, trim, 0, 0, -a)
    }
    for (const s of [-1, 1]) k.box(s * 0.685, 1.69, 0.084, 0.193, 2.51, 0.252, trim)
    k.box(0, 2.75, 0.048, 1.17, 0.25, 0.114, blue)
    k.box(0, 2.977, 0.102, 1.591, 0.207, 0.273, trim)
    k.box(0, 3.132, 0.12, 1.846, 0.106, 0.317, 'stone:#c7b799')
  }
}

function hallRoof(k: Kit, site: Feature) {
  // The outer wall lines differ by 40 cm at the two ends. Bridge the
  // change above the lower hipped wings, leaving the stepped returns below.
  const p = (i: number): P3 => [site.points[i][0], eaves, site.points[i][1]]
  const south: P3 = [-1558.35, ridge, -1066.9],
    north: P3 = [-1558.35, ridge, -1079.5]
  sheet(k, [p(3), p(22), north, south], slate)
  sheet(k, [p(23), p(2), south, north], slate)
  k.rod(...south, ...north, 0.082, 'metal:#666766', 8)
  for (const s of [-1, 1]) {
    k.at(-1558.35 + s * 3.95, 0, -1073.2, (s * Math.PI) / 2, () => {
      k.box(0, 3.26, -0.137, 12.31, 1.76, 0.29, brick)
      k.box(0, eaves - 0.09, -0.048, 12.75, 0.201, 0.716, white)
      k.box(0, eaves + 0.018, 0.239, 12.65, 0.08, 0.166, grey)
      const pitch = Math.atan2(ridge - eaves, 3.95)
      k.box(0, 6.193, -3.18, 3.47, 0.099, 1.39, 'glass:#647681', pitch)
      for (let i = -2; i <= 2; i++) k.box(i * 0.851, 6.24, -3.18, 0.066, 0.093, 1.419, grey, pitch)
    })
  }
  k.box(-1558.16, 6.658, -1075.5, 0.72, 1.022, 0.73, brick)
  k.box(-1558.16, 7.15, -1075.5, 0.854, 0.14, 0.836, 'stone:#ac947a')
  k.cyl(-1558.16, 7.428, -1075.5, 0.132, 0.148, 0.432, '#915646', 10)
  for (const [x, d] of [
    [-1563.32, 1.68],
    [-1552.44, 2.04],
  ]) {
    k.at(x, 0, -1072.5, Math.PI / 2, () =>
      pitched(k, {
        w: 3.5,
        d,
        eaves: 3.36,
        ridge: 4.89,
        hips: [2.16, 2.16],
        over: 0.17,
        wall: brick,
        finish: slate,
      })
    )
  }
  // Glazed lean-to on the north-west corner rises into the west hip.
  k.at(-1563.55, 0, -1077.46, 0, () => {
    const tilt = -Math.atan2(0.801, 2.99)
    k.box(0, 2.931, 0, 3.18, 0.124, 3.37, 'glass:#74828a', tilt)
    for (let i = -2; i <= 2; i++) k.box(i * 0.766, 2.986, 0, 0.064, 0.107, 3.378, white, tilt)
  })
}

export default {
  id: 'w137226451',
  name: 'Solar Physics Observatory',
  partOf: 'w23439371',
  view: [-1558, -1092, -1555.5, -1079.5, 2.96],
  eaves,
  roofRise: 4.23,
  mass(k, site) {
    walls(k, site, eaves, (face, base, i) => {
      const { w } = face
      const drum = i >= 7 && i <= 17
      const link = i === 6 || i === 18
      const hall = (i >= 1 && i <= 3) || (i >= 21 && i <= 23)
      const h = drum ? 3.652 : hall ? eaves : link ? 2.975 : i === 24 ? 2.51 : 3.36
      if (i === 25) {
        k.box(1.46, (h + base) / 2, -0.12, 7.011, h - base, 0.24, brick)
        k.box(-3.5, (2.52 + base) / 2, -0.12, 2.934, 2.52 - base, 0.24, brick)
        sheet(
          k,
          [
            [-4.95, 2.52, 0.009],
            [-2.04, 2.52, 0.009],
            [-2.04, 3.31, 0.009],
          ],
          'glass:#45545e'
        )
        for (let j = 1; j <= 6; j++)
          k.box(-4.95 + j * 0.479, 2.516 + j * 0.061, 0.039, 0.055, 0.128 * j, 0.081, white)
        instrumentWindow(k, -3.502, 1.102, 2.78, 1.356, 8, 3)
        const x = 1.51
        const y = threshold(k, site, face, x) + 0.07
        k.box(x, y + 1.085, 0.043, 1.515, 2.17, 0.122, '#27353b')
        for (const s of [-1, 1]) {
          k.box(x + 0.36 * s, y + 1.083, 0.108, 0.695, 2.104, 0.051, blue)
          for (const h of [0.58, 1.56]) k.box(x + 0.36 * s, y + h, 0.139, 0.51, 0.819, 0.043, 'enamel:#1b5379')
        }
        k.box(x, y + 1.007, 0.163, 0.058, 0.173, 0.1, 'metal:#38382f')
        k.box(x, y - 0.064, 0.066, 1.642, 0.138, 0.27, 'stone:#978d7c')
        return
      }
      k.box(0, (h + base) / 2, -0.122, w + 0.021, h - base, 0.244, brick)
      if (i === 2 || i === 22) gable(k, w, i === 2)
      if (i === 22) {
        fieldDoor(k, 0, threshold(k, site, face, 0) + 0.19, blue, 2, 3)
        rainpipe(k, -2.84, base, 4.027)
      }
      if (i === 24) {
        fieldDoor(k, -0.841, threshold(k, site, face, -0.841) + 0.043, blue, 3, 3)
        instrumentWindow(k, 0.541, 1.074, 1.693, 1.414, 6, 3)
        rainpipe(k, 1.362, base, 2.383)
      }
      if (i === 1 || i === 3) instrumentWindow(k, 0, 1.05, 1.166, 2.68, 3, 6)
      if (i === 4 || i === 20 || i === 0) {
        instrumentWindow(k, 0, 1.27, i === 0 ? 1.56 : 1.99, 1.713, i === 0 ? 4 : 6, 4)
        rainpipe(k, w / 2 - 0.168, base, 3.103)
      }
      if (link) {
        k.box(0, 2.901, 0.031, w + 0.21, 0.157, 0.275, white)
        instrumentWindow(k, 0, 1.752, 1.445, 0.883, 4, 2)
        rainpipe(k, -w / 2 + 0.127, base, 2.83)
      }
      if (drum && i % 2 === 0) {
        instrumentWindow(k, 0, 2.974, 0.415, 0.563, 2, 2)
        k.box(0, 2.857, 0.049, 0.532, 0.145, 0.204, 'brick:#926744')
      }
      if (i === 9 || i === 15) rainpipe(k, w * 0.19, base, 3.583)
      if (i === 8) {
        k.box(0, 1.59, 0.066, 0.482, 0.24, 0.212, 'metal:#494744')
        k.box(0, 1.752, 0.095, 0.543, 0.079, 0.286, grey, 0.31)
      }
    })
    deck(k, site.points, 2.437)
    hallRoof(k, site)
    k.box(-1549.83, 2.962, -1072.4, 2.775, 0.139, 6.24, 'metal:#757978')
    k.box(-1550.728, 3.139, -1072.524, 0.614, 0.44, 6.949, brick)
    k.at(-1545.7, 4.391, -1072.87, 0, () => {
      k.cyl(0, -0.663, 0, 4.28, 4.28, 0.318, 'stone:#d4c7ae', 32)
      telescopeRoof(k, 4.327, 3.876, 0.51)
    })
    return true
  },
} satisfies BuildingDetail
