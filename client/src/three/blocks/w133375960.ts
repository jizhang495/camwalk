import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, flat, sheet } from '../regional/homeFinish'
import type { Hole } from '../regional/homeFronts'
import { along, cover, strip } from '../regional/wallFrame'
import { atHeight, between, shutter, staffDoor, steelLights, yardWall } from './coldhamsRail'
import type { BuildingDetail } from './types'

// Two separately mapped gables, a step in the front and a flat strip by the road.
// https://www.openstreetmap.org/way/1368472886
// https://www.openstreetmap.org/way/1368472887
// https://www.openstreetmap.org/way/1368472888
// https://www.openstreetmap.org/way/1368472889
const eave = 4.12,
  ridge = 5.1
const brick = coat('brick:#975f45'),
  blue = flat('enamel:#31557b'),
  white = flat('#e0e0d6')
const frame = 'enamel:#273e53',
  alloy = 'metal:#b8bdba'
const works = (y: number) => (y < 1.9 ? brick : white)
const store = (y: number) => (y < 0.51 ? brick : blue)

function gable(k: Kit, left: Vec2, right: Vec2, colour: string) {
  along(k, left, right, (w) => {
    k.tri([0, eave, 0], [w, eave, 0], [w / 2, ridge, 0], colour)
    for (const x of [0, w]) strip(k, [x, eave, 0], [w / 2, ridge, 0], 0.127, 0.195, frame)
    for (let i = 1; i < 10; i++) {
      const x = (w * i) / 10,
        h = (ridge - eave) * (1 - Math.abs((2 * i) / 10 - 1))
      sheet(k, x - 0.024, x + 0.024, eave, eave + h, 0.013, 'metal:#a6abad')
    }
  })
}

function shed(k: Kit, a: Vec2, b: Vec2, c: Vec2, d: Vec2, finish: string, joint?: Vec2) {
  const north = between(c, d),
    south = between(a, b)
  gable(k, a, b, finish)
  gable(k, c, d, white.tint)
  for (const [p, q] of [
    [a, d],
    [b, c],
  ]) {
    // Follow the slight kink where the north-south valley meets the notch.
    const edge = p === a && joint ? [p, joint, q] : [p, q]
    cover(
      k,
      [atHeight(south, ridge), ...edge.map((v) => atHeight(v, eave)), atHeight(north, ridge)],
      flat('metal:#93928c')
    )
    for (const t of [0.19, 0.43, 0.67, 0.85]) {
      const light = (u: number, f: number) =>
        atHeight(between(between(p, q, u), between(south, north, u), f), eave + (ridge - eave) * f + 0.039)
      cover(
        k,
        [light(t, 0.17), light(t + 0.038, 0.17), light(t + 0.038, 0.74), light(t, 0.74)],
        flat('metal:#bfc6c2')
      )
    }
  }
  strip(k, atHeight(north, ridge), atHeight(south, ridge), 0.114, 0.24, alloy)
}

// The low shop shares the workshop's south wall. Individual sample boards
// sit just behind the glass in a deeper opening than the office lights.
function samples(k: Kit, cut: Hole[], x: number, w: number) {
  const left = x - w / 2,
    right = x + w / 2
  cut.push({ x, w, low: 0.45, top: 2.68, kind: 'shop', lights: 3, deep: 0.23 })
  sheet(k, left, right, 0.45, 2.68, -0.23, '#323638')
  const colours = ['#aaa8a2', '#93846b', '#ceccc1', '#858281', '#e7d7c4', '#a58d79']
  for (let j = 0; j < 3; j++) {
    const u = left + (w * (j + 0.5)) / 3
    k.box(u, 1.35, -0.183, w / 3 - 0.105, 1.58, 0.06, '#5a5650')
    for (let i = 0; i < 3; i++)
      k.box(u, 0.86 + 0.487 * i, -0.13, w / 3 - 0.178, 0.463, 0.052, colours[(2 * j + i) % 6])
  }
  for (let i = 0; i <= 3; i++)
    k.box(left + 0.053 + ((w - 0.106) * i) / 3, 1.565, 0.014, 0.092, 2.23, 0.123, frame)
  k.box(x, 2.64, 0.023, w, 0.111, 0.162, frame)
  k.box(x, 0.477, 0.049, w + 0.111, 0.118, 0.226, alloy)
  sheet(k, left, right, 0.47, 2.66, -0.059, 'plateGlass:#b0c1c7')
}

