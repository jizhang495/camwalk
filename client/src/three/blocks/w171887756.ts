import type { Kit } from '../kit'
import { coat, door, endWall, front, gutter, iron, panel, placed, railings, roof, stack, type Look, type Sash, type Vec2 } from '../regional/causewayParts' // prettier-ignore
import {
  archedSash,
  flat,
  lid,
  rim,
  sides,
  skirt,
  splay,
  spread,
  stoneLights,
} from '../regional/defrevilleParts'
import { boards, soot } from '../regional/newmarketNorthParts'
import { gableBay, gableFrom, gableFront, gableTo, houseArea, houseBay, houseFront, housePorch, mansion } from '../regional/newmarketNorthPlan' // prettier-ignore
import { downpipe, ring } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// Burleigh House, 13 to 15 Newmarket Road: a house of the eighteenth century with a front of about 1870.
//
// Seen: Cambridge 2000, picture P5140905 of 14 May 2000 (http://www.cambridge2000.com, for looking only): gault and
// Ketton stone, the gable with raking brick dentils, the canted bay, the arched porch carved with the
// name, the pedimented window and the spear railings. The red tiles and the two tall stacks are in
// https://www.geograph.org.uk/photo/6078396 .
// Measured: the lines of both fronts, the bays, parapet, ridge and stacks in the Environment Agency
// survey of 11 December 2019.
// Estimates: the west half beyond the porch, both flanks and the rear.
const buff: Look = {
  brick: coat('gault:#b5a47c'),
  red: coat('gault:#bfae86'),
  stone: '#c9b78f',
  frame: '#f3f1ea',
}
const ketton = '#d3c5a6',
  shade = '#bfae8b',
  stone = flat(ketton),
  red = coat('plain:#8f5140'),
  dark = coat('slate:#54565a')
const floor = 5.35,
  top = 9.95,
  eaves = 10.75,
  ridge = 13.75,
  back = 14.55
const plain = (x: number, w: number, low: number, head: number): Sash => ({ x, w, low, top: head, head: 'none', sill: false, deep: 0.14 }) // prettier-ignore
const rear = (x: number, low: number, head: number, w = 1): Sash => ({ x, w, low, top: head, cols: 2, rows: 2 })

/** First-floor window: moulded surround on brackets, with a pointed or a curved pediment. */
function pedimented(k: Kit, x: number, low: number, head: number, round: boolean) {
  const w = 1.12
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 + 0.126), (low + head) / 2, 0.02, 0.24, head - low + 0.1, 0.12, ketton)
    k.box(x + s * (w / 2 + 0.035), (low + head) / 2, 0.055, 0.05, head - low, 0.1, shade)
    k.box(x + s * (w / 2 + 0.1), low - 0.36, 0.07, 0.2, 0.34, 0.2, ketton)
  }
  k.box(x, low - 0.1, 0.1, w + 0.66, 0.16, 0.32, ketton)
  k.box(x, head + 0.14, 0.03, w + 0.5, 0.28, 0.14, ketton)
  k.box(x, head + 0.33, 0.12, w + 0.78, 0.11, 0.34, ketton)
  const y = head + 0.38,
    half = w / 2 + 0.39,
    high = 0.44,
    n = round ? 10 : 2
  const at = (i: number): Vec2 => {
    const t = (2 * i) / n - 1
    return [x + half * t, y + high * (round ? 1 - t * t : 1 - Math.abs(t))]
  }
  for (let i = 0; i < n; i++) {
    const [a, b] = [at(i), at(i + 1)]
    k.tri([a[0], y, 0.1], [b[0], y, 0.1], [b[0], b[1], 0.1], shade)
    k.tri([a[0], y, 0.1], [b[0], b[1], 0.1], [a[0], a[1], 0.1], shade)
    k.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.03, 0.13, Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.04, 0.1, 0.34, ketton, 0, 0, Math.atan2(b[1] - a[1], b[0] - a[0])) // prettier-ignore
  }
}
/** String courses and cornice of the west half, drawn over the length w. */
function strings(k: Kit, w: number) {
  k.box(w / 2, floor - 0.32, 0.02, w, 0.16, 0.1, ketton)
  k.box(w / 2, 3.05, 0.015, w, 0.12, 0.07, ketton)
  k.box(w / 2, 8.98, 0.03, w, 0.1, 0.1, buff.red.tint)
  for (let i = 0, n = Math.round(w / 0.24); i < n; i++) k.box(((i + 0.5) * w) / n, 9.08, 0.05, 0.11, 0.1, 0.12, buff.red.tint) // prettier-ignore
  k.box(w / 2, 9.18, 0.09, w, 0.12, 0.22, shade)
  k.box(w / 2, top + 0.03, -0.08, w + 0.04, 0.1, 0.42, '#b7b1a2')
}

