import type { Vec2 } from '../../../geo'
import { type Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import {
  apron,
  asphalt,
  bollards,
  bridge,
  cornerPost,
  gateFlags,
  hedgeLine,
  hoops,
  lamps,
  lip,
  longWall,
  northWall,
  pavements,
  setts,
  southWall,
  totem,
  zoneSign,
} from '../bridgeJunctionPlan'
import { dashes, giveWay, layPavement } from '../laidPavement'
import { gardenWall, hedge } from '../placeParts'
import type { Place } from '../placePainters'
import { stand } from '../parkerFurniture'
import { cycleStand } from '../stEdmundsCycles'
import { tiled } from '../stationRoadParts'

// Paving, low walls and posts of Bridge Street before St John's College. The
// photographs stand in plans/bridgeStreetJohns.ts.
const black = 'enamel:#1f2224',
  stone = 'stone:#a59c8a',
  cope = 'stone:#b3a996',
  flags = 'pavement:#cbc6ba'

/** Black column with a dome lantern on a short arm, over the road towards local +Z. */
function lamp(k: Kit, at: Vec2, yaw: number, high = 7) {
  stand(k, at, yaw, () => {
    k.cyl(0, 0.62, 0, 0.082, 0.095, 1.5, black, 12)
    k.cyl(0, 1.4, 0, 0.09, 0.09, 0.07, black, 12)
    k.cyl(0, high / 2 + 0.6, 0, 0.045, 0.065, high - 1.2, black, 10)
    k.rod(0, high - 0.35, 0, 0, high, 0.62, 0.022, black, 6)
    k.rod(0, high - 0.02, 0, 0, high + 0.02, 0.62, 0.02, black, 6)
    k.cyl(0, high - 0.03, 0.72, 0.1, 0.27, 0.2, black, 14)
    k.cyl(0, high - 0.15, 0.72, 0.21, 0.14, 0.06, '#ece6d2', 14)
  })
}
/** Tall post with a white strip down the road side. */
export function bollard(k: Kit, at: Vec2, yaw: number) {
  stand(k, at, yaw, () => {
    k.cyl(0, 0.46, 0, 0.066, 0.076, 1.02, black, 12)
    k.cyl(0, 1, 0, 0.034, 0.066, 0.07, black, 12)
    k.cyl(0, 0.06, 0, 0.088, 0.094, 0.14, black, 12)
    for (const s of [-1, 1]) k.box(0, 0.52, s * 0.0725, 0.022, 0.82, 0.008, '#d9d9d2', s * -0.01)
  })
}
/** The corner post by the churchyard carries a wide base and a control box. */
function tallPost(k: Kit, at: Vec2, yaw: number) {
  stand(k, at, yaw, () => {
    k.cyl(0, 0.7, 0, 0.13, 0.15, 1.6, black, 12)
    k.cyl(0, 1.55, 0, 0.16, 0.16, 0.08, black, 12)
    k.cyl(0, 4.2, 0, 0.06, 0.09, 5.4, black, 10)
    k.box(0, 6.5, 0.1, 0.16, 0.5, 0.14, black)
    k.ball(0, 7.02, 0, 0.13, 0.15, 0.13, '#2a2d30')
  })
}
/** Lit sign of the pedestrian zone. Words from the photograph of 15 December 2025. */
function zone(k: Kit) {
  stand(k, zoneSign.at, zoneSign.yaw, () => {
    k.cyl(0, 0.6, 0, 0.09, 0.1, 1.3, black, 12)
    k.cyl(0, 2.6, 0, 0.055, 0.06, 3.6, black, 10)
    k.box(0, 3.35, 0.02, 0.92, 1.7, 0.2, black)
    for (const s of [-1, 1])
      k.at(0, 0, 0.02, s > 0 ? 0 : Math.PI, () => {
        k.box(0, 3.5, 0.105, 0.6, 1.2, 0.012, '#d8d3c6')
        const line = (y: number, wide: number, high: number, text: string) =>
          k.sign(0, y, 0.114, wide, high, text, '#d8d3c6', '#26282a', 0, {
            border: false,
            height: 0.82,
            pixelsPerMetre: 420,
          })
        line(4.01, 0.54, 0.085, 'PEDESTRIAN')
        line(3.9, 0.3, 0.09, 'ZONE')
        k.cyl(0, 3.66, 0.112, 0.15, 0.15, 0.012, '#b3302b', 20, Math.PI / 2)
        k.cyl(0, 3.66, 0.12, 0.115, 0.115, 0.012, '#e9e6dc', 20, Math.PI / 2)
        k.box(0, 3.64, 0.129, 0.12, 0.07, 0.004, '#26282a')
        line(3.42, 0.5, 0.065, 'Except buses')
        line(3.33, 0.5, 0.065, 'taxis and')
        line(3.24, 0.5, 0.065, 'for access')
        k.box(0, 3.03, 0.114, 0.56, 0.18, 0.006, '#d59b45')
      })
  })
}
/** City map on a slab, seen from both sides. */
function map(k: Kit) {
  stand(k, totem.at, totem.yaw, () => {
    k.box(0, 0.3, 0, 0.6, 0.64, 0.17, 'stone:#8f8d86')
    k.box(0, 1.4, 0, 0.6, 1.58, 0.13, '#d9d8cf')
    for (const s of [-1, 1])
      k.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => {
        k.box(0, 1.62, 0.068, 0.5, 0.52, 0.006, '#c8cdbd')
        k.box(0.03, 1.13, 0.068, 0.42, 0.34, 0.006, '#c3cdb4')
        for (const [x, y, w, h, t] of [
          [-0.12, 1.7, 0.2, 0.16, '#a9bd8f'],
          [0.13, 1.52, 0.18, 0.2, '#b7c4a0'],
          [0.02, 1.62, 0.03, 0.5, '#8fb0bf'],
          [0.1, 1.12, 0.14, 0.14, '#a9bd8f'],
        ] as const)
          k.box(x, y, 0.073, w, h, 0.004, t)
        for (let i = 0; i < 4; i++)
          k.box(-0.08, 2.08 - i * 0.045, 0.068, 0.3 - (i % 2) * 0.08, 0.014, 0.004, '#4a4d4c')
      })
  })
}