export default {
  id: 'w133375960',
  name: 'Coldhams Road engineering works and tile showroom',
  aliases: ['Quality Precision Engineering', '1 Coldhams Road'],
  view: [2096.9, -338.6, 2084.4, -353, 2.4],
  eaves: eave,
  roofRise: ridge - eave,
  mass(k, site) {
    const [a, b, c, d, e, f] = site.points
    const wall = between(b, c, 9.49 / 14.235),
      back = between(d, e, 4.75 / 21.951),
      valley = between(d, e, 14.23 / 21.951)
    shed(k, f, a, valley, e, white.tint)
    shed(k, b, wall, back, valley, white.tint, a)
    cover(
      k,
      [wall, c, d, back].map((p) => atHeight(p, eave)),
      flat('metal:#636667')
    )
    const low = [eave, eave]
    yardWall(k, site, 0, low, works, (_, cut, ground) => {
      staffDoor(k, cut, 1.69, ground(1.69) - 0.046, frame)
    })
    yardWall(k, site, 1, low, store, (w, cut, ground) => {
      shutter(k, cut, 2.49, 3.71, ground(2.49) - 0.064, 3.17, 'metal:#d9dcda')
      staffDoor(k, cut, 5.51, ground(5.51) - 0.027, 'enamel:#e7dec0')
      samples(k, cut, 7.86, 2.72)
      samples(k, cut, 11.87, 3.76)
      k.box(9.43, 3.366, 0.079, 6.82, 0.954, 0.18, frame)
      k.sign(9.43, 3.366, 0.188, 6.58, 0.787, 'TILES', '#d7903f', '#342e29', 0, {
        font: 'sans-serif',
        tracking: 0.075,
      })
      for (const x of [0.185, w - 0.185]) k.box(x, 2.015, 0.074, 0.13, 4.23, 0.147, alloy)
    })
    yardWall(k, site, 2, low, works, (w, cut, ground) => {
      samples(k, cut, 3.42, 4.36)
      steelLights(k, cut, 8.4, 3.19, 1.35, 2.47, 3, frame)
      staffDoor(k, cut, 12.31, ground(12.31) - 0.049, frame)
      steelLights(k, cut, 15.84, 4.25, 1.13, 2.57, 4, frame)
      steelLights(k, cut, 21.06, 4.25, 1.13, 2.57, 4, frame, 'glass:#63737a')
      steelLights(k, cut, 27.15, 5.41, 1.97, 3.16, 5, frame)
      k.box(15.22, 3.31, 0.06, 7.6, 0.795, 0.16, frame)
      k.sign(15.22, 3.31, 0.156, 7.44, 0.664, 'QUALITY PRECISION ENGINEERING', '#e5e5de', '#234564', 0, {
        font: 'sans-serif',
      })
      k.box(12.32, 2.57, 0.433, 2.21, 0.15, 0.99, alloy)
      for (const x of [0.18, 10.96, 23.82, w - 0.19]) k.box(x, 1.98, 0.107, 0.115, 4.38, 0.137, frame)
    })
    yardWall(k, site, 3, low, works, (w, cut, ground) => {
      steelLights(k, cut, 2.29, 2.91, 1.61, 2.76, 3, alloy)
      shutter(k, cut, 8.91, 4.29, ground(8.91) - 0.1, 3.66, 'metal:#82979c')
      staffDoor(k, cut, 12.63, ground(12.63) - 0.044, frame, false)
      steelLights(k, cut, 17.99, 4.89, 2.09, 3.14, 5, frame)
      for (const x of [0.25, w - 0.25]) k.box(x, 2.01, 0.061, 0.132, 4.21, 0.174, frame)
    })
    yardWall(k, site, 4, low, works, (w, cut, ground) => {
      for (const x of [3.22, 8.71, 18.42, 23.91])
        steelLights(k, cut, x, 4.25, 1.88, 3.21, 4, frame, x < 10 ? 'glass:#637275' : 'glass:#4a5d62')
      staffDoor(k, cut, 13.68, ground(13.68) - 0.043, frame, false)
      for (const x of [0.32, 11.52, 15.37, w - 0.24]) k.box(x, 1.95, 0.075, 0.14, 4.36, 0.181, alloy)
      for (let i = 1; i < 24; i++) k.box((w * i) / 24, 3.616, 0.019, 0.055, 0.74, 0.06, 'metal:#aeafa8')
    })
    yardWall(k, site, 5, low, works, (_, cut, ground) => {
      shutter(k, cut, 2.84, 4.56, ground(2.84) - 0.065, 3.53, 'metal:#b8bbb4')
      steelLights(k, cut, 6.54, 1.72, 1.32, 2.39, 2, frame)
    })
    return true
  },
} satisfies BuildingDetail
