import type { Feature, Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { paintBlockPlan } from '../homeBlockPaint'
import { bayRing, blockPlans } from '../homeBlockPlan'
import { toWorld } from '../homePlan'
import { panel } from '../hughesHall'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { along } from '../wallFrame'
import { collegeWindow } from '../wolfsonBartonParts'
import { link } from '../wolfsonPassagePlan'
import { bench, white } from '../wychfieldParts'
import { house } from './plans/wolfsonBredon'
import { front, seat, seatYaw } from './plans/wolfsonLeeCourt'

// The lower bay has taller white frames and almost closed slatted blinds.
// Keep the projected outline and upper sashes of the street model.
function lowerBay(k: Kit, ring: Vec2[]) {
  const low = 0.715,
    top = 2.73,
    rail = 1.718
  for (let i = 0; i < 3; i++) {
    along(k, ring[i], ring[i + 1], (w) => {
      panel(k, 0, w, low, top, 0.042, '#8c9896')
      for (let j = 0; j < 36; j++) {
        const y = low + 0.064 + 0.052 * j
        panel(k, 0.046, w - 0.046, y, y + 0.043, 0.049, '#ced3cd')
      }
      for (const x of [0.041, w - 0.041]) k.box(x, (low + top) / 2, 0.054, 0.081, top - low, 0.11, white)
      if (i === 1) k.box(w / 2, (low + top) / 2, 0.063, 0.062, top - low, 0.087, white)
      for (const y of [low + 0.03, rail, top - 0.042]) k.box(w / 2, y, 0.062, w, 0.085, 0.122, white)
      k.box(w / 2, low - 0.048, 0.086, w + 0.046, 0.073, 0.188, white)
      k.box(w / 2, top + 0.021, 0.073, w + 0.032, 0.059, 0.163, white)
    })
  }
}

function gardenFront(k: Kit, site: Feature) {
  const plan = blockPlans.get(site.id)!
  paintBlockPlan(k, plan)
  if (plan.far) return
  const wall = plan.volumes[0].walls.find((w) => w.source.includes(1))!
  const display = plan.options.displayWindows![1]
  if (!Array.isArray(display)) return
  for (const o of wall.openings) {
    if (o.floor) continue
    if (o.letter === 'C') {
      lowerBay(
        k,
        bayRing(wall, o, plan.options).map((p) => toWorld(plan.frame, p))
      )
    } else {
      along(k, site.points[1], site.points[2], () =>
        collegeWindow(
          k,
          o,
          display,
          plan.options.wall!,
          o.x < 6 ? 'office' : o.x < 11 ? 'table' : 'study',
          o.x < 6
        )
      )
    }
  }
}

// Looking from East Court along the passage, the bronze stands on the far
// side of the crossing. The dark slatted bench faces the court on the left.
// https://www.cambridge-colleges.co.uk/wp-content/uploads/2020/12/IMG_3786-1024x683.jpg
export default {
  homes: { w137260087: gardenFront },
  *paint(k) {
    const a = house.at
    const { west, east, north, south } = link
    pave(
      k,
      [a(west - 0.08, north), a(east + 0.12, north), a(east + 0.12, south), a(west - 0.08, south)],
      -0.006,
      'flags:#b4aba0'
    )
    const at = front.at
    pave(k, [at(-7.53, 1.47), at(-5.58, 1.47), at(-5.58, 2.57), at(-7.53, 2.57)], -0.014, 'flags:#afa394')
    pave(k, [at(-5.57, -0.16), at(-1.84, -0.16), at(-1.84, 1.83), at(-5.57, 2.13)], -0.017, 'soil:#5c4734')
    pave(k, [at(0.04, 0.01), at(12.28, 0.01), at(12.28, 1.47), at(0.04, 1.47)], -0.016, 'soil:#584736')
    yield
    rigid(k, k.ground(...seat), () =>
      k.at(seat[0], 0, seat[1], seatYaw, () => {
        const iron = 'metal:#283938'
        bench(k, 1.54, iron)
        for (const s of [-1, 1])
          for (const d of [-1, 1]) k.rod(s * 0.72, 0.43, d * 0.2, s * 0.72, 0.62, -d * 0.2, 0.014, iron, 5)
      })
    )
    // Red and pink flowers in the bed beside the seat.
    // https://www.wolfson.cam.ac.uk/sites/default/files/2020-03/39128355172_6df580492a_k.jpg
    const [u, v] = at(-5.417, 1.78)
    rigid(k, k.ground(u, v), () => {
      for (let j = 0; j < 15; j++) {
        const r = 0.15 + 0.084 * Math.sin(4 * j)
        const x = u + r * Math.cos(j * 2.4),
          z = v + r * Math.sin(j * 2.4)
        const h = 0.46 + 0.21 * Math.cos(j * 1.78)
        k.rod(u, 0.08, v, x, h, z, 0.008, '#476832', 4)
        k.cyl(x, h, z, 0.039, 0.025, 0.052, j % 3 ? '#922e3a' : '#cc6874', 6)
      }
    })
    const [x, z] = at(0.3, 1.13)
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 0.92, z, 0.08, 0.122, 1.88, 'foliage:#405a36', 8)
      leafyShrub(k, [x, -0.04, z], 0.34, 2.08, foliage('#4f6936'), { cards: 54, size: 0.16, sides: 7 })
    })
    yield
    for (const [i, [u, d, size]] of [
      [-5.53, 1.61, 0.51],
      [-4.75, 1.61, 0.42],
      [-4.11, 1.41, 0.41],
      [-3.19, 1.275, 0.75],
      [-2.66, 1.24, 0.65],
      [1.24, 1.13, 0.52],
      [2.29, 0.94, 0.76],
      [3.13, 0.95, 0.86],
      [4.04, 0.96, 0.89],
      [5.14, 0.85, 1.11],
      [6.28, 0.81, 1.11],
      [7.2, 0.76, 1.21],
      [8.09, 0.86, 0.94],
      [9.2, 0.93, 0.87],
      [10.53, 0.88, 0.94],
      [11.2, 0.8, 1.05],
      [11.9, 0.65, 0.87],
    ].entries()) {
      shrub(k, ...at(u, d), size, ['#65804e', '#566a34', '#586b52', '#475a31'][i % 4])
      if (i % 5 === 4) yield
    }
  },
} satisfies Place
