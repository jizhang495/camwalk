import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { clump } from '../../plants'
import { coat, panel } from '../homeFinish'
import { bar, casement, paintDoor, paintWall, type Hole } from '../homeFronts'
import { balustrade } from '../homeModern'
import { homePlans } from '../homePlan'
import type { Place } from '../placePainters'
import { sheet, type P3 } from '../placeParts'
import { paintHome, type HomeWallPainter } from '../suburbanHome'
import frontages from './plans/gildenhoweFronts'

// Savills, No. 1, photograph Front. Zinc panels fold diagonally between
// deep two-leaf openings. The loggias and garages repeat on the same
// side all the way along the western run.
// https://www.onthemarket.com/details/17778159/
const iron = '#363438'
const folded = 'metal:#887047'

function light(x: number, w: number, low: number, top: number, deep: number, lights = 1): Hole {
  return { kind: 'window', x, w, low, top, deep, lights }
}

function glazed(k: Kit, hole: Hole, colour: string, rail = 0) {
  const { x, w, low, top, deep, lights } = hole
  casement(k, x, low, w, top - low, -deep, lights, 'plain', iron, 0, undefined, colour)
  k.box(x, low - 0.012, 0.009 - deep / 2, w + 0.04, 0.036, deep + 0.057, iron)
  if (rail) balustrade(k, x - w / 2, x + w / 2, low, -0.044, iron, rail)
}

// Each diagonal fold runs from one Juliet to the next. At a party wall
// continue the same fold across the joint with the neighbouring house.
function crown(k: Kit, left: number, right: number, w: number) {
  const l = Math.max(0, left),
    r = Math.min(w, right)
  const y = (x: number) => 6.51 + (3.22 * (right - x)) / (right - left)
  const at = (x: number, h: number, offset = 0): P3 => [x, h, 0.116 - 0.031 * Math.abs(h - y(x)) + offset]
  sheet(k, [at(l, 6.51), at(r, 6.51), at(r, y(r)), at(l, y(l))], 'zinc:#c2ae89')
  sheet(k, [at(l, y(l)), at(r, y(r)), at(r, 9.73), at(l, 9.73)], 'zinc:#b8a176')
  sheet(
    k,
    [at(l, y(l), 0.004), at(r, y(r), 0.004), at(r, y(r) + 0.025, 0.004), at(l, y(l) + 0.025, 0.004)],
    folded
  )
  for (let i = 1; i < 8; i++) {
    const x = right + ((left - right) * i) / 8,
      h = y(x),
      end = Math.min(x, r)
    if (end > l)
      sheet(k, [at(l, h, 0.004), at(end, h, 0.004), at(end, h + 0.014, 0.004), at(l, h + 0.014, 0.004)], folded)
    if (i % 2 === 0 && x >= l && x < r)
      sheet(
        k,
        [at(x, h, 0.004), at(x + 0.014, h, 0.004), at(x + 0.014, 9.73, 0.004), at(x, 9.73, 0.004)],
        folded
      )
  }
}

// Full-height metal wraps to either side of the garage. The dark
// lining continues into a shallow shelter over the door and utility.
function portal(k: Kit, bay: Hole, door: Hole) {
  const { x, w, low, top, deep } = bay
  const l = x - w / 2,
    r = x + w / 2
  const near = door.x - 0.55
  const far = door.x + 0.55
  const lightX = r - 0.96
  const trim = coat('zinc:#373538')
  panel(k, l, near, low, top, -deep, trim)
  panel(k, far, lightX - 0.41, low, top, -deep, trim)
  panel(k, lightX + 0.41, r, low, top, -deep, trim)
  const head = low + 2.42
  panel(k, near, far, head, top, -deep, trim)
  panel(k, lightX - 0.41, lightX + 0.41, low, low + 1.05, -deep, trim)
  panel(k, lightX - 0.41, lightX + 0.41, head, top, -deep, trim)
  casement(k, door.x, low, far - near, 2.42, -deep, 1, 'plain', iron, 0, 0.085, 'glass:#789181')
  bar(k, door.x, low + 2.04, 0.035 - deep, 1, 0.075, 0.086, iron)
  k.box(door.x + 0.38, low + 1.16, 0.09 - deep, 0.029, 0.69, 0.049, 'metal:#acaa97')
  casement(
    k,
    lightX,
    low + 1.05,
    0.82,
    head - low - 1.05,
    -deep,
    1,
    'plain',
    iron,
    0,
    undefined,
    'glass:#525960'
  )
  for (const at of [l, r]) k.box(at, (low + top) / 2, 0.066, 0.1, top - low, 0.165, iron)
  k.box(x, top, 0.066, w + 0.1, 0.072, 0.165, iron)
  for (const x of [near - 0.11, far + 0.19, far + 0.61, lightX - 0.58, r - 0.26])
    k.box(x, (low + top) / 2, 0.006 - deep, 0.016, top - low, 0.02, '#201f21')
}

