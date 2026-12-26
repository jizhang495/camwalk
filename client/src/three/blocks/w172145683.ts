import type { Kit } from '../kit'
import { arch, archedDoor, coat, deck, door, endWall, front, grade, gutter, iron, placed, range, roof, smallPanes, stack, type Look, type Sash, type Vec2 } from '../regional/causewayParts' // prettier-ignore
import { oldSlate, skirting } from '../regional/newmarketNorthParts'
import { cottages, shop } from '../regional/newmarketNorthPlan'
import { downpipe } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// 1 to 7 Newmarket Road: the rounded corner shop at Parsonage Street and three cottages.
//
// Seen: https://www.geograph.org.uk/photo/8420152 (21 August 2026), and the
// row beside the Burleigh Arms in https://www.geograph.org.uk/photo/5365025 (2017) and
// https://www.geograph.org.uk/photo/797176 (2007): grey, yellow and brown gault, small-paned sashes,
// arched doors with brick rings, and the dark curved shopfront without a name on its fascia.
// Measured: party lines, eaves, ridges and stacks in the Environment Agency survey of 11 December 2019.
// Estimates: the flank, the rear and the exact place of each opening.
const look = (brick: string): Look => ({ brick: coat(brick), red: coat('gault:#a8926a'), stone: '#8d8471', frame: '#f1efe8' }) // prettier-ignore
const one = look('gault:#8a7d65'),
  three = look('gault:#ada07c'),
  five = look('gault:#8b7f69'),
  seven = look('gault:#7e7464')
const timber = '#3a3f43',
  bay: Look = { ...one, stone: '#c6b795' }
const pane = (x: number, low: number, top: number, w = 0.92): Sash => ({ x, w, low, top, cols: 3, rows: 2 })
/** Line of the walls of No 1 from its yard round the corner to No 3. */
const yard: Vec2 = [-2.8, 7.75],
  bend: Vec2 = [-1.45, 1.55],
  curve: Vec2[] = [0, 0.25, 0.5, 0.75, 1].map((t) => {
    const [a, b, c] = [(1 - t) ** 2, 2 * t * (1 - t), t * t]
    return [bend[0] * a - 1.12 * b + 0.52 * c, bend[1] * a]
  })

/** Arched door with two rings of brick, white imposts and a fanlight. */
function cottageDoor(k: Kit, x: number, foot: number, paint: string, wide = 0.95) {
  const spring = foot + 2.15,
    rise = wide / 2 - 0.02
  door(k, { x, w: wide, foot, top: spring, paint, fan: rise - 0.02, bars: 3, style: 'four', frame: '#efeee8' })
  arch(k, { x, w: wide + 0.46, sill: foot, head: spring + rise + 0.23, rise: rise + 0.23 }, 0.13, '#81745a')
  for (const s of [-1, 1]) k.box(x + s * (wide / 2 + 0.06), spring - 0.02, 0.03, 0.2, 0.12, 0.1, '#e9e6dc')
}

