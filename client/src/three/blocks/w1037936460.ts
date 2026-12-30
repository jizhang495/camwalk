import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { onFront, opening, pipe, wall, type Bands, type Opening, type Site } from '../regional/gwydirParts'
import { coat, dim, sheet } from '../regional/homeFinish'
import { lid } from '../regional/sixSixParts'
import { blind, scrollSign, shopDoor, shopWindow } from '../regional/burleighRowParts'
import type { BuildingDetail } from './types'
import { scopeDisplay } from './burleighCornerDisplays'

// 31 to 39 Burleigh Street, two storeys of about 1960 with a flat roof, round the corner into Burleigh
// Place. Five shops under pale walls with tall narrow windows. Scope’s fascia and
// undivided display light follow https://www.geograph.org.uk/photo/7036341 (2021).
// Other boards stay blank, in the colours of 2014 to 2018.
// https://www.geograph.org.uk/photo/4312679 (N Chadwick, 30 October 2014) and
// https://www.geograph.org.uk/photo/5337061 (N Chadwick, 27 October 2016): the two shops beside No. 30
// https://www.geograph.org.uk/photo/5997111 (N Chadwick, 28 August 2018): the row from the north-west
// https://www.geograph.org.uk/photo/710658 (22 February 2008): the corner and the brick upper rear
// Heights and the plan of the upper floor are from the 1 m survey. The width of each shop between the
// second and the corner, and the windows there, are estimates from the oblique view of 2018.
const roof = 5.72,
  low = 3.2
type Unit = { l: number; r: number; wall: string; fascia: string; frame: string; windows: number[]; door: number; panes: number }
const units: Unit[] = [
  { l: 0, r: 3.9, wall: '#dcdbd6', fascia: '#a33328', frame: '#26365c', windows: [0.75, 1.7], door: 0.85, panes: 2 },
  { l: 3.9, r: 10.4, wall: '#ecdeca', fascia: '#963475', frame: '#e2d6bd', windows: [7.95, 9.5], door: 9.6, panes: 1 },
  { l: 10.4, r: 16.9, wall: '#bfd0dc', fascia: '#e6e7e6', frame: '#dfe0dd', windows: [12.3, 14.9], door: 11.3, panes: 3 },
  { l: 16.9, r: 23.4, wall: '#dedbd1', fascia: '#2a2c30', frame: '#2f3236', windows: [18.7, 21.5], door: 22.5, panes: 3 },
  { l: 23.4, r: 29.85, wall: '#e4e2db', fascia: '#e4e5e0', frame: '#6a9c44', windows: [25.2, 27.9], door: 24.3, panes: 3 },
]
const felt = coat('felt:#585a5c')
const tall = (x: number): Opening => opening(x, 0.72, 3.42, 5.18, 0.16)

function strip(k: Kit, o: Opening, wallTint: string) {
  sheet(k, o.x - o.w / 2, o.x + o.w / 2, o.low, o.top, -0.15, 'glass:#4b565e')
  for (const s of [-1, 1]) k.box(o.x + s * (o.w / 2 - 0.045), (o.low + o.top) / 2, -0.12, 0.06, o.top - o.low - 0.03, 0.07, '#6b7278')
  for (const y of [o.low + 0.045, o.top - 0.42, o.top - 0.045]) k.box(o.x, y, -0.12, o.w - 0.03, 0.06, 0.072, '#6b7278')
  // Fins of the wall stand forward beside each strip.
  for (const s of [-1, 1]) k.box(o.x + s * (o.w / 2 + 0.07), 4.35, 0.03, 0.13, 2.1, 0.1, 'paintedStock:' + wallTint)
  k.box(o.x, o.low - 0.04, 0.0, o.w, 0.07, 0.2, wallTint)
}

