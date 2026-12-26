import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, sheet } from '../regional/homeFinish'
import { door, eavesBoard, onFront, opening, ridge, sash, sill, slope, stack, wall, type Bands, type Site } from '../regional/gwydirParts'
import { shopWindow } from '../regional/burleighRowParts'
import { black, fascia, flank, keyed, lobby, pilaster, slates, sooty, strip } from '../regional/norfolkWestParts'
import type { BuildingDetail } from './types'

// 11 Norfolk Street, a shop that stands empty in OpenStreetMap (October 2026). Its board stays blank.
// The maroon shopfront, the white door and the grey-blue sash are at the edge of the photograph of
// 9 Norfolk Street, January 2026, on
// https://capturingcambridge.org/petersfield/norfolk-street/9-norfolk-street/. The yellow brick with its
// stone heads and the east flank are in the photographs of 11 September 2020 there and on
// https://capturingcambridge.org/petersfield/norfolk-street/13-norfolk-street/. The width of the
// window and the back are estimates.
const yellow = coat('gault:#cbb27a'),
  buff = '#cdb890',
  maroon = '#6e1f2d',
  slate = '#50636b'
const eaves = 9.95,
  top = 11.35,
  mid = -3.45,
  back = -7.2,
  low = 9.5

function shop(k: Kit, s: Site) {
  const W = s.width,
    foot = s.foot([0, 0], [W, 0]),
    floor = s.grade(2.9, 0.3) + 0.14,
    head = 3.24
  strip(k, s, [0, 0], [W, 0], [0.3, 2.4], { tops: 0.62, bands: [[99, coat('brick:#7c4334')]] })
  k.at(0, 0, 0, 0, () => {
    shopWindow(k, [0.3, 2.4], [0.7, head], { frame: maroon, panes: 2, deep: 0.45, seed: 3, back: '#cfcdc6', stock: false })
    // White curtain hung across the empty window.
    for (let i = 0; i < 14; i++) k.box(0.42 + i * 0.143, 1.98, -0.24 - (i % 2) * 0.035, 0.12, 2.4, 0.03, i % 2 ? '#dedbd2' : '#efede6')
    k.box(1.35, 2.72, -0.015, 2.1, 0.06, 0.08, maroon)
  })
  k.box(1.35, 0.67, 0.03, 2.16, 0.1, 0.18, maroon)
  // Lobby with a tiled floor and a white half-glazed door.
  lobby(k, [2.4, 3.24], [floor, head], 0.7, maroon, { foot, floor: 'stone:#8d857b', tiles: ['#b5856a', '#d2b59b'] })
  const o = opening(2.82, 0.84, floor, head, 0.7)
  door(k, o, { paint: '#e9e8e4', frame: maroon, over: 0.72, kind: 'plain', step: false })
  sheet(k, 2.56, 3.08, floor + 0.92, floor + 1.98, -0.65, 'glass:#42597a')
  k.box(2.82, floor + 0.7, -0.64, 0.26, 0.05, 0.02, '#4a4436')
  pilaster(k, 0.16, 0.3, [foot, head], maroon, { out: 0.12, foot: 0.4 - foot })
  pilaster(k, W - 0.17, 0.33, [foot, head], maroon, { out: 0.12, foot: 0.4 - foot })
  fascia(k, [0, W - 0.02], [head, 3.6], dim(maroon, 0.9), { cornice: maroon, out: 0.12, crown: 0.2, over: 0.18, flash: 0.22 })
}

function front(k: Kit, s: Site) {
  const W = s.width
  const bands: Bands = [[99, yellow]],
    ops = [0.95, 2.62].flatMap((x) => [opening(x, 0.86, 4.66, 6.52, 0.14), opening(x, 0.84, 7.52, 9.22, 0.14)])
  wall(k, s, [0, 0], [W, 0], { base: 3.65, tops: eaves, bands, ops }, () => {
    for (const o of ops) {
      sash(k, o, { frame: slate })
      keyed(k, o, buff)
      sill(k, o, slate, 0.09, 0.12, 0.08)
    }
    k.cyl(1.78, 8.75, 0.02, 0.11, 0.11, 0.04, '#7d3a34', 10, Math.PI / 2)
    k.box(3.3, 4.2, 0.04, 0.24, 0.24, 0.08, '#d9d6cd', 0, 0, Math.PI / 4)
  })
}

