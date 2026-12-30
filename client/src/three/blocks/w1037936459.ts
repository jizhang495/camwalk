import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { board, onEdge, onFront, opening, pipe, pitch, ridge, sash, slope, wall, type Bands, type Site } from '../regional/gwydirParts'
import { coat, sheet } from '../regional/homeFinish'
import { lid } from '../regional/sixSixParts'
import { quoins, shopDoor, shopWindow } from '../regional/burleighRowParts'
import { comicStore } from './burleighComics'
import type { BuildingDetail } from './types'

// 26 to 30 Burleigh Street, a red brick shop of about 1900: buff quoins and window dressings, three
// attic gables with finials, a blank gable with a square pier over its lower neighbours, and a white
// shop surround. Forbidden Planet is on the fascia in November 2021 and on the gable in October 2016.
// Later tenants were not checked.
// https://www.geograph.org.uk/photo/7036340 (Mr Addlepated, 29 October 2021, shopfront)
// https://www.geograph.org.uk/photo/5337061 (N Chadwick, 27 October 2016, gable)
// https://www.geograph.org.uk/photo/4312679 (N Chadwick, 30 October 2014, gable and row)
// Eaves, ridge and the flat rear are from the 1 m survey. The number of bays follows the three
// finials that both street views show. The right-hand shop window and the rear are estimates.
const bricks = coat('brick:#a9503a'),
  rearBrick = coat('brick:#94604c')
const brick: Bands = [[99, bricks]],
  plain: Bands = [[99, rearBrick]]
const slates = coat('slate:#5d6064')
const buff = 'portland:#cdbd97',
  white = '#e6e4dd',
  wood = '#efede6'
const right = 11.72,
  shop = 4.5,
  eaves = 9.35,
  top = 11.5,
  ridgeAt = 4.1,
  back = 8,
  pitchOf = (top - eaves) / ridgeAt,
  rear = top - pitchOf * (back - ridgeAt)
const bays = [2.1, 5.95, 9.75]

function front(k: Kit, s: Site) {
  const ops = bays.flatMap((x) => [opening(x, 1.18, 4.92, 6.78, 0.12), opening(x, 1.18, 7.25, 8.85, 0.12)])
  wall(k, s, [0, 0], [right, 0], { tops: eaves, bands: brick, ops, base: shop - 0.1 }, () => {
    for (const o of ops) {
      sash(k, o, { frame: wood, lights: 1, glass: 'glass:#59626a' })
      quoins(k, o.x - o.w / 2, [o.low, o.top], -1, buff, 0.24, 0.15)
      quoins(k, o.x + o.w / 2, [o.low, o.top], 1, buff, 0.24, 0.15)
      k.box(o.x, o.top + 0.12, 0.02, o.w + 0.36, 0.24, 0.09, buff)
      k.box(o.x, o.low - 0.07, 0.05, o.w + 0.42, 0.13, 0.2, buff)
    }
    quoins(k, 0.01, [shop, eaves - 0.1], 1, buff)
    quoins(k, right - 0.01, [shop, eaves - 0.1], -1, buff)
    k.box(right / 2, eaves - 0.2, 0.05, right, 0.2, 0.14, 'brick:#8f4532')
    k.box(right / 2, 7.04, 0.015, right, 0.08, 0.05, buff)
    for (const x of [4.02, 7.85]) pipe(k, x, shop, eaves - 0.1, 0.09)
  })
}

