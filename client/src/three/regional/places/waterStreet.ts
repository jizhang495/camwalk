import type { Feature } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { railing, stud } from '../boathouseParts'
import { climber, coat, roof, rooflight, stack, wall, white, type Light, type Look } from '../defrevilleParts'
import { door, opening, pipe, type Opening } from '../gwydirParts'
import type { Place } from '../placePainters'
import { along, glazed, lampColumn } from '../placeParts'
import { masonry, paintYard, rails } from '../yardParts'
import { gardens, gates, lamp } from './plans/waterStreet'

const iron = '#232527'
const stone = '#d5cdb8'
const sides = [-1, 1]
const recess = (o: Opening): Light => ({ ...o, panes: 'open' })

// The trellis stands in front of a later glazed door. The trained
// climber hides much of the left jamb, leaving the fan above visible.
// https://britishlistedbuildings.co.uk/101268351-17-water-street-cambridge-east-chesterton-ward/photos/260172
function porch(k: Kit) {
  const leaf = ['#304429', '#46582b', '#597135']
  for (const side of sides) {
    for (const z of [0.11, 0.99]) k.box(side * 0.66, 1.19, z, 0.067, 2.38, 0.067, white)
    k.box(side * 0.66, 2.31, 0.53, 0.084, 0.102, 1.09, white)
    let prev: [number, number] = [0, 2.556]
    for (let i = 1; i <= 7; i++) {
      const angle = (i * Math.PI) / 14
      const here: [number, number] = [side * 0.634 * Math.sin(angle), 1.886 + 0.67 * Math.cos(angle)]
      stud(k, prev, here, 0.044, white, 1, 0.065)
      if (i < 7) stud(k, here, [side * i * 0.092, 2.53], 0.026, white, 0.988, 0.033)
      prev = here
    }
    for (let i = 1; i <= 3; i++)
      stud(k, [0, 2.553], [side * i * 0.119, 2.956 - i * 0.093], 0.03, white, 1, 0.039)
  }
  roof(k, {
    u: [-0.68, 0.68],
    v: [-1.16, 0],
    along: 'v',
    ends: ['plain', 'plain'],
    eaves: 2.422,
    ridge: 2.949,
    over: 0.147,
    cover: coat('agedClay:#645647'),
    gutter: false,
  })
  for (const side of sides) stud(k, [0, 2.949], [side * 0.85, 2.29], 0.128, white, 1.158, 0.056)
  climber(
    k,
    [
      [-0.68, 0.23],
      [-0.72, 1.92],
      [-0.68, 2.47],
      [-0.05, 3.014],
      [0.72, 2.48],
    ],
    0.133,
    84,
    leaf,
    0.182,
    1.04
  )
  climber(
    k,
    [
      [-3.1, 2.81],
      [-1.87, 2.76],
      [-0.72, 2.82],
      [0, 3.086],
      [0.98, 2.28],
    ],
    0.224,
    85,
    leaf,
    0.26,
    0.24
  )
}

// The listing distinguishes the red west gable from the gault front
// and records the 8-over-8 sashes. Retain the east pebbledash and its
// plinth. The 2025 application to cover this wall was withdrawn.
// https://historicengland.org.uk/listing/the-list/list-entry/1268351
function cottage(k: Kit, site: Feature) {
  const [a, b] = site.points,
    w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    d = 5.74
  const eaves = 4.55,
    ridge = 7.42
  const stock = coat('gault:#8a7358:#796752:.82'),
    red = coat('brick:#794431:#8d755d:.73')
  const look = { brick: stock, red: stock, stone: white }
  const entry = opening(5.52, 1.03, 0.2, 2.26, 0.14)
  const sashes: Light[] = [3.91, 9.43].flatMap((x): Light[] => [
    { x, w: 1.13, low: 0.87, top: 2.32, panes: [4, 2], head: 'brick' },
    { x, w: 1.11, low: 3.02, top: 4.21, panes: [4, 2], head: 'none' },
  ])
  rigid(k, k.ground(...a), () =>
    k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
      wall(k, [0, 0], [w, 0], eaves, look, {
        lights: [...sashes, recess(entry)],
        more() {
          door(k, entry, { paint: '#1d4146', kind: 'glazed', glass: 'glass:#263338', step: false })
          k.box(entry.x, 1.155, -0.085, 0.32, 0.063, 0.021, 'metal:#8f6850')
          k.box(entry.x, 0.068, 0.248, 1.22, 0.26, 0.57, 'stone:#a59884')
          k.box(entry.x, -0.025, 0.765, 1.24, 0.212, 0.49, 'stone:#ae9f85')
          for (const x of [0.14, w - 0.12]) pipe(k, x, -0.12, eaves - 0.24)
          k.at(entry.x, 0, 0, 0, () => porch(k))
        },
      })
      wall(
        k,
        [0, d],
        [0, 0],
        [
          [0, eaves],
          [d / 2, ridge],
          [d, eaves],
        ],
        { ...look, brick: red },
        {
          more() {
            k.box(d / 2, eaves - 0.18, 0.025, d, 0.184, 0.06, 'brick:#8c4f3b')
          },
        }
      )
      wall(
        k,
        [w, 0],
        [w, d],
        eaves,
        { ...look, brick: coat('dash:#bdaf97') },
        {
          more() {
            k.box(d / 2, 0.21, 0.025, d, 0.78, 0.063, stock.tint)
          },
        }
      )
      wall(k, [w, d], [0, d], eaves, look, {
        lights: sashes.map((o) => ({ ...o, x: w - o.x, panes: [2, 2], head: 'none' })),
      })
      roof(k, {
        u: [0, w],
        v: [0, d],
        along: 'u',
        ends: ['gable', 'hip'],
        eaves,
        ridge,
        verge: 0.072,
        over: 0.145,
        hip: 2.87,
        cover: coat('agedClay:#463b35'),
        board: '#b39d80',
      })
      stack(k, {
        u: [0.02, 0.58],
        v: [2.05, 3.69],
        foot: 6.31,
        top: 8.01,
        brick: red,
        pots: 3,
        flare: 0.082,
        high: 0.346,
        tint: '#875039',
      })
    })
  )
}

