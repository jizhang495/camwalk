import type { Kit } from '../kit'
import { bistro, cup } from './shopProps'

// Low glazed infill between the sandstone gables and the three hips.
// https://www.geograph.org.uk/photo/5184006
// Only the white door, glazed strip and metal roof are confirmed.
// Tentative seating and lamps take cues from the nearby gallery.
// https://www.iguanas.co.uk/restaurants/cambridge
export function boardwalkRoom(k: Kit, glazed: number, w: number) {
  const iron = 'metal:#394245',
    wood = '#906744'
  k.box(w / 2, 0.061, -1.588, w, 0.081, 2.97, '#856443')
  k.box(w / 2, 1.743, -3.014, w, 3.29, 0.082, '#d3c5aa')
  for (const x of [0.058, w - 0.057]) k.box(x, 1.371, -1.538, 0.091, 2.694, 2.991, '#b59974')
  for (let i = 0; i <= 3; i++) {
    k.box((glazed * i) / 3, 2.73, -1.547, 0.102, 0.161, 3.075, iron, 0.322)
  }
  const shades = ['#b08328', '#c25632', '#ae4951']
  for (let i = 0; i < 3; i++) {
    const x = ((i + 0.5) * glazed) / 3
    k.at(x, 0.102, -1.052, 0, () => bistro(k, wood, i === 1 ? '#39748c' : '#b05f3d'))
    k.cyl(x, 2.382, -0.941, 0.013, 0.013, 0.483, iron, 5)
    cup(k, x, 2.069, -0.941, 0.094, 0.236, 0.168, shades[i], 9)
    cup(k, x, 1.982, -0.941, 0.213, 0.204, 0.023, 'light:#ffedac', 9)
  }
  k.box(glazed / 2, 0.309, -2.563, glazed - 0.316, 0.452, 0.659, wood)
  k.box(glazed / 2, 0.576, -2.569, glazed - 0.256, 0.106, 0.679, '#999349')
  k.box(glazed / 2, 0.873, -2.816, glazed - 0.218, 0.697, 0.214, '#a9a544', -0.124)
}