/** Gabled attic window on the wall head. */
function attic(k: Kit, x: number, s: Site) {
  const half = 0.86,
    low = eaves - 0.05,
    high = 10.45,
    peak = 11.42,
    z = 0.04
  const o = opening(x, 1.0, 9.42, 10.42, 0.1)
  const line: Vec2[] = [
    [0, high],
    [half, peak],
    [2 * half, high],
  ]
  wall(k, s, [x - half, z], [x + half, z], { tops: line, bands: brick, ops: [{ ...o, x: half }], base: low }, () => {
    sash(k, { ...o, x: half }, { frame: wood, lights: 2, glass: 'glass:#59626a' })
    k.box(half, 10.5, 0.02, 1.3, 0.16, 0.08, buff)
    k.box(half, 9.38, 0.04, 1.3, 0.1, 0.14, buff)
    for (const t of [-1, 1]) {
      const run = Math.hypot(half + 0.14, peak - high + 0.16)
      k.box(half + (t * (half + 0.14)) / 2, (peak + high - 0.16) / 2 + 0.04, 0.1, run, 0.15, 0.06, wood, 0, 0, -t * Math.atan2(peak - high + 0.16, half + 0.14))
    }
  })
  const deep = (y: number) => -(y - eaves) / pitchOf - 0.12
  for (const t of [-1, 1]) {
    const X = x + t * half
    k.tri([X, low, z], [X, high, z], [X, high, deep(high)], bricks.tint, undefined, [bricks.gain, bricks.gain, bricks.gain])
    const e = x + t * (half + 0.14),
      y = high - 0.16
    slope(k, s, [[e, y, 0.16], [x, peak + 0.05, 0.16], [x, peak + 0.05, deep(peak)], [e, y, deep(y)]], slates, y)
  }
  k.rod(x, peak + 0.07, 0.16, x, peak + 0.07, deep(peak), 0.05, '#6b6d70', 6)
  k.cyl(x, peak + 0.2, 0.12, 0.02, 0.04, 0.34, '#3b3230', 6)
  k.ball(x, peak + 0.4, 0.12, 0.075, 0.075, 0.075, '#3b3230')
  k.cyl(x, peak + 0.52, 0.12, 0.004, 0.02, 0.18, '#3b3230', 5)
}

/** Blank gable over the lower shops, with a coping, a pier and the painted board. */
function gable(k: Kit, s: Site) {
  const up = 0.28
  const line: Vec2[] = [
    [0, eaves + up],
    [ridgeAt, top + up],
    [back, rear + up],
  ]
  wall(k, s, [right, 0], [right, -back], { tops: line, bands: brick, base: 3.2 }, () => {
    quoins(k, 0.01, [shop - 0.3, eaves], 1, buff)
    for (const [a, b] of [
      [line[0], line[1]],
      [line[1], line[2]],
    ])
      k.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.03, -0.12, Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.05, 0.08, 0.34, buff, 0, 0, Math.atan2(b[1] - a[1], b[0] - a[0]))
    k.box(1.6, 10.55, -0.16, 0.95, 1.5, 0.36, bricks.tint)
    k.box(1.6, 11.34, -0.16, 1.05, 0.1, 0.46, 'brick:#8f4532')
    k.box(4.3, 9.35, 0.035, 3.7, 1.35, 0.07, '#e9e9e6')
    board(k, 4.3, 9.35, 0.075, 3.66, 1.3, (c, W, H) => {
      c.fillStyle = '#eeeeeb'
      c.fillRect(0, 0, W, H)
      c.fillStyle = '#17181a'
      c.font = `800 ${Math.round(H * 0.33)}px "Arial Black",Arial,sans-serif`
      c.fillText('FORBIDDEN', W / 2, H * 0.27, W * 0.86)
      c.fillText('PLANET', W / 2, H * 0.75, W * 0.62)
      c.fillStyle = '#c4202c'
      c.fillRect(W * 0.07, H * 0.48, W * 0.86, H * 0.045)
    }, { scale: 220 })
  })
  // Inner face of the coping wall and the party wall on the other side.
  onEdge(k, [right - 0.3, -back], [right - 0.3, 0], () => {
    for (const [a, b] of [
      [[0, rear], [back - ridgeAt, top]],
      [[back - ridgeAt, top], [back, eaves]],
    ] as [Vec2, Vec2][]) {
      k.tri([a[0], a[1] - 0.2, 0], [b[0], b[1] - 0.2, 0], [b[0], b[1] + up, 0], bricks.tint)
      k.tri([a[0], a[1] - 0.2, 0], [b[0], b[1] + up, 0], [a[0], a[1] + up, 0], bricks.tint)
    }
  })
  wall(k, s, [0, -back], [0, 0], { tops: line.map(([x, y]): Vec2 => [back - x, y - up + 0.04]).reverse(), bands: brick })
}