function west(k: Kit) {
  const xs = [2.25, 5.05, 8.25],
    [low, head] = [5.75, 7.85]
  front(k, [0, houseFront], [gableFrom, houseFront], top, buff, {
    sashes: [...xs.map((x) => plain(x, 1.12, low, head)), plain(5.05, 1.1, 1.35, 3.4)],
    more: (w) => {
      strings(k, w)
      xs.forEach((x, i) => pedimented(k, x, low, head, i === 1))
      for (const s of [-1, 1]) k.box(5.05 + s * 0.677, 2.38, 0.02, 0.24, 2.2, 0.1, ketton)
      k.box(5.05, 3.52, 0.02, 1.7, 0.26, 0.12, ketton)
      k.box(5.05, 1.27, 0.06, 1.6, 0.14, 0.24, ketton)
      downpipe(k, w - 0.2, 9.4, 0, iron)
      k.box(w - 0.2, 9.35, 0.1, 0.26, 0.26, 0.2, iron)
      const b = splay(houseBay.x, houseBay.half, houseBay.front, houseBay.out)
      sides(k, b, (l) => storey(k, l, 1.35, 3.6, 4.3, 1))
      parapetOf(k, b, 4.3, 4.85)
    },
  })
  porch(k)
}
/** One storey of a stone bay: plinth, sill on brackets, sash and cornice. */
function storey(k: Kit, l: number, low: number, head: number, end: number, lights: number, from = -0.6) {
  panel(k, 0, l, from, low - 0.16, 0, stone)
  rim(k, l, low - 0.16, low, 0.12, ketton)
  for (const t of [0.28, 0.72]) k.box(l * t, low - 0.28, 0.06, 0.12, 0.22, 0.14, shade)
  stoneLights(k, l, low, head, lights, {
    stone: ketton,
    pier: 0.24,
    middle: 0.24,
    frame: '#f3f1ea',
    deep: 0.16,
  })
  for (const x of [0.12, l - 0.12]) k.box(x, (low + head) / 2, 0.004, 0.1, head - low - 0.1, 0.04, shade)
  panel(k, 0, l, head, end, 0, stone)
  rim(k, l, head + 0.12, head + 0.2, 0.05, ketton)
  rim(k, l, end - 0.2, end, 0.17, ketton)
}
function parapetOf(k: Kit, line: Vec2[], low: number, high: number) {
  sides(k, line, (l) => {
    panel(k, 0, l, low, high, 0, stone)
    rim(k, l, high - 0.1, high, 0.08, shade)
  })
  lid(k, line, high - 0.02, '#7c7a72')
}

