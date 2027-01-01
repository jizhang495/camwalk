import type { Kit } from '../../kit'
import { stand } from '../parkerFurniture'
import { cycleStand, lampColumn, pave, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { lightBicycle } from '../stEdmundsCycles'
import { noWaiting, stripe } from '../yardParts'
import { offset, plot } from '../yardPlan'
import { bed, cycle, gate, lamp, posts, racks, returnPost, screen, south, yaw } from './plans/aruBradmore'

const iron = 'metal:#27272b'
const steel = 'metal:#a3a7a7'

// Lapped horizontal boards, open at the toe on a concrete plinth.
// The camera standards rise above the screen but stand inside its rim.
function enclosure(k: Kit) {
  k.box(0, 0.914, 0, 1.463, 2.006, 4.534, '#352e28')
  k.box(0, 0.026, 0, 1.606, 0.176, 4.646, '#8b8376')
  k.box(0, 1.914, 0, 1.633, 0.066, 4.732, '#80766a')
  for (const side of [-1, 1]) {
    for (let j = 0; j < 19; j++) {
      const y = 0.173 + 0.093 * j
      const colour = ['#63544a', '#53483e', '#625347', '#605248'][j % 4]
      k.box(side * 0.76, y, 0, 0.084, 0.064, 4.583, colour, 0, 0, side * 0.251)
      k.box(0, y, side * 2.293, 1.614, 0.064, 0.084, colour, -side * 0.251)
    }
    for (let i = -1; i <= 1; i++) k.box(side * 0.72, 1.002, 1.981 * i, 0.057, 1.834, 0.056, '#413929')
  }
  k.cyl(0, 2.939, 0.417, 0.041, 0.066, 2.09, iron, 8)
  for (const y of [2.287, 3.276, 3.911]) k.cyl(0, y, 0.417, 0.085, 0.085, 0.052, iron, 8)
  k.rod(0, 3.917, -0.226, 0, 3.917, 0.971, 0.028, iron, 6)
  k.cyl(0, 3.756, 0.939, 0.029, 0.029, 0.333, iron, 6)
  k.cyl(0, 3.584, 0.939, 0.083, 0.12, 0.114, '#d6dad6', 8)
  k.cyl(0, 3.466, 0.939, 0.109, 0.044, 0.132, iron, 8)
}

export default {
  *paint(k) {
    // The parking bay opposite the bike stands stops short of Palmers
    // Walk. Follow w3987034 without replacing its road or pavements.
    const line = [south(0, 11.764), south(41, 11.75)]
    noWaiting(k, line, [0.1, 40.8], -2.95)
    noWaiting(k, line, [30.29, 40.8], 2.95)
    const paint = { wide: 0.076, dash: 0.59, gap: 0.57, finish: 'marking:#d6d0b9' }
    stripe(k, line, [0.22, 30.1], 0.838, paint)
    for (const x of [0.22, 30.1]) {
      stripe(k, [offset(line, x, 0.838), offset(line, x, 2.85)], [0, 2.012], 0, paint)
    }
    yield

    // Finish at the mapped walk. The cycle stands, camera screen and
    // parking posts all lie within the forecourt.
    pave(
      k,
      [
        south(0, 3.458),
        south(22, 3.458),
        south(22, 1.084),
        south(25.279, 1.084),
        south(25.279, 0.071),
        south(40.635, 0.389),
        south(40.635, 8.857),
        south(0, 8.857),
      ],
      -0.021,
      'flags:#aea496'
    )
    for (const p of [south(1.08, 6.21), south(13.84, 6.61), south(23.3, 6.66)])
      pave(k, plot(p, yaw, 0.964, 0.964), -0.009, '#604738')
    pave(k, bed, -0.009, '#564334')
    shrub(k, ...south(37.058, 5.488), 1.38, '#596c46')
    shrub(k, ...south(38.303, 5.53), 1.476, '#445639')
    lampColumn(k, ...lamp, yaw, 5.89, 'metal:#545556')
    for (const p of racks) stand(k, p, yaw, () => cycleStand(k, 0, 0, 'metal:#676b69'))
    stand(k, cycle, yaw + Math.PI / 2, () => lightBicycle(k, 21))
    yield
    stand(k, screen, yaw, () => enclosure(k))
    stand(k, gate, yaw, () => {
      for (let i = -12; i <= 12; i++) {
        const d = i % 12 === 0 ? 0.071 : 0.034
        k.box(i * 0.126, 0.921, 0, d, 1.984, d, iron)
      }
      for (const y of [0.121, 1.519, 1.762]) k.box(0, y, 0.012, 3.091, 0.046, 0.051, iron)
    })
    stand(k, returnPost, yaw, () => {
      for (let i = -4; i <= 4; i++) k.box(0, 0.921, 0.119 * i, 0.041, 1.984, 0.041, iron)
      for (const y of [0.121, 1.519, 1.762]) k.box(0.017, y, 0, 0.051, 0.046, 1.002, iron)
    })
    for (const p of posts)
      stand(k, p, yaw, () => {
        k.cyl(0, 0.252, 0, 0.038, 0.045, 0.72, steel, 8)
        k.cyl(0, 0.591, 0, 0.047, 0.047, 0.028, iron, 8)
        k.cyl(0, 0.617, 0, 0.022, 0.047, 0.021, steel, 8)
      })
    yield
  },
} satisfies Place
