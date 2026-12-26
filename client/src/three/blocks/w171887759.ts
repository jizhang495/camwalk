import type { Kit } from '../kit'
import { archedDoor, coat, door, onWall, panel, stack, type Look, type Sash, type Vec2 } from '../regional/causewayParts' // prettier-ignore
import { black, house, land, pipe, slate, stand, welsh, white } from '../regional/parsonageParts' // prettier-ignore
import { brewery, breweryHedge, breweryShrubs } from '../regional/parsonagePlan'
import { hedge, shrub } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// The Old Brewery House, 18 Parsonage Street: a sooty gault front under a hipped roof with one
// big stack, black shutters and a round-headed door, and the lower ranges of the brewery behind.
const soot = coat('gault:#8c7a63'),
  look: Look = { brick: soot, red: coat('gault:#a08a6a'), stone: '#d8d0bf', frame: white },
  range: Look = { brick: coat('gault:#a39071'), red: coat('brick:#a5563c'), stone: '#cfc6b2', frame: white }
const wide = 6.8

const sashes: Sash[] = [
  { x: 2.82, w: 1.1, low: 0.55, top: 2.4, cols: 3, rows: 2, head: 'none' },
  { x: 2.82, w: 1.1, low: 3.8, top: 5.55, cols: 3, rows: 2, head: 'none' },
  { x: 6.03, w: 0.98, low: 3.8, top: 5.55, cols: 3, rows: 2, head: 'none' },
]
function front(k: Kit, w: number, foot: number) {
  const x = 5.95
  // Stone lintel over the wide window and shallow ones upstairs.
  k.box(2.82, 2.59, 0.012, 1.6, 0.37, 0.06, '#d5ccb9')
  for (const s of sashes.slice(1)) k.box(s.x, s.top + 0.13, 0.008, s.w + 0.36, 0.26, 0.04, '#c9bda5')
  // Louvred shutters on their hinges.
  for (const s of [-1, 1]) {
    const u = 2.82 + s * (0.55 + 0.06 + 0.36)
    k.box(u, 1.475, 0.035, 0.72, 1.86, 0.045, '#202225')
    for (const y of [0.56, 1.475, 2.39]) k.box(u, y + (y < 1 ? 0.05 : y > 2 ? -0.05 : 0), 0.05, 0.72, 0.09, 0.05, '#191b1d') // prettier-ignore
    for (const t of [-1, 1]) k.box(u + t * 0.325, 1.475, 0.05, 0.07, 1.86, 0.05, '#191b1d')
    for (let i = 0; i < 22; i++) {
      const y = 0.67 + i * 0.076
      if (Math.abs(y - 1.475) > 0.05) k.box(u, y, 0.058, 0.58, 0.03, 0.035, '#303338', 0.5)
    }
  }
  // Small white guards before the upper sills.
  for (const s of sashes.slice(1)) {
    for (const y of [3.86, 4.12]) k.box(s.x, y, 0.14, s.w + 0.1, 0.022, 0.022, '#eceae3')
    for (let i = 0; i <= 8; i++) k.box(s.x + (i / 8 - 0.5) * (s.w + 0.06), 3.99, 0.14, 0.018, 0.27, 0.018, '#eceae3')
    for (const t of [-1, 1]) k.box(s.x + t * (s.w / 2 + 0.05), 3.99, 0.07, 0.02, 0.3, 0.15, '#eceae3')
  }
  // Round-headed stone surround and the door with its fan.
  const n = 13
  for (let i = 0; i < n; i++) {
    const t = (Math.PI * (i + 0.5)) / n,
      r = 0.62
    k.box(x + r * Math.cos(t), 2.1 + r * Math.sin(t), 0.012, 0.22, (Math.PI * 0.73) / n, 0.05, i % 2 ? '#d5ccb9' : '#cbc1ac', 0, 0, t) // prettier-ignore
  }
  k.box(x, 2.1 + 0.67, 0.03, 0.2, 0.3, 0.08, '#ddd5c4')
  door(k, { x, w: 1.02, foot, top: 2.08, paint: '#e9e7e0', fan: 0.49, style: 'four', z: -0.14, frame: white, bars: 6 }) // prettier-ignore
  // Blank slate board where the name is.
  k.box(4.62, 2.02, 0.02, 0.62, 0.2, 0.03, '#3b4046')
  k.box(5.16, 1.95, 0.05, 0.13, 0.24, 0.12, black)
  pipe(k, w - 0.1, 5.7, 0)
  panel(k, 0, x - 0.51, -1, 0.34, 0.012, coat('gault:#6f6250'))
  k.box(w / 2, 5.72, 0.02, w, 0.1, 0.07, soot.tint)
}