function cornerShop(k: Kit) {
  const top = 6.95,
    floor = 3.3
  // Flank on Parsonage Street: a sash over a dark door, a street plate and two meter boxes.
  front(k, yard, bend, top, bay, {
    sashes: [{ ...pane(3.9, 4.15, 5.75), head: 'stone' }],
    doors: [{ x: 4.05, w: 0.95, foot: 0.05, top: 2.4, deep: 0.16 }],
    more: (w) => {
      door(k, { x: 4.05, w: 0.95, foot: 0.05, top: 2.4, paint: timber, style: 'six', frame: timber })
      k.box(4.05, 2.55, 0.015, 1.3, 0.26, 0.06, bay.stone)
      for (const x of [2.5, 3]) k.box(x, 0.75, 0.09, 0.42, 0.62, 0.2, '#a3a6a5')
      k.sign(5.25, 3.35, 0.03, 0.95, 0.24, 'PARSONAGE STREET', '#f1efe7', '#1d1e1e', 0, { font: 'Arial,sans-serif', weight: 700, height: 0.52, border: true }) // prettier-ignore
      k.sign(5.25, 3.17, 0.03, 0.95, 0.12, 'LEADING TO BRUNSWICK COTTAGES', '#f1efe7', '#1d1e1e', 0, { font: 'Arial,sans-serif', weight: 600, height: 0.6, border: false }) // prettier-ignore
      downpipe(k, w - 0.3, top - 0.3, 0, '#7d8183')
      crown(k, w)
    },
  })
  const line = [...curve, [4.7, 0.0] as Vec2]
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]],
      straight = i === line.length - 1
    front(k, a, b, top, bay, {
      base: floor,
      sashes: straight ? [{ ...pane(2.1, 4.15, 5.75), head: 'stone' }] : [],
      more: (w) => {
        if (i === 3) {
          // The sash in the curve is as wide as the piece allows.
          k.box(0, 4.95, 0.0, 0.94, 1.66, 0.05, '#f1efe8')
          k.at(0, 0, 0.09, 0, () => smallPanes(k, 0, 0.86, 4.17, 5.73, 1, 3, 4, -0.07, '#f1efe8'))
          k.box(0, 5.88, 0.0, 1.25, 0.26, 0.1, bay.stone)
          k.box(0, 4.08, 0.03, 1.06, 0.1, 0.2, bay.stone)
        }
        crown(k, w)
      },
    })
    front(k, a, b, floor, { ...one, brick: { tint: timber, gain: 1, scale: 1 } }, { more: (w) => shopSide(k, w, i, straight) }) // prettier-ignore
  }
  deck(k, [bend, ...curve.slice(1), [4.7, 0.1], [4.7, 8.6], [-2.95, 8.5], yard], 6.45, '#6b6d6c')
  roof(k, { u: [-1.05, 4.7], v: [0.75, 8.4], along: 'u', eaves: 6.5, ridge: 8.35, at: 4.6, ends: ['hip', 'plain'], hip: 2.4, over: 0.02, cover: oldSlate, gutter: false }) // prettier-ignore
  front(k, [4.7, 8.6], [-2.95, 8.5], 6.9, one, { sashes: [pane(2, 4, 5.5), pane(5.2, 4, 5.5), pane(5.2, 1.1, 2.7)] })
  front(k, [-2.95, 8.5], yard, 6.9, one)
}
/** Stone band and coping at the head of the corner. */
function crown(k: Kit, w: number) {
  k.box(w / 2, 6.62, 0.015, w + 0.02, 0.24, 0.07, bay.stone)
  k.box(w / 2, 6.98, -0.1, w + 0.05, 0.08, 0.36, '#a89c80')
}
/** Painted shopfront: glazed doors in the curve, a wide window with small panes beside them. */
function shopSide(k: Kit, w: number, i: number, straight: boolean) {
  const glass = (x: number, wide: number, low: number, high: number) =>
    k.box(x, (low + high) / 2, 0.012, wide, high - low, 0.03, 'glass:#36414b')
  k.box(w / 2, 3.1, 0.05, w + 0.03, 0.4, 0.14, timber)
  k.box(w / 2, 3.33, 0.1, w + 0.08, 0.09, 0.3, '#2f3437')
  k.box(w / 2, 2.86, 0.06, w + 0.05, 0.07, 0.18, '#2f3437')
  if (straight) {
    smallPanes(k, 2.1, 2.7, 0.75, 2.72, 3, 2, 4, 0.03, '#4a5055')
    k.box(2.1, 0.68, 0.07, 2.8, 0.1, 0.22, '#2f3437')
    for (const x of [1.2, 2.1, 3]) k.box(x, 0.38, 0.02, 0.76, 0.4, 0.04, '#454b50')
    // Fluted pilaster at the bend and the white one at the end.
    for (const [x, tint] of [[0.42, timber], [w - 0.22, '#e8e6de']] as const) {
      k.box(x, 1.45, 0.05, 0.34, 2.78, 0.14, tint)
      for (let j = -2; j < 3; j++) k.box(x + j * 0.06, 1.55, 0.13, 0.03, 2.2, 0.02, tint)
      k.box(x, 0.2, 0.07, 0.4, 0.4, 0.2, tint)
      k.box(x, 2.78, 0.1, 0.42, 0.14, 0.24, tint)
    }
    return
  }
  const leaf = i === 2 || i === 3
  glass(w / 2, w - 0.2, leaf ? 0.95 : 0.75, leaf ? 2.1 : 2.72)
  if (leaf) glass(w / 2, w - 0.2, 2.25, 2.72)
  k.box(w / 2, leaf ? 2.17 : 0.7, 0.03, w, 0.07, 0.07, '#4a5055')
  k.box(w / 2, 0.42, 0.012, w - 0.2, leaf ? 0.62 : 0.4, 0.04, '#454b50')
  for (const x of [0.035, w - 0.035]) k.box(x, 1.4, 0.02, 0.07, 2.75, 0.07, '#4a5055')
  if (leaf) k.ball(i === 2 ? w - 0.13 : 0.13, 1.05, 0.07, 0.035, 0.035, 0.035, 'metal:#b39a5c')
}