function shops(k: Kit, s: Site) {
  for (const u of units) {
    const scope = u.l === 3.9,
      w = u.r - u.l,
      ops = u.windows.map((x) => tall(x - u.l))
    const bands: Bands = [[99, coat('painted:' + u.wall)]]
    wall(k, s, [u.l, 0], [u.r, 0], { tops: roof, bands, ops, base: 2.55 }, () => {
      for (const o of ops) strip(k, o, u.wall)
      const pier = 0.24,
        foot = -0.35,
        door = u.door - u.l,
        wide = 0.98
      for (const x of [pier / 2, w - pier / 2]) k.box(x, (2.62 + foot) / 2, -0.06, pier, 2.62 - foot, 0.2, u.wall)
      k.box(w / 2, 2.93, 0.06, w - 0.04, 0.62, 0.16, u.fascia)
      k.box(w / 2, 3.27, 0.08, w, 0.06, 0.24, 'metal:#74797c')
      const left: Vec2 = [pier, door - wide / 2 - 0.02],
        right: Vec2 = [door + wide / 2 + 0.02, w - pier]
      for (const [i, [a, b]] of [left, right].entries()) {
        if (b - a < 0.35) {
          if (b > a) k.box((a + b) / 2, (2.62 + foot) / 2, -0.06, b - a, 2.62 - foot, 0.16, u.frame)
          continue
        }
        k.box((a + b) / 2, (0.42 + foot) / 2, -0.06, b - a, 0.42 - foot, 0.16, dim(u.frame, 0.85))
        shopWindow(k, [a, b], [0.42, 2.62], {
          frame: u.frame,
          panes: scope ? u.panes : Math.max(1, Math.round((b - a) / 1.7)),
          seed: u.l + i,
          back: '#77716a',
          clear: scope,
        })
      }
      k.box(door, foot / 2 + 0.02, -0.2, wide, -foot, 0.4, '#a39d92')
      shopDoor(k, door, wide, [0.04, 2.62], u.frame, -0.12, scope)
      if (scope)
        for (const s of [-1, 1]) k.box(door + s * 0.499, 1.33, -0.076, 0.028, 2.58, 0.144, u.frame)
    })
  }
  k.box(14.95, roof - 0.04, 0.02, 29.95, 0.16, 0.14, '#4c4f52')
  const type = { font: 'Arial', weight: 400, height: 0.86 }
  k.sign(7.15, 2.93, 0.151, 1.37, 0.43, 'Scope', 'transparent', '#fffbf4', 0, type)
  k.sign(9.82, 2.783, 0.151, 0.906, 0.156, 'Cambridge', 'transparent', '#fffbf4', 0, type)
  scrollSign(k, 1.35, 4.2, [0.62, 0.72], '#b32a22')
  scrollSign(k, 5.2, 4.35, [0.7, 0.72], '#802662')
  for (const side of [-1, 1])
    k.sign(5.2 + side * 0.032, 4.158, 0.57, 0.568, 0.184, 'Scope', 'transparent', '#fffbf4', side * Math.PI / 2, type)
  scrollSign(k, 13.6, 4.2, [0.66, 0.5], '#e3e4e2')
  scrollSign(k, 26.6, 4.25, [0.6, 0.6], '#5d9440')
  blind(k, [10.7, 16.6], 2.66, 1.05, 0.5, '#2d4f9e')
  for (const x of [3.92, 10.42, 16.92, 23.42]) pipe(k, x, 3.3, roof - 0.1, 0.06, '#c7c6c1', 0.035)
}

