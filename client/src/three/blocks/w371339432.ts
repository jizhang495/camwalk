import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { paintBlockPlan } from '../regional/homeBlockPaint'
import { beside, blockPlans, type Opening } from '../regional/homeBlockPlan'
import { toWorld } from '../regional/homePlan'
import { sheet } from '../regional/placeParts'
import { along, strip } from '../regional/wallFrame'
import { yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { panel, windowGlass } from '../wallPanel'
import type { BuildingDetail } from './types'

// The hall of Robinson College for meetings and teaching, by R H Partnership, 2015. Its
// row in regional/streets/w3997909.ts draws the walls and the two flat roofs. This file
// adds the window box over the forecourt and the fins and canopies.
//
// Seen: brick in lime mortar, dark zinc above, oak doors, a stair drum in brick, and
// nine bays between brick piers towards the garden:
// https://rhpartnership.co.uk/projects/crausaz-wordsworth-building
// https://www.cambridge2000.com/cambridge2000/html/2015/P9064520m.html (September 2015)
// Measured: 7.9 m to the main roof and 10 m to the upper one, from the Environment
// Agency 1 m survey of 11 December 2019.
//
// Estimates: the west and south sides, the depth of the window box, and the rooms.
// N Chadwick, https://www.geograph.org.uk/photo/5377314 (14 January
// 2017). The lining is cool grey in the shadow of the folded return.
// Pale blue glass faces the open field. Keep the shared probe reflection.
const zinc = 'metal:#76818a',
  lining = 'metal:#9da6aa',
  fold = 'metal:#4a5255',
  steel = 'metal:#33383b'
const boxEnd = 9.2

/** A box over the forecourt with metal linings which close in on a wide window. */
function box(k: Kit) {
  const [l, r, low, top, out] = [0.05, boxEnd, 3.55, 7.98, 0.75]
  const x = (l + r) / 2
  k.box(x, top - 0.08, out / 2, r - l, 0.16, out, zinc)
  k.box(x, low + 0.08, out / 2, r - l, 0.16, out, zinc)
  for (const u of [l + 0.09, r - 0.09]) k.box(u, (low + top) / 2, out / 2, 0.18, top - low, out, zinc)
  const outer = [l + 0.18, r - 0.18, low + 0.16, top - 0.16],
    inner = [1.35, 8.1, 4.55, 7.15],
    z = 0.12
  const [a, b, c, d] = outer,
    [e, f, g, h] = inner
  const front = out - 0.02
  sheet(
    k,
    [
      [a, c, front],
      [b, c, front],
      [f, g, z],
      [e, g, z],
    ],
    'metal:#798687'
  )
  sheet(
    k,
    [
      [b, d, front],
      [a, d, front],
      [e, h, z],
      [f, h, z],
    ],
    lining
  )
  sheet(
    k,
    [
      [a, d, front],
      [a, c, front],
      [e, g, z],
      [e, h, z],
    ],
    lining
  )
  sheet(
    k,
    [
      [b, c, front],
      [b, d, front],
      [f, h, z],
      [f, g, z],
    ],
    lining
  )
  // The folds run diagonally between the two edges, with wider cut
  // sheets at the ends. The cheeks have three shorter horizontal joints.
  for (let i = -3; i <= 3; i++) {
    const inside = (e + f) / 2 + i,
      outside = inside - 0.48
    strip(k, [outside, c, front], [inside, g, z], 0.021, 0.018, fold)
    strip(k, [outside, d, front], [inside, h, z], 0.021, 0.018, fold)
  }
  for (const t of [0.25, 0.5, 0.75]) {
    const y = c + t * (d - c),
      v = g + t * (h - g)
    strip(k, [a, y, front], [e, v, z], 0.021, 0.018, fold)
    strip(k, [b, y, front], [f, v, z], 0.021, 0.018, fold)
  }
  const pane = (f - e) / 3
  const sky = ['glass:#9bbdd9', 'glass:#c2e4ff', 'glass:#cceeff']
  for (let i = 0; i < 3; i++) {
    const left = e + i * pane
    windowGlass(k, left + pane / 2, (g + h) / 2, z - 0.036, pane, h - g, 0, false, sky[i])
    k.box(left + 0.025, (g + h) / 2, z - 0.017, 0.036, h - g, 0.062, 'metal:#82919c')
  }
  for (const y of [g, h]) k.box((e + f) / 2, y, z, f - e, 0.036, 0.09, steel)
  for (let i = 0; i <= 3; i++) k.box(e + pane * i, (g + h) / 2, z, 0.05, h - g, 0.09, steel)
}

// The horizontal rails turn behind the projecting box. Follow the two
// mapped corners into the stair recess and keep the return in shade.
const rails = [3.34, 4, 4.66, 5.32, 5.98, 6.64, 7.3, 7.79]
const glassFace = 0.07
function stairBars(k: Kit, l: number, r: number, sill: number) {
  for (const y of rails) if (y > sill) k.box((l + r) / 2, y, 0.106, r - l, 0.085, 0.084, steel)
}

function stairReturn(k: Kit, l: number, r: number) {
  windowGlass(k, (l + r) / 2, 5.675, glassFace, r - l, 4.25, 0, false, 'glass:#556a7b')
  stairBars(k, l, r, 3.55)
  k.box((l + r) / 2, 3.59, 0.07, r - l, 0.08, 0.15, steel)
}

function entrance(k: Kit, w: number) {
  const x = w / 2,
    aluminium = 'metal:#c1c4c2',
    back = -0.46
  // Recess the inner screen and the dark left jamb behind a single clear
  // outer pane. Only the first reveal is visible in the January view.
  windowGlass(k, x, 5.06, back, w, 5.48, 0, false, 'glass:#d0f0ff')
  windowGlass(k, x, 1.16, back, w, 2.32, 0, false, 'glass:#768895')
  k.box(0.32, 5.57, back + 0.045, 0.64, 4.46, 0.11, 'metal:#516170')
  k.box(0.64, 5.57, back + 0.11, 0.065, 4.46, 0.14, aluminium)
  for (const u of [0.025, w - 0.025]) k.box(u, 3.9, -0.19, 0.05, 7.8, 0.55, steel)
  k.box(x, 7.8, -0.19, w, 0.06, 0.55, steel)
  k.box(x, -0.09, -0.19, w, 0.26, 0.55, steel)
  k.box(x, 2.32, -0.19, w, 0.12, 0.55, aluminium)
  panel(k, x, 3.9, glassFace, w, 7.8, 'plateGlass:#b7d3e1')
  stairBars(k, 0, w, 2.32)
  for (const u of [0.046, w - 0.046]) k.box(u, 3.9, 0.093, 0.092, 7.8, 0.09, steel)
  k.box(0.155, 3.9, 0.095, 0.032, 7.8, 0.07, steel)
  k.box(x, 2.32, 0.106, w, 0.16, 0.084, steel)
  k.box(x, 0.08, 0.106, w, 0.085, 0.084, steel)
  for (const s of [-1, 1]) {
    const u = x + s * (w / 4)
    k.box(x + s * 0.035, 1.18, 0.11, 0.055, 2.12, 0.09, steel)
    k.box(u, 0.99, 0.105, w / 2 - 0.1, 0.064, 0.08, aluminium)
    k.box(x + s * 0.09, 1.12, 0.19, 0.032, 0.47, 0.036, aluminium)
    for (const y of [0.93, 1.31]) k.box(x + s * 0.09, y, 0.13, 0.032, 0.032, 0.13, aluminium)
  }
}

// The separate doorway behind the brick screen has oak leaves and a dark
// fanlight. Retain the street plan's opening, landing and threshold.
function oakDoor(k: Kit, { x, w, top }: Opening, step: number) {
  const high = top - step - 0.34,
    mid = step + high / 2,
    leaf = (w - 0.13) / 2
  k.box(x, step - 0.09, 0.28, w + 0.3, 0.18, 0.6, '#b9b4a8')
  k.box(x, step - 0.055, -0.085, w, 0.11, 0.16, steel)
  k.box(x, (step + top) / 2, -0.11, w, top - step, 0.09, steel)
  k.box(x, top - 0.03, -0.05, w, 0.06, 0.12, steel)
  windowGlass(k, x, top - 0.185, -0.052, w - 0.12, 0.25, 0, true, 'glass:#445262')
  k.box(x, top - 0.31, -0.05, w, 0.06, 0.12, steel)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.03), (step + top) / 2, -0.06, 0.06, top - step, 0.12, steel)
    const u = x + s * (leaf / 2 + 0.005)
    panel(k, u, mid, -0.04, leaf, high, 'weatheredOak:#bd9354')
    k.box(x + s * 0.074, step + 1.03, -0.006, 0.027, 0.39, 0.08, 'metal:#c2bfb6')
  }
}

