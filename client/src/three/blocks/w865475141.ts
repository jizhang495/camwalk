import type { Kit } from '../kit'
import { coat, sheet } from '../regional/homeFinish'
import {
  board,
  door,
  eavesBoard,
  lights,
  onFront,
  opening,
  pipe,
  pitch,
  ridge,
  sash,
  sill,
  verge,
  wall,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import { lid } from '../regional/sturtonParts'
import { forecourt, gable, slates } from '../regional/norfolkCorners'
import { bakery } from '../regional/norfolkCornersPlan'
import { counter, lining } from './displayJoinery'
import { clearPane, foodCase, loaf, menu, norfolkDoor } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// 89 Norfolk Street, the shop at the west end of the terrace of 91 to 103.
// White painted brick and black joinery. The lettering of the fascia is that of the
// photograph of 11 September 2020 on
// https://capturingcambridge.org/petersfield/norfolk-street/89-norfolk-street/, from which
// the openings are scaled. The roof is a little lower than the one beside it and
// follows the 2019 height survey. The back is an estimate.
const paint = coat('painted:#e9e8e3'),
  worn = coat('gault:#a09068'),
  black = '#1b1c1e',
  gold = '#d39a3c'
const bands: Bands = [
    [0.35, coat('painted:#a9a7a1')],
    [99, paint],
  ],
  yard: Bands = [[99, worn]]
const eaves = 5,
  top = 6.85,
  run = 3.55,
  deep = 2 * run
const [A, B, C, D] = bakery.ring
const back = A[1] - deep

// Counter service at the original bakery. Inside the black-framed
// display the short case turns the corner to meet a longer run of trays.
// https://www.arcanisa.com/post/the-old-norfolk-street-bakery
function bakehouse(k: Kit, h: number) {
  const oak = '#885231'
  k.at(1.894, 0, -0.12, 0, () => lining(k, 3.629, h, 6.616, '#d9c8ab', '#957357'))
  k.at(2.334, 0, -0.673, 0, () => foodCase(k, 3, true))
  k.at(3.015, 0, -2.767, -Math.PI / 2, () => foodCase(k, 5, true))
  k.at(3.015, 0, -5.514, -Math.PI / 2, () => counter(k, 1.97, '#dfd9c4', oak))
  k.at(1.894, 1.967, -6.662, 0, () => menu(k, 2.994, 'Bread  ·  Sandwiches  ·  Coffee'))
  // A tilted row of baguettes above the bread baskets.
  k.at(0.117, 0, -4.499, Math.PI / 2, () => {
    k.box(0, 0.391, 0.223, 3.51, 0.782, 0.442, oak)
    for (const [i, y] of [0.792, 1.163, 1.534].entries()) {
      k.box(0, y, 0.216, 3.525, 0.045, 0.438, oak)
      k.box(0, y + 0.042, 0.412, 3.519, 0.048, 0.034, '#c18a48')
      for (let j = 0; j < 9; j++) {
        const x = (j - 4) * 0.368
        if (i < 2) loaf(k, x, y + 0.023, 0.232, i + j)
        else {
          k.rod(x, y + 0.065, 0.314, x + 0.128, y + 0.621, 0.113, 0.059, j % 2 ? '#dc9947' : '#bd7634', 8)
          k.rod(x + 0.144, y + 0.069, 0.289, x + 0.223, y + 0.518, 0.105, 0.056, '#cc8d3f', 8)
        }
      }
    }
  })
  for (const z of [-0.785, -2.53, -4.16]) {
    k.rod(2.491, h, z, 2.491, 2.184, z, 0.012, black, 4)
    k.cyl(2.491, 2.113, z, 0.083, 0.195, 0.145, black, 9)
    k.cyl(2.491, 2.029, z, 0.17, 0.144, 0.037, 'light:#ffda91', 9)
  }
}

function front(k: Kit, s: Site) {
  const y = s.grade(0.5, -1.2) + 0.06
  const entry = opening(0.6, 0.84, y, 2.5, 0.12, '#dddcd6'),
    shop = opening(2.28, 2.36, 0.58, 2.76, 0.12, black),
    upper = [1.08, 2.66].map((x) => opening(x, 0.74, 3.42, 4.84, 0.07, black))
  wall(k, s, A, B, { tops: eaves, bands, ops: [entry, shop, ...upper] }, (w) => {
    k.at(0, y, 0, 0, () => bakehouse(k, 2.79 - y))
    norfolkDoor(k, entry, 2.2, '#e4e4e0', y + 0.42, 2.02)
    k.box(0.6, y - 0.075, 0.02 - entry.deep / 2, entry.w + 0.12, 0.17, entry.deep + 0.22, '#8d8a83')
    sheet(k, 0.42, 0.72, y + 1.1, y + 1.5, 0.058 - entry.deep, '#d7d6cf')
    k.box(0.6, y + 0.24, 0.05 - entry.deep, 0.24, 0.05, 0.02, '#b5994e')
    lights(k, shop, { frame: black, parts: 3, glass: clearPane })
    k.box(2.28, 0.5, 0.02, 2.42, 0.16, 0.05, black)
    for (const o of upper) {
      sash(k, o, { frame: black, lights: 1, glass: o.x < 2 ? 'glass:#8d9291' : 'glass:#3a4448' })
      sill(k, o, black, 0.08, 0.1, 0.1)
    }
    // Fascia across the whole front.
    k.box(w / 2, 2.95, 0.03, w - 0.06, 0.38, 0.06, black)
    board(k, w / 2, 2.95, 0.063, w - 0.1, 0.32, (c, wide, high) => {
      c.fillStyle = black
      c.fillRect(0, 0, wide, high)
      c.fillStyle = gold
      const type = (text: string, x: number, size: number, weight = 700) => {
        c.font = `${weight} ${size * high}px Futura,"Century Gothic",Arial,sans-serif`
        c.fillText(text, x * wide, high * 0.53)
      }
      type('no. 89', 0.24, 0.36)
      type('Norfolk St BAKERY', 0.57, 0.5, 600)
      type('est. 1868', 0.895, 0.28)
    })
    // Small swinging board on a scrolled bracket.
    k.box(0.36, 4.05, 0.3, 0.025, 0.03, 0.6, black)
    k.rod(0.36, 4.3, 0.02, 0.36, 4.07, 0.5, 0.012, black, 5)
    k.box(0.36, 3.72, 0.36, 0.035, 0.56, 0.4, gold)
    pipe(k, w - 0.06, s.foot(A, B) + 0.05, eaves - 0.2, 0.06, black)
  })
}
function rest(k: Kit, s: Site) {
  // Gable over the passage to the Old School.
  const c: [number, number] = [B[0] + 0.02, back],
    d: [number, number] = [-0.1, back]
  wall(k, s, B, c, { tops: gable(deep, eaves, top), bands: yard }, () =>
    verge(k, gable(deep, eaves, top), 0.03, '#2b2c2f', 0.12, 0.07)
  )
  wall(k, s, d, A, { base: 2, tops: gable(deep, eaves, top), bands: yard })
  const window = opening(1.1, 0.86, 3.4, 4.7)
  wall(k, s, c, d, { tops: eaves, bands: yard, ops: [window] }, () => {
    sash(k, window, { frame: '#e4e2da' })
    sill(k, window, '#d9d5c9')
  })
  // Low room behind, up to the edge of the map.
  const low = 2.75
  wall(k, s, c, C, { tops: low, bands: yard })
  const yardDoor = opening(0.8, 0.84, s.grade(3, -10) + 0.06, 2.1),
    pane = opening(2.5, 1.1, 1.05, 2.1)
  wall(k, s, C, D, { tops: low, bands: yard, ops: [yardDoor, pane] }, () => {
    door(k, yardDoor, { paint: '#e4e4e0', kind: 'glazed' })
    lights(k, pane, { parts: 2, frame: '#e4e4e0' })
  })
  wall(k, s, D, d, { tops: low, bands: yard })
  lid(k, [c, C, D, d], low + 0.02)
  eavesBoard(k, C, D, low + 0.12, { trim: '#2b2c2f', out: 0.1, drop: 0 })
  // Roof.
  const look = { eaves, run, rise: top - eaves, paint: slates, trim: '#1f2022', gutter: black }
  pitch(k, s, A, B, { ...look, ends: [0, 0.08] })
  pitch(k, s, c, d, { ...look, ends: [0.08, 0] })
  ridge(k, [0, top, A[1] - run], [3.86, top, A[1] - run], '#7d5648', 0.085)
}

const model: BuildingDetail = {
  id: 'w865475141',
  name: '89 Norfolk Street',
  aliases: ['Norfolk Street Bakery'],
  view: [1428.6, -58.4, 1426.2, -52, 3],
  mass(k, building) {
    onFront(k, building, 1, (s) => {
      front(k, s)
      rest(k, s)
      forecourt(k, [
        [0, -1.5],
        [0, 0],
        [3.82, 0],
        [3.78, -1.5],
      ])
    })
    return true
  },
}
export default model