// The four footprints split each pair at its party wall. Use that line
// and the same datum on both halves so neither roof steps at the stack.
// The western rooflight is also visible above the cottage in image 54
// of the 2018 Chesterton and Ferry Lane photographic survey.
function half(side: -1 | 1, eastPair: boolean, finish: string, paint: string) {
  return (k: Kit, site: Feature) => {
    const left = side < 0
    const [a, b, c, d] = site.points
    const [front, back] = left ? [b, c] : [a, d]
    const yaw = Math.atan2(front[0] - back[0], front[1] - back[1])
    const w = Math.hypot(a[0] - b[0], a[1] - b[1]),
      depth = Math.hypot(front[0] - back[0], front[1] - back[1])
    const l = left ? -w : 0,
      r = left ? 0 : w
    const eaves = eastPair ? 5.68 : 5.43,
      ridge = eastPair ? 8.43 : 8.31
    const brick = coat(finish),
      look: Look = { brick, red: brick, stone }
    const fromParty = (x: number) => (left ? w - x : x)
    const frame = fromParty(1.71),
      outer = fromParty(w - 1.16)
    const entry = opening(outer, 1.17, 0.14, eastPair ? 2.49 : 2.31, 0.32)
    const upper = eaves - 0.29
    const windows = [
      opening(frame, 2.02, entry.top - 1.61, entry.top, 0.113),
      opening(frame, 2.03, upper - 1.34, upper, 0.093),
      opening(outer, 1.03, upper - 1.34, upper, 0.093),
    ]
    rigid(k, k.ground(...front), () =>
      k.at(front[0], 0, front[1], yaw, () => {
        wall(k, [l, 0], [r, 0], eaves, look, {
          lights: [recess(entry), ...windows.map(recess)],
          more() {
            for (const [i, o] of windows.entries()) {
              k.at(0, 0, -o.deep, 0, () => {
                glazed(k, o.x, o.low, o.w, o.top - o.low, {
                  frame: white,
                  sill: '',
                  lights: o.w > 1.2 ? 3 : 2,
                  transom: 0.754,
                  glass: left ? 'glass:#72848a' : 'glass:#55616b',
                })
                // Pale curtains either side of the lower panes. The near
                // pair have top-hung ventilators above the centre light.
                if (i === 0)
                  for (const s of sides)
                    k.box(
                      o.x + s * 0.854,
                      o.low + 0.621,
                      0.034,
                      left ? 0.219 : 0.14,
                      1.141,
                      0.01,
                      'glass:#b2b6af'
                    )
                if (eastPair && o.w > 1.2 && (i === 0) === left) {
                  const high = 0.232 * (o.top - o.low)
                  k.box(o.x, o.top - high * 0.471, 0.128, 0.596, high, 0.02, 'glass:#86959d', -0.41)
                  for (const s of sides)
                    k.box(o.x + s * 0.305, o.top - high * 0.471, 0.128, 0.04, high, 0.042, white, -0.41)
                  k.box(o.x, o.top - high * 0.918, 0.128 + high * 0.199, 0.65, 0.043, 0.043, white)
                }
              })
              k.box(o.x, o.low - 0.035, 0.021, o.w + 0.13, 0.07, 0.18, white)
            }
            door(k, entry, { paint, frame: '#654b39', kind: 'panels', over: 0.18 })
            k.box(outer, entry.top + 0.055, 0.081, 1.51, 0.109, 0.298, 'stone:#98856e')
            k.box(outer, entry.top + 0.126, 0.105, 1.566, 0.039, 0.327, 'metal:#544e43')
            if (left) pipe(k, w - 0.068, -0.11, eaves - 0.154)
            else pipe(k, w - 0.093, -0.11, eaves - 0.154, 0.074, '#988e80')
          },
        })
        const outside = left ? l : r
        const end = coat(eastPair ? 'render:#e4dfd3' : 'render:#ede8db')
        wall(
          k,
          [outside, left ? depth : 0],
          [outside, left ? 0 : depth],
          eaves,
          left ? look : { ...look, brick: end }
        )
        wall(k, [r, depth], [l, depth], eaves, !left && eastPair ? { ...look, brick: end } : look, {
          lights: [
            { x: w - frame, w: 1.82, low: 0.91, top: 2.34, panes: [2, 1], head: 'none' },
            { x: w - frame, w: 1.73, low: upper - 1.35, top: upper, panes: [2, 1], head: 'none' },
            { x: w - outer, w: 0.91, low: upper - 1.22, top: upper, panes: [1, 1], head: 'none' },
          ],
        })
        const hip = eastPair ? 3.63 : 3.72,
          over = 0.157
        roof(k, {
          u: [l, r],
          v: [0, depth],
          along: 'u',
          ends: left ? ['hip', 'plain'] : ['plain', 'hip'],
          eaves,
          ridge,
          over,
          hip,
          cover: coat(eastPair ? 'agedClay:#493930' : 'agedClay:#39332c'),
          board: iron,
        })
        const tip = side * (w - hip)
        const edge = eaves - ((ridge - eaves) * over) / (depth / 2)
        for (const v of [-over, depth + over])
          k.rod(tip, ridge, -depth / 2, side * (w + 0.24), edge, -v, 0.097, '#a27f65', 7)
        k.rod(0, ridge, -depth / 2, tip, ridge, -depth / 2, 0.087, '#92745d', 7)
        if (left) {
          stack(k, {
            u: [-0.48, 0.48],
            v: [depth / 2 - 0.638, depth / 2 + 0.638],
            foot: ridge - 0.66,
            top: ridge + 0.985,
            brick: coat('gault:#9c835d:#90765e:.72'),
            pots: 6,
            rows: 2,
            flare: 0.082,
            high: 0.196,
            tint: '#7f4734',
          })
          if (!eastPair) {
            const rise = (ridge - eaves) / hip
            rooflight(k, -w + 2.55, eaves + 2.55 * rise, depth / 2, -Math.PI / 2, Math.atan(rise), 0.91, 1.18)
          }
        }
      })
    )
  }
}