export default {
  id: brewery.id,
  name: 'The Old Brewery House, 18 Parsonage Street',
  view: [980.9, -523.9, 990.6, -523.6, 3.7],
  mass: (k, b) => {
    const g = land(k, b, brewery),
      lift = g(3.4, -0.3)
    stand(k, brewery, lift, () => {
      const x = 5.95
      house(k, {
        u: [0, wide],
        v: [0, 9.3],
        look,
        eaves: 5.85,
        ridge: 7.75,
        along: 'v',
        ends: ['hip', 'hip'],
        hip: 3.4,
        over: 0.42,
        cover: welsh,
        board: '#3a3631',
        gutter: black,
        base: -1,
        sashes: {
          front: sashes,
          left: [
            { x: 2.2, w: 0.95, low: 3.8, top: 5.4, cols: 3, rows: 2, head: 'red' },
            { x: 6.8, w: 0.95, low: 3.8, top: 5.4, cols: 3, rows: 2, head: 'red' },
            { x: 5, w: 0.95, low: 0.8, top: 2.5, cols: 3, rows: 2, head: 'red' },
          ],
        },
        doors: { front: [{ ...archedDoor(x, 1.02, 0.12, 2.1, 0.5), deep: 0.16 }] },
        more: { front: (w) => front(k, w, 0.12) },
      })
      stack(k, { u: [2.6, 3.7], v: [4.1, 5.9], foot: 6.8, top: 9.35, brick: coat('gault:#a8926c'), red: coat('gault:#93805f'), flare: 0.2, pots: 8, rows: 2, tint: '#c3a87c', high: 0.42 }) // prettier-ignore
      // Range behind the house, a low store and the north range across the yard.
      house(k, {
        u: [1.8, 6.85],
        v: [9.3, 19],
        look: range,
        eaves: 4.7,
        ridge: 6.3,
        along: 'v',
        ends: ['plain', 'gable'],
        cover: slate,
        over: 0.16,
        base: -1,
        skip: ['front'],
        gutter: black,
        board: '#4a453b',
        panes: {
          right: [2, 5, 8].map((a) => ({ x: a, w: 1, low: 2.9, top: 4.1, lights: [1, 1] })),
          left: [1.8, 4.8, 7.8].flatMap((a) => [
            { x: a, w: 1, low: 2.9, top: 4.1, lights: [1, 1] },
            { x: a, w: 1.1, low: 0.7, top: 2, lights: [1, 1] },
          ]),
        },
      })
      house(k, {
        u: [-14, 6.85],
        v: [19, 23.4],
        look: range,
        eaves: 2.5,
        ridge: 3.6,
        cover: slate,
        over: 0.16,
        base: -1,
        gutter: black,
        board: '#4a453b',
        panes: {
          front: [9.5, 12.6, 17].map((a) => ({ x: a, w: 1.2, low: 0.9, top: 2, lights: [1, 1] })),
          back: [3, 8, 13, 18].map((a) => ({ x: a, w: 1, low: 1.2, top: 2, lights: [1, 1] })),
        },
      })
      house(k, {
        u: [-14, -5.6],
        v: [14.1, 19.6],
        look: range,
        eaves: 5,
        ridge: 7,
        cover: slate,
        over: 0.16,
        base: -1,
        gutter: black,
        board: '#4a453b',
        panes: {
          front: [1.8, 4.2, 6.6].flatMap((a) => [
            { x: a, w: 1.05, low: 3.3, top: 4.5, lights: [1, 1] },
            { x: a, w: 1.05, low: 0.8, top: 2.1, lights: [1, 1] },
          ]),
          back: [2, 6.2].map((a) => ({ x: a, w: 1, low: 3.4, top: 4.4, lights: [1, 1] })),
          right: [{ x: 2.6, w: 1.1, low: 3.3, top: 4.5, lights: [1, 1] }],
        },
        more: {
          front: (w) => {
            for (const a of [1.8, 4.2, 6.6]) for (const y of [2.1, 4.5]) panel(k, a - 0.62, a + 0.62, y, y + 0.22, 0.013, { ...range.red, turn: Math.PI / 2 }) // prettier-ignore
            pipe(k, w - 0.1, 4.8, 0)
          },
        },
      })
    })
    if (k.scope === 'building') return true
    // Front garden: hedge to the street and planting beside the path.
    stand(k, brewery, 0, () => {
      hedge(k, breweryHedge.map(([u, v]): Vec2 => [u, -v]), 1.45, 0.75, '#4d6b38')
      breweryShrubs.forEach(([[u, v], size], i) => shrub(k, u, -v, size, ['#6b8449', '#55713e', '#7b8d52'][i]))
      onWall(k, [5.45, 0], [6.7, 0], () => {
        for (let i = 0; i < 7; i++) k.box(0.55, g(5.95, -0.45 - i * 0.66) + 0.022, 0.45 + i * 0.66, 0.95, 0.04, 0.6, i % 2 ? 'stone:#b9b1a2' : 'stone:#aea697') // prettier-ignore
      })
    })
    return true
  },
} satisfies BuildingDetail
