import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { archedSash, block, brickHead, coat, flat, on, panel, slope, wall, white, type Light, type Look, type Point } from '../regional/defrevilleParts'
import { apron, casement, climb, dark, eavesOn, onFront, pitched, shopfront, type Shop } from '../regional/mitchamsParts'
import { arch, downpipe, leaves } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// Shop with flats above on Milton Road at Mitcham's Corner. Mottled buff brick,
// a red band, a round-arched window in the middle and three round-topped lead
// dormers. 15 March 2015: https://www.geograph.org.uk/photo/4444993
const brick = coat('gault:#a48a66'),
  red = coat('brick:#944a38'),
  slate = coat('slate:#66635f'),
  zinc = '#8b9096'
const look: Look = { brick, red, stone: '#c5bca6', frame: white }
const long = 12.69,
  deep = 9,
  mid = 4.45,
  eaves = 5.7,
  ridge = 8.4
const pitch = (ridge - eaves) / mid
const hole = (x: number, w: number, low: number, top: number): Light => ({ x, w, low, top, panes: 'open', head: 'none' })

/** A dormer with a barrel roof of lead. Its window has the same round head. */
function barrel(k: Kit, u: number, v: number, half: number, sill: number, top: number, low = sill) {
  const spring = top - half
  const inside = (y: number) => (y - eaves) / pitch
  k.at(u, 0, 0, 0, () => {
    const line: Vec2[] = [
      [half, low],
      ...Array.from({ length: 13 }, (_, i): Vec2 => [half * Math.cos((i * Math.PI) / 12), spring + half * Math.sin((i * Math.PI) / 12)]),
      [-half, low],
    ]
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]]
      const p: Point = [a[0], a[1], -v + 0.05],
        q: Point = [b[0], b[1], -v + 0.05]
      const s: Point = [b[0], b[1], -Math.max(v, inside(b[1])) - 0.02],
        t: Point = [a[0], a[1], -Math.max(v, inside(a[1])) - 0.02]
      k.tri(p, t, s, zinc)
      k.tri(p, s, q, zinc)
      // Rolled edge of the lead in front.
      k.rod(...p, ...q, 0.04, '#7c8187', 5)
    }
    k.at(0, 0, -v, 0, () => {
      // Front plate between the lead and the frame.
      const w = 2 * half - 0.34,
        o = { x: 0, w, sill: sill + 0.1, head: top - 0.17, rise: w / 2 }
      for (let i = 1; i < line.length - 1; i++) k.tri([0, sill, -0.02], [...line[i - 1], -0.02], [...line[i], -0.02], '#7a7f86')
      k.tri([0, sill, -0.02], [-half, spring, -0.02], [-half, low, -0.02], '#7a7f86')
      k.tri([half, low, -0.02], [half, spring, -0.02], [0, sill, -0.02], '#7a7f86')
      archedSash(k, o, 0, '#eceae4', 1, false)
      k.box(0, o.head - w / 2, 0.03, w - 0.06, 0.07, 0.05, '#eceae4')
      k.box(0, sill + 0.06, 0.05, w + 0.1, 0.07, 0.14, '#eceae4')
    })
  })
}

