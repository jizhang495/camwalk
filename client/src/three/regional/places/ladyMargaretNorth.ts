import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { yawOf } from '../../streetPlan'
import { creeper } from '../defrevilleParts'
import { coat } from '../homeFinish'
import {
  benet,
  eight,
  elterholm,
  endHouse,
  larmor,
  marshall,
  sixteen,
  studio,
  willow,
} from '../ladyMargaretNorth'
import { house, type House } from '../ladyMargaretParts'
import type { Place } from '../placePainters'
import { gardenWall, gravelUV, pave } from '../placeParts'
import { thicket } from '../ruralParts'
import { offset, plot } from '../yardPlan'
import { boundary, court, edging, leaf, pier, screen, shrubs, yaw } from './plans/ladyMargaretNorth'

// Sources and estimates are with the specifications in ladyMargaretNorth.ts.
const houses: Record<string, House> = {
  w152188682: elterholm,
  w130067986: endHouse,
  w151911583: marshall,
  w147318771: benet,
  w130068001: eight,
  w152188684: sixteen,
  w481937107: willow,
  w169837087: larmor,
  w148315466: studio,
}

// Smb1001's 2021 view into The End House, credited with the plan.
// The photograph shows gravel continuing to the gate. Taper it into
// the last two metres of w3994553 above the -0.021 m service surface.
function endCourt(k: Kit) {
  const drive: Vec2[] = [
    [-568.7, -888.7],
    [-527, -849.7],
  ]
  pave(
    k,
    [
      [-591.4, -878.1],
      [-589.8, -882.9],
      [-594, -884.3],
      [-592, -890.7],
      [-583.2, -887.9],
      [-581.3, -893.5],
      ...boundary,
      offset(drive, 0.07, -1.78),
      offset(drive, 1.21, -0.94),
      offset(drive, 1.7, -0.25),
      offset(drive, 2.22, 1.05),
      offset(drive, 2.33, 1.8),
      offset(drive, 4.6, 1.78),
      pier,
      court(16.25, 9.2),
      court(14.56, 3.1),
      court(12.3, 0.03),
    ],
    -0.014,
    'looseGravel:#a0917b',
    gravelUV
  )
  // Flush rectangular iron cover near the gate.
  const cover = court(16.29, 16.23)
  pave(k, plot(cover, yaw, 0.49, 0.85), -0.006, 'metal:#544c48')
  pave(k, plot(cover, yaw, 0.41, 0.77), -0.001, 'aggregate:#705c54')
  const flags = 'flags:#938e87'
  pave(k, [court(5.05, 17.79), court(5.21, 19.2), court(10.41, 18.33), court(10.17, 17.18)], 0.003, flags)
  pave(k, [court(-4.39, 9.48), court(-4.39, 10.82), court(0.51, 10.82), court(0.51, 9.48)], 0.003, flags)
  pave(
    k,
    [court(0, 0), ...edging, court(-1.4, 7.45), court(-1.4, 5.11), court(0.05, 5.11)],
    -0.004,
    'aggregate:#594d3f'
  )
  pave(
    k,
    [
      court(4.92, 12),
      court(6.82, 11.9),
      court(7.8, 13.43),
      court(7.86, 16.8),
      court(7.31, 17.49),
      court(4.99, 17.71),
    ],
    -0.004,
    'aggregate:#443c30'
  )
}

