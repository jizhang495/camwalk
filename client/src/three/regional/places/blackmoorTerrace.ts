import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { cup } from '../shopProps'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { tables, boards, bush, screen } from './plans/blackmoorTerrace'

const iron = 'enamel:#242425',
  oak = '#ae6e3c',
  cane = '#c59c5a',
  steel = 'metal:#a6adb2',
  paper = '#f0e4c8'
const type = { height: 0.85, weight: 600, border: false, pixelsPerMetre: 440 }

function terrace(k: Kit, cafe: boolean) {
  const frame = cafe ? steel : iron
  const seat = cafe ? cane : oak
  k.box(0, 0.723, 0, 0.691, 0.044, 0.678, cafe ? '#736d61' : oak)
  if (cafe) {
    k.cyl(0, 0.023, 0, 0.231, 0.26, 0.046, steel, 10)
    k.cyl(0, 0.358, 0, 0.037, 0.039, 0.681, steel, 8)
  } else {
    for (const z of [-0.226, 0.226]) {
      for (const s of [-1, 1]) k.box(0, 0.349, z, 0.023, 0.863, 0.023, iron, 0, 0, s * 0.635)
    }
    for (let i = -1; i <= 1; i++) k.box(0, 0.746, i * 0.171, 0.679, 0.004, 0.009, '#6d4937')
  }
  for (const s of [-1, 1]) {
    const x = s * 0.554
    for (const side of [-1, 1]) {
      if (cafe) {
        k.box(x - s * 0.173, 0.33, side * 0.177, 0.022, 0.65, 0.021, steel, 0, 0, -s * 0.07)
        k.box(x + s * 0.174, 0.414, side * 0.177, 0.021, 0.814, 0.021, steel, 0, 0, -s * 0.06)
        k.box(x, 0.654, side * 0.177, 0.364, 0.031, 0.022, steel)
      } else {
        k.box(x, 0.222, side * 0.166, 0.02, 0.586, 0.022, iron, 0, 0, -s * 0.683)
        k.box(x, 0.222, side * 0.166, 0.02, 0.586, 0.022, iron, 0, 0, s * 0.683)
        k.box(x + s * 0.178, 0.637, side * 0.166, 0.022, 0.41, 0.021, iron, 0, 0, -s * 0.116)
      }
    }
    k.box(x, 0.445, 0, 0.387, 0.044, 0.403, seat)
    if (cafe) k.box(x + s * 0.194, 0.661, 0, 0.024, 0.368, 0.353, cane, 0, 0, -s * 0.054)
    else
      for (const h of [0.693, 0.775, 0.857])
        k.box(x + s * (0.182 + 0.102 * (h - 0.668)), h, 0, 0.03, 0.069, 0.395, oak, 0, 0, -s * 0.107)
  }
  if (cafe) {
    cup(k, -0.095, 0.83, 0.136, 0.046, 0.031, 0.165, '#e7943e', 7)
    k.box(-0.097, 0.937, 0.136, 0.008, 0.096, 0.009, '#6a9c49', 0, 0, 0.195)
  } else {
    cup(k, -0.174, 0.824, 0.122, 0.041, 0.032, 0.156, '#b46a23', 7)
    cup(k, -0.174, 0.912, 0.122, 0.041, 0.041, 0.019, '#eee1bf', 7)
  }
}

function chalk(k: Kit) {
  const ink = '#232627'
  for (const s of [-1, 1]) {
    k.box(0, 0.496, s * 0.108, 0.491, 0.994, 0.025, ink, -s * 0.222)
    k.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => {
      k.box(0, 0.364, 0.154, 0.419, 0.548, 0.016, '#70864e', -0.222)
      k.sign(0, 0.807, 0.077, 0.407, 0.081, 'GREENE KING', 'transparent', paper, 0, type)
      k.sign(0, 0.556, 0.151, 0.349, 0.089, 'LUNCH', 'transparent', paper, 0, type)
      for (let i = -1; i <= 1; i++)
        k.box(i * 0.117, 0.339, 0.174, 0.077, 0.187, 0.009, i === 1 ? '#c0934e' : '#d6cc94', -0.222)
      k.box(0, 0.145, 0.216, 0.416, 0.058, 0.01, '#cec795', -0.222)
    })
  }
  k.box(0, 0.978, 0, 0.504, 0.033, 0.069, iron)
}

export default {
  paint(k) {
    for (const [i, { at, yaw }] of tables.entries()) stand(k, at, yaw, () => terrace(k, i === 0))
    for (const { at, yaw } of boards) stand(k, at, yaw, () => chalk(k))
    stand(k, bush.at, bush.yaw, () => {
      k.box(0, 0.284, 0, 0.353, 0.583, 0.353, '#363635')
      leafyShrub(k, [0, 0.549, 0], 0.553, 0.429, foliage('#5d7f31'), { seed: 18, size: 0.151, cards: 54 })
    })
    stand(k, screen.at, screen.yaw, () => {
      k.box(0, 0.468, 0, 1.712, 0.738, 0.026, '#302c27')
      for (const s of [-1, 1]) {
        k.cyl(s * 0.861, 0.028, 0, 0.104, 0.124, 0.056, iron, 9)
        k.cyl(s * 0.861, 0.45, 0, 0.021, 0.021, 0.855, iron, 7)
      }
      k.sign(0, 0.558, 0.018, 1.084, 0.144, 'NICHOLSON’S', 'transparent', '#bd9b63', 0, {
        ...type,
        font: 'Georgia, serif',
      })
      k.sign(0, 0.373, 0.018, 0.421, 0.081, 'PUBS', 'transparent', '#bd9b63', 0, type)
    })
  },
} satisfies Place
