import type { Kit } from '../kit'
import { bar, type Hole } from './homeFronts'
import { sheet } from './placeParts'

// A shallow view through closed folding doors. The table and chairs
// stand in front of the fitted units. The rest of the house stays private.
export function gardenDoors(
  k: Kit,
  { x, low, top, w, deep, lights }: Hole,
  frame: string,
  cabinet = 'wood:#605340'
) {
  const l = x - w / 2,
    r = x + w / 2,
    h = top - low,
    y = (low + top) / 2
  sheet(
    k,
    [
      [l, low, -deep],
      [r, low, -deep],
      [r, top, -deep],
      [l, top, -deep],
    ],
    'plateGlass:#90a3a6'
  )
  for (const u of [l + 0.031, r - 0.031]) bar(k, u, y, -deep + 0.032, 0.062, h, 0.082, frame)
  for (const v of [low + 0.037, top - 0.037]) bar(k, x, v, -deep + 0.035, w, 0.074, 0.082, frame)

  for (let i = 1; i < lights; i++) bar(k, x + w * (i / lights - 0.5), y, -deep + 0.061, 0.078, h, 0.072, frame)
  k.at(0, low - 0.121, 0, 0, () => {
    k.box(x, 1.26, -2.69, w + 0.24, 2.54, 0.16, '#59544a')
    for (const u of [l - 0.059, r + 0.059]) k.box(u, 1.26, -1.374, 0.124, 2.54, 2.534, '#766f63')
    k.box(x, 0.067, -1.374, w, 0.11, 2.546, '#877866')
    k.box(x, 2.338, -1.374, w, 0.124, 2.546, '#8c8274')
    const unit = r - 1.24
    k.box(unit, 0.549, -2.298, 2.389, 0.869, 0.588, cabinet)
    k.box(unit, 1.012, -2.298, 2.455, 0.075, 0.657, 'stone:#97886f')
    const centre = unit - 2.24
    k.box(centre, 0.874, -1.287, 2.188, 0.084, 0.985, 'wood:#ab8351')
    for (const dx of [-0.854, 0.854])
      for (const z of [-0.89, -1.684]) k.box(centre + dx, 0.471, z, 0.071, 0.738, 0.071, frame)
    for (const dx of [-0.729, 0, 0.729]) {
      k.box(centre + dx, 0.302, -1.946, 0.347, 0.393, 0.324, 'wood:#524235')
      k.box(centre + dx, 0.517, -1.924, 0.462, 0.067, 0.478, '#817363')
      k.box(centre + dx, 0.854, -2.171, 0.465, 0.601, 0.057, '#988771')
    }
  })
}