function pot(k: Kit, x: number, y: number, scale: number) {
  const h = 0.38 * scale
  k.cyl(x, y + h / 2, -0.37, 0.196 * scale, 0.155 * scale, h, '#915b42', 9)
  clump(k, [x, y + h - 0.07, -0.37], 0.43 * scale, 0.65 * scale, '#58823c', { seed: x, cards: 10 })
}

const bennett: HomeWallPainter = (k, plan, edge, wall) => {
  // The end house is glazed on all three levels towards the path. Its
  // lower pane sits in a zinc panel behind the planting strip.
  if (edge.face === 'left' && plan.id === 'w1127507056') {
    const pane = wall.holes.find((o) => o.low < 2)
    if (pane) {
      const l = pane.x - pane.w / 2,
        r = pane.x + pane.w / 2
      const trim = coat('zinc:#635d52')
      panel(k, 0, l, wall.base, 3.23, 0.017, trim)
      panel(k, r, 4.76, wall.base, 3.23, 0.017, trim)
      panel(k, l, r, wall.base, pane.low, 0.017, trim)
      panel(k, l, r, pane.top, 3.23, 0.017, trim)
    }
    for (let i = 0; i < 15; i++) {
      clump(
        k,
        [0.41 + i * 0.749, -0.12, 0.48],
        0.79 + 0.15 * Math.sin(i),
        0.76,
        i % 3 ? '#677442' : '#847d46',
        { seed: plan.seed + i, cards: 7 }
      )
    }
  }
  if (edge.face !== 'front') return false
  const { w, paint, holes } = wall
  const entrance = holes.find((o) => o.kind === 'door' && o.style !== 'garage')
  const shutter = holes.find((o) => o.style === 'garage')
  if (!entrance || !shutter) return false
  const bay = light(w * 0.23, 3.51, shutter.low, 3.01, 0.145)
  const lobby = light((w + 3.85) / 2, w - 4.19, entrance.low, 2.99, 0.66)
  const balcony = light(w * 0.23, 3.4, 3.4, 6.04, 1.55, 3)
  const bath = light(w * 0.591, 0.81, 4.26, 6.08, 0.17)
  const tall = light(w * 0.868, 1.26, 3.39, 6.07, 0.18, 2)
  const upper = [0.269, 0.787].map((f) => light(w * f, 1.72, 6.58, 9.53, 0.2, 2))
  const zinc = coat('zinc:#ad946b')
  paintWall(k, {
    ...wall,
    holes: [bay, lobby, balcony, bath, tall, ...upper],
    paint: (y) => (y > 6.43 ? zinc : paint(y)),
    sills: undefined,
  })
  const head = bay.low + 2.42
  const garage = { ...shutter, x: bay.x, w: bay.w - 0.13, top: head, deep: bay.deep }
  paintDoor(k, plan, garage, paint)
  for (const s of [-1, 1])
    k.box(bay.x + s * (bay.w / 2 - 0.033), (head + bay.low) / 2, -0.051, 0.067, head - bay.low, 0.2, folded)
  k.box(bay.x, (head + bay.top) / 2, -0.051, bay.w, bay.top - head, 0.2, folded)
  k.box(bay.x, 2.93, 0.042, bay.w + 0.02, 0.21, 0.18, 'metal:#736448')
  portal(k, lobby, entrance)
  glazed(k, balcony, 'glass:#3e5152', 1.09)
  bar(k, balcony.x, balcony.top - 0.35, 0.054 - balcony.deep, balcony.w, 0.064, 0.066, iron)
  if (plan.id === 'w1127507056') {
    pot(k, balcony.x + 1.17, balcony.low, 1.18)
    pot(k, balcony.x + 0.49, balcony.low, 0.75)
  }
  glazed(k, bath, 'glass:#7f8d83', 0.24)
  glazed(k, tall, 'glass:#56645f', 1.09)
  bar(k, tall.x, tall.top - 0.3, 0.05 - tall.deep, tall.w, 0.057, 0.068, iron)
  for (const sash of upper) {
    glazed(k, sash, 'glass:#5a626b', 1.16)
    bar(k, sash.x, sash.top - 0.31, -0.165, sash.w, 0.075, 0.071, iron)
    for (const s of [-1, 1])
      k.box(
        sash.x + s * (sash.w / 2 + 0.025),
        (sash.low + sash.top) / 2,
        0.058,
        0.06,
        sash.top - sash.low,
        0.16,
        folded
      )
  }
  const [[l0, r0], [l1, r1]] = upper.map((o) => [o.x - o.w / 2 - 0.056, o.x + o.w / 2 + 0.056])
  crown(k, plan.id === 'w1127507056' ? 0 : r1 - w, l0, w)
  crown(k, r0, l1, w)
  crown(k, r1, plan.id === 'w1127507063' ? w : w + l0, w)
  k.box(w / 2, 9.746, 0.046, w, 0.066, 0.177, folded)
  k.box(w / 2, 6.458, 0.048, w, 0.15, 0.19, folded)
  // A narrow bed separates adjoining drives.
  if (plan.id !== 'w1127507063') {
    for (let i = 0; i < 5; i++)
      clump(
        k,
        [w + 0.04, -0.12, 0.44 + i * 0.41],
        0.77 + 0.24 * Math.sin(i * 1.73),
        0.78,
        i % 3 ? '#676f35' : '#8e8a51',
        { seed: plan.seed + i, cards: 7 }
      )
  }
  return true
}

