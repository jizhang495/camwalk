import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { terrain, type Kit } from '../../kit'
import { guardRail } from '../graftonFittingsParts'
import { letterBox } from '../millFixtures'
import { signal } from '../parkStreetGround'
import { bikes, column, railFence, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import { board } from '../gwydirParts'
import {
  apron,
  bins,
  fronts,
  guard,
  hoops,
  lamps,
  lines,
  menu,
  mouth,
  noEntry,
  noMotors,
  oaks,
  phones,
  pillarBox,
  rail,
  riders,
  shrubs,
  signals,
} from './plans/eastRoad'

// Furniture and planting of East Road. plans/eastRoad.ts has the sources.
const steel = 'metal:#9aa0a2',
  yellow = 'marking:#cbb057',
  white = 'marking:#d3d1c8'

/** Yellow lines and the broken edge of the cycle lane on both sides of a stretch with one segment. */
function marks(k: Kit, { way, from, to }: (typeof lines)[number]) {
  const section = roadSection(region.roads.find((f) => f.id === way)!, 0),
    { d, half } = section
  for (const side of [-1, 1]) {
    const line = (a: number, b: number, inset: number, wide: number, finish: string) =>
      strip(k, section, side * (half - inset - wide / 2), side * (half - inset + wide / 2), finish, -0.003, a / d, Math.min(1, b / d))
    for (const inset of [0.24, 0.42]) line(from, to, inset, 0.06, yellow)
    for (let s = from + 1; s < to - 1; s += 3) line(s, s + 1.5, 1.6, 0.09, white)
  }
}
/** Painted bicycle for a rider along local +X. */
function bicycle(k: Kit) {
  const stroke = ([a, b]: Vec2, [c, d]: Vec2) =>
    k.box((b + d) / 2, -0.002, (a + c) / 2, Math.hypot(c - a, d - b) + 0.03, 0.006, 0.06, white, 0, Math.atan2(a - c, d - b))
  const ring = (u: number, n: number): Vec2 => [u + 0.27 * Math.cos((n * Math.PI) / 5), 0.42 * Math.sin((n * Math.PI) / 5)]
  for (const u of [-0.4, 0.4]) for (let n = 0; n < 10; n++) stroke(ring(u, n), ring(u, n + 1))
  const [crank, seat, head]: Vec2[] = [
    [-0.03, -0.04],
    [-0.15, 0.7],
    [0.27, 0.68],
  ]
  for (const [a, b] of [
    [[-0.4, 0], crank],
    [crank, seat],
    [seat, [-0.4, 0]],
    [crank, head],
    [seat, head],
    [head, [0.4, 0]],
    [head, [0.22, 0.94]],
    [
      [-0.27, 0.76],
      [-0.05, 0.76],
    ],
  ] as [Vec2, Vec2][])
    stroke(a, b)
}

/** Hoop of bent tube along local Z. */
function hoop(k: Kit) {
  for (const s of [-1, 1]) k.rod(0, -0.1, s * 0.37, 0, 0.72, s * 0.37, 0.024, steel, 7)
  for (const s of [-1, 1]) k.rod(0, 0.72, s * 0.37, 0, 0.79, s * 0.3, 0.024, steel, 7)
  k.rod(0, 0.79, -0.3, 0, 0.79, 0.3, 0.024, steel, 7)
}
/** Grey telephone kiosk with glass on two sides under a rounded red cap. */
function phone(k: Kit) {
  const grey = 'metal:#6d7174',
    red = 'enamel:#c3372b'
  k.box(0, 0.03, 0, 0.92, 0.14, 0.92, 'stone:#8d8a84')
  for (const x of [-0.41, 0.41]) for (const z of [-0.41, 0.41]) k.box(x, 1.05, z, 0.07, 2, 0.07, grey)
  for (const x of [-0.41, 0.41]) {
    k.box(x, 1.2, 0, 0.012, 1.5, 0.75, 'plateGlass:#a9bcc0')
    k.box(x, 0.34, 0, 0.03, 0.22, 0.75, grey)
  }
  k.box(0, 1.05, -0.41, 0.75, 1.96, 0.05, grey)
  k.box(0, 2.1, 0, 0.94, 0.16, 0.94, grey)
  k.cyl(0, 2.25, 0, 0.44, 0.48, 0.16, red, 18)
  k.cyl(0, 2.38, 0, 0.26, 0.44, 0.1, red, 18)
  k.box(0, 1.32, -0.31, 0.34, 0.56, 0.16, 'metal:#8c9294')
  k.box(-0.12, 1.36, -0.21, 0.06, 0.24, 0.05, '#1b1c1d')
}

const grey = 'metal:#8f9495',
  red = '#b9202b'
/** Square oak post with a red band under its four slopes. */
function oak(k: Kit) {
  k.box(0, 0.42, 0, 0.17, 1.04, 0.17, 'planks:#8d8172')
  k.box(0, 0.9, 0, 0.174, 0.045, 0.174, 'enamel:#c02a2c')
  k.cyl(0, 0.98, 0, 0.03, 0.118, 0.08, 'planks:#9a8f80', 4, 0, Math.PI / 4)
}
/** Disc of a road sign on a post, with a picture on its face. */
function roadSign(k: Kit, high: number, size: number, y: number, ground: string, picture: () => void) {
  k.cyl(0, high / 2, 0, 0.034, 0.034, high + 0.1, grey, 10)
  k.rod(0, y, 0.036, 0, y, 0.044, size, grey, 24)
  k.rod(0, y, 0.044, 0, y, 0.05, size, red, 24)
  if (ground !== red) k.rod(0, y, 0.05, 0, y, 0.054, size * 0.8, ground, 24)
  picture()
}
/** A motorcycle over a car, in black on white. */
const motors = (k: Kit) =>
  board(k, 0, 2.3, 0.058, 0.33, 0.33, (c, W, H) => {
    c.fillStyle = '#efefea'
    c.fillRect(0, 0, W, H)
    c.fillStyle = c.strokeStyle = '#17181a'
    const box = (x: number, y: number, w: number, h: number) => c.fillRect(x * W, y * H, w * W, h * H)
    box(0.17, 0.68, 0.66, 0.17)
    box(0.27, 0.52, 0.46, 0.17)
    box(0.2, 0.84, 0.13, 0.1)
    box(0.67, 0.84, 0.13, 0.1)
    c.lineWidth = W * 0.035
    for (const x of [0.32, 0.68]) {
      c.beginPath()
      c.arc(x * W, 0.32 * H, 0.09 * W, 0, 7)
      c.stroke()
    }
    box(0.34, 0.2, 0.32, 0.09)
    box(0.44, 0.06, 0.12, 0.16)
    c.fillStyle = '#efefea'
    box(0.32, 0.56, 0.36, 0.09)
    for (const x of [0.22, 0.68]) box(x, 0.73, 0.1, 0.06)
  }, { scale: 480 })
/** Folding board with a menu on both faces, whose small print is left out. */
function menuBoard(k: Kit) {
  for (const s of [0, Math.PI])
    k.at(0, 0, 0, s, () => {
      const lean = -0.2
      k.box(0, 0.58, 0.13, 0.66, 1.18, 0.035, 'enamel:#a3202a', lean)
      k.box(0, 0.525, 0.163, 0.55, 0.96, 0.01, '#1b1c1e', lean)
      k.box(0, 0.525, 0.17, 0.47, 0.88, 0.01, '#ebe7da', lean)
      for (let i = 0; i < 8; i++) {
        const y = 0.86 - i * 0.1
        k.box(0, y, 0.177 - (y - 0.525) * 0.2, i % 3 ? 0.36 : 0.2, i % 3 ? 0.022 : 0.036, 0.004, i % 3 ? '#8e8a80' : '#c98a35', lean)
      }
      k.sign(0, 1.09, 0.052, 0.5, 0.1, 'THE SIX SIX', '#a3202a', '#f1eee6', 0, { border: false, font: 'Arial,sans-serif', weight: 900, height: 0.8, pixelsPerMetre: 380 })
    })
}
/** Large black bin on four castors under a rounded hood. */
function hoodedBin(k: Kit) {
  const black = 'matte:#232527'
  k.box(0, 0.57, 0, 1.02, 0.9, 0.86, black)
  k.box(0, 0.98, 0, 1.08, 0.07, 0.94, 'matte:#2b2d30')
  k.cyl(0, 1, 0, 0.45, 0.45, 1.06, black, 18, 0, 0, Math.PI / 2)
  for (const x of [-0.34, 0, 0.34]) k.box(x, 0.55, 0.435, 0.05, 0.78, 0.02, 'matte:#2b2d30')
  for (const x of [-0.42, 0.42]) for (const z of [-0.33, 0.33]) k.cyl(x, 0.07, z, 0.08, 0.08, 0.05, '#17181a', 10, 0, 0, Math.PI / 2)
}

export default {
  *paint(k) {
    pave(k, apron, -0.012, 'pavement:#b3aea4')
    pave(k, mouth, -0.022, 'asphalt:#c6c1b7')
    pave(k, fronts, 0.03, 'flags:#b5afa6')
    for (const at of oaks) stand(k, at, 0, () => oak(k))
    stand(k, noMotors.at, noMotors.yaw, () => roadSign(k, 2.65, 0.3, 2.3, '#efefea', () => motors(k)))
    stand(k, noEntry.at, noEntry.yaw, () => {
      roadSign(k, 3.1, 0.24, 2.6, red, () => k.box(0, 2.6, 0.053, 0.36, 0.085, 0.008, '#efefea'))
      k.box(0.12, 3.12, 0, 0.42, 0.06, 0.14, grey)
    })
    stand(k, menu.at, menu.yaw, () => menuBoard(k))
    for (const { at, yaw } of bins) stand(k, at, yaw, () => hoodedBin(k))
    yield
    terrain(k, () => {
      for (const line of lines) marks(k, line)
      for (const { at, yaw } of riders) k.at(at[0], 0, at[1], yaw, () => bicycle(k))
    })
    yield
    for (const { at, yaw } of lamps) column(k, at, yaw, 9.2)
    yield
    railFence(k, rail, 0.75)
    for (const line of guard) {
      guardRail(k, line)
      yield
    }
    for (const { at, yaw } of signals)
      for (const turn of [0, Math.PI]) stand(k, at, yaw + turn, () => signal(k))
    yield
    for (const { at, yaw } of phones) stand(k, at, yaw, () => phone(k))
    stand(k, pillarBox.at, pillarBox.yaw, () => letterBox(k, false))
    for (const { at, yaw } of hoops) stand(k, at, yaw, () => hoop(k))
    yield
    for (const { at, yaw, bike, kind } of hoops)
      if (bike) {
        // A bicycle leans on the right side of its hoop.
        bikes(k, [{ at: [at[0] + 0.14 * Math.cos(yaw), at[1] - 0.14 * Math.sin(yaw)], yaw, kind }])
        yield
      }
    for (const [i, bush] of shrubs.entries()) {
      shrub(k, ...bush)
      if (i % 4 === 3) yield
    }
  },
} satisfies Place