function front(k: Kit) {
  // Three openings between brick piers. The fascias of stone carry no name.
  const bays: [number, number, Omit<Shop, 'at' | 'head' | 'paint'>][] = [
    [0.95, 3.98, { lights: 2, stall: 0.28, room: '#a8aaa4', seed: 1 }],
    [4.8, 8.16, { lights: 3, stall: 0.12, door: { at: 6.3, w: 1.5, tint: '#e9e8e2', deep: 0.12 }, seed: 4 }],
    [8.9, 11.5, { lights: 2, stall: 0.3, room: '#3b3a38', seed: 6 }],
  ]
  for (const [a, b, s] of bays) shopfront(k, { at: [a, b], head: 2.16, board: 0.42, paint: '#e6e5df', fascia: '#d9d5c9', cornice: '#e6e3da', pier: 0.08, ...s })
  // The middle door has two leaves.
  k.box(6.3, 1.05, -0.09, 0.12, 2.05, 0.07, '#e9e8e2')
  k.box(6.3, 1, -0.095, 0.02, 2, 0.08, '#8d8c86')
  for (const [a, b] of [
    [0, 0.95],
    [3.98, 4.8],
    [8.16, 8.9],
    [11.5, long],
  ]) {
    wall(k, [a, 0], [b, 0], 2.72, look, { base: -0.25 })
    k.box((a + b) / 2, 2.55, 0.02, b - a, 0.12, 0.1, '#ddd9cd')
    for (const [u, turn] of [
      [a, -1],
      [b, 1],
    ])
      if (u > 0.1 && u < long - 0.1) on(k, turn > 0 ? [u, 0] : [u, 0.4], turn > 0 ? [u, 0.4] : [u, 0], (w) => panel(k, 0, w, -0.25, 2.7, 0, brick))
  }
  const rise = 0.8
  const window = { x: 6.57, w: 1.6, sill: 3.5, head: 5.32, rise }
  wall(k, [0, 0], [long, 0], eaves, look, {
    base: 2.6,
    lights: [hole(2.4, 1.38, 3.88, 5.28), { x: window.x, w: window.w, low: window.sill, top: window.head, rise, panes: 'open', head: 'none' }, hole(10.5, 1.28, 3.88, 5.28)],
    more: (w) => {
      // Red band with paler joints, and the red frame round the arch.
      panel(k, 0, w, 2.72, 3.02, 0.02, red)
      k.box(w / 2, 3.04, 0.02, w, 0.04, 0.07, red.tint)
      arch(k, window, 0.22, red.tint)
      for (const s of [-1, 1]) panel(k, window.x + (s > 0 ? 0.8 : -1.02), window.x + (s > 0 ? 1.02 : -0.8), 3.02, window.head - rise, 0.012, red)
      archedSash(k, window, -0.09, '#eceae4', 2)
      k.box(window.x, window.sill - 0.03, 0.03, 1.7, 0.07, 0.12, '#dedbd1')
      casement(k, 2.4, 3.88, 1.38, 5.28, { lights: 2, frame: '#eceae4', vents: [0], vent: 0.28 })
      casement(k, 10.5, 3.88, 1.28, 5.28, { lights: 2, frame: '#eceae4', vents: [1], vent: 0.28 })
      for (const x of [2.4, 10.5]) k.box(x, 3.83, 0.02, 1.5, 0.08, 0.1, '#dedbd1')
      // Shallow piers beside the middle bay.
      for (const [a, b] of [
        [4.35, 5.05],
        [8.0, 8.65],
      ]) {
        panel(k, a, b, 3.06, eaves - 0.05, 0.05, brick)
        for (const x of [a, b]) k.box(x, (3.06 + eaves) / 2, 0.025, 0.015, eaves - 3.1, 0.05, '#7d684c')
      }
      downpipe(k, w - 0.14, eaves - 0.15, 0.02, '#7a3a2e', 0.1)
      k.box(w - 0.45, 5.3, 0.1, 0.26, 0.26, 0.16, '#dedcd4')
    },
  })
  // Brick under the tall dormer, flush with the slates behind the gutter.
  k.at(window.x, 0, -0.5, 0, () => panel(k, -0.75, 0.75, 5.85, 6.35, 0.03, brick))
}