// Savills, No. 17, photograph Front. The bronze room above the first
// garage projects over the side balcony beside the Milne Gardens walk.
// https://www.onthemarket.com/details/20988386/
function terrace(k: Kit, span: number) {
  const trim = 'metal:#766449'
  k.box(-span - 0.26, 5.16, -3.68, 0.56, 2.78, 7.36, 'zinc:#b09872')
  k.at(-span - 0.034, 0, -10.86, -Math.PI / 2, () => {
    panel(k, 0, 10.86, -0.12, 2.29, 0, coat('brick:#bfaa91'))
    panel(k, 7.35, 10.86, 2.29, 3.76, 0, coat('brick:#bfaa91'))
    panel(k, 0, 7.35, 2.29, 3.76, 0, coat('zinc:#292725'))
    balustrade(k, 0, 7.36, 2.31, 0.07, iron, 1.41)
    for (let i = 1; i <= 4; i++) k.box(7.18, 3.77 + i * 0.55, 0.51, 7.36, 0.016, 0.019, trim)
    for (const x of [4.72, 6.13, 7.54, 8.95, 10.36]) k.box(x, 5.16, 0.51, 0.013, 2.76, 0.019, trim)
    for (let i = 0; i < 11; i++)
      clump(k, [0.45 + i * 0.96, -0.1, 0.52], 0.52 + (i % 4) * 0.15, 0.82, i % 3 ? '#827645' : '#a27f3f', {
        seed: i,
        cards: 10,
      })
  })
}

const brookner: HomeWallPainter = (k, plan, edge, wall) => {
  if (edge.face !== 'front') return false
  const door = wall.holes.find((o) => o.kind === 'door')
  if (!door) return false
  const first = plan.id === 'w1127507050'
  const span = edge.p[0]
  const { x, low } = door
  const porch = light(x + 0.69, 2.76, low, 2.28, 0.72)
  const middle = light(x + 0.78, 1.92, 3.36, 5.01, 0.13, 3)
  const top = light(x + 0.86, 1.06, 6.56, 7.94, 0.17)
  paintWall(k, { ...wall, holes: [porch, middle, top] })
  glazed(k, middle, 'glass:#6c8073')
  glazed(k, top, 'glass:#899487')
  bar(k, middle.x, middle.top + 0.06, 0.07, 2.22, 0.11, 0.2, '#c6b396')
  const l = porch.x - porch.w / 2,
    r = porch.x + porch.w / 2
  const shade = coat('zinc:#4e4341')
  panel(k, l, r, low, porch.top, -porch.deep, shade)
  k.box(x, low + 1.04, -0.666, 0.96, 2.08, 0.055, '#392e2a')
  bar(k, x, low + 1.02, -0.63, 0.42, 0.055, 0.04, 'metal:#aa9e8a')
  casement(k, r - 0.52, low + 0.43, 0.83, 1.66, -0.66, 1, 'plain', iron, 0, undefined, 'glass:#8a9681')
  for (const u of [l + 0.018, r - 0.018])
    k.box(u, (porch.top + low) / 2, -0.33, 0.04, porch.top - low, 0.75, iron)
  k.box(porch.x, porch.top - 0.015, -0.25, porch.w, 0.04, 1.04, '#4f4343')
  k.box(l - 0.57, (porch.top + low) / 2, 0.023, 1.14, porch.top - low, 0.064, '#eadace')
  const number = first ? '17' : plan.id === 'w1127507051' ? '19' : undefined
  if (number)
    k.sign(l - 0.33, low + 1.09, 0.071, 0.4, 0.26, number, 'transparent', '#342f27', 0, {
      height: 0.79,
      weight: 620,
    })

  // The wing plan makes its own shutter and paired opening. Fit a dark
  // band between them and the horizontal laps of pale metal above.
  const w = span + (first ? 0.54 : 0)
  k.box(-w / 2, 5.71, 0.036, w, 1.68, 0.11, 'zinc:#b29b72')
  for (let i = 1; i < 3; i++) k.box(-w / 2, 4.87 + i * 0.56, 0.1, w, 0.018, 0.018, folded)
  for (let i = 0; i < 3; i++) k.box(-span / 2, 2.73 + i * 0.54, 0.04, span, 0.024, 0.08, iron)
  if (first) terrace(k, span)
  else
    for (let i = 0; i < 6; i++)
      clump(k, [-span + 0.03, -0.08, 0.38 + i * 0.41], 0.66 + 0.14 * Math.cos(i), 0.71, '#798447', {
        seed: i + plan.seed,
        cards: 7,
      })
  return true
}

function house(k: Kit, site: Feature) {
  for (const plan of homePlans.get(site.id)!) {
    paintHome(k, plan, false, plan.options.main ? brookner : bennett)
  }
}

export default {
  homes: Object.fromEntries(frontages.homes.map((id) => [id, house])),
} satisfies Place
