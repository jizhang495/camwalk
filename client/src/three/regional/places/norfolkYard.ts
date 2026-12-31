import { counter, lining } from '../../blocks/displayJoinery'
import { clearPane, foodCase } from '../../blocks/norfolkJoinery'
import type { Kit } from '../../kit'
import { lights, sash, sill } from '../gwydirParts'
import { paintWall } from '../homeFronts'
import { homePlans } from '../homePlan'
import { terraceOpening } from '../homeTerrace'
import { panel } from '../millPanels'
import type { Place } from '../placePainters'
import { bead, bistro, cup, disc } from '../shopProps'
import { paintHome, type HomeWallPainter } from '../suburbanHome'

function meze(k: Kit) {
  cup(k, 0, 0.035, 0, 0.153, 0.102, 0.07, '#42726c', 8)
  cup(k, 0, 0.074, 0, 0.129, 0.123, 0.009, '#cfaa60', 8)
  for (let j = 0; j < 4; j++) {
    const a = (j * Math.PI) / 2
    bead(k, 0.08 * Math.sin(a), 0.084, 0.08 * Math.cos(a), 0.046, 0.024, 0.037, j % 2 ? '#4d663a' : '#b34b34')
  }
}

function prints(k: Kit) {
  for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * 0.86
    k.box(x, 0, 0.021, 0.686, 0.867, 0.042, '#70442d')
    panel(k, x, 0, 0.045, 0.63, 0.813, '#f8efdb')
    panel(k, x, 0, 0.048, 0.53, 0.639, i % 2 ? '#95b6ac' : '#d79669')
    disc(k, x + 0.115, 0.152, 0.051, 0.097, '#ffe0a8')
    for (let j = 0; j < 3; j++) {
      const h = 0.174 + ((i + j) % 3) * 0.078
      panel(k, x + (j - 1) * 0.157, h / 2 - 0.293, 0.054, 0.139, h, j === 1 ? '#334853' : '#a94930')
    }
  }
}

// The Box Cafe is in the yard, behind the street shops. The east bay is
// inferred. Pale tables, mirror and pictures after the workshop photo.
// https://boxcafe.co.uk/pages/about-us
// https://www.cambridgecreativewritingcompany.com/events-1/new-year-workshopping-at-the-box-january-june
function cafe(k: Kit, w: number) {
  const green = '#435d4c'
  const wood = '#614334'
  const top = '#e9d6ad'
  lining(k, w, 2.654, 7.387, '#d5b99a', '#a78972')
  k.at(0.044 - w / 2, 1.664, -3.181, Math.PI / 2, () => prints(k))
  k.at(w / 2 - 0.044, 1.497, -2.687, -Math.PI / 2, () => {
    k.box(0, 0, 0.031, 3.114, 1.341, 0.062, wood)
    k.box(0, 0, 0.076, 3.02, 1.244, 0.032, 'glass:#b8c5bc')
    for (const x of [-1.126, 1.126]) k.box(x, 0, 0.096, 0.076, 1.122, 0.011, '#d2dfd8', 0, 0, -0.182)
  })
  for (const [i, [x, z]] of [
    [-1.263, -1.577],
    [1.157, -1.485],
    [-1.272, -3.954],
  ].entries()) {
    k.at(x, 0, z, -0.135, () => {
      bistro(k, top, i % 2 ? '#aa5945' : green)
      k.at(-0.095, 0.75, 0.021, 0, () => meze(k))
      cup(k, 0.195, 0.817, -0.108, 0.05, 0.027, 0.134, '#97482b', 6)
      cup(k, 0.195, 0.89, -0.108, 0.05, 0.05, 0.012, '#e2c090', 6)
    })
  }
  k.at(-1.288, 0, -5.716, 0, () => foodCase(k, 3, false))
  k.at(0.951, 0, -5.716, 0, () => counter(k, 2.396, green, top))
  for (const y of [1.224, 1.723]) {
    k.box(0, y, -7.181, w - 0.327, 0.058, 0.329, wood)
    for (let i = 0; i < 11; i++) {
      const x = (i - 5) * 0.39
      const h = 0.126 + (i % 3) * 0.04
      cup(k, x, y + 0.029 + h / 2, -7.175, 0.095, 0.066, h, [green, top, '#ac5a44'][i % 3])
    }
  }
}

const yard: HomeWallPainter = (k, plan, edge, wall) => {
  if (edge.face !== 'rear' || plan.far) return false
  const entry = wall.holes.find((o) => o.low < 0.6)
  if (!entry) return false
  paintWall(k, wall)
  const frame = plan.options.frame ?? '#eeece4'
  for (const o of wall.holes) {
    if (o === entry) {
      lights(k, o, { frame, parts: 2, glass: clearPane })
      for (const s of [-1, 1])
        k.box(o.x + s * 0.084, o.low + 1.068, 0.117 - o.deep, 0.032, 0.241, 0.048, 'metal:#b4aa91')
    } else if (o.low < 2) {
      sash(k, o, { frame, lights: 2, glass: clearPane })
      sill(k, o, plan.options.sill ?? '#ddd8ca', 0.07, 0.07, 0.06)
    } else terraceOpening(k, plan, o, wall.paint, false)
  }
  k.at(wall.w / 2 - 0.13, entry.low, -entry.deep, 0, () => cafe(k, wall.w - 1.016))
  return true
}

export default {
  homes: {
    w134383283(k, site) {
      for (const plan of homePlans.get(site.id)!)
        paintHome(k, plan, false, plan.id === 'w134383283-0' ? yard : undefined)
    },
  },
} satisfies Place