function* paint(k: Kit) {
  // The centre draws the rest of the street in this tone.
  tiled(k, asphalt, -0.014, 'asphalt:#9c9e9f')
  tiled(k, setts, -0.016, 'setts:#a3a3a2', bridge.yaw(60))
  yield
  for (const p of pavements) yield* layPavement(k, p)
  tiled(k, gateFlags, 0.016, flags, bridge.yaw(60))
  // Pebbles before the gate, with two tracks of long flags for the wheels
  tiled(k, apron, 0.012, 'cobble:#b9a888')
  const [a, b, c, d] = apron
  const across = (t: number, u: number): Vec2 => {
    const [p, q] = [
      [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t],
      [d[0] + (c[0] - d[0]) * t, d[1] + (c[1] - d[1]) * t],
    ]
    return [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u]
  }
  for (const [l, r] of [
    [0.27, 0.38],
    [0.62, 0.73],
  ])
    tiled(
      k,
      [across(l, 0), across(r, 0), across(r, 1), across(l, 1)],
      0.019,
      'pavement:#a9adb0',
      bridge.yaw(60)
    )
  yield
  // Flush stone edge between the asphalt and the setts
  dashes(k, lip, 100, 0, 0.24, 'stone:#bdb8ac')
  const middle = [3, 14, 29, 45, 57].map((s) => bridge.at(s, s < 14 ? 0.4 : 1.15))
  dashes(k, middle, 2, 4)
  giveWay(k, [bridge.at(60.6, -2.3), bridge.at(61.6, 1.35)])
  yield
  gardenWall(k, northWall, 0.5, stone, cope, 0.36)
  gardenWall(k, southWall, 0.6, stone, cope, 0.32)
  yield
  gardenWall(k, longWall, 0.5, stone, cope, 0.36)
  hedge(k, hedgeLine, 0.95, 0.75, '#54703f')
  yield
  for (const p of bollards) bollard(k, p, bridge.yaw(40))
  for (const { at, yaw } of lamps) lamp(k, at, yaw)
  tallPost(k, cornerPost, yawOf([0, 0], [0.68, 0.73]))
  yield
  zone(k)
  map(k)
  yield
  for (const [i, { at, yaw, bikes }] of hoops.entries()) {
    stand(k, at, yaw, () => cycleStand(k, i * 3 + 1, bikes))
    if (i % 4 === 3) yield
  }
  yield
}

export default { paint } satisfies Place