/** White surround with two cornices, displays on each side and the recessed doors between them. */
function shopfront(k: Kit) {
  const w = right + 0.28,
    foot = -0.35
  for (const [l, r] of [
    [0.02, 0.55],
    [5.02, 5.52],
    [w - 0.5, w],
  ]) {
    const x = (l + r) / 2
    k.box(x, (3 + foot) / 2, 0.03, r - l, 3 - foot, 0.3, white)
    k.box(x, 0.2, 0.05, r - l + 0.05, 0.9, 0.32, white)
    k.box(x, 2.94, 0.06, r - l + 0.06, 0.12, 0.34, white)
    // Scrolled bracket under the upper cornice.
    k.box(x, 4.16, 0.17, (r - l) * 0.8, 0.62, 0.2, white)
    k.cyl(x, 4.36, 0.28, 0.12, 0.12, (r - l) * 0.84, white, 10, 0, Math.PI / 2)
    k.cyl(x, 3.98, 0.22, 0.08, 0.08, (r - l) * 0.84, white, 10, 0, Math.PI / 2)
  }
  k.box(w / 2, 3.28, 0.02, w, 0.62, 0.2, white)
  k.box(w / 2, 3.64, 0.1, w + 0.06, 0.08, 0.38, white)
  for (let i = 0; i < 74; i++) k.box(0.1 + (i * (w - 0.2)) / 73, 3.575, 0.18, 0.07, 0.05, 0.09, white)
  k.box(w / 2, 4.05, 0.0, w, 0.76, 0.16, '#dcdbd6')
  k.box(w / 2, 4.47, 0.09, w + 0.1, 0.09, 0.4, white)
  k.box(w / 2, 4.54, 0.09, w + 0.12, 0.03, 0.44, 'metal:#777c80')
  for (const [l, r] of [
    [0.55, 5.02],
    [7.1, w - 0.5],
  ]) {
    k.box((l + r) / 2, (0.5 + foot) / 2, 0, r - l, 0.5 - foot, 0.2, white)
    shopWindow(k, [l, r], [0.5, 2.97], { frame: '#dfe0dd', panes: 2, clear: true })
  }
  // Doors stand back between the windows.
  k.at(0, 0.035, 0, 0, () => comicStore(k))
  k.box(6.31, 2.939, -0.926, 1.581, 0.093, 0.094, white)
  k.box(6.31, 3.0, -0.5, 1.58, 0.05, 1, '#d0cec6')
  k.box(6.31, foot / 2 + 0.02, -0.5, 1.58, -foot, 1, '#a39d92')
  k.box(5.5, 1.3, -0.5, 0.06, 3.35, 0.98, white)
  k.box(7.12, 1.3, -0.5, 0.06, 3.35, 0.98, white)
  shopDoor(k, 5.93, 0.8, [0.04, 2.9], '#3c4147', -0.92, true)
  shopDoor(k, 6.7, 0.8, [0.04, 2.9], '#3c4147', -0.92, true)
  board(k, 2.8, 3.28, 0.126, 2.5, 0.54, (c, W, H) => {
    c.fillStyle = '#e8e7e2'
    c.fillRect(0, 0, W, H)
    c.fillStyle = '#17181a'
    c.font = `800 ${Math.round(H * 0.42)}px "Arial Black",Arial,sans-serif`
    c.fillText('FORBIDDEN', W / 2, H * 0.24, W * 0.94)
    c.fillText('PLANET', W / 2, H * 0.78, W * 0.62)
    c.fillStyle = '#c4202c'
    c.fillRect(W * 0.03, H * 0.47, W * 0.94, H * 0.05)
  }, { scale: 420 })
  // The first words of the line on the upper board. The rest is out of the picture.
  k.sign(2.68, 4.05, 0.085, 3.9, 0.4, 'THE SCI-FI & CULT', 'transparent', '#22262b', 0, {
    border: false,
    font: 'Arial,sans-serif',
    weight: 700,
    height: 0.95,
    pixelsPerMetre: 200,
  })
  // White side of the shop where the next shops stand back.
  onEdge(k, [w, 0.16], [w + 0.3, -1.6], (d) => {
    k.box(d / 2, (4.4 + foot) / 2, -0.1, d, 4.4 - foot, 0.2, white)
    k.box(d / 2, 4.45, -0.08, d + 0.05, 0.1, 0.32, white)
  })
}

