import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { rigid, type Kit } from '../kit'
import { kerbside } from './castleEndGround'
import { inn, innFront, innPlan } from './castleInnPlan'
import { cantedBay } from './castleRowParts'
import { casement, gutter, sashes, white } from './castleStreetHouses'
import { downpipe, onLine, plane, side, type Item } from './catharineParts'
import { door } from './clareDoor'
import { board, eavesBoard, pitch, ridge, stack, type Site } from './gwydirParts'
import { coat, dim, type Coat } from './homeFinish'
import { spandrels } from './homeFronts'

// The Castle Inn: a tall gault house of three storeys with a white ground floor and
// a white cottage of two storeys in one front, listed Grade II (Historic England 1111867).
// Seen: https://www.geograph.org.uk/photo/2838483 (March 2012), front across the green
// https://www.geograph.org.uk/photo/3969303 (15 March 2014), hanging sign from below
// https://www.geograph.org.uk/photo/6740180 (29 November 2019), gable and oriel at night
// https://www.geograph.org.uk/photo/7214616 (May 2022), front of the cottage
// Measured: roofs in the Environment Agency 1 m survey of 11 December 2019. Openings were
// scaled from the first view, to about 0.15 m. Estimates: the back and the small print of
// the boards, which is left out.
const brick = coat('gault:#b3a27a'),
  paint = coat('painted:#e6e2d6'),
  plinth = coat('painted:#33463f'),
  dark = coat('painted:#2f3b38'),
  tile = coat('plain:#5a4a42'),
  black = '#26292a'

/** Pub window with a segmental head in a deep moulded frame. */
const barWindow = (at: number, y: number): Item => ({
  from: at - 0.725,
  to: at + 0.725,
  low: y + 0.42,
  top: y + 2.1,
  deep: 0.12,
  arch: 0.32,
  paint: (k, o) => {
    k.box(o.x, (o.low + o.top) / 2, -0.1, o.w, o.top - o.low, 0.02, 'glass:#39434a')
    // A red half curtain on a rail
    k.box(o.x, o.low + 0.2, -0.075, o.w - 0.1, 0.36, 0.015, '#8f3b35')
    k.box(o.x, o.low + 0.39, -0.07, o.w - 0.06, 0.02, 0.02, '#b99f5a')
    const h = o.top - o.low + 0.16
    for (const s of [-1, 1]) {
      k.box(o.x + s * 0.81, o.low + h / 2 - 0.04, 0.05, 0.17, h, 0.1, '#e3dfd2')
      k.box(o.x + s * 0.81, o.top - 0.02, 0.07, 0.21, 0.16, 0.13, '#d8d3c5')
    }
    k.box(o.x, o.top + 0.17, 0.09, 1.98, 0.16, 0.18, '#e3dfd2')
    k.box(o.x, o.top + 0.28, 0.12, 2.12, 0.05, 0.26, '#3a3d3c')
    k.box(o.x, o.low - 0.06, 0.07, 1.86, 0.1, 0.2, '#e3dfd2')
  },
})
/** Narrow window with a round head and a painted hood. */
const archWindow = (at: number, y: number): Item => ({
  from: at - 0.375,
  to: at + 0.375,
  low: y + 0.42,
  top: y + 2.05,
  deep: 0.14,
  lining: '#dcd8cb',
  paint: (k, o, own) => {
    spandrels(k, o.x, o.top - o.w / 2, o.w / 2, own)
    k.box(o.x, (o.low + o.top) / 2, -0.12, o.w, o.top - o.low, 0.02, 'glass:#39434a')
    k.box(o.x, o.low + 0.2, -0.1, o.w - 0.06, 0.36, 0.015, '#8f3b35')
    k.box(o.x, o.low - 0.05, 0.05, o.w + 0.2, 0.09, 0.14, '#e3dfd2')
    for (const s of [-1, 1]) k.box(o.x + s * 0.52, y + 1.62, 0.02, 0.24, 0.08, 0.05, '#e3dfd2')
  },
})
const way = (at: number, w: number, top: number, tint: string, over = 0): Item => ({
  from: at - w / 2,
  to: at + w / 2,
  top,
  deep: 0.16,
  paint: (k, o) => door(k, o, { paint: tint, over, frame: over ? '#dcd8cb' : dim(tint, 0.8), kind: over ? 'glazed' : 'boards' }),
})
const flowers = (k: Kit, x: number, y: number, w: number) => {
  k.box(x, y + 0.02, 0.13, w + 0.12, 0.18, 0.2, black)
  for (let i = 0; i < 6; i++) k.ball(x + ((i + 0.5) / 6 - 0.5) * w, y + 0.15 + (i % 2) * 0.03, 0.14, 0.1, 0.09, 0.09, ['#5b7a3c', '#6d8a45', '#c9a63a'][i % 3])
}
const lampOver = (k: Kit, x: number, y: number) => {
  k.box(x, y, 0.09, 0.05, 0.05, 0.18, black)
  k.cyl(x, y, 0.2, 0.055, 0.055, 0.22, '#4b4e4e', 8)
}

