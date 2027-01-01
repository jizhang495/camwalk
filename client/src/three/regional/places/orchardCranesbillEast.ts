import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { panel as strip } from '../../wallPanel'
import { coat, panel } from '../homeFinish'
import { casement, frame } from '../orchardAsterParts'
import { pairedHouse } from '../orchardCranesbillBays'
import { canopy } from '../orchardCranesbillParts'
import { light, pipe, stock } from '../orchardFacades'
import { at, mix } from '../orchardSweetpeaBends'
import { chalk, slate } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { lampColumn, sheet, walls } from '../placeParts'
import { paintYard } from '../yardParts'
import { corner, elbow, g, garden, homes, lamp, rear, side, tower } from './plans/orchardCranesbillEast'

const boards = coat('plank:#493935')
const white = 'enamel:#eae5d6'
const low = 5.561

// A timber tower marks the end of the straight. Three narrow upper
// lights turn over a low glazed bay, with a separate ridge behind.
function timber(k: Kit, site: Feature) {
  const top = 8.106,
    peak = at(corner(3.068, -4.262), 10.102)
  for (let i = 0; i < 4; i++) {
    const a = at(tower[i], top),
      b = at(tower[(i + 1) % 4], top)
    sheet(k, [a, b, peak], slate)
    k.rod(...a, ...peak, 0.079, frame, 6)
  }
  walls(
    k,
    site,
    top,
    ({ w }, base, i) => {
      const y0 = i === 2 ? low : base
      panel(k, -w / 2, w / 2, y0, top, 0, boards)
      for (let j = 1; j < 51; j++)
        if (j * 0.16 > y0) strip(k, 0, j * 0.16, 0.028, w, 0.014, j % 4 ? '#372e2b' : '#73584a')
      k.box(0, top - 0.047, 0.112, w + 0.181, 0.136, 0.277, frame)
      if (i === 0) {
        for (const x of [-1.288, 0.916])
          for (const y of [4.131, 6.864]) casement(k, x, y, 1.137, 1.258, 2, 'none')
        casement(k, 0.916, 1.573, 1.131, 1.127, 2, 'none')
        canopy(k, -1.288, 'enamel:#3e5a7e')
        k.box(-2.093, 0.762, 0.064, 0.407, 0.55, 0.153, white)
        pipe(k, -w / 2 + 0.096, top)
      } else if (i === 1) {
        for (const x of [-1.202, 0, 1.202])
          for (const y of [4.115, 6.841]) casement(k, x, y, 0.551, 1.07, 1, 'none')
      }
    },
    tower
  )
  walls(
    k,
    site,
    2.377,
    ({ w }, base, i) => {
      if (i === 3) return
      panel(k, -w / 2, w / 2, base, 2.372, 0, stock)
      casement(k, 0, 1.412, w - 0.085, 1.697, i === 1 ? 3 : 1, 'none')
      k.box(0, 2.361, 0.083, w + 0.24, 0.155, 0.229, white)
      k.box(0, 2.469, 0.117, w + 0.316, 0.076, 0.284, white)
    },
    side
  )
  sheet(
    k,
    side.map((p) => at(p, 2.505)),
    slate
  )
  const [a, b, c, d] = rear.map((p) => at(p, low))
  const l = at(mix(rear[0], rear[1]), 7.263),
    r = at(mix(rear[2], rear[3]), 7.263)
  sheet(k, [a, l, r, d], slate)
  sheet(k, [l, b, c, r], slate)
  sheet(k, [c, d, r], stock.tint)
  walls(
    k,
    site,
    low,
    ({ w }, base, i) => {
      if (i === 0) return
      panel(k, -w / 2, w / 2, base, low, 0, stock)
      if (i === 2) {
        casement(k, 0, 4.166, 1.337, 1.262)
        casement(k, 0, 1.19, 2.52, 2.082, 3)
      }
    },
    rear
  )
}
function render(k: Kit, site: Feature) {
  const v = elbow.map((q) => at(q, low))
  const l = at(g(1.417, -0.501), 7.582),
    r = at(g(6.354, -0.501), 7.582)
  const peak = at(mix(elbow[5], elbow[6]), 7.376)
  sheet(k, [v[0], v[1], r, l], slate)
  sheet(k, [v[1], v[2], r], chalk.tint)
  sheet(k, [v[2], v[3], l, r], slate)
  sheet(k, [v[3], v[4], peak, l], slate)
  sheet(k, [v[4], v[5], peak], slate)
  sheet(k, [v[5], v[6], peak], chalk.tint)
  sheet(k, [v[6], v[7], l, peak], slate)
  sheet(k, [v[7], v[0], l], slate)
  for (const [a, b] of [
    [v[1], r],
    [v[2], r],
    [l, r],
    [l, peak],
    [v[0], l],
  ])
    k.rod(...a, ...b, 0.083, frame, 6)
  walls(
    k,
    site,
    low,
    ({ w }, base, i) => {
      panel(k, -w / 2, w / 2, base, low, 0, chalk)
      k.box(0, low - 0.042, 0.117, w + 0.035, 0.104, 0.231, frame)
      if (i === 0) {
        canopy(k, -1.924, 'enamel:#152b43')
        light(k, -1.927, 4.377, 0.831, 1.139, 1)
        light(k, -0.552, 1.781, 0.545, 1.117, 1)
        light(k, 1.405, 1.779, 1.031, 1.122, 1)
        light(k, 1.405, 4.574, 1.017, 1.034, 1)
        k.box(0.207, 0.941, 0.064, 0.373, 0.621, 0.129, white)
        for (const s of [-1, 1]) pipe(k, s * (w / 2 - 0.157), low)
      } else if (i === 2 || i === 4) {
        light(k, 0, 1.183, 1.667, 2.062)
        light(k, 0, 4.156, 1.153, 1.044)
      } else if (i === 5 || i === 7) {
        for (const y of [1.554, 4.208]) light(k, 0, y, 0.435, 0.984, 1)
      }
    },
    elbow
  )
}
function drive(k: Kit, site: Feature) {
  const id = site.id
  pairedHouse(k, site, homes[id], {
    colour: id === 'w868696711' ? 'enamel:#8a2e2c' : 'enamel:#354745',
    array: 'front',
    end: id === 'w641607152' ? 'left' : id === 'w868696710' ? 'right' : undefined,
  })
}
export default {
  homes: {
    w552133318: render,
    w689324136: timber,
    w552133313: (k, site) =>
      pairedHouse(k, site, homes[site.id], {
        colour: 'enamel:#8f3033',
        shutter: 'dark',
        end: 'both',
        wood: true,
      }),
    w868696710: drive,
    w868696711: drive,
    w641607152: drive,
  },
  *paint(k) {
    yield* paintYard(k, garden)
    lampColumn(k, ...lamp, Math.atan2(-7.5, -2.2), 5.429, 'metal:#828381')
  },
} satisfies Place
