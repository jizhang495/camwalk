import type { Kit } from '../kit'
import {
  archRing,
  basket,
  door,
  eavesBoard,
  lintel,
  opening,
  pipe,
  sash,
  sill,
  wall,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, sheet } from '../regional/homeFinish'
import { entrances } from '../regional/places/plans/petersfieldRailings'
import { facultyBlock } from './aruCampus'
import { domestic } from './norfolkDomestic'
import type { BuildingDetail } from './types'

const white = '#e6e3da'
const iron = '#34312e'
const windows = [3.324, 8.829, 14.667, 19.891, 24.943, 29.787, 34.985, 39.967, 45.061, 50.042]
const paints = [
  '#394439',
  '#323133',
  '#2b2c2d',
  '#38424c',
  '#e5e0d5',
  '#a72820',
  '#aa291d',
  '#272728',
  '#8e2422',
  '#592e26',
]

// Steps descend from the raised door over the light well. The slope
// varies across the frontage, so keep the top fixed and fit each foot.
function porch(k: Kit, s: Site, o: Opening, i: number) {
  const { x, w, low, top } = o
  const spring = top - w / 2
  door(k, o, {
    frame: white,
    paint: paints[i],
    kind: i === 0 || i === 4 ? 'glazed' : 'panels',
    glass: 'glass:#343537',
    over: w / 2,
    step: false,
  })
  archRing(k, o, white, i === 9 ? 0.182 : 0.111, 0.061, 0.071)
  for (const side of [-1, 1]) {
    k.rod(x, spring, -0.137, x + side * 0.256, spring + 0.391, -0.137, 0.015, white, 4)
  }
  if (i === 4) {
    for (const side of [-1, 1]) k.rod(x, 2.285, -0.125, x + side * 0.348, 3.108, -0.125, 0.018, white, 4)
  }
  const rise = (low - s.grade(x, 1.735)) / 6
  for (let j = 0; j < 6; j++) {
    const y = low - j * rise
    const start = j === 0 ? -0.202 : 0.415 + (j - 1) * 0.253
    const run = j === 0 ? 0.617 : 0.253
    k.box(x, y / 2 - 0.083, start + run / 2, 1.209, y + 0.172, run, '#8b816e')
    sheet(k, x - 0.607, x + 0.607, y - 0.052, y + 0.008, start + run + 0.002, '#b9af99')
  }
}

function terrace(k: Kit, s: Site) {
  const doors = entrances.map((x) => ({ ...opening(x, 1.061, 1.322, 3.778, 0.198), round: true }))
  const base = windows.map((x) => opening(x, 0.933, 0.384, 1.015, 0.093))
  const ground = windows.map((x) => opening(x, 1.032, 1.944, 3.601, 0.156))
  // Nos 3–5 have a single upstairs window each. Nos 6–7 retain the
  // higher roof and a second upper storey above their doors.
  const upper = windows.map((x, i) => {
    const xs = i >= 2 && i <= 4 ? [x] : [entrances[i], x]
    const pair = xs.map((at) => opening(at, 1.06, 4.584, 6.109, 0.132))
    if (i === 5 || i === 6) pair.push(opening(x, 1.033, 7.14, 8.69, 0.133))
    return pair
  })
  const brick = coat('gault:#928575')
  wall(k, s, s.ring[3], s.ring[0], {
    tops: [
      [0, 6.369],
      [26.433, 6.369],
      [26.433, 9.027],
      [36.951, 9.027],
      [36.951, 6.356],
      [s.width, 6.356],
    ],
    bands: [
      [0.791, coat('brick:#5a5347')],
      [6.356, brick],
      [6.369, brick],
      [9.027, brick],
    ],
    ops: [...doors, ...base, ...ground, ...upper.flat()],
  })
  for (const [i, o] of ground.entries()) {
    porch(k, s, doors[i], i)
    const pane = base[i]
    sheet(k, pane.x - 0.47, pane.x + 0.47, pane.low, pane.top, -pane.deep, 'glass:#363837')
    for (const dx of [-0.47, 0, 0.47]) k.box(pane.x + dx, 0.699, -0.045, 0.039, 0.673, 0.091, '#cdc4b3')
    k.box(pane.x, 1.047, 0.014, 1.081, 0.083, 0.118, '#d6cfc1')
    const plain = i === 0 || i === 2 || i === 3
    if (plain || i === 9) {
      domestic(k, o, white, i === 3 ? 0.23 : 0, plain ? 1 : 3)
      if (!plain)
        for (const y of [2.367, 3.179]) sheet(k, o.x - 0.481, o.x + 0.481, y - 0.011, y + 0.011, -0.109, white)
    } else {
      sash(k, o, { frame: white, lights: 3, rows: 2, glass: i === 8 ? 'glass:#707470' : undefined })
      sill(k, o, white)
    }
    const painted = i === 2 || i === 5 || i === 6 || i === 9
    lintel(k, o, painted ? white : '#a08e73', painted ? 0.376 : 0.219, 0.034, 0.139)
    for (const high of upper[i]) {
      sash(k, high, {
        frame: white,
        lights: plain ? 1 : 3,
        rows: plain ? 1 : 2,
        blind: i === 8 && high.x === o.x ? 0.567 : undefined,
      })
      sill(k, high, white)
      lintel(k, high, i === 9 ? white : '#a8967c', 0.131, 0.024, 0.061)
    }
  }
  const trim = { trim: '#5c5146', gutter: iron, out: 0.128, drop: 0.061 }
  eavesBoard(k, s.ring[3], [26.433, 0], 6.369, trim)
  eavesBoard(k, [26.433, 0], [36.951, 0], 9.027, trim)
  eavesBoard(k, [36.951, 0], s.ring[0], 6.356, trim)
  k.box(18.544, 4.376, 0.046, 15.755, 0.152, 0.111, white)
  for (const x of [5.012, 10.656, 21.609, 26.558, 36.783, 41.773, 46.196])
    pipe(k, x, 0.028, x > 26.433 && x < 36.951 ? 9.012 : 6.336, 0.078, iron)
  basket(k, 48.853, 2.186, 0.362, ['#8c7755', '#a28763', '#8e935d', '#d5bd7f'])
  // Round plaque between the door and sash of No 9.
  k.cyl(43.53, 2.53, 0.038, 0.224, 0.224, 0.059, 'metal:#484847', 12, Math.PI / 2)
  k.box(43.977, 4.279, 0.085, 0.241, 0.318, 0.174, white)
  k.box(43.977, 4.326, 0.176, 0.157, 0.127, 0.014, '#334e66')
}

export default {
  id: 'w134555062',
  name: '1–10 Petersfield',
  aliases: ['Petersfield Terrace'],
  view: [1064.394, 109.23, 1065.386, 96.254, 3.705],
  mass(k, site) {
    return facultyBlock(k, site, 3, [3], (s) => terrace(k, s))
  },
} satisfies BuildingDetail