/** Arched stone porch with a window, a glazed door and the carved name. */
function porch(k: Kit) {
  const look: Look = { brick: stone, red: stone, stone: ketton, frame: '#f3f1ea' },
    high = 3.75,
    foot = 0.36,
    [a, b, c, d, e] = housePorch
  const face = (p: Vec2, q: Vec2, w: number, low: number, paint?: (l: number) => void) => {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]),
      rise = w / 2 - 0.02,
      hole = { x: l / 2, w, sill: low, head: 2.45 + rise, rise }
    front(k, p, q, high, look, {
      doors: [{ x: l / 2, w, foot: low, top: hole.head, rise, deep: 0.2 }],
      more: () => {
        if (paint) paint(l)
        else {
          archedSash(k, hole, -0.17, '#f3f1ea')
          k.box(l / 2, low - 0.07, 0.06, l - 0.1, 0.14, 0.26, shade)
        }
        // Moulded ring with a keystone, on imposts.
        const n = 12
        for (let i = 0; i < n; i++) {
          const t = (Math.PI * (i + 0.5)) / n,
            r = w / 2 + 0.09
          k.box(l / 2 + r * Math.cos(t), 2.45 + r * Math.sin(t) * (rise / (w / 2)), 0.03, 0.13, (Math.PI * r) / n + 0.02, 0.12, i % 2 ? ketton : shade, 0, 0, t) // prettier-ignore
        }
        k.box(l / 2, 2.45 + rise + 0.12, 0.07, 0.17, 0.32, 0.14, ketton)
        for (const s of [-1, 1]) {
          const wide = (l - w) / 2
          k.box(l / 2 + s * (w / 2 + wide / 2), 2.4, 0.04, wide + 0.06, 0.15, 0.16, ketton)
          k.box(l / 2 + s * (w / 2 + wide / 2), 0.2, 0.03, wide + 0.05, 0.6, 0.14, shade)
        }
        k.box(l / 2, high - 0.06, 0.09, l + 0.16, 0.18, 0.26, ketton)
        k.box(l / 2, high - 0.24, 0.03, l + 0.04, 0.07, 0.1, shade)
      },
    })
  }
  face(a, b, 0.9, 1.1)
  face(b, c, 0.98, 1.1)
  face(c, d, 1.06, foot, (l) => {
    const x = l / 2,
      rise = 0.5
    door(k, { x, w: 1.06, foot, top: 2.45, paint: '#efeee9', style: 'glazed', fan: rise, bars: 1, z: -0.17, frame: '#f3f1ea' }) // prettier-ignore
    for (const s of [-1, 1]) k.box(x + s * 0.3, 1.72, -0.12, 0.024, 1.1, 0.03, '#efeee9')
    k.box(x, 2.1, -0.12, 0.86, 0.024, 0.03, '#efeee9')
    k.box(x, 0.24, 0.24, 1.35, 0.2, 0.6, 'stone:#b1a78f')
    k.box(x, 0.06, 0.5, 1.6, 0.2, 0.7, 'stone:#a79d86')
    // Small gable with the name and a leaf finial.
    const [w, h] = [l + 0.14, 0.82],
      line: Vec2[] = [[x - w / 2, high], [x + w / 2, high], [x, high + h]] // prettier-ignore
    k.tri([...line[0], 0.02], [...line[1], 0.02], [...line[2], 0.02], shade)
    k.tri([...line[1], -0.4], [...line[0], -0.4], [...line[2], -0.4], shade)
    boards(k, line, 0.14, 0.52, ketton)
    const text = { font: 'Georgia,serif', weight: 700, border: false, raised: true }
    k.sign(x, high + 0.36, 0.05, 0.74, 0.16, 'BURLEIGH', '#c9b994', '#7d6c4c', 0, { ...text, height: 0.8 })
    k.sign(x, high + 0.18, 0.05, 0.56, 0.16, 'HOUSE', '#c9b994', '#7d6c4c', 0, { ...text, height: 0.8 })
    k.cyl(x, high + h + 0.12, -0.05, 0.07, 0.13, 0.24, ketton, 8)
    k.ball(x, high + h + 0.34, -0.05, 0.16, 0.13, 0.16, shade)
    for (let i = 0; i < 4; i++) k.box(x, high + h + 0.4, -0.05, 0.36, 0.1, 0.09, ketton, 0, (i * Math.PI) / 4)
    k.ball(x, high + h + 0.52, -0.05, 0.08, 0.1, 0.08, ketton)
    // Name plates and the bell on the pier.
    k.box(0.1, 1.95, 0.05, 0.2, 0.42, 0.05, '#c9cac8')
    k.box(0.12, 1.55, 0.05, 0.1, 0.18, 0.06, '#e6e5df')
  })
  front(k, d, e, high, look, { more: (l) => k.box(l / 2, high - 0.06, 0.09, l + 0.16, 0.18, 0.26, ketton) })
  k.at(0, 0, 0, 0, () => {
    const roofs = housePorch.map(([u, v]): Vec2 => [u, -v])
    lid(k, roofs, high + 0.05, '#8b8674')
  })
}