function tall(k: Kit, s: Site) {
  const { mid, deep } = innPlan,
    y = s.grade(0.3, 0.5),
    eaves = y + 8.85,
    top = y + 11.15,
    back = deep / 2,
    line = 3.45
  // A dark plinth grows as the street falls. The white floor stands over it.
  const front: [number, Coat][] = [
    [y + 0.32, plinth],
    [y + line, paint],
    [99, brick],
  ]
  const heads = [2.1, 4.98, 7.77]
  side(k, s, [0, 0], [mid, 0], {
    tops: eaves,
    bands: front,
    items: [
      way(0.69, 0.84, y + 2.35, '#2b2f30', 0.4),
      barWindow(2.5, y),
      archWindow(5, y),
      barWindow(7.77, y),
      ...heads.flatMap((x) => [
        sashes(x, 0.9, y + 3.72, y + 5.62, { lights: 3, rows: 2, sill: white }),
        sashes(x, 0.9, y + 6.68, y + 8.42, { lights: 3, rows: 2, sill: white }),
      ]),
    ],
  }, () => {
    // Fascia between two moulded ends
    k.box(mid / 2, y + 3, 0.03, mid - 0.3, 0.8, 0.06, '#eeebe1')
    k.box(mid / 2, y + 3.45, 0.09, mid - 0.16, 0.09, 0.2, '#e3dfd2')
    k.box(mid / 2, y + 2.6, 0.05, mid - 0.26, 0.05, 0.1, '#d8d3c5')
    for (const x of [0.24, mid - 0.24]) k.box(x, y + 2.98, 0.09, 0.2, 0.84, 0.16, '#e3dfd2', 0.12)
    k.sign(4.95, y + 3.02, 0.064, 3.6, 0.5, 'THE CASTLE INN', '#eeebe1', '#23323a', 0, { font: 'Gill Sans, sans-serif', weight: 700, height: 0.78, border: false }) // prettier-ignore
    for (const x of heads) flowers(k, x, y + 3.74, 0.9)
    downpipe(k, 3.72, s.grade(3.7, 0.4), eaves - 0.12)
    for (const x of [1.0, 3.45, 6.4, 9.2]) lampOver(k, x, y + 6.15)
  })
  // Gable to the yard, dark below, with an oriel and the painted name
  side(k, s, [0.42, -7.11], [0, 0], {
    tops: [[0, eaves], [back, top], [deep + 0.12, eaves]],
    bands: [[y + 2.9, dark], [99, brick]],
  }, (n) => {
    cantedBay(k, 4.4, y + 3.55, y + 5.5, { w: 1.95, out: 0.62, hood: 0.8 })
    k.box(4.4, y + 3.0, 0.27, 1.25, 0.86, 0.54, '#2f3b38')
    k.box(4.4, y + 3.05, 0.55, 0.72, 0.6, 0.03, '#d9d6cb')
    k.box(n / 2, y + 7.12, 0.03, n - 0.3, 0.98, 0.05, '#eae6da')
    k.sign(n / 2, y + 7.1, 0.06, n - 0.7, 0.72, 'THE CASTLE INN', '#eae6da', '#3a464c', 0, { font: 'Gill Sans, sans-serif', weight: 500, height: 0.86, border: false }) // prettier-ignore
    for (const x of [1.5, n / 2, n - 1.5]) {
      k.rod(x, y + 7.75, 0.02, x, y + 8.05, 0.5, 0.018, black, 5)
      k.box(x, y + 8.03, 0.52, 0.2, 0.07, 0.12, black)
    }
    downpipe(k, n - 0.22, y - 0.05, eaves - 0.2, 0.09, black, 0.055)
  })
  side(k, s, [mid, 0], [10.07, -6.95], { tops: [[0, eaves], [back, top], [6.95, eaves]], bands: [[99, brick]] })
  side(k, s, [10.07, -6.95], [0.42, -7.11], {
    tops: eaves,
    bands: [[99, brick]],
    items: [2.4, 7].flatMap((x) => [
      sashes(x, 0.9, y + 1, y + 2.6),
      sashes(x, 0.9, y + 3.8, y + 5.5),
      sashes(x, 0.9, y + 6.6, y + 8.2),
    ]),
  })
  const slope = { eaves, rise: top - eaves, out: 0.24, paint: tile, trim: '#3a3d3c', gutter }
  pitch(k, s, [0, 0], [mid, 0], { ...slope, run: back, ends: [0.1, 0.1] })
  pitch(k, s, [mid + 0.02, -deep], [0, -deep], { ...slope, run: back, ends: [0.1, 0.1] })
  ridge(k, [-0.1, top, -back], [mid + 0.1, top, -back], '#8d8a84')
  stack(k, { x: 1.9, z: -back, wide: 0.75, long: 1.35, low: top - 0.7, top: top + 1.35, pots: 0, brick, across: true })
}

