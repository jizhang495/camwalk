import { rigid, type Kit } from '../../kit'
import { coat, creeper, mullioned, roof, stack, wall, white, type Light, type Look } from '../defrevilleParts'
import { highStreetPair } from '../ferryHighStreet'
import { door, opening, pipe } from '../gwydirParts'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import {
  breakAt,
  cottage,
  ferryYards,
  gate,
  laneDepth,
  laneLength,
  lanePoint,
  laneYaw,
  returnSetback,
  returnWidth,
  setback,
} from './plans/ferryLane'

const laneEaves = 5.728
const laneRidge = 8.206

// In the 2023 RGL view all four sash positions repeat below the cornice.
// Behind the low wall the entrance turns onto the end of the row.
// https://capturingcambridge.org/chesterton-2/water-street/6-ferry-lane-water-street-chesterton/
function cottages(k: Kit) {
  const n = laneLength,
    s = breakAt
  const near = coat('painted:#ddd9d2'),
    far = coat('painted:#e0dcd1')
  const dark = '#282729'
  const pale: Look = { brick: near, red: near, stone: dark }
  const cream: Look = { brick: far, red: far, stone: white }
  const entry = opening(n - s - 0.812, 0.886, 0.139, 2.525, 0.127)
  const gable: [number, number][] = [
    [0, laneEaves],
    [laneDepth / 2, laneRidge],
    [laneDepth, laneEaves],
  ]
  function range() {
    // Black door, mint lintel, a sash below two white top-hung lights.
    const lights = [1.073, 2.844].map((x) => opening(x, 0.82, 3.509, 5.127))
    wall(k, [s, 0], [n, 0], laneEaves, cream, {
      lights: [
        { ...entry, panes: 'open' },
        { x: 1.404, w: 0.981, low: 0.789, top: 2.342, head: 'none', panes: [2, 2] },
        ...lights.map((o): Light => ({ ...o, panes: 'open' })),
      ],
      more: () => {
        door(k, entry, { kind: 'panels', paint: '#24232a', over: 0.311, frame: '#262630' })
        k.box(entry.x, 1.674, -0.058, 0.072, 0.134, 0.024, 'metal:#b8924b')
        k.cyl(1.976, 3.392, 0.012, 0.064, 0.064, 0.027, 'metal:#977041', 9, Math.PI / 2)
        k.box(entry.x, 2.641, 0.022, entry.w + 0.387, 0.233, 0.109, '#a6bbab')
        for (const o of lights) {
          const { x, w } = o
          k.box(x, 4.317, -0.111, w, 1.623, 0.043, 'glass:#8f9895')
          for (const side of [-1, 1])
            k.box(x + side * (w / 2 - 0.033), 4.314, -0.054, 0.072, 1.596, 0.103, white)
          for (const y of [3.55, 4.803, 5.084]) k.box(x, y, -0.064, w, 0.075, 0.137, white)
          k.box(x, 3.463, 0.024, w + 0.147, 0.086, 0.157, white)
        }
        k.box((n - s) / 2, 0.146, 0.012, n - s, 0.177, 0.023, dark)
        k.box((n - s) / 2, laneEaves - 0.242, 0.062, n - s, 0.213, 0.135, '#c9c3b6')
      },
    })
    const sashLine = [0.654, 3.087, 5.031, 6.657]
    wall(k, [0, setback], [s, setback], laneEaves, pale, {
      lights: sashLine.flatMap((x, i): Light[] => [
        { x, w: i ? 0.841 : 0.712, low: 0.898, top: 2.466, head: 'none', panes: [2, 2] },
        { x, w: i ? 0.825 : 0.683, low: 3.596, top: 5.224, head: 'none', panes: [2, 3] },
      ]),
      more: () => k.box(s / 2, laneEaves - 0.241, 0.066, s, 0.291, 0.16, dark),
    })
    const side = opening(laneDepth - 0.68, 0.86, 0.1, 2.256)
    wall(k, [0, laneDepth + setback], [0, setback], gable, pale, {
      lights: [{ ...side, panes: 'open' }],
      more: () => door(k, side, { kind: 'panels', paint: '#454846' }),
    })
    wall(k, [s, laneDepth], [s, 0], gable, cream)
    wall(k, [s, setback], [s, laneDepth + setback], gable, pale)
    wall(k, [n, 0], [n, laneDepth], gable, cream)
    for (const [from, to, edge] of [
      [0, s, setback],
      [s, n, 0],
    ]) {
      const d = laneDepth + edge
      const lights = (to === n ? [1.991] : [1.938, 5.767]).flatMap((x) => [
        { x, w: 1.124, low: 0.904, top: 2.432 },
        { x, w: 0.991, low: 3.432, top: 5.036 },
      ])
      wall(k, [to, d], [from, d], laneEaves, pale, { lights })
      roof(k, {
        u: [from, to],
        v: [edge, d],
        along: 'u',
        eaves: laneEaves,
        ridge: laneRidge,
        ends: ['plain', 'plain'],
        over: 0.121,
        cover: coat('slate:#595953'),
        board: edge ? dark : white,
      })
    }
    for (const [x, v] of [
      [2.637, laneDepth / 2 + setback],
      [s, laneDepth / 2 + 0.323],
    ]) {
      stack(k, {
        u: [x - 0.318, x + 0.292],
        v: [v - 0.643, v + 0.661],
        foot: laneRidge - 0.826,
        top: laneRidge + (x === s ? 1.136 : 0.971),
        brick: coat('gault:#866d52'),
        pots: x === s ? 2 : 3,
        high: 0.248,
        flare: 0.066,
      })
    }
    pipe(k, n - 0.014, -0.05, laneEaves, 0.071, '#c6c7b9')
  }
  const [x, z] = lanePoint(0, 0)
  rigid(k, k.ground(...lanePoint(laneLength / 2, 0)), () => k.at(x, 0, z, laneYaw, range))
}