function sides(k: Kit, s: Site) {
  const [A, , C, D] = s.ring
  const w: Vec2 = [C[0] + ((D[0] - C[0]) * back) / D[1], back],
    e: Vec2 = [(A[0] * back) / A[1], back]
  // East flank over the roof of 13, with the stack at the ridge.
  flank(k, s, e, [0, 0], [[0, low], [mid - back, top + 0.03], [Math.hypot(e[0], back), eaves]], sooty)
  stack(k, {
    x: 0.36 + (A[0] * -3.2) / A[1],
    z: -3.3,
    wide: 0.62,
    long: 1.9,
    low: 10.4,
    top: 12.3,
    pots: 4,
    tall: 0.16,
    brick: sooty,
    clay: '#8c4a3a',
  })
  const ops = [opening(1.0, 0.9, 7.4, 8.8), opening(2.5, 0.9, 7.4, 8.8)]
  wall(k, s, w, e, { tops: low, bands: [[99, sooty]], ops }, () => {
    for (const o of ops) {
      sash(k, o)
      sill(k, o, '#b7ad9a')
    }
  })
  // Two-storey rooms behind under a lean-to roof.
  const [high, eave] = [5.4, 4.6]
  const yard = [opening(1.1, 0.9, 3.1, 4.3), opening(2.6, 1.0, 1.1, 2.3), opening(1.0, 0.9, s.grade(D[0] - 1, D[1] - 0.4) + 0.08, 2.2)]
  wall(k, s, D, A, { tops: eave, bands: [[99, sooty]], ops: yard }, () => {
    for (const o of yard.slice(0, 2)) {
      sash(k, o)
      sill(k, o, '#b7ad9a')
    }
    door(k, yard[2], { paint: '#54443a' })
  })
  const n = Math.hypot(D[0] - w[0], D[1] - w[1])
  wall(k, s, w, D, { tops: [[0, high], [n, eave]], bands: [[99, sooty]] })
  slope(k, s, [[D[0], eave - 0.05, D[1] - 0.18], [A[0], eave - 0.05, A[1] - 0.18], [e[0], high, back], [w[0], high, back]], slates, eave)
  eavesBoard(k, D, A, eave, { trim: black, gutter: black, out: 0.18, drop: 0.05 })
}

function roof(k: Kit, s: Site) {
  const [A, , C, D] = s.ring
  const W = C[0],
    over = 0.3,
    t = (top - eaves) / -mid,
    b = (top - low) / (mid - back),
    xw = W + ((D[0] - W) * back) / D[1],
    xe = (A[0] * back) / A[1],
    m = (A[0] * mid) / A[1],
    n = W + ((D[0] - W) * mid) / D[1]
  slope(k, s, [[-0.06, eaves - over * t, over], [W, eaves - over * t, over], [n, top, mid], [m - 0.06, top, mid]], slates, eaves)
  slope(k, s, [[m - 0.06, top, mid], [n, top, mid], [xw, low - 0.2 * b, back - 0.2], [xe - 0.06, low - 0.2 * b, back - 0.2]], slates, low)
  ridge(k, [m, top, mid], [n, top, mid], '#4c4d50')
  eavesBoard(k, [0, 0], [W, 0], eaves, { trim: black, gutter: black, out: over, drop: over * t, ends: [0.1, 0] })
  eavesBoard(k, [xw, back], [xe, back], low, { trim: black, gutter: black, out: 0.2, drop: 0.2 * b })
}

const model: BuildingDetail = {
  id: 'w134383288',
  name: '11 Norfolk Street',
  view: [1167.2, -116.6, 1165.5, -109.6, 3.6],
  mass(k, building) {
    onFront(k, building, 1, (s) => {
      shop(k, s)
      front(k, s)
      sides(k, s)
      roof(k, s)
    })
    return true
  },
}
export default model