function cottage(k: Kit, s: Site) {
  const { mid, end } = innPlan,
    y = s.grade(14.5, 0.5),
    eaves = y + 5,
    top = y + 7.55,
    back = 2.75,
    deep = 5.5,
    low = y + 2.7,
    rear: Vec2 = [19.1, -10.05],
    corner: Vec2 = [10, -9.25],
    white: [number, Coat][] = [[y + 0.22, plinth], [99, paint]]
  const small = (x: number, low: number, top: number) => sashes(x, 0.76, y + low, y + top, { lights: 3, rows: 2, head: 'none', sill: '#d8d3c5' })
  side(k, s, [mid, 0], [end, 0], {
    tops: eaves,
    bands: white,
    items: [
      way(0.52, 0.8, y + 2.15, '#2f3b38'),
      small(2.45, 0.72, 2.14),
      small(7.25, 0.72, 2.14),
      small(2.45, 3, 4.36),
      small(7.25, 3, 4.36),
      way(9.2, 0.8, y + 2.1, '#5d3a34'),
    ],
  }, () => {
    for (const x of [2.45, 7.25]) flowers(k, x, y + 3.02, 0.76)
    k.box(4.85, y + 2.9, 0.04, 1.5, 1.15, 0.05, '#d9d6cb')
    k.box(4.85, y + 2.9, 0.055, 1.38, 1.03, 0.04, '#eeebe1')
    k.sign(4.85, y + 3.18, 0.078, 1.2, 0.22, 'THE CASTLE INN', '#eeebe1', '#3a464c', 0, { font: 'Gill Sans, sans-serif', weight: 600, height: 0.8, border: false }) // prettier-ignore
    for (const x of [1.1, 4.85, 8.4]) lampOver(k, x, y + 4.05)
    downpipe(k, 9.85, y - 0.35, eaves - 0.12)
  })
  // The slope behind the ridge runs on over the outshut.
  const gable = (n: number): Vec2[] => [[0, eaves], [back, top], [deep, eaves], [n, low]]
  side(k, s, [end, 0], rear, { tops: gable(Math.hypot(end - 19.1, 10.05)), bands: [[99, paint]] })
  side(k, s, rear, corner, {
    tops: low,
    bands: [[99, paint]],
    items: [casement(2.3, 1, y + 1, y + 2.1), way(4.4, 0.85, y + 2.1, '#2f3b38'), casement(6.9, 1, y + 1, y + 2.1)],
  })
  side(k, s, corner, [10.07, -6.95], { tops: [[0, low], [2.3, low + 1.4]], bands: [[99, paint]] })
  pitch(k, s, [mid, 0], [end, 0], { eaves, run: back, rise: top - eaves, out: 0.2, ends: [-0.02, 0.08], paint: tile, trim: '#d8d3c5', gutter }) // prettier-ignore
  plane(k, s, tile, eaves, [end + 0.08, eaves, -deep], [mid - 0.02, eaves, -deep], [mid - 0.02, top, -back], [end + 0.08, top, -back])
  plane(k, s, tile, low, [19.15, low - 0.1, -10.25], [9.96, low - 0.1, -9.45], [mid - 0.02, eaves, -deep], [end - 0.45, eaves, -deep])
  eavesBoard(k, rear, corner, low, { trim: '#d8d3c5', gutter, out: 0.16, drop: 0.08 })
  ridge(k, [mid, top, -back], [end + 0.08, top, -back], '#6a5f58')
  stack(k, { x: 12.6, z: -back, wide: 0.6, long: 0.9, low: top - 0.7, top: top + 1.6, pots: 2, brick: coat('brick:#8a4f3c'), across: true }) // prettier-ignore
}