const model: BuildingDetail = {
  id: 'w27116986',
  name: 'Shop at the foot of Milton Road',
  view: [534, -1206, 544.5, -1208.4, 4],
  wall: brick.tint,
  roof: 'slate:#6f6c68',
  eaves,
  mass(k) {
    onFront(k, [547.1, -1214.5], -1.925, () => {
      front(k)
      const south: [Vec2, Vec2] = [
        [long, 0],
        [12.07, 9.16],
      ]
      wall(k, ...south, [[0, eaves], [mid, ridge], [deep + 0.18, eaves]], look, {
        base: -0.3,
        lights: [
          { x: 5.6, w: 0.95, low: 4.05, top: 5.25, panes: [1, 1], head: 'brick' },
          { x: 7.2, w: 0.95, low: 0.95, top: 2.1, panes: [1, 1], head: 'brick' },
        ],
        more: () => {
          for (const [x, y] of [
            [5.6, 5.25],
            [7.2, 2.1],
          ])
            brickHead(k, x, y, 0.95, red)
          k.box(4.5, 2.87, 0.012, 9.1, 0.28, 0.03, red.tint)
        },
      })
      wall(k, [12.07, 9.16], [-0.3, 8.75], eaves, look, {
        base: 2.4,
        lights: [2.2, 6.2, 9.9].map((x): Light => ({ x, w: 1.1, low: 3.95, top: 5.2, panes: [2, 1], head: 'brick' })),
      })
      on(k, [12.07, 9.16], [9.36, 9], (w) => panel(k, 0, w, -0.3, 2.45, 0, brick))
      wall(k, [0.19, 8.71], [0, 0], [[0, eaves], [deep - mid - 0.2, ridge], [8.71, eaves]], look, { base: 2.6 })
      pitched(k, [[0, -0.24], [long + 0.12, -0.24], [12.2, 9.4], [0.1, 9.05]], [climb([0, 0], [1, 0], eaves, pitch), climb([12.07, 9.16], [0.19, 8.71], eaves, pitch)], slate)
      eavesOn(k, [0, 0], [long + 0.1, 0], eaves - 0.15, 0.22, dark, '#e4e2da')
      eavesOn(k, [12.07, 9.16], [0.19, 8.71], eaves - 0.15, 0.2)
      k.rod(0, ridge + 0.02, -mid, 12.45, ridge + 0.02, -mid, 0.08, '#56534f', 6)
      // White boards on the south gable and a lead strip at the party wall.
      for (const [v, w, y, z] of [
        [-0.2, mid, eaves - 0.12, ridge],
        [9.35, mid, eaves - 0.12, ridge],
      ])
        k.rod(12.72 - Math.max(0, v) * 0.05, y, -v, 12.48, z, -w, 0.06, '#e6e4dc', 4)
      slope(k, [[-0.02, eaves + 0.05, 0.1], [0.26, eaves + 0.05, 0.1], [0.26, ridge + 0.05, -mid], [-0.02, ridge + 0.05, -mid]], flat('#aeb4b8'))
      barrel(k, 2.4, 1.55, 0.8, 6.72, 8.2, 6.6)
      barrel(k, 6.57, 0.5, 0.98, 6.35, 8.55, 5.95)
      barrel(k, 10.5, 1.55, 0.74, 6.72, 8.12, 6.6)

      // Low rooms and the store behind, by the survey.
      const back: Look = { brick: coat('gault:#9a8461'), red, stone: '#c5bca6', frame: '#e3e1da' }
      const low: Vec2[] = [
        [9.36, 9],
        [5.2, 15.13],
        [-0.47, 14.54],
        [0.19, 8.71],
      ]
      wall(k, low[0], low[1], 3.1, back, {
        base: -0.3,
        lights: [hole(1.4, 0.95, 0.03, 2.08), { x: 4.2, w: 1.3, low: 1, top: 2.1, panes: [2, 1], head: 'none' }],
        more: () => leaves(k, 1.4, 0.04, 0.92, 2, -0.05, 1, '#4d565b', [[0.15, 1.9, false]]),
      })
      wall(k, [-0.47, 14.54], [0.19, 8.71], 3.1, back, { base: -0.3 })
      slope(k, low.map(([u, v]): Point => [u, 3.07, -v]), flat('#6e6d6a'))
      const store: Vec2[] = [
        [5.2, 15.13],
        [1.38, 20.77],
        [-5.33, 22.77],
        [-5.4, 15.17],
        [-0.47, 14.54],
      ]
      const tops = [4.2, 5.4, 5.4, 4.2, 4.2]
      store.forEach((a, i) => {
        const j = (i + 1) % store.length,
          b = store[j]
        const w = Math.hypot(b[0] - a[0], b[1] - a[1])
        wall(k, a, b, [[0, tops[i]], [w, tops[j]]], back, { base: -0.3, lights: i === 0 ? [hole(3.2, 2.2, 0.03, 2.4)] : [], more: () => i === 0 && leaves(k, 3.2, 0.04, 2.15, 2.3, -0.06, 2, '#56665e', [[0.15, 2.1, false]]) })
      })
      // One slope rises toward the back wall. Two triangles close it over the bend.
      const at = (i: number): Point => [store[i][0], tops[i], -store[i][1]]
      slope(k, [at(0), at(1), at(4)], coat('slate:#6a6a6a'))
      slope(k, [at(1), at(2), at(4)], coat('slate:#6a6a6a'))
      slope(k, [at(2), at(3), at(4)], coat('slate:#6a6a6a'))
      block(k, [3, 4], [10.4, 11.2], [3, 3.7], flat('#a3a6a6'))

      apron(k, [[-0.2, 0.05], [-0.2, -2.9], [6, -1.7], [long + 0.2, -0.6], [long, 0.05]])
      apron(k, [[long - 0.05, 0.05], [long + 0.3, -0.6], [long + 3.8, 0.2], [15.9, 9.2], [12.07, 9.2]])
    })
    return true
  },
}
export default model