function gable(k: Kit) {
  const [l, r] = [gableFrom, gableTo],
    w = r - l,
    mid = 3.35
  const crown: Vec2[] = [[0, eaves], [mid, ridge], [w, eaves]] // prettier-ignore
  const attic = { x: mid + 0.15, w: 0.92, sill: 9.5, head: 11.05, rise: 0.4 }
  front(k, [l, gableFront], [r, gableFront], crown, buff, {
    doors: [{ x: attic.x, w: attic.w, foot: attic.sill, top: attic.head, rise: attic.rise, deep: 0.16 }],
    more: () => {
      archedSash(k, attic, -0.14, '#f3f1ea')
      for (const s of [-1, 1]) {
        k.box(attic.x + s * 0.57, 10.05, 0.02, 0.22, 1.2, 0.12, ketton)
        k.box(attic.x + s * 1.05, 10.62, 0.02, 0.8, 0.12, 0.09, ketton)
        k.ball(attic.x + s * 1.48, 10.6, 0.05, 0.1, 0.1, 0.08, shade)
      }
      // Stone ring over the attic window.
      const outer = ring({ ...attic, w: attic.w + 0.44, head: attic.head + 0.22, rise: 0.56 }).slice(2),
        inner = ring(attic).slice(2)
      for (let i = 1; i < outer.length; i++) {
        const [a, b, c, d] = [outer[i - 1], outer[i], inner[i], inner[i - 1]].map(([x, y]): [number, number, number] => [x, y, 0.07]) // prettier-ignore
        k.tri(a, d, c, ketton)
        k.tri(a, c, b, ketton)
      }
      k.box(mid, 12.4, 0.004, 0.12, 0.46, 0.05, '#2c2a26')
      for (const s of [-1, 1]) k.box(mid + s * 0.1, 12.4, 0.015, 0.08, 0.6, 0.06, ketton)
      // Iron guard before the attic window.
      k.at(attic.x, 9.5, 0.12, 0, () => {
        for (const y of [0.04, 0.5]) k.box(0, y, 0, 1.02, 0.035, 0.035, iron)
        for (let i = 0; i <= 8; i++) k.box((i / 8 - 0.5) * 0.98, 0.27, 0, 0.018, 0.48, 0.018, iron)
        for (let i = 0; i < 4; i++) k.box((i - 1.5) * 0.25, 0.27, 0, 0.2, 0.2, 0.014, iron, 0, 0, Math.PI / 4)
      })
      // Raking dentils between two courses, and the verge of red tiles.
      for (const s of [-1, 1]) {
        const [x0, y0] = s < 0 ? crown[0] : crown[2],
          [dx, dy] = [mid - x0, ridge - y0],
          size = Math.hypot(dx, dy),
          turn = Math.atan2(dy, dx),
          n = Math.round(size / 0.21)
        const at = (t: number, drop: number): Vec2 => [x0 + dx * t + Math.abs(Math.sin(turn)) * drop * Math.sign(dx), y0 + dy * t - Math.abs(Math.cos(turn)) * drop] // prettier-ignore
        for (let i = 2; i < n - 1; i++)
          k.box(...at((i + 0.5) / n, 0.44), 0.03, 0.1, 0.13, 0.1, buff.red.tint, 0, 0, turn)
        for (const drop of [0.34, 0.54]) k.box(...at(0.5, drop), 0.02, size * 0.86, 0.06, 0.09, buff.red.tint, 0, 0, turn) // prettier-ignore
      }
      quoinStones(k, 0, 1)
      quoinStones(k, w, -1)
      k.box(w / 2, floor - 0.32, 0.02, w, 0.16, 0.1, ketton)
      // Corbelled feet of the gable.
      for (const x of [0.2, w - 0.2]) for (let i = 0; i < 4; i++) k.box(x, eaves - 0.42 + i * 0.1, 0.05, 0.42 + i * 0.04, 0.09, 0.06 + i * 0.05, buff.red.tint) // prettier-ignore
      const b = splay(gableBay.x - l, gableBay.half, gableBay.front, gableBay.out)
      sides(k, b, (s) => {
        storey(k, s, 1.35, 4.05, 4.75, 1)
        rim(k, s, 5.0, 5.12, 0.08, ketton)
        storey(k, s, 5.75, 7.95, 8.75, 1, 4.75)
      })
      const wide = spread(b, 0.26)
      sides(k, wide, (s) => k.box(s / 2, 8.8, 0, s + 0.08, 0.13, 0.12, soot))
      lid(k, wide, 8.76, '#55564f', true)
      skirt(k, wide, 8.86, [[gableBay.x - l - 0.95, 0], [gableBay.x - l - 0.5, 0.05], [gableBay.x - l + 0.5, 0.05], [gableBay.x - l + 0.95, 0]], 9.38, dark) // prettier-ignore
    },
  })
  roof(k, { u: [l, r], v: [gableFront, back], along: 'v', eaves, ridge, at: l + mid, ends: ['plain', 'gable'], over: 0.26, verge: 0.1, cover: red, board: '#7d4636', gutter }) // prettier-ignore
  // Tiles laid over the edge of the gable.
  k.at(l, 0, -gableFront, 0, () => boards(k, crown.map(([x, y]): Vec2 => [x + (x === 0 ? -0.25 : x === w ? 0.25 : 0), y - (x === mid ? 0 : 0.2)]) as Vec2[], 0.09, 0.3, '#8f5140', 1)) // prettier-ignore
}
function quoinStones(k: Kit, x: number, side: number) {
  for (let i = 0; i < 26; i++) {
    const w = i % 2 ? 0.26 : 0.46
    k.box(x + side * (w / 2 - 0.006), -0.1 + (i + 0.5) * 0.4, 0.006, w, 0.385, 0.035, ketton)
  }
}