const model: BuildingDetail = {
  id: 'w1037936459',
  name: 'Forbidden Planet, Burleigh Street',
  aliases: ['26-30 Burleigh Street'],
  view: [1079.2, -187.7, 1077, -198.6, 4.4],
  mass(k, site) {
    onFront(k, site, 3, (s) => {
      front(k, s)
      shopfront(k)
      gable(k, s)
      for (const x of bays) attic(k, x, s)
      pitch(k, s, [0, 0], [right - 0.3, 0], { eaves, run: ridgeAt, rise: top - eaves, out: 0.2, paint: slates, trim: '#2f3032' })
      pitch(k, s, [right - 0.3, -back], [0, -back], { eaves: rear, run: back - ridgeAt, rise: top - rear, out: 0.2, paint: slates, trim: '#2f3032' })
      ridge(k, [0, top, -ridgeAt], [right - 0.3, top, -ridgeAt])
      const ops = [1.6, 4.4, 7.2].flatMap((x) => [opening(x, 1, 4.5, 5.9, 0.1), opening(x, 1, 6.9, 8.2, 0.1)])
      wall(k, s, [right, -back], [0, -back], { tops: rear, bands: plain, ops, base: 3.3 }, () => {
        for (const o of ops) {
          sash(k, o, { lights: 2 })
          k.box(o.x, o.low - 0.05, 0.03, o.w + 0.2, 0.09, 0.16, 'portland:#b9ae98')
        }
        pipe(k, 5.8, 3.6, rear - 0.1)
      })
      // Stair behind the right end, then the flat store that fills the rest of the plot.
      const [l, r, far, high] = [9.75, 12.35, -10.7, 6]
      wall(k, s, [r, -1.6], [r, far], { tops: 3.55, bands: plain })
      wall(k, s, [r, -back], [r, far], { tops: high, bands: plain, base: 3.4 })
      wall(k, s, [r, far], [l, far], { tops: high, bands: plain, base: 3.4 })
      wall(k, s, [l, far], [l, -back], { tops: high, bands: plain, base: 3.4 })
      lid(k, s, [[l - 0.05, -back + 0.1], [r + 0.05, -back + 0.1], [r + 0.05, far - 0.05], [l - 0.05, far - 0.05]], high, coat('felt:#55575a'))
      wall(k, s, [r, -back], [right, -back], { tops: high, bands: plain, base: 3.4 })
      wall(k, s, [right, -back + 0.02], [r, -back + 0.02], { tops: high, bands: plain, base: 3.4 })
      const store: Bands = [[99, coat('brick:#8f6552')]]
      wall(k, s, [r, far], [12.51, -21.21], { tops: 3.55, bands: store })
      const gate = opening(3.2, 2.4, 0.05, 2.5, 0.14),
        way = opening(7.4, 1, 0.05, 2.15, 0.12)
      wall(k, s, [12.51, -21.21], [0.14, -21.29], { tops: 3.55, bands: store, ops: [gate, way] }, (w) => {
        for (const o of [gate, way]) {
          sheet(k, o.x - o.w / 2, o.x + o.w / 2, o.low, o.top, -0.11, '#5c6266')
          for (let i = 1; i < 14; i++) k.box(o.x, o.low + (i * (o.top - o.low)) / 14, -0.1, o.w, 0.03, 0.02, '#6d7377')
        }
        k.box(w / 2, 3.52, 0.02, w, 0.14, 0.1, 'metal:#5d6163')
      })
      wall(k, s, [0.14, -21.29], [0, -back], { tops: 3.55, bands: store })
      lid(k, s, [[0, -back], [r, -back], [12.51, -21.21], [0.14, -21.29]], 3.56, coat('felt:#606265'))
      for (const [x, z] of [
        [3, -11.5],
        [6.8, -15],
      ]) {
        k.box(x, 3.85, z, 1.5, 0.5, 1.1, 'metal:#9da1a3')
        k.cyl(x, 4.14, z, 0.36, 0.36, 0.08, 'metal:#55595b', 14)
      }
    })
    return true
  },
}
export default model
