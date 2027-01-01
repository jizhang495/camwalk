import type { Kit } from '../../kit'
import { along } from '../placeParts'
import type { Place } from '../placePainters'
import { column, masonry, paintYard, stand } from '../yardParts'
import { flat, lamp, one, porch, posts, screens, yard, yellow } from './plans/rawlynCloseGardens'

// At 14 a course of decorative concrete screen blocks stands above
// the brick wall and terminates in square piers beside the driveway.
function screenBlocks(k: Kit) {
  const stone = 'stone:#d4c8b1'
  stand(k, lamp.at, lamp.yaw, () => column(k, lamp.height, 'metal:#918f81'))
  stand(k, porch(6.04, 0.019), porch.yaw, () => k.sign(0, 1.49, 0, 0.221, 0.139, '14', '#ded6c2', '#302b27'))
  for (const line of screens)
    along(k, line, 1.84, (w) => {
      const n = Math.max(1, Math.round(w / 0.395)),
        step = w / n
      for (const y of [0.696, 1.041]) k.box(0, y, 0, w, 0.052, 0.177, stone)
      for (let i = 0; i < n; i++) {
        const x = (i + 0.5) * step - w / 2
        k.box(x - step / 2, 0.866, 0, 0.031, 0.306, 0.141, stone)
        for (const s of [-1, 1])
          k.box(x, 0.866, 0, Math.hypot(step, 0.305), 0.034, 0.143, stone, 0, 0, s * Math.atan2(0.305, step))
      }
    })
  for (const at of posts)
    stand(k, at, porch.yaw, () => {
      k.box(0, 0.544, 0, 0.278, 1.13, 0.278, masonry('brick:#b1805a'))
      k.box(0, 1.13, 0, 0.332, 0.069, 0.332, stone)
    })
}
function details(k: Kit) {
  // The end garage door and a pair of six-light leaves at 4.
  stand(k, one(-2.12, -8.28), one.yaw, () => {
    k.box(0, 1.036, 0, 2.31, 2.091, 0.044, '#714937')
    k.box(0, 1.016, 0.027, 2.18, 2.021, 0.026, '#e0ddda')
    for (let j = 1; j < 8; j++) k.box(0, j * 0.25, 0.044, 2.16, 0.014, 0.009, '#b9b9b7')
  })
  stand(k, yellow(-1.345, -0.06), yellow.yaw, () => {
    k.box(0, 1.026, 0, 2.33, 2.11, 0.067, 'matte:#292928')
    for (let j = 0; j < 6; j++)
      for (let i = 0; i < 2; i++)
        k.box((j - 2.5) * 0.37, 1.575 + i * 0.264, 0.038, 0.328, 0.223, 0.023, 'glass:#566773')
    for (let j = 0; j < 18; j++)
      k.box((j - 8.5) * 0.126, 0.71, 0.037, 0.113, 1.369, 0.013, j % 2 ? '#232422' : '#202321')
    k.box(0, 1.038, 0.056, 0.041, 2.075, 0.035, '#161a19')
  })
  stand(k, yellow(0, 0), yellow.yaw, () => {
    k.box(0.481, 0.557, 0.119, 0.372, 0.543, 0.216, 'matte:#d4c8a9')
    k.sign(1.124, 1.798, 0.036, 0.125, 0.111, '4', '#dedfd3', '#273344', 0)
    for (const [u, v, r] of [
      [3.55, 0.61, 0.182],
      [3.91, 0.898, 0.166],
      [4.229, 1.131, 0.17],
      [4.688, 0.646, 0.242],
      [4.762, 1.084, 0.19],
      [5.215, 0.71, 0.159],
    ]) {
      const clay = 'matte:#a75e47'
      k.cyl(u, r, v, r, r * 0.67, r * 1.722, clay, 9)
      k.cyl(u, r * 1.7, v, r * 1.094, r * 1.083, r * 0.35, clay, 9)
      k.cyl(u, r * 1.886, v, r * 0.92, r * 0.92, 0.014, '#645448', 9)
    }
  })
  // Common lintel over the garage and porch at number 5.
  stand(k, flat(0, 0), flat.yaw, () => {
    k.box(-1.19, 2.528, 1.014, 2.91, 0.151, 1.439, '#d2cab1')
    k.box(-1.19, 2.61, 1.735, 2.92, 0.041, 0.099, '#86816d')
    k.sign(-1.256, 2.275, 0.352, 0.091, 0.124, '5', '#d5cbb5', '#272729', 0, { border: false })
    k.rod(0.704, 4.121, 0.009, 0.704, 4.142, 0.241, 0.028, 'metal:#635e5a', 6)
    k.rod(0.681, 4.188, 0.263, 0.738, 4.222, 0.308, 0.211, 'metal:#777c83', 14)
    for (let i = 0; i < 16; i++)
      k.box(-2.29 + i * 0.152, 1.037, 0.364, 0.147, 2.038, 0.029, i % 3 ? '#864331' : '#7a3e2b')
  })
}
export default {
  *paint(k) {
    yield* paintYard(k, yard)
    screenBlocks(k)
    yield
    details(k)
  },
} satisfies Place
