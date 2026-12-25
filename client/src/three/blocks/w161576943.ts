import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { grounds, onPlot } from '../regional/defrevilleGrounds'
import {
  coat,
  course,
  dentilCourse,
  dim,
  flat,
  ground,
  panel,
  quoins,
  roof,
  spread,
  stack,
  stoneBay,
  turret,
  valley,
  wall,
  white,
  type Light,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import { downpipe, leaves } from '../regional/tenisonMasonry'
import { archedDoor } from '../regional/tenisonTerraces'
import type { BuildingDetail } from './types'

// 18 De Freville Avenue on the corner of Montague Road, called Mervyn in old
// directories. The Environment Agency survey of 2022 gives the mass: a hipped
// main house with one tall stack, a lower wing behind its south half and one
// storey in the north-east corner. It also has the bump of the bay on the avenue.
// The front follows an undated postcard from before 1914, which looks south from
// the junction: a tall bay in pale stone, plain between the floors, under a low
// slated hip in line with the eaves, brick with two courses to its right and a
// low wall with a capped pier along Montague Road.
// https://capturingcambridge.org/chesterton-2/de-freville-avenue/11-de-freville-avenue-westcott-terrace/
// No later picture was found. The door, the side to Montague Road, the back and
// all colours are estimates after the villas beside it.
// https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf
const look: Look = { brick: coat('gault:#b8a87e'), red: coat('brick:#96644d'), stone: '#dccfae' }
const slate = coat('slate:#696c71'),
  clay = '#a75f48'
const wide = 7.76,
  face = 0.75,
  back = 11,
  end = 17.5
const eaves = 6.1,
  ridge = 9.5
/** Inner wall of the wing behind. */
const wing = 3.55
const sash = (x: number, low: number, top: number, w = 0.86): Light => ({
  x,
  w,
  low,
  top,
  head: 'brick',
  rise: 0.08,
})

/** Tall bay under a low hip which dies into the main roof. The wall's own X and height are used. */
function tallBay(k: Kit, x: number, half: number, front: number) {
  const line = stoneBay(k, {
    x,
    half,
    front,
    out: 0.78,
    look,
    top: 5.96,
    panels: false,
    apron: flat(look.stone),
    low: [
      [0.86, 2.82],
      [4.12, 5.58],
    ],
  })
  turret(k, spread(line, 0.32), 6, [x, 7.42, -1.5], 1.5, slate, { crest: '#7b7f82', gutter: '#26282a', tip: false })
}

function walls(k: Kit) {
  const { red, brick, stone } = look
  const bay = 3.05,
    door = 6.3
  wall(k, [0, face], [wide, face], eaves, look, {
    lights: [
      { x: door, w: 0.98, low: 0.06, top: 2.62, rise: 0.49, panes: 'open', deep: 0.002 },
      sash(door, 4.12, 5.58, 0.9),
    ],
    more: (w) => {
      const gap: Vec2 = [bay - 1.8, bay + 1.8]
      course(k, w, 3.5, 0.09, red, [gap])
      course(k, w, 2.15, 0.09, red, [gap, [door - 0.74, door + 0.74]])
      course(k, w, 4, 0.09, red, [gap, [door - 0.56, door + 0.56]])
      dentilCourse(k, w, 5.74, red, [gap, [door - 0.62, door + 0.62]])
      quoins(k, 0, 1, -0.1, 5.7, red)
      quoins(k, w, -1, -0.1, 5.7, red)
      tallBay(k, bay, 1.8, 1.12)
      archedDoor(k, door, 0.14, brick.tint, stone, '#40504a')
      k.box(door, 2.78, 0.05, 0.17, 0.34, 0.09, stone)
      k.box(door, 0.02, 0.36, 1.25, 0.12, 0.44, 'stone:#a9a294')
      k.box(door - 0.95, 1.6, 0.012, 0.17, 0.13, 0.02, '#e9e6dc')
      k.sign(door - 0.95, 1.6, 0.024, 0.16, 0.12, '18', '#e9e6dc', '#22262b', 0, {
        border: false,
        height: 0.72,
        pixelsPerMetre: 700,
      })
      downpipe(k, 5.12, 5.8, 0.05)
    },
  })
  // South side, close to No. 20.
  wall(k, [wide, face], [wide, back], eaves, look, {
    lights: [sash(2.4, 4.12, 5.5, 0.7), sash(7.4, 4.12, 5.5), sash(7.4, 0.95, 2.7)],
    more: (w) => {
      course(k, w, 5.94, 0.09, red)
      quoins(k, 0, 1, -0.1, 5.9, red)
    },
  })
  wall(k, [6.85, back], [6.85, end], 5.7, look, {
    lights: [sash(1.7, 3.9, 5.2), sash(4.7, 3.9, 5.2), sash(1.7, 0.95, 2.6), sash(4.7, 0.95, 2.6)],
  })
  wall(k, [wide, back], [6.85, back], eaves, look)
  wall(k, [6.85, end], [wing, end], 5.7, look, {
    lights: [sash(1.65, 3.9, 5.2, 1), { ...sash(1.65, 0.95, 2.6, 1.5), panes: [2, 1] }],
    more: (w) => course(k, w, 5.5, 0.09, red),
  })
  // Side to Montague Road, from the back to the corner.
  const x = (v: number) => back - v
  wall(k, [0, back], [0, face], eaves, look, {
    lights: [
      sash(x(8.9), 4.12, 5.5),
      { ...sash(x(6.65), 3, 4.75, 0.8), rise: 0.4 },
      { x: x(6.65), w: 1, low: 0.04, top: 2.42, panes: 'open', head: 'none', deep: 0.16 },
      sash(x(8.9), 0.95, 2.7, 1.1),
      sash(x(3.4), 4.12, 5.5, 1),
      { ...sash(x(3.4), 0.95, 2.75, 1.6), panes: [2, 1] },
    ],
    more: (w) => {
      const way = x(6.65),
        clear = (v: number, half: number): Vec2 => [x(v) - half, x(v) + half]
      course(k, w, 3.5, 0.09, red, [[way - 0.6, way + 0.6]])
      course(k, w, 2.15, 0.09, red, [[way - 0.6, way + 0.6], clear(8.9, 0.65), clear(3.4, 0.9)])
      course(k, w, 4, 0.09, red, [[way - 0.6, way + 0.6], clear(8.9, 0.55), clear(3.4, 0.6)])
      dentilCourse(k, w, 5.74, red, [clear(8.9, 0.62), clear(3.4, 0.68)])
      quoins(k, w, -1, -0.1, 5.7, red)
      quoins(k, 0, 1, -0.1, 5.7, red)
      // Garden door under a slated hood on two brackets.
      panel(k, way - 0.5, way + 0.5, 0.04, 2.42, -0.16, flat(white))
      leaves(k, way, 0.12, 0.88, 2.02, -0.12, 1, '#40504a', [
        [0.14, 0.86, false],
        [1.02, 1.88, true],
      ])
      k.box(way, 0.02, 0.24, 1.2, 0.12, 0.5, 'stone:#a9a294')
      k.box(way, 2.52, 0.02, 1.3, 0.2, 0.08, look.stone)
      for (const s of [-1, 1]) {
        k.box(way + s * 0.62, 2.4, 0.06, 0.09, 0.62, 0.1, white)
        k.box(way + s * 0.62, 2.45, 0.3, 0.07, 0.07, 0.62, white, 0.78)
        k.box(way + s * 0.62, 2.7, 0.36, 0.08, 0.08, 0.74, white)
      }
      k.box(way, 2.74, 0.72, 1.44, 0.12, 0.05, white)
      k.box(way, 2.94, 0.36, 1.5, 0.05, 0.86, slate.tint, 0.5)
      downpipe(k, 0.35, 5.8, 2.9)
      downpipe(k, x(7.6), 5.8, 0.05)
    },
  })
  // Low rooms in the north-east corner.
  const low = 2.6
  wall(k, [0, 17.3], [0, back], low, look, {
    lights: [
      { x: 1.6, w: 0.92, low: 0.04, top: 2.12, panes: 'open', head: 'brick', deep: 0.1 },
      { ...sash(4.3, 1, 2.1), rise: 0 },
    ],
    more: () =>
      leaves(k, 1.6, 0.06, 0.92, 2.06, -0.06, 1, '#40504a', [
        [0.14, 0.86, false],
        [1.02, 1.9, true],
      ]),
  })
  wall(
    k,
    [wing, 17.3],
    [0, 17.3],
    [
      [0, 3.7],
      [wing, low],
    ],
    look,
    { lights: [{ ...sash(1.7, 1, 2.2, 1.2), panes: [2, 1], rise: 0 }] }
  )
  // Upper walls of the wing over the low roof, and of the main house beside it.
  wall(k, [wing, end], [wing, back], 5.7, look, {
    base: 2.4,
    lights: [sash(2, 4.2, 5.2, 0.7), sash(4.6, 4.2, 5.2, 0.7)],
  })
  wall(k, [wing, back], [0, back], eaves, look, { base: 2.4, lights: [sash(1.7, 4.2, 5.5)] })
}

function roofs(k: Kit) {
  const finish = { cover: slate, crest: clay, gutter: '#26282a' }
  roof(k, {
    ...finish,
    u: [0, wide],
    v: [face, back],
    along: 'v',
    eaves,
    ridge,
    ends: ['hip', 'hip'],
    hip: 3.9,
  })
  roof(k, {
    ...finish,
    u: [wing, 6.85],
    v: [back - 2.6, end],
    along: 'v',
    eaves: 5.7,
    ridge: 7,
    ends: ['plain', 'hip'],
    hip: 1.7,
    crest: undefined,
  })
  // Lean-to over the low rooms.
  const [a, b] = [2.52, 3.72]
  const low: Point[] = [
    [-0.2, a - 0.05, -17.5],
    [-0.2, a - 0.05, -back],
    [wing, b, -back],
    [wing, b, -17.5],
  ]
  for (const [p, q, r] of [
    [low[0], low[1], low[2]],
    [low[0], low[2], low[3]],
  ])
    k.tri(
      p,
      q,
      r,
      slate.tint,
      [p, q, r].map((c): Vec2 => [c[2] * slate.scale, (c[0] + 0.2) * 1.06 * slate.scale]) as [Vec2, Vec2, Vec2]
    )
  k.tri(low[0], low[2], low[1], dim(white, 0.6))
  k.tri(low[0], low[3], low[2], dim(white, 0.6))
  k.box(-0.24, a - 0.03, -(back + 17.5) / 2, 0.1, 0.1, 6.5, '#26282a')
  k.box(
    wing / 2 - 0.1,
    (a + b) / 2 - 0.1,
    -17.5,
    Math.hypot(wing + 0.2, b - a),
    0.16,
    0.05,
    white,
    0,
    0,
    Math.atan2(b - a, wing + 0.2)
  )
  valley(k, [wing + 0.02, b + 0.02, -back], [wing + 0.02, b + 0.02, -17.4], [-1, 0], [-1, 0], 0.14)
}

const model: BuildingDetail = {
  id: 'w161576943',
  name: '18 De Freville Avenue',
  aliases: ['Mervyn'],
  view: [976, -1169.5, 988.6, -1163.4, 4.2],
  wall: look.brick.tint,
  roof: 'slate:#a09798',
  eaves,
  mass(k) {
    onPlot(k, 'mervyn', () => {
      walls(k)
      roofs(k)
      const about = { brick: coat('gault:#ab9b72'), red: look.red, tint: '#b06049', high: 0.5 }
      stack(k, { ...about, u: [3.2, 4.3], v: [5.3, 6.5], foot: 8.6, top: 10.9, bands: [10], pots: 4, rows: 2 })
      stack(k, { ...about, u: [4.85, 5.55], v: [14.4, 15], foot: 6.2, top: 7.9, pots: 2, flare: 0.1 })
      if (k.scope === 'building') return
      ground(
        k,
        [
          [4.75, -5.7],
          [5.85, -5.7],
          [6.85, 0.4],
          [5.75, 0.4],
        ],
        'aggregate:#b9a48c'
      )
      ground(
        k,
        [
          [-2.6, 5.7],
          [-0.5, 6.05],
          [-0.5, 7.25],
          [-2.6, 6.8],
        ],
        'aggregate:#b9a48c'
      )
    })
    grounds(k, 'mervyn', {
      coping: 'brick:#a87a64',
      shrubs: [
        { at: [0.6, -3.6], wide: 2.2, high: 2.8, tint: '#5c7440' },
        { at: [2.6, -4], wide: 1.9, high: 2.3, tint: '#4b6a35' },
        { at: [7.6, -3.6], wide: 2, high: 3.2, tint: '#6b7c3f' },
        { at: [-1.6, 9.2], wide: 1.2, high: 1.7, tint: '#64793d' },
        { at: [-1.7, 1.2], wide: 1.1, high: 1.3, tint: '#56713a' },
      ],
    })
    return true
  },
}
export default model
