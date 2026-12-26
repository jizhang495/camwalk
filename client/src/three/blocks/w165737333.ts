import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { stone, iron, leaded } from './garretWindows'
import {
  downpipe,
  ashlar,
  reveal,
  slate,
  cornice,
  courses,
  courtBay,
  dormer,
  stairDoor,
  shield,
  climber,
} from './trinityHall'

function stack(k: Kit, x: number) {
  const red = 'brick:#a57a65'
  k.box(x, 10.949, -2.424, 0.881, 4.494, 1.217, red)
  for (const s of [-1, 1]) {
    const u = x + s * 0.245
    k.box(u, 11.598, -2.333, 0.408, 3.166, 1.249, 'brick:#bc8465')
    k.box(u, 13.155, -2.424, 0.481, 0.358, 1.481, red)
    for (const z of [-2.098, -2.746]) k.box(u, 13.52, z, 0.223, 0.406, 0.224, '#d7b486')
  }
  k.box(x, 12.838, -2.431, 1.029, 0.153, 1.492, 'brick:#77574a')
}

// North Court retains the broken stone and brick face behind the Georgian
// front. Keep the differences in the sill levels and the pointed light.
function northCourt(k: Kit, w: number, h: number) {
  k.box(0, h / 2 - 0.084, 0.002, w, h + 0.134, 0.083, 'brick:#c0a084')
  k.box(0, h - 0.132, 0.086, w, 0.249, 0.277, iron)
  k.box(0, 0.47, 0.049, w, 0.958, 0.124, 'rubble:#a79277')
  const arched = -8.394
  k.box(arched, 5.648, 0.089, 2.06, 2.337, 0.079, stone)
  k.box(arched, 5.651, 0.143, 1.789, 2.158, 0.052, 'leaded:#757574')
  k.tri(
    [arched - 0.902, 6.713, 0.173],
    [arched + 0.902, 6.713, 0.173],
    [arched, 7.717, 0.173],
    'leaded:#757574'
  )
  for (const s of [-1, 1]) {
    const x = arched + s * 0.458
    k.box(x, 7.217, 0.145, 1.482, 0.16, 0.169, stone, 0, 0, -s * 0.826)
  }
  k.box(arched, 6.121, 0.177, 0.115, 3.018, 0.103, stone)
  k.box(arched, 4.49, 0.144, 2.247, 0.13, 0.2, stone)
  for (const x of [-17.578, -14.551, -11.724, -5.221, -1.514, 1.405, 5.697, 9.08, 13.206, 16.512]) {
    leaded(k, x, x < 0 ? 5.962 : 5.686, 1.281, 1.862, 2)
    if (x !== -5.221 && x !== 9.08) leaded(k, x, x < 0 ? 2.14 : 2.318, 1.242, 1.431, 2)
  }
  leaded(k, arched, 2.242, 1.653, 1.431, 3)
  for (const x of [-15.702, -12.911, -6.548, -3.056, 2.461, 5.756, 10.922, 15.731]) dormer(k, x, h, 1.719)
  for (const x of [-10.106, 3.542, 14.983]) downpipe(k, x, h)
  for (const x of [-7.038, 4.047, 10.86]) climber(k, x, 1.436, 2.836)
}

export default {
  id: 'w165737333',
  name: 'Trinity Hall · North range of Front Court',
  view: [-113.73, -183.685, -113.785, -207.125, 4.564],
  wall: ashlar,
  roof: slate,
  facade(k, { w, h, z }) {
    if (w < 30) return true
    if (z < -210) {
      northCourt(k, w, h)
      return true
    }
    const west = -8.835,
      centre = 0.805,
      east = 11.815
    cornice(k, w, h)
    courses(k, -w / 2, west - 0.977)
    courses(k, west + 0.977, east - 0.977)
    courses(k, east + 0.977, w / 2)
    // Four groups of three. Both staircases interrupt both rows of sashes.
    for (const x of [
      -17.478, -14.698, -11.819, -6.294, -4.057, -1.85, 3.546, 6.149, 8.901, 13.927, 16.018, 18.039,
    ]) {
      courtBay(k, x)
      dormer(k, x, h)
    }
    for (const x of [west, east]) {
      stairDoor(k, x)
      for (let i = 0; i < 5; i++)
        k.box(
          x,
          6.769 - 0.325 * i,
          0.113,
          0.271 - i * 0.031,
          0.266,
          0.158,
          i % 2 ? reveal : stone,
          0,
          0,
          Math.PI / 4
        )
    }
    for (const x of [-5.186, 7.517, 18.872]) downpipe(k, x, 7.507)
    shield(k, centre, 6.029, 0.708, 0.094)
    for (const s of [-1, 1]) {
      const u = centre + s * 0.748
      k.rod(u, 1.805, 0.142, u, 3.092, 0.141, 0.087, reveal)
      k.rod(u, 3.092, 0.144, centre, 2.799, 0.141, 0.096, reveal)
      k.box(u, 3.101, 0.129, 0.245, 0.257, 0.194, stone, 0, 0, Math.PI / 4)
    }
    for (const x of [-16.166, -13.161, -7.556, -2.961, 4.869, 10.508, 14.923]) {
      const growth = 0.5 + 0.5 * Math.sin(9.18 * x)
      climber(k, x, 1.021 + growth * 0.319, 2.888 + 0.93 * growth, growth > 0.5 ? '#3e5b2c' : '#496732')
    }
    climber(k, centre, 1.915, 1.982, '#554b2d')
    for (const x of [-15.424, -7.724, 0.352, 7.295, 15.358]) stack(k, x)
    return true
  },
} satisfies BuildingDetail
