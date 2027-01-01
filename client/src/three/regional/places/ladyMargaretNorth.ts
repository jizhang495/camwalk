import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { yawOf } from '../../streetPlan'
import { beam } from '../conduitShell'
import { creeper } from '../defrevilleParts'
import { coat } from '../homeFinish'
import {
  benet,
  benetFinial,
  eight,
  elterholm,
  endHouse,
  larmor,
  marshall,
  sixteen,
  studio,
  willow,
} from '../ladyMargaretNorth'
import { house, plate, type House } from '../ladyMargaretParts'
import type { Place } from '../placePainters'
import { gardenWall, gravelUV, pave } from '../placeParts'
import { thicket } from '../ruralParts'
import { barFence, cycleStand } from '../stEdmundsCycles'
import { offset, plot } from '../yardPlan'
import {
  backing,
  benetYaw,
  boundary,
  court,
  edging,
  forecourt,
  gardenEnd,
  holly,
  hoops,
  ironGate,
  leaf,
  pier,
  screen,
  shrubs,
  yaw,
} from './plans/ladyMargaretNorth'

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

// The scroll in the garden wall rises twice, from a low pier on
// the lawn to the matching ball finials either side of the porch.
function benetWall(k: Kit) {
  const brick = 'brick:#904b37:#b19b83:0.76'
  const coping = coat('brick:#725547').tint
  rigid(k, k.ground(...gardenEnd), () =>
    k.at(gardenEnd[0], 0, gardenEnd[1], benetYaw + Math.PI / 2, () => {
      const ramp = (start: number, end: number, base: number, rise: number) => {
        let x = start,
          y = base
        for (let i = 1; i <= 6; i++) {
          const a = (i * Math.PI) / 12
          const u = start + Math.sin(a) * (end - start),
            h = base + rise * (1 - Math.cos(a))
          const ring: Vec2[] = [
            [x, -0.23],
            [u, -0.23],
            [u, h],
            [x, y],
          ]
          plate(k, ring, 0.122, brick)
          plate(k, ring.reverse(), -0.122, brick)
          beam(k, [x, y, 0], [u, h, 0], 0.126, 0.311, coping)
          x = u
          y = h
        }
      }
      ramp(0.14, 2.409, 0.715, 0.994)
      ramp(3.167, 5.265, 1.775, 0.954)
      for (const [a, b, h] of [
        [2.38, 3.17, 1.72],
        [5.22, 7.44, 2.75],
      ]) {
        k.box((a + b) / 2, h / 2 - 0.095, 0, b - a, h + 0.19, 0.262, coat(brick).tint)
        k.box((a + b) / 2, h, 0, b - a, 0.106, 0.324, coping)
      }
      for (const [x, h] of [
        [0, 0.903],
        [3.16, 1.842],
        [6.22, 3.138],
      ]) {
        k.box(x, h / 2 - 0.124, 0, 0.436, h + 0.25, 0.425, coat(brick).tint)
        k.box(x, h, 0, 0.491, 0.111, 0.48, coping)
      }
      benetFinial(k, 6.22, 3.172, 0)
      k.box(4.88, 1.38, 0.143, 0.312, 0.337, 0.031, '#2a537e')
      for (let i = 0; i < 3; i++)
        k.box(4.88, 1.304 + i * 0.062, 0.165, i ? 0.229 : 0.16, 0.016, 0.008, '#cec9bc')
    })
  )
}

function* benetCourt(k: Kit) {
  const f = forecourt
  pave(
    k,
    [
      f(8.02, 0),
      f(13.53, 0),
      f(13.47, -1.93),
      f(17.47, -1.96),
      f(18.89, -5.075),
      f(22.088, -5.075),
      f(22.514, 4.773),
      f(21.24, 5.6),
      f(20.83, 13.99),
      f(23.51, 17.43),
      f(21, 20.12),
      f(16.47, 16.48),
      f(6.82, 11.79),
      f(5.32, 8.95),
      f(8.02, 7.23),
    ],
    -0.014,
    'looseGravel:#bca17a',
    gravelUV
  )
  benetWall(k)
  // The 2019 view also has bicycles against the wing, on the far
  // side of the open gate. Leave the gravel in front of the door clear.
  for (const [i, [x, z]] of hoops.entries())
    rigid(k, k.ground(x, z), () => k.at(x, 0.024, z, benetYaw, () => cycleStand(k, 7 + i, 1)))
  const [a, b, c] = ironGate
  barFence(k, ...a, ...b, 1.96, 0.107)
  barFence(k, ...b, ...c, 1.96, 0.107)
  rigid(k, k.ground(...a), () =>
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      k.box(0, 0.937, 0, 0.134, 2.138, 0.134, '#222525')
      k.box(0.172, 1.004, 0.037, 0.371, 0.173, 0.106, '#2b2d2d')
      k.box(0.181, 1.002, 0.099, 0.242, 0.037, 0.03, 'metal:#50504c')
      k.box(0.881, 1.419, 0.046, 0.306, 0.387, 0.031, 'metal:#b99656')
      k.box(0.881, 1.419, 0.065, 0.273, 0.352, 0.018, '#b7a06f')
    })
  )
  yield
  thicket(k, holly, 1.88, 2.91, { core: ['#466245', '#58764e', '#567349'], size: 0.51, sprays: 11 })
  thicket(k, backing, 1.58, 1.73, { size: 0.39, sprays: 12 })
  for (const [i, [x, z]] of backing.entries())
    rigid(k, k.ground(x, z), () =>
      leafyShrub(k, [x, 0, z], 1.84, 1.996 + i * 0.17, foliage('#638553'), { seed: x, cards: 57 })
    )
}

export default {
  *paint(k) {
    yield* benetCourt(k)
    yield
    endCourt(k)
    yield
    yield* endGarden(k)
  },
  homes: Object.fromEntries(Object.entries(houses).map(([id, h]) => [id, (k, site) => house(k, site, h)])),
} satisfies Place