const model: BuildingDetail = {
  id: 'w371339432',
  name: 'Crausaz Wordsworth Building',
  view: [-972.9, -240, -969.4, -221.1, 3.8],
  eaves: 7.9,
  roofRise: 0,
  mass(k, site) {
    const { points } = site
    const plan = blockPlans.get(site.id)!
    const [main, ...rest] = plan.volumes
    const front = main.walls.find((wall) => wall.source.includes(7))!
    const door = front.openings.find((o) => o.letter === 'D')!
    const threshold = toWorld(plan.frame, beside(front, door.x, 0.4))
    const step = k.scope === 'district' ? walkHeight(...threshold) - plan.datum + 0.06 : 0.03
    // Cut only the stair screen and oak door out of a local copy. Keep the
    // survey heights, brick drum, garden bays and shared access plan intact.
    const walls = main.walls.map((wall) => {
      if (wall.source.includes(9)) return { ...wall, foot: 7.79, patches: [] }
      if (wall !== front) return wall
      const openings = wall.openings.map((o) => (o === door ? { ...o, letter: 'O' } : o))
      return { ...wall, openings }
    })
    paintBlockPlan(k, { ...plan, volumes: [{ ...main, walls }, ...rest] })
    along(k, points[9], points[10], (w) => entrance(k, w))
    along(k, points[8], points[9], (w) => stairReturn(k, -glassFace, w - glassFace))
    along(k, points[7], points[8], (w) => {
      oakDoor(k, door, step)
      box(k)
      stairReturn(k, boxEnd, w + glassFace)
      k.box(w + glassFace, 5.68, glassFace, 0.085, 4.26, 0.085, steel)
      // Lettering on the brick by the stair. Only the second line has a backing.
      const x = 8.36
      k.sign(x, 2.66, 0.03, 2.18, 0.34, 'Robinson College', 'transparent', '#f3f1ea', 0, {
        font: 'Arial,sans-serif',
        weight: 500,
        height: 0.87,
        raised: true,
        border: false,
      })
      k.box(x, 2.28, 0.027, 2.22, 0.24, 0.06, 'enamel:#33454d')
      k.sign(x, 2.28, 0.065, 2.18, 0.21, 'Crausaz Wordsworth Building', '#25363f', '#f3f1ea', 0, {
        font: 'Arial,sans-serif',
        weight: 600,
        height: 0.8,
        border: false,
      })
    })
    // The garden front, from its south end.
    const a: Vec2 = [-967.6, -189],
      b: Vec2 = [-961.5, -218.2],
      long = Math.hypot(b[0] - a[0], b[1] - a[1]),
      bay = long / 9
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      for (let i = 0; i < 9; i++) k.box((i + 0.5) * bay, 2.72, 0.3, bay - 0.62, 0.06, 0.6, steel)
      k.box(5.5 * bay, 7.2, 0.4, 5 * bay, 0.08, 0.8, steel)
      for (let i = 0; i <= 10; i++) k.box((3 + i / 2) * bay, 5.95, 0.16, 0.05, 2.5, 0.32, steel)
    })
    return true
  },
}
export default model