function shell(k: Kit) {
  // West half: a low roof of slates behind the parapet.
  roof(k, { u: [0.2, gableFrom + 1.4], v: [houseFront + 0.3, back], along: 'u', eaves: [9.75, 9.7], ridge: 11.45, at: 10.4, ends: ['plain', 'plain'], over: [0, 0.2], cover: dark, gutter }) // prettier-ignore
  const side: Vec2[] = [[houseFront, top], [4.2, top], [10.4, 11.5], [back, 9.7]] // prettier-ignore
  endWall(
    k,
    0,
    -1,
    side,
    buff,
    -0.6,
    [3, 7.6].flatMap((x) => [rear(x, 5.6, 7.4), rear(x, 1.4, 3.4)])
  )
  endWall(k, gableTo, 1, [[gableFront, eaves], [back, eaves]], buff, -0.6, [2, 6.4, 10.6].flatMap((x) => [rear(x, 5.6, 7.4), rear(x, 1.4, 3.4)])) // prettier-ignore
  endWall(
    k,
    gableFrom,
    -1,
    [
      [gableFront, eaves],
      [houseFront + 0.02, eaves],
      [back, eaves],
    ],
    buff
  )
  front(k, [gableTo, back], [gableFrom, back], [[0, eaves], [gableTo - gableFrom - 3.35, ridge], [gableTo - gableFrom, eaves]], buff, { sashes: [1.9, 4.9].flatMap((x) => [rear(x, 9, 10.4, 0.9), rear(x, 5.6, 7.4), rear(x, 1.4, 3.4)]) }) // prettier-ignore
  front(k, [gableFrom, back], [0, back], 9.7, buff, { sashes: [1, 9].flatMap((x) => [rear(x, 5.6, 7.4), rear(x, 1.4, 3.4)]) }) // prettier-ignore
  // Extension of 1981 to 1982 at the rear.
  const plainBuff: Look = { ...buff, brick: coat('gault:#b8aa88') }
  const lights = (n: number, w: number) => Array.from({ length: n }, (_, i) => [[1, 2.4], [4.2, 5.6], [7.4, 8.8]].map(([a, b]): Sash => ({ x: ((i + 0.5) * w) / n, w: 1.2, low: a, top: b, head: 'red' }))).flat() // prettier-ignore
  const [l, r, end] = [2.9, 8.15, 19.75]
  front(
    k,
    [r, end],
    [l, end],
    [
      [0, 10],
      [2.62, 11.4],
      [5.25, 10],
    ],
    plainBuff,
    { sashes: lights(2, 5.25) }
  )
  front(k, [r, back], [r, end], 10, plainBuff, { sashes: lights(1, 5.2) })
  front(k, [l, end], [l, back], 10, plainBuff, { sashes: lights(1, 5.2) })
  roof(k, { u: [l, r], v: [back - 2.4, end], along: 'v', eaves: 10, ridge: 11.4, ends: ['plain', 'gable'], over: 0.16, cover: dark, gutter }) // prettier-ignore
  // Two tall stacks on the east side.
  for (const v of [5.6, 11.4]) {
    stack(k, { u: [gableTo - 1.15, gableTo - 0.25], v: [v - 0.5, v + 0.5], foot: 10.2, top: 15.6, brick: buff.brick, flare: 0.24, pots: 1, high: 0.3, tint: '#b79a6c' }) // prettier-ignore
  }
  stack(k, {
    u: [0.1, 0.8],
    v: [7.2, 9],
    foot: 9.9,
    top: 12.6,
    brick: buff.brick,
    flare: 0.14,
    pots: 4,
    high: 0.45,
  })
}

export default {
  id: mansion.id,
  name: 'Burleigh House, 13 to 15 Newmarket Road',
  view: [1066.6, -463.2, 1068.8, -480.3, 5.4],
  eaves,
  roofRise: ridge - eaves,
  aliases: ['Burleigh House'],
  mass: (k) => {
    placed(k, mansion, () => {
      west(k)
      gable(k)
      shell(k)
      // Spear railings round the basement area.
      const { from, to, out } = houseArea
      k.at(0, 0, -gableFront, 0, () => railings(k, [[from, gableFront - houseFront + 0.06], [from, out], [to, out], [to, 0.05]], { high: 1, step: 0.15, curb: 'stone:#b1a78f' })) // prettier-ignore
    })
    return true
  },
} satisfies BuildingDetail
