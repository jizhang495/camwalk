import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { panel, rakes, saddle } from './pembrokeCourts'
import { extensionBrick, limestone, powder, screen } from './pembrokeLibrary'

// Freeland Rees Roberts. The upper bay is set behind a deep brick apron.
// https://www.cambridge2000.com/cambridge2000/html/2002/P3115233.html
// https://frrarchitects.co.uk/projects/pembroke-library/
function clerestory(k: Kit, court: boolean) {
  k.box(0, 5.894, 0.041, 8.348, 0.211, 0.184, limestone)
  const pitch = Math.atan2(0.902, 0.896)
  k.box(0, 6.375, -0.397, 8.193, 0.115, 1.355, powder, pitch)
  k.box(0, 6.412, -0.351, 5.486, 0.066, 1.309, 'glass:#507693', pitch)
  k.at(0, 0, -0.883, 0, () => {
    screen(k, 0, 7.902, 5.519, 2.271, 6, !court)
    k.box(0, 9.057, 0.311, 8.645, 0.194, 0.786, powder)
    for (const s of [-1, 1]) k.box(3.781 * s, 7.93, 0.069, 0.403, 2.294, 0.188, limestone)
    for (let j = -2; j <= 2; j++) k.box(0.914 * j, 6.451, 0.566, 0.054, 0.045, 1.353, powder, pitch)
  })
  for (const s of [-1, 1]) k.box(s * 3.781, 6.377, -0.359, 0.409, 0.135, 1.356, limestone, pitch)
}

function crossWindow(k: Kit, y: number, h: number, w: number, through = false) {
  k.box(0, y, 0.049, w + 0.322, h + 0.287, 0.122, limestone)
  panel(k, 0, y, 0.126, w, h, '#2b363a')
  panel(k, 0, y, 0.136, w - 0.113, h - 0.128, 'glass:#42535c')
  k.box(0, y, 0.145, 0.155, h, 0.12, limestone)
  k.box(0, y - h * 0.218, 0.143, w, 0.162, 0.11, limestone)
  if (through) k.box(0, y + h * 0.25, 0.142, w, 0.162, 0.108, limestone)
}

export default {
  id: 'w136601357',
  name: 'Library Court glazed extension, Pembroke College',
  view: [147.919, 244.39, 152.587, 253.503, 5.3],
  wall: extensionBrick,
  roof: powder,
  eaves: 3.207,
  roofRise: 0,
  facade(k, { x, z, w, h }) {
    if (x > 160) {
      // Lower eastern return, in the walled garden.
      k.box(0, h - 0.027, 0.015, w, 0.126, 0.216, limestone)
      if (x > 165) {
        k.box(-1.128, 1.169, 0.031, 1.431, 2.352, 0.104, powder)
        for (const s of [-1, 1]) panel(k, -1.128 + 0.328 * s, 1.62, 0.102, 0.538, 0.929, 'glass:#394448')
      }
      if (z < 255) screen(k, 0, 2.044, 4.803, 0.958, 5)
    }
    return true
  },
  extra(k) {
    k.at(152.56, 0, 253.45, Math.atan2(-0.456, -0.89), () => {
      // The library door and connecting stair are on the older outline,
      // w15387749. Keep the adjoining west face free of openings.
      k.box(-0.072, 4.534, -6.65, 8.134, 2.738, 13.303, extensionBrick)
      k.box(-0.072, 7.467, -6.65, 8.147, 3.168, 11.494, powder)
      crossWindow(k, 3.094, 3.621, 2.123)
      clerestory(k, true)
      k.at(-0.076, 0, -13.303, Math.PI, () => clerestory(k, false))
      k.at(-4.153, 0, -6.65, -Math.PI / 2, () => {
        k.box(0, 6.111, -0.108, 11.333, 5.879, 0.225, extensionBrick)
        k.tri([-5.765, 9.023, 0], [5.765, 9.023, 0], [0, 11.083, 0], extensionBrick)
        rakes(k, 0, 9.035, 11.57, 2.065, 0.291, 0.025, 0.142, limestone)
        crossWindow(k, 5.742, 5.163, 2.107, true)
      })
      saddle(k, -0.042, -6.65, 9.032, 8.283, 5.808, 2.063, powder)
      for (let j = -4; j <= 4; j++) saddle(k, 0.862 * j, -6.65, 9.094, 0.048, 5.861, 2.072, 'metal:#73818b')
      k.box(-0.047, 11.214, -6.65, 8.356, 0.114, 0.172, 'metal:#839199')
    })
  },
} satisfies BuildingDetail