/** Nos 3, 5 and 7. A cottage front with its sashes and the arched door. */
function fronts(k: Kit, ground: (u: number) => number, high: (u: number) => number) {
  const way = (x: number, foot: number) => archedDoor(x, 0.95, foot, foot + 2.15, 0.455)
  front(k, [4.7, 0], [13.5, 0], 6.9, three, {
    sashes: [pane(2.3, 1.05, 2.7), pane(7.9, 1.05, 2.7), pane(2.3, 4.1, 5.65), pane(7.6, 4.1, 5.65)],
    doors: [way(5.5, ground(10.2) + 0.1)],
    more: (w) => {
      cottageDoor(k, 5.5, ground(10.2) + 0.1, '#33393a')
      downpipe(k, 3.5, 6.7, 0, iron)
      skirting(k, 0, w, (x) => ground(x + 4.7), 0.28, '#756b57', [[5, 6]], 0.012)
      k.box(w / 2, 6.72, 0.03, w, 0.1, 0.09, three.red.tint)
    },
  })
  return () => {
    front(k, [0, 0], [8.4, 0], 6.6, five, {
      sashes: [pane(2.9, 0.95, 2.6), pane(2.9, 3.95, 5.5), pane(6.3, 3.95, 5.5)],
      doors: [way(6.3, high(6.3) + 0.1)],
      more: (w) => {
        cottageDoor(k, 6.3, high(6.3) + 0.1, '#a9c0a4')
        downpipe(k, 0.12, 6.4, 0, iron)
        skirting(k, 0, w, high, 0.25, '#665e4e', [[5.8, 6.8]], 0.012)
      },
    })
    front(k, [8.4, 0], [16.62, 0], 6.6, seven, {
      sashes: [pane(1.6, 0.95, 2.6), pane(1.6, 3.95, 5.5), pane(6.1, 3.95, 5.5)],
      doors: [way(6, high(14.4) + 0.1)],
      more: (w) => {
        cottageDoor(k, 6, high(14.4) + 0.1, '#a9c0a4')
        k.box(6, 3.4, 0.012, 2.9, 0.36, 0.05, '#bfa67c')
        downpipe(k, 0.1, 6.4, 0, iron)
        skirting(k, 0, w, (x) => high(x + 8.4), 0.32, '#3b3936', [[5.5, 6.5]])
      },
    })
  }
}

export default {
  id: shop.id,
  name: '1 to 7 Newmarket Road',
  view: [1007.5, -450.2, 1009.8, -461.6, 3.8],
  eaves: 6.9,
  roofRise: 2,
  aliases: ['3 Newmarket Road', '5 Newmarket Road', '7 Newmarket Road'],
  mass: (k, b) => {
    const low = grade(k, b, shop),
      high = grade(k, b, cottages)
    let rest = () => {}
    placed(k, shop, () => {
      cornerShop(k)
      rest = fronts(k, (u) => low(u, -0.25), (u) => high(u, -0.25))
      roof(k, { u: [4.7, 13.5], v: [0, 9.4], along: 'u', eaves: [6.9, 7.1], ridge: 8.9, at: 5.2, ends: ['plain', 'gable'], verge: 0.06, over: 0.18, cover: oldSlate, board: '#3a3c3d', gutter }) // prettier-ignore
      const line: Vec2[] = [[0, 6.9], [5.2, 8.9], [9.4, 7.1]] // prettier-ignore
      endWall(k, 4.7, -1, line, one, 6)
      front(k, [4.7, 9.4], [4.7, 8.6], 7, one)
      endWall(k, 13.5, 1, line, three)
      front(k, [13.5, 9.4], [4.7, 9.4], 7.1, three, { sashes: [2, 6.5].flatMap((x) => [pane(x, 4.2, 5.7), pane(x, 1.1, 2.7)]) }) // prettier-ignore
      stack(k, { u: [4.15, 4.95], v: [2.6, 5.4], foot: 6.4, top: 10.1, brick: one.brick, flare: 0.12, pots: 8, rows: 2, high: 0.55, tint: '#9c8f7a' }) // prettier-ignore
      stack(k, { u: [13.15, 13.85], v: [3.2, 5], foot: 6.8, top: 9.9, brick: three.brick, flare: 0.1, pots: 4, high: 0.5, tint: '#a5917a' }) // prettier-ignore
    })
    placed(k, cottages, () => {
      rest()
      const [w, back] = [16.62, 6.7]
      roof(k, { u: [0, w], v: [0, back], along: 'u', eaves: [6.6, 6], ridge: 7.75, at: 3.9, ends: ['plain', 'plain'], over: 0.18, cover: oldSlate, board: '#3a3c3d', gutter }) // prettier-ignore
      endWall(k, w, 1, [[0, 6.6], [3.9, 7.75], [back, 6]], seven) // prettier-ignore
      front(k, [w, back], [0, back], 6, five, { sashes: [1.6, 5, 14.6].flatMap((x) => [pane(x, 3.8, 5.2), pane(x, 1, 2.6)]) }) // prettier-ignore
      range(k, { u: [2.9, 8.1], v: [back, 11], look: five, along: 'v', eaves: 5.4, ridge: 6.7, ends: ['plain', 'gable'], over: 0.14, skip: ['front'], cover: oldSlate, sashes: { back: [pane(1.4, 3.4, 4.7), pane(3.8, 3.4, 4.7), pane(1.4, 1, 2.5)] } }) // prettier-ignore
      stack(k, { u: [11.6, 12.4], v: [3.2, 5], foot: 6.8, top: 9.6, brick: seven.brick, flare: 0.16, pots: 4, high: 0.75, tint: '#8b8a86' }) // prettier-ignore
      k.box(3.4, 7.28, -2.4, 0.9, 0.05, 1.2, 'glass:#4c5a64', -0.29)
    })
    return true
  },
} satisfies BuildingDetail