/** Cut corner and the side in Burleigh Place. */
function side(k: Kit, s: Site) {
  const white: Bands = [[99, coat('painted:#e4e2db')]]
  const up = [tall(1.7), tall(4.4)]
  wall(k, s, [29.91, 0], [34, -4.54], { tops: roof, bands: white, ops: up, base: 2.55 }, (w) => {
    for (const o of up) strip(k, o, '#e4e2db')
    const foot = -0.35
    for (const x of [0.12, w - 0.12]) k.box(x, (2.62 + foot) / 2, -0.06, 0.24, 2.62 - foot, 0.2, '#e4e2db')
    k.box(w / 2, 2.93, 0.06, w - 0.04, 0.62, 0.16, '#e4e5e0')
    k.box(w / 2, 3.27, 0.08, w, 0.06, 0.24, 'metal:#74797c')
    k.box(w / 2, (0.42 + foot) / 2, -0.06, w - 0.48, 0.42 - foot, 0.16, '#58813b')
    shopWindow(k, [0.24, w - 0.24], [0.42, 2.62], { frame: '#6a9c44', panes: 3, seed: 3, back: '#77716a' })
    k.box(w / 2, roof - 0.04, 0.02, w, 0.16, 0.14, '#4c4f52')
  })
  const way = opening(4.3, 0.95, 0.05, 2.15, 0.12),
    ops = [opening(1.9, 1.5, 0.95, 2.2, 0.12), opening(2.2, 1.1, 3.75, 4.95, 0.12)]
  wall(k, s, [34, -4.54], [33.72, -10.6], { tops: roof, bands: white, ops: [way, ...ops] }, (w) => {
    for (const o of ops) {
      sheet(k, o.x - o.w / 2, o.x + o.w / 2, o.low, o.top, -0.11, 'glass:#465058')
      for (const t of [-1, 0, 1]) k.box(o.x + (t * (o.w - 0.06)) / 2, (o.low + o.top) / 2, -0.08, 0.06, o.top - o.low, 0.07, '#d9d8d2')
      for (const y of [o.low + 0.03, o.top - 0.03]) k.box(o.x, y, -0.08, o.w, 0.06, 0.07, '#d9d8d2')
      k.box(o.x, o.low - 0.05, 0.02, o.w + 0.14, 0.08, 0.16, '#cfcdc5')
    }
    k.box(way.x, 1.1, -0.09, 0.93, 2.1, 0.05, '#41474c')
    k.box(way.x, 2.24, 0.03, 1.2, 0.08, 0.2, '#cfcdc5')
    k.box(w / 2, roof - 0.04, 0.02, w, 0.16, 0.14, '#4c4f52')
    pipe(k, w - 0.4, 0, roof - 0.1, 0.07, '#d7d5cd')
  })
  wall(k, s, [33.72, -10.6], [33.4, -17.69], { tops: low, bands: white, ops: [opening(3.6, 1, 0.05, 2.15, 0.12)] }, (w) => {
    k.box(3.6, 1.1, -0.09, 0.98, 2.1, 0.05, '#41474c')
    k.box(w / 2, low - 0.02, 0.02, w, 0.14, 0.12, '#4c4f52')
  })
}

