import { counter, lining } from '../../blocks/displayJoinery'
import { clearPane, foodCase } from '../../blocks/norfolkJoinery'
import { rigid, type Kit } from '../../kit'
import type { Point } from '../homeFinish'
import { planter } from '../millTenisonDisplays'
import { studio, workspace } from '../norfolkWorkspace'
import { pave } from '../placeParts'
import { court, posts, tables, tubs, yaw } from './plans/norfolkYard'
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

// The Box Cafe is across the yard in the flat-roofed wing of the centre.
// Pale tables, mirror and pictures after the workshop photo.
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

// Keep the clear glazing behind the street shops. The room now
// shows an unlabelled workspace with a low light over its table.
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
  k.at(wall.w / 2 - 0.13, entry.low, -entry.deep, 0, () => studio(k, wall.w - 1.016, 2.615, 4.476))
  return true
}

// The undated rental view has a shallow blue canopy with wooden
// picnic tables and planted tubs. Keep a path to the double doors.
function outside(k: Kit) {
  const steel = '#4b4744',
    cloth = '#747aa1'
  for (const [x, z] of posts) k.cyl(x, 1.119, z, 0.024, 0.024, 2.384, steel, 6)
  const ridge: Point = [4.931, 3.269, 1.092]
  for (const [i, [x, z]] of posts.entries()) {
    const [u, v] = posts[(i + 1) % 4]
    const a: Point = [x, 2.359, z],
      b: Point = [u, 2.359, v]
    k.tri(a, ridge, b, cloth)
    k.tri(a, b, ridge, '#585c72')
    k.box((x + u) / 2, 2.261, (z + v) / 2, Math.abs(u - x) + 0.071, 0.203, Math.abs(v - z) + 0.071, cloth)
    k.rod(x, 2.324, z, ...ridge, 0.019, steel, 5)
  }
}
// Narrow end benches on crossed trestles, each on its own ground level.
function picnic(k: Kit) {
  const boards = 'matte:#846043'
  for (let i = -2; i <= 2; i++) k.box(i * 0.106, 0.712, 0, 0.1, 0.064, 1.212, boards)
  for (const s of [-1, 1]) {
    k.box(0.517 * s, 0.423, 0, 0.181, 0.065, 1.211, boards)
    k.box(0, 0.372, 0.408 * s, 1.192, 0.072, 0.074, 'matte:#745037')
    for (const t of [-1, 1]) k.box(t * 0.239, 0.331, s * 0.398, 0.091, 0.778, 0.088, boards, 0, 0, 0.538 * t)
  }
}

export default {
  *paint(k: Kit) {
    pave(
      k,
      [
        court(0.068, -0.02),
        court(5.433, -0.03),
        court(10.902, -0.419),
        court(10.906, 3.307),
        court(8.698, 6.77),
        court(0.063, 6.77),
      ],
      -0.042,
      'asphalt:#a6a096'
    )
    const [x, z] = court(0, 0)
    rigid(k, k.ground(...court(4.873, 1.013)), () => k.at(x, 0, z, yaw, () => outside(k)))
    for (const p of tables) {
      const [x, z] = court(...p)
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, () => picnic(k)))
    }
    for (const [i, p] of tubs.entries()) {
      const [x, z] = court(...p)
      rigid(k, k.ground(x, z), () =>
        k.at(x, 0, z, yaw, () => planter(k, 0, 0, 0, 0.273, i === 1 ? 4 : 3, i === 2 ? 0.93 : 0.527))
      )
    }
    yield
  },
  homes: {
    w225126949(k, site) {
      workspace(k, site, cafe)
    },
    w134383283(k, site) {
      for (const plan of homePlans.get(site.id)!)
        paintHome(k, plan, false, plan.id === 'w134383283-0' ? yard : undefined)
    },
  },
} satisfies Place