function laneReturn(k: Kit) {
  // The last set-back house is only partly visible beyond the shrubs.
  const cream = coat('painted:#d4d1c9'),
    look = { brick: cream, red: cream, stone: '#4c4941' }
  const [x, z] = lanePoint(-returnWidth, -returnSetback)
  const w = returnWidth,
    d = laneDepth + setback - returnSetback,
    top = 5.562,
    peak = 7.404
  const doorAt = opening(0.756, 0.894, 0.13, 2.314, 0.146)
  const gable: [number, number][] = [
    [0, top],
    [d / 2, peak],
    [d, top],
  ]
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, laneYaw, () => {
      wall(k, [0, 0], [w, 0], top, look, {
        lights: [
          { ...doorAt, panes: 'open' },
          { x: w - 0.991, w: 1.046, low: 0.886, top: 2.222, head: 'none' },
          { x: 0.986, w: 0.793, low: 3.334, top: 4.868, head: 'none', panes: [2, 2] },
          { x: 2.874, w: 0.788, low: 3.334, top: 4.868, head: 'none', panes: [2, 2] },
        ],
        more: () => door(k, doorAt, { paint: '#515855', kind: 'panels' }),
      })
      wall(k, [0, d], [0, 0], gable, look)
      wall(k, [w, 0], [w, d], gable, look)
      wall(k, [w, d], [0, d], top, look, {
        lights: [{ x: w / 2, w: 1.133, low: 3.115, top: 4.534, head: 'none' }],
      })
      roof(k, {
        u: [0, w],
        v: [0, d],
        along: 'u',
        eaves: top,
        ridge: peak,
        ends: ['gable', 'gable'],
        cover: coat('slate:#625f58'),
        over: 0.099,
        verge: 0.13,
        board: '#463d3e',
      })
    })
  )
}