export default {
  homes: {
    w135978064: cottage,
    w135978713: half(-1, false, 'brick:#724834:#785e4d:.71', '#382a29'),
    w430102212: half(1, false, 'brick:#6f4434:#785f50:.67', '#3b322c'),
    w135978717: half(-1, true, 'brick:#7d5037:#836a55:.71', '#473029'),
    w430102241: half(1, true, 'brick:#825139:#836e59:.68', '#532c22'),
  },
  *paint(k) {
    // The cottage rails stand on only four courses of stock brick.
    const edges = gardens.edges ?? []
    yield* paintYard(k, { ...gardens, edges: edges.filter((e) => e.kind !== 'rails') })
    for (const e of edges)
      if (e.kind === 'rails') rails(k, e.line, e.height, masonry(e.tint), 'stone:#97866c', 0.29)
    for (const [i, line] of gates.entries()) {
      along(k, line, 1.6, (span) => {
        railing(k, [-span / 2, 0.018, 0], [span / 2, 0.018, 0], {
          high: i ? 0.96 : 1.08,
          tint: 'enamel:#252528',
          every: 0.135,
          bars: [0.095, 0.77],
        })
      })
    }
    lampColumn(k, ...lamp.at, lamp.yaw, 6.05)
    terrain(k, () =>
      k.at(lamp.at[0], 2.76, lamp.at[1], lamp.yaw + Math.PI / 2, () => {
        k.cyl(0, 0, 0.064, 0.18, 0.18, 0.016, 'enamel:#b72b26', 18, Math.PI / 2)
        k.cyl(0, 0, 0.075, 0.145, 0.145, 0.012, white, 18, Math.PI / 2)
        k.sign(0, 0, 0.085, 0.203, 0.147, '20', white, iron, 0, { border: false, height: 0.88 })
      })
    )
  },
} satisfies Place
