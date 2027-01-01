import type { Kit } from '../../kit'
import { stand } from '../parkerFurniture'
import { pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { panel } from '../westCambridgeLabs'
import { at, benches, lamp, left, posts, right, sign, tree, yaw } from './plans/civilApproach'

// AccessAble approach, August 2024. Continue the paving from the
// cross-site route towards the stone seats and bollards.
// https://www.accessable.co.uk/university-of-cambridge/west-cambridge-site/access-guides/civil-engineering-building
const stone = 'castConcrete:#c9c2b1',
  silver = 'metal:#b2b5ae',
  dark = 'enamel:#35393c'

function wayfinding(k: Kit) {
  k.box(-0.079, 0.299, 0, 1.871, 0.792, 0.163, stone)
  k.box(0.079, 0.534, 0.132, 1.901, 0.659, 0.124, dark)
  const ink = '#eceee9'
  const style = { font: 'Arial,sans-serif', height: 0.85, border: false }
  k.sign(-0.233, 0.714, 0.201, 1.037, 0.094, 'Civil Engineering Building', 'transparent', ink, 0, {
    ...style,
    weight: 600,
  })
  k.sign(-0.418, 0.609, 0.201, 0.667, 0.057, 'Department of Engineering', 'transparent', ink, 0, style)
  k.sign(0.739, 0.298, 0.201, 0.443, 0.052, 'UNIVERSITY OF', 'transparent', ink, 0, style)
  k.sign(0.739, 0.245, 0.201, 0.443, 0.059, 'CAMBRIDGE', 'transparent', ink, 0, style)
  k.box(0.465, 0.271, 0.197, 0.081, 0.082, 0.021, '#ae6542')
}

function reader(k: Kit) {
  k.cyl(0, 0.347, 0, 0.068, 0.068, 0.978, silver, 12)
  k.box(0, 0.824, 0, 0.138, 0.076, 0.165, silver, 0.651)
  k.box(0, 0.86, 0.021, 0.079, 0.034, 0.111, '#272d37', 0.651)
}
function guard(k: Kit) {
  k.at(-0.037, 0, -0.557, -Math.PI / 2, () => {
    panel(k, 0, 0.448, 0, 0.984, 0.723, 'plateGlass:#afbbb9')
    for (const y of [0.115, 0.774]) k.box(0, y, 0, 1.018, 0.043, 0.038, silver)
    for (const s of [-1, 1]) {
      k.box(0.498 * s, 0.452, 0, 0.027, 0.646, 0.038, silver)
      k.box(0.349 * s, 0.039, 0, 0.029, 0.176, 0.037, silver)
    }
  })
}

export default {
  *paint(k) {
    const flags = 'flags:#cec4b4'
    pave(
      k,
      [
        at(-10.036, -0.198),
        [-1591.2, -751.1],
        [-1605, -754.7],
        at(-3.841, 13.727),
        at(-3.867, 2.93),
        at(-10.036, 2.932),
      ],
      -0.022,
      flags
    )
    pave(k, [[-1593.3, -742.9], [-1597, -743.87], at(25.321, 2.487), at(25.321, -0.201)], -0.022, flags)
    yield
    stand(k, sign, yaw, () => wayfinding(k))
    stand(k, left, yaw, () => {
      reader(k)
      guard(k)
    })
    stand(k, right, yaw, () => reader(k))
    for (const p of posts)
      stand(k, p, yaw, () => {
        k.box(0, 1.268, 0, 0.292, 2.784, 0.291, dark)
        k.box(0, 1.265, 0.145, 0.187, 2.735, 0.027, 'metal:#51575a')
      })
    for (const p of benches)
      stand(k, p, yaw, () => {
        k.box(0, 0.402, 0, 1.952, 0.161, 0.537, stone)
        for (const s of [-1, 1]) k.box(s * 0.898, 0.106, 0, 0.156, 0.481, 0.532, stone)
      })
    yield
    stand(k, lamp, yaw, () => {
      k.cyl(0, 2.316, 0, 0.043, 0.064, 4.816, dark, 10)
      k.cyl(0, 0.386, 0, 0.072, 0.082, 0.997, 'metal:#505457', 10)
      for (const s of [-1, 1]) k.rod(0, 4.689, 0, s * 0.132, 5.137, s * 0.083, 0.021, dark, 7)
      k.cyl(0, 5.155, 0, 0.178, 0.139, 0.056, dark, 12)
      k.cyl(0, 5.114, 0, 0.131, 0.123, 0.036, '#d8d5c5', 12)
      k.box(0, 1.791, -0.114, 0.224, 0.52, 0.031, '#b0b4ac')
      for (const y of [1.574, 2.011]) k.box(0, y, -0.057, 0.248, 0.032, 0.034, dark)
    })
    stand(k, tree, yaw, () => k.box(0, -0.073, 0, 1.876, 0.218, 2.714, 'looseGravel:#615847'))
    for (let i = 0; i < 8; i++)
      shrub(
        k,
        ...at(2.974 + (i % 2) * 0.839, 9.125 + Math.floor(i / 2) * 0.614),
        0.797 + (i % 3) * 0.112,
        i % 2 ? '#6b7345' : '#7c854c'
      )
  },
} satisfies Place
