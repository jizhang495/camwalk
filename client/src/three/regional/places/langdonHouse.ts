import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { onGround } from '../brickWalls'
import type { Place } from '../placePainters'
import { gravelUV, pave } from '../placeParts'
import { paintYard, stand } from '../yardParts'
import { beds, bench, grounds, kerb, pot, sign, yaw, yews } from './plans/langdonHouse'

function seat(k: Kit) {
  const wood = 'enamel:#285340'
  for (const s of [-1, 1]) {
    for (const z of [-0.219, 0.219]) k.box(s * 0.802, 0.295, z, 0.082, 0.644, 0.081, wood)
    k.box(s * 0.802, 0.635, 0, 0.111, 0.069, 0.573, wood)
    k.box(s * 0.802, 0.682, -0.234, 0.087, 0.538, 0.073, wood, -0.173)
  }
  for (let i = 0; i < 5; i++) k.box(0, 0.435, (i - 2) * 0.093, 1.872, 0.063, 0.081, wood)
  k.box(0, 0.884, -0.277, 1.738, 0.108, 0.058, wood, -0.173)
  for (let i = -6; i <= 6; i++) k.box(i * 0.114, 0.641, -0.238, 0.064, 0.421, 0.048, wood, -0.173)
}

function nameBoard(k: Kit) {
  const purple = '#8847a6'
  const pale = '#fbf8ee'
  k.box(0, 0.954, 0, 0.805, 1.982, 0.119, pale)
  k.box(0, 1.049, 0.057, 0.742, 1.686, 0.022, purple)
  const label = (text: string, y: number, w: number, h: number) =>
    k.sign(0, y, 0.071, w, h, text, purple, pale, 0, { font: 'Arial,sans-serif', border: false })
  label('Langdon', 1.596, 0.626, 0.18)
  label('House', 1.415, 0.528, 0.18)
  label('Care Home', 1.244, 0.446, 0.093)
  label('Athena', 0.412, 0.396, 0.13)
}

export default {
  *paint(k) {
    yield* paintYard(k, grounds)
    for (const ring of beds) pave(k, ring, -0.018, 'aggregate:#c9b593', gravelUV)
    onGround(k, bench, yaw, () => seat(k))
    stand(k, kerb, yaw, () => {
      const stone = 'castConcrete:#b7aa93'
      k.box(0.064, 0.031, 5.094, 0.128, 0.114, 10.188, stone)
      k.box(-1.547, 0.031, -0.063, 3.094, 0.114, 0.126, stone)
    })
    onGround(k, pot, yaw, () => {
      k.cyl(0, 0.205, 0, 0.259, 0.178, 0.441, '#b05d3c')
      k.cyl(0, 0.43, 0, 0.269, 0.272, 0.071, '#c67951')
      k.cyl(0, 0.461, 0, 0.229, 0.228, 0.012, '#554734')
      k.rod(0, 0.453, 0, 0.045, 1.019, 0, 0.013, '#4a3e37', 5)
      leafyShrub(k, [0.044, 0.812, 0], 0.506, 0.396, foliage('#6f5342'), { seed: 21, size: 0.073, cards: 12 })
    })
    for (const [i, at] of yews.entries())
      onGround(k, at, yaw, () => {
        const leaves = foliage('#3b5226')
        k.cyl(0, 0.246, 0, 0.104, 0.126, 0.602, 'weatheredOak:#483723', 7)
        leafyShrub(k, [0, 0.195, 0], 1.128, 2.272, leaves, { seed: 14 + i, size: 0.134, cards: 73 })
        leafyShrub(k, [0, 1.216, 0], 1.537, 1.755, leaves, { seed: 19 + i, size: 0.135, cards: 65 })
      })
    onGround(k, sign, yaw, () => nameBoard(k))
  },
} satisfies Place