function timberGate(k: Kit, [a, b]: Vec2[], height: number, plaque: boolean) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const x = (a[0] + b[0]) / 2,
    z = (a[1] + b[1]) / 2
  const n = Math.round(w / 0.123)
  const step = w / n
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yawOf(a, b), () => {
      const frame = '#493324'
      for (const y of [0.22, height - 0.17]) k.box(0, y, -0.041, w, 0.105, 0.065, frame)
      for (let i = 0; i < n; i++)
        k.box(
          (i + 0.5) * step - w / 2,
          height / 2 + 0.041,
          0.015,
          step - 0.022,
          height - 0.082,
          0.05,
          ['#69503d', '#604633', '#72513c'][i % 3]
        )
      if (plaque) {
        for (const s of [-1, 1])
          k.box(s * (w / 2 - 0.05), height / 2 - 0.05, -0.08, 0.105, height + 0.18, 0.1, frame)
        const u = 0.38 - w / 2
        k.box(u, 1.016, 0.059, 0.52, 0.34, 0.035, '#755740')
        const style = { font: 'Georgia', border: false, height: 0.75, weight: 600, pixelsPerMetre: 440 }
        k.sign(u, 1.088, 0.081, 0.483, 0.128, 'PRIVATE', 'transparent', '#e8dfc9', 0, style)
        k.sign(u, 0.94, 0.081, 0.483, 0.083, 'The End House', 'transparent', '#e8dfc9', 0, style)
        creeper(
          k,
          [
            [w / 2, 1.85],
            [0.63, 1.52],
            [0.24, 1.06],
          ],
          0.38,
          44,
          ['#96a877', '#b2bf83'],
          0.34,
          0.09
        )
      } else {
        // A pivot in the masonry and narrow straps behind the open leaf.
        const metal = 'metal:#938778'
        const hinge = 0.04 - w / 2
        k.box(hinge, 0.57, 0, 0.078, 1.01, 0.102, frame)
        for (const y of [0.21, 0.75]) {
          k.box(hinge, y, -0.043, 0.059, 0.028, 0.247, metal)
          k.cyl(hinge, y + 0.019, 0.056, 0.022, 0.022, 0.09, metal, 7)
          k.box(hinge + 0.14, y, -0.062, 0.28, 0.044, 0.013, metal)
        }
      }
    })
  )
}

function* endGarden(k: Kit) {
  const brick = coat('brick:#924c38:#bea890:0.86').tint
  gardenWall(k, boundary, 1.88, brick, brick, 0.24)
  gardenWall(k, edging, 0.3, 'brick:#88776b', 'stone:#8b8681', 0.26)
  rigid(k, k.ground(...pier), () =>
    k.at(pier[0], 0, pier[1], yaw, () => {
      k.box(0, 0.47, 0, 0.48, 1.18, 0.48, brick)
      k.box(0, 1.09, 0, 0.5, 0.06, 0.5, 'brick:#8b6253')
    })
  )
  timberGate(k, leaf, 1.1, false)
  timberGate(k, screen, 1.92, true)
  yield
  const plant = ([x, z]: Vec2, width: number, h: number, colour: string, cards: number) =>
    rigid(k, k.ground(x, z), () => leafyShrub(k, [x, 0, z], width, h, foliage(colour), { seed: x + z, cards }))
  // A continuous bank of broadleaf shrubs, lower at each end. Smaller
  // sprays break up the front of the bank where it spills over the bed.
  const evergreen = {
    core: ['#7e9e73', '#678c64', '#839f6d'],
    tints: ['#a1c592', '#b3c6a5', '#8fb58c', '#cad3a9'],
    rough: 0.13,
    size: 0.49,
    sprays: 11,
  }
  thicket(k, shrubs, 2.42, 2.53, evergreen)
  plant(court(6.11, 12.7), 2.13, 1.33, '#709466', 72)
  plant(court(7.14, 14.48), 2.38, 1.22, '#618565', 53)
  plant(court(7.18, 16.1), 1.89, 0.79, '#668656', 42)
  yield
  thicket(k, [court(0.77, 0.26), court(0.8, 5.28), court(0.21, 6.55)], 1.08, 0.71, { size: 0.43, sprays: 10 })
  thicket(k, [court(10.92, 20.61), court(13.85, 19.24), court(15.52, 18.04)], 1.21, 1.66, evergreen)
}

export default {
  *paint(k) {
    endCourt(k)
    yield
    yield* endGarden(k)
  },
  homes: Object.fromEntries(Object.entries(houses).map(([id, h]) => [id, (k, site) => house(k, site, h)])),
} satisfies Place