/** Brick rear: a long spur and the backs of the upper floor over flat single-storey stores. */
function rear(k: Kit, s: Site) {
  const red: Bands = [[99, coat('brick:#9d5a45')]],
    store: Bands = [[99, coat('brick:#8b6351')]]
  const glaze = (o: Opening) => {
    sheet(k, o.x - o.w / 2, o.x + o.w / 2, o.low, o.top, -0.09, 'glass:#4d575f')
    for (const t of [-1, 0, 1]) k.box(o.x + (t * (o.w - 0.05)) / 2, (o.low + o.top) / 2, -0.06, 0.05, o.top - o.low, 0.06, '#dddcd6')
    for (const y of [o.low + 0.025, o.top - 0.025]) k.box(o.x, y, -0.06, o.w, 0.05, 0.06, '#dddcd6')
    k.box(o.x, o.low - 0.05, 0.02, o.w + 0.16, 0.08, 0.14, 'portland:#b8ad99')
  }
  const run = (p: Vec2, q: Vec2, at: number[], base: number | null = low - 0.1) => {
    const ops = at.map((x) => opening(x, 1.3, 3.95, 5.05, 0.1))
    wall(k, s, p, q, { tops: roof, bands: red, ops, base: base ?? undefined }, (w) => {
      ops.forEach(glaze)
      k.box(w / 2, roof - 0.03, 0.03, w + 0.06, 0.14, 0.12, '#4c4f52')
    })
  }
  run([33.72, -10.6], [27.2, -10.6], [1.6, 4.4])
  run([27.2, -10.6], [27.2, -7.3], [])
  run([27.2, -7.3], [16.5, -7.3], [1.8, 5.2, 8.6])
  run([16.5, -7.3], [16.52, -16.87], [2, 5.2])
  run([16.52, -16.87], [16.7, -22.74], [2.6], null)
  run([16.7, -22.74], [9.7, -22.65], [1.9, 5], null)
  run([9.7, -22.65], [9.72, -15.86], [2.4], null)
  run([9.72, -15.86], [9.72, -7.3], [2.2, 5.6])
  run([9.72, -7.3], [0, -7.3], [2.2, 5.4, 8.2])
  wall(k, s, [0, -7.3], [0, 0], { tops: roof, bands: [[99, coat('painted:#dcdbd6')]] })
  const gate = opening(4, 2.2, 0.05, 2.4, 0.12)
  const shut = (o: Opening) => {
    sheet(k, o.x - o.w / 2, o.x + o.w / 2, o.low, o.top, -0.1, '#55605c')
    for (let i = 1; i < 12; i++) k.box(o.x, o.low + (i * (o.top - o.low)) / 12, -0.09, o.w, 0.03, 0.02, '#65716c')
  }
  wall(k, s, [33.4, -17.69], [16.51, -16.87], { tops: low, bands: store, ops: [gate, { ...gate, x: 11.5 }] }, (w) => {
    shut(gate)
    shut({ ...gate, x: 11.5 })
    k.box(w / 2, low - 0.02, 0.02, w, 0.14, 0.12, '#4c4f52')
  })
  wall(k, s, [9.72, -15.86], [-0.32, -15.84], { tops: low, bands: store, ops: [gate] }, (w) => {
    shut(gate)
    k.box(w / 2, low - 0.02, 0.02, w, 0.14, 0.12, '#4c4f52')
  })
  wall(k, s, [-0.32, -15.84], [0, -7.3], { tops: low, bands: store })
  for (const ring of [
    [[0, 0], [29.91, 0], [33.86, -7.3], [0, -7.3]],
    [[29.91, 0], [34, -4.54], [33.86, -7.3]],
    [[27.2, -7.3], [33.86, -7.3], [33.72, -10.6], [27.2, -10.6]],
    [[9.72, -7.3], [16.5, -7.3], [16.7, -22.74], [9.7, -22.65]],
  ] as Vec2[][])
    lid(k, s, ring, roof, felt)
  for (const ring of [
    [[-0.05, -7.3], [9.72, -7.3], [9.72, -15.86], [-0.32, -15.84]],
    [[16.5, -7.3], [27.2, -7.3], [27.2, -17.39], [16.51, -16.87]],
    [[27.2, -10.6], [33.72, -10.6], [33.4, -17.69], [27.2, -17.39]],
  ] as Vec2[][])
    lid(k, s, ring, low, felt)
  for (const [x, z, y] of [
    [6, -3.4, roof],
    [19.5, -4, roof],
    [28.6, -4.6, roof],
    [4.5, -11, low],
    [21.5, -12, low],
  ]) {
    k.box(x, y + 0.3, z, 1.3, 0.55, 0.95, 'metal:#a0a4a6')
    k.cyl(x, y + 0.6, z, 0.3, 0.3, 0.07, 'metal:#55595b', 12)
  }
}

const model: BuildingDetail = {
  id: 'w1037936460',
  name: '31-39 Burleigh Street',
  view: [1090.2, -177.8, 1095.8, -183.2, 3],
  mass(k, site) {
    onFront(k, site, 8, (s) => {
      shops(k, s)
      side(k, s)
      k.at(0, 0.04, -0.06, 0, () => scopeDisplay(k))
      rear(k, s)
    })
    return true
  },
}
export default model