/** Double board on an iron bracket where the two houses meet. */
function hangingSign(k: Kit, s: Site) {
  const x = innPlan.mid - 0.12,
    y = s.grade(0.3, 0.5) + 6.05
  k.rod(x, y, 0, x, y, 2.05, 0.022, black, 6)
  k.rod(x, y + 0.75, 0, x, y + 0.02, 1.95, 0.012, black, 5)
  k.rod(x, y - 0.55, 0, x, y, 0.62, 0.016, black, 5)
  for (const z of [1.02, 1.8]) k.rod(x, y, z, x, y - 0.13, z, 0.012, black, 5)
  k.box(x, y - 0.7, 1.41, 0.06, 1.16, 1.02, '#7f2a2c')
  board(k, x, y - 0.7, 1.41, 0.98, 1.12, (c, w, h) => {
    c.fillStyle = '#8c2f30'
    c.fillRect(0, 0, w, h)
    c.fillStyle = '#b9cfd6'
    c.fillRect(w * 0.07, h * 0.2, w * 0.86, h * 0.6)
    c.fillStyle = '#7fa257'
    c.beginPath()
    c.moveTo(w * 0.07, h * 0.62)
    c.quadraticCurveTo(w * 0.35, h * 0.42, w * 0.93, h * 0.6)
    c.lineTo(w * 0.93, h * 0.8)
    c.lineTo(w * 0.07, h * 0.8)
    c.fill()
    c.fillStyle = '#b2705a'
    c.fillRect(w * 0.18, h * 0.38, w * 0.16, h * 0.18)
    c.fillStyle = '#8f9490'
    for (const [l, top, wide] of [[0.5, 0.36, 0.12], [0.62, 0.42, 0.14], [0.74, 0.32, 0.12]]) c.fillRect(w * l, h * top, w * wide, h * (0.72 - top))
    c.fillStyle = '#f0ebdc'
    c.font = `600 ${h * 0.115}px Georgia`
    c.fillText('THE CASTLE', w / 2, h * 0.11)
    c.fillText('ADNAMS ALES', w / 2, h * 0.9, w * 0.88)
  }, { yaw: Math.PI / 2, sides: 2, scale: 340 }) // prettier-ignore
}

export function castleInn(k: Kit) {
  rigid(k, foundationLevel(inn), () =>
    onLine(k, inn, ...innFront, (s) => {
      tall(k, s)
      cottage(k, s)
      hangingSign(k, s)
    })
  )
  kerbside(k, innFront, ['w1426200051', 'w431083497'], 'herringbone:#c9bfb2', 7)
}