// Number 10 faces the bend behind ironwork. The creeping stems and alarm
// case break up the otherwise bare white gable in RGL's 2023 photograph.
// https://capturingcambridge.org/chesterton-2/water-street/8-10-12-ferry-lane-water-street/
function gabledCottage(k: Kit) {
  const { left, right, front, end, back, west, east } = cottage
  const w = right - left,
    d = end - front,
    mid = w / 2
  const top = 4.605,
    peak = 6.114
  const timber = '#372726',
    brick = coat('painted:#dcd3cc'),
    look = { brick, red: brick, stone: timber, frame: timber }
  const pale = coat('painted:#d2c5b2')
  const tile = coat('agedClay:#775349')
  const leaves = ['#584831', '#453e2c', '#49462b']
  const [x, z] = lanePoint(left, -front)
  const windows = [1.073, 3.387].map((low) => opening(mid + 0.044, 1.764, low, low + 0.991, 0.086))
  const gable: [number, number][] = [
    [0, top],
    [mid, peak],
    [w, top],
  ]
  const main = 7.637
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, laneYaw, () => {
      wall(k, [0, 0], [w, 0], gable, look, {
        lights: windows.map((o): Light => ({ ...o, panes: 'open' })),
        more: () => {
          for (const o of windows)
            k.at(o.x - o.w / 2, 0, 0, 0, () => {
              mullioned(k, o.w, o.low, o.top, 3, { frame: timber, glass: 'glass:#635f62', transom: 0 })
              k.box(o.w / 2, o.top - 0.284, -0.022, o.w / 3, 0.064, 0.078, timber)
              k.box(o.w / 2, o.low - 0.039, 0.014, o.w + 0.124, 0.074, 0.163, timber)
            })
          k.box(mid + 0.081, 4.979, 0.071, 0.251, 0.319, 0.149, '#b9a484')
          k.box(mid + 0.081, 4.913, 0.154, 0.177, 0.055, 0.023, '#323038')
          k.sign(mid - 1.106, 2.047, 0.015, 0.196, 0.147, '10', 'transparent', '#24222a', 0, {
            weight: 700,
            border: false,
          })
          for (const side of [-1, 1]) {
            const x = mid + side * (mid - 0.317)
            creeper(
              k,
              [
                [x, 0.23],
                [x - 0.11, 3.413],
                [x + 0.14, 4.638],
              ],
              0.378,
              48,
              leaves,
              0.238
            )
            k.rod(x, 0.226, 0.019, x - 0.11, 3.413, 0.023, 0.014, leaves[0], 4)
          }
        },
      })
      const entrance = opening(main - 3.101, 0.856, 0.182, 2.201, 0.125)
      wall(
        k,
        [0, main],
        [0, 0],
        top,
        { ...look, brick: pale },
        {
          lights: [
            { ...entrance, panes: 'open' },
            { x: main - 5.023, w: 1.174, low: 1.07, top: 2.18, head: 'none' },
          ],
          more: () => {
            door(k, entrance, { kind: 'boards', paint: timber })
            creeper(
              k,
              [
                [main - 1.934, 0.109],
                [main - 0.263, 4.296],
              ],
              1.142,
              87,
              leaves,
              0.319
            )
          },
        }
      )
      wall(k, [w, 0], [w, main], top, look)
      wall(k, [w, main], [0, main], gable, look)
      roof(k, {
        u: [0, w],
        v: [0, main],
        along: 'v',
        eaves: top,
        ridge: peak,
        ends: ['gable', 'plain'],
        over: 0.117,
        verge: 0.079,
        cover: tile,
        board: '#50403c',
      })
      // The survey shows two distinct drops behind the photographed roof.
      for (const [from, to, eaves, ridge] of [
        [main, 11.982, 4.187, 5.619],
        [11.982, d, 2.901, 4.117],
      ]) {
        wall(k, [0, to], [0, from], eaves, look, {
          lights: [{ x: (to - from) / 2, w: 1.237, low: 1.03, top: 2.248, head: 'none' }],
        })
        wall(k, [w, from], [w, to], eaves, look)
        wall(
          k,
          [w, to],
          [0, to],
          [
            [0, eaves],
            [mid, ridge],
            [w, eaves],
          ],
          look
        )
        roof(k, {
          u: [0, w],
          v: [from, to],
          along: 'v',
          eaves,
          ridge,
          ends: ['plain', 'plain'],
          over: 0.091,
          cover: tile,
          board: timber,
        })
      }
      const a = west - left,
        b = east - left,
        last = back - front
      const h = 2.924,
        r = 4.314,
        side: [number, number][] = [
          [0, h],
          [(last - d) / 2, r],
          [last - d, h],
        ]
      wall(k, [a, d], [b, d], h, look, { lights: [{ x: 1.714, w: 1.398, low: 0.941, top: 2.106 }] })
      wall(k, [b, d], [b, last], side, look)
      wall(k, [b, last], [a, last], h, look)
      wall(k, [a, last], [a, d], side, look)
      roof(k, {
        u: [a, b],
        v: [d, last],
        along: 'u',
        eaves: h,
        ridge: r,
        ends: ['gable', 'gable'],
        over: 0.121,
        cover: tile,
        board: timber,
      })
    })
  )
}

function ironGate(k: Kit) {
  const [x, z] = gate[0],
    wide = Math.hypot(x - gate[1][0], z - gate[1][1])
  const iron = 'metal:#302e2b'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, laneYaw, () => {
      for (const y of [0.117, 0.809]) k.box(wide / 2, y, 0, wide, 0.031, 0.032, iron)
      for (let i = 0; i <= 24; i++) {
        const x = (i * wide) / 24
        const s = i % 12 === 0 ? 0.059 : 0.018
        k.box(x, 0.433, 0, s, 0.841, s, iron)
        if (i % 2 === 0) k.box(x, 0.424, 0, 0.33, 0.017, 0.018, iron, 0, 0, 0.865)
      }
      // Double hoops behind the gate.
      for (const z of [-0.047, -0.293]) {
        const mid = 2.026,
          r = 0.624,
          shoulder = 1.688
        for (const side of [-1, 1]) k.box(mid + side * r, shoulder / 2, z, 0.022, shoulder, 0.022, iron)
        for (let i = 0; i < 9; i++) {
          const a = (i * Math.PI) / 9,
            b = ((i + 1) * Math.PI) / 9
          k.rod(
            mid + Math.cos(a) * r,
            shoulder + Math.sin(a) * r,
            z,
            mid + Math.cos(b) * r,
            shoulder + Math.sin(b) * r,
            z,
            0.013,
            iron,
            4
          )
        }
      }
    })
  )
}

export default {
  homes: {
    w135760619: (k) => highStreetPair(k, true),
    w135760628: (k) => highStreetPair(k, false),
    w135760631: cottages,
    w135760633: laneReturn,
    w135977499: gabledCottage,
  },
  *paint(k) {
    yield* paintYard(k, ferryYards)
    ironGate(k)
  },
} satisfies Place
