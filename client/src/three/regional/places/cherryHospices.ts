import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { charity, eddie } from '../cherryShopRooms'
import { coat, panel, sheet } from '../homeFinish'
import { capOver, onFacet, paintWall } from '../homeFronts'
import { homePlans, type HomePlan } from '../homePlan'
import { gablet } from '../homeRoof'
import type { Place } from '../placePainters'
import { paintHome, type HomeWallPainter } from '../suburbanHome'
import { paintYard } from '../yardParts'
import { garden } from './plans/cherryHospices'

// 52–58 Cherry Hinton Road. John Sutton's reverse view of 15 May 2022
// shows the paired bays. The front and the two shop names are visible
// again from the other side of the junction on 15 January 2025.
// https://www.geograph.org.uk/photo/7173038
// https://www.geograph.org.uk/photo/7958711
const white = '#eeece1',
  ink = '#252936'
const red = coat('brick:#9b5640')
const stock = coat('gault:#cabc97')

function sash(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  panes: number,
  small = false,
  curtains = false
) {
  k.box(x, y + h / 2, 0.031, w, h, 0.07, white)
  const left = x - w / 2 + 0.058,
    pitch = (w - 0.116) / panes
  for (let i = 0; i < panes; i++) {
    const u = left + i * pitch
    sheet(
      k,
      u + 0.021,
      u + pitch - 0.021,
      y + 0.047,
      y + h - 0.054,
      0.069,
      curtains ? 'glass:#a7aaa4' : i % 2 ? 'glass:#626b6f' : 'glass:#536066'
    )
    if (small) {
      for (const fraction of [1 / 3, 2 / 3])
        k.box(u + pitch * fraction, y + h / 2, 0.086, 0.022, h - 0.092, 0.028, white)
      for (const f of [0.25, 0.75]) k.box(u + pitch / 2, y + h * f, 0.086, pitch, 0.024, 0.029, white)
    }
  }
  if (panes === 2) k.box(x, y + h / 2, 0.093, small ? 0.105 : 0.064, h, 0.036, white)
  k.box(x, y + h * (small ? 0.5 : 0.615), 0.104, w, 0.057, 0.044, white)
  k.box(x, y - 0.038, 0.056, w + 0.148, 0.086, 0.182, 'stone:#cec5b6')
}

// The two high Tudor panels share a band but have separate gables
// over the paired sashes. The chimney stays on their dividing wall.
function hospiceFront(k: Kit, plan: HomePlan, w: number) {
  k.box(w / 2, 5.388, 0.079, w, 1.174, 0.16, 'render:#eee9d8')
  for (const y of [4.88, 5.448, 5.941]) k.box(w / 2, y, 0.187, w + 0.06, 0.111, 0.118, ink)
  for (let i = 0; i <= 22; i++) {
    const u = 0.115 + (i * (w - 0.23)) / 22
    k.box(u, 5.388, 0.177, 0.09, 1.151, 0.1, ink)
  }
  for (const x of [w * 0.255, w * 0.745]) {
    sash(k, x, 3.284, 2.257, 1.537, 2, true, x < w / 2)
    gablet(k, plan, {
      u0: x - 1.697,
      u1: x + 1.697,
      front: -0.272,
      eaves: 5.978,
      apex: 8.115,
      wall: 'render:#f3eddf',
      from: 5.435,
    })
    k.at(x, 0, 0.274, 0, () => {
      sash(k, 0, 5.702, 1.365, 1.268, 2, true, x < w / 2)
      for (const side of [-1, 1]) {
        k.box(side * 0.793, 6.231, 0.038, 0.112, 1.481, 0.107, ink)
        k.box(side * 1.533, 5.71, 0.04, 0.129, 0.661, 0.108, ink)
      }
      k.box(0, 5.465, 0.045, 3.421, 0.106, 0.109, ink)
      k.box(0, 7.488, 0.04, 0.1, 0.877, 0.103, ink)
    })
  }
  for (const x of [0.385, w / 2, w - 0.37]) k.cyl(x, 4.111, 0.132, 0.044, 0.044, 1.956, ink, 7)
  charity(k, w)
}

// Steep front gable over a three-sided bay. The shop and its attached
// house share a roof. Only the house has a bay at pavement level.
function bay(k: Kit, plan: HomePlan, x: number, shop: boolean, base = 0) {
  const profile: Vec2[] = [
    [x - 1.421, 0],
    [x - 1.013, 0.716],
    [x + 1.013, 0.716],
    [x + 1.421, 0],
  ]
  const bottom = shop ? 3.261 : base
  for (const [i, b] of profile.slice(1).entries()) {
    onFacet(k, profile[i], b, (w) => {
      panel(k, 0, w, bottom, 5.608, 0, stock)
      sash(k, w / 2, 3.435, w - (i === 1 ? 0.47 : 0.218), 1.847, i === 1 ? 2 : 1)
      if (!shop) sash(k, w / 2, 0.751, w - (i === 1 ? 0.47 : 0.218), 1.866, i === 1 ? 2 : 1)
    })
  }
  capOver(k, profile, bottom, 0.065, 0.107, ink)
  capOver(k, profile, 5.51, 0.074, 0.154, ink)
  gablet(k, plan, {
    u0: x - 1.697,
    u1: x + 1.697,
    front: -0.378,
    eaves: 5.9,
    apex: 8.834,
    wall: 'gault:#cabe92',
    from: 5.581,
  })
  k.at(x, 0, 0.382, 0, () => sash(k, 0, 6.081, 0.992, 1.214, 1))
}

const front: HomeWallPainter = (k, plan, edge, wall) => {
  // The 2025 view shows a black service loop on the pale lane wall.
  if (plan.id === 'w172917596' && edge.face === 'right' && edge.p[1] < 0.1) {
    const line = '#352f2b'
    k.cyl(0.136, 2.864, 0.088, 0.055, 0.055, 5.728, line, 7)
    k.box(wall.w / 2, 4.83, 0.03, wall.w, 0.037, 0.047, line)
    k.box(0.644, 4.974, 0.061, 0.156, 0.314, 0.114, line)
    k.box(0.617, 4.516, 0.052, 0.038, 0.647, 0.063, line)
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4,
        b = a + Math.PI / 4
      k.rod(
        0.617 + Math.cos(a) * 0.175,
        3.937 + Math.sin(a) * 0.278,
        0.069,
        0.617 + Math.cos(b) * 0.175,
        3.937 + Math.sin(b) * 0.278,
        0.069,
        0.017,
        line,
        5
      )
    }
  }
  if (edge.face !== 'front') return false
  const { w } = wall
  if (plan.id === 'w172917615') {
    bay(k, plan, w * 0.593, false, wall.base)
    return false
  }
  const hospice = plan.id === 'w172917596'
  const pier = hospice ? 0.548 : 0.193
  const brick = hospice ? red : stock
  paintWall(k, {
    ...wall,
    paint: () => brick,
    holes: [
      { kind: 'passage', x: w / 2, w: w - 2 * pier, low: 0, top: hospice ? 2.518 : 2.776, deep: 0, lights: 0 },
    ],
  })
  if (hospice) hospiceFront(k, plan, w)
  else {
    bay(k, plan, w * 0.439, true)
    sash(k, w - 0.545, 3.56, 0.751, 1.528, 1)
    eddie(k, w)
  }
  return true
}

function house(k: Kit, { id }: { id: string }) {
  paintHome(k, homePlans.get(id)![0], false, front)
}
export default {
  homes: { w172917596: house, w172917610: house, w172917615: house },
  paint: (k) => paintYard(k, garden),
} satisfies Place
