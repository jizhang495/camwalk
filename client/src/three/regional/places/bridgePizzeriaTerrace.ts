import type { Kit } from '../../kit'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { tables, screens, boards } from './plans/bridgePizzeriaTerrace'

const steel = 'metal:#afa99e',
  iron = '#3c3936',
  cream = '#eee3cd'
const type = { height: 0.91, border: false, weight: 700, pixelsPerMetre: 480 }

function terraceTable(k: Kit) {
  k.box(0, 0.025, 0, 0.548, 0.049, 0.063, iron)
  k.box(0, 0.025, 0, 0.063, 0.049, 0.548, iron)
  k.cyl(0, 0.392, 0, 0.038, 0.044, 0.69, iron, 7)
  k.box(0, 0.733, 0, 0.651, 0.043, 0.69, cream)
  k.cyl(0, 0.836, -0.148, 0.051, 0.043, 0.161, steel, 7)
  for (const s of [-1, 1]) {
    k.box(s * 0.018, 0.932, -0.149, 0.014, 0.135, 0.02, steel, 0, 0, -s * 0.156)
    k.box(s * 0.037, 0.901, -0.084, 0.065, 0.174, 0.012, '#f6f1e7', 0, 0, -s * 0.236)
    const x = s * 0.532
    for (const t of [-1, 1]) {
      k.box(x - s * 0.176, 0.218, t * 0.168, 0.021, 0.433, 0.021, iron, 0, 0, -s * 0.132)
      k.box(x + s * 0.168, 0.413, t * 0.168, 0.02, 0.814, 0.02, iron)
    }
    k.box(x, 0.448, 0, 0.397, 0.043, 0.411, '#827568')
    k.box(x + s * 0.188, 0.816, 0, 0.044, 0.039, 0.443, '#907e70')
    k.box(x + s * 0.192, 0.592, 0, 0.04, 0.032, 0.436, '#826f5e')
    for (let i = -4; i <= 4; i++)
      k.box(x + s * 0.187, 0.702, i * 0.049, 0.018, 0.223, 0.02, '#9e8d7e', -0.043 * i)
  }
}

function screen(k: Kit) {
  for (const x of [-0.705, 0.705]) {
    k.cyl(x, 0.022, 0, 0.098, 0.137, 0.042, steel, 10)
    k.cyl(x, 0.487, 0, 0.017, 0.02, 0.912, steel, 7)
    k.cyl(x, 0.926, 0, 0.033, 0.027, 0.042, steel, 8)
  }
  for (const y of [0.136, 0.844]) k.box(0, y, 0, 1.404, 0.019, 0.02, steel)
  k.box(0, 0.491, 0, 1.294, 0.726, 0.024, '#201e1e')
  for (const [i, t] of ['PIZZA', 'EXPRESS'].entries())
    k.sign(0, 0.559 - 0.136 * i, 0.018, i ? 0.783 : 0.556, 0.131, t, 'transparent', '#f6cc71', 0, {
      ...type,
      font: 'Georgia, serif',
    })
}

function pavementBoard(k: Kit, tailor: boolean) {
  const c = tailor ? '#393537' : '#1a2730'
  for (const s of [-1, 1]) k.box(0, 0.444, s * 0.107, 0.551, 0.915, 0.029, c, -0.236 * s)
  k.box(0, 0.889, 0, 0.558, 0.028, 0.083, c)
  if (tailor) {
    k.box(0, 0.487, 0.128, 0.478, 0.738, 0.031, '#f0e8d7', -0.236)
    const t = ['ALTERATIONS', 'LOOK IN', 'HI-SPEED', 'TRY US']
    for (const [i, label] of t.entries())
      k.sign(
        0,
        0.755 - i * 0.122,
        0.109 + i * 0.03,
        0.433,
        0.075,
        label,
        'transparent',
        i === 0 || i === 3 ? '#8f2e33' : '#253158',
        0,
        type
      )
  } else {
    for (const [i, t] of ['PROPER', 'BURGERS'].entries())
      k.sign(0, 0.801 - 0.087 * i, 0.068 + i * 0.022, 0.452, 0.082, t, 'transparent', cream, 0, type)
    for (const [i, fill] of ['#c58839', '#753a23', '#d5a344', '#6a462a', '#8b8a34', '#d59149'].entries())
      k.box(
        0,
        0.284 + 0.055 * i,
        0.192 - 0.013 * i,
        0.374 - Math.abs(i - 2.5) * 0.03,
        0.057,
        0.016,
        fill,
        -0.236
      )
    k.sign(0, 0.167, 0.217, 0.253, 0.062, 'BYRON', 'transparent', cream, 0, type)
  }
}

export default {
  paint(k) {
    for (const { at, yaw } of tables) stand(k, at, yaw, () => terraceTable(k))
    for (const { at, yaw } of screens) stand(k, at, yaw, () => screen(k))
    for (const [i, { at, yaw }] of boards.entries()) stand(k, at, yaw, () => pavementBoard(k, i === 0))
  },
} satisfies Place
