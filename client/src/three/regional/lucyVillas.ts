import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  coat,
  dim,
  flat,
  roof,
  sheet,
  splay,
  stack,
  valley,
  wall,
  white,
  type Light,
  type Look,
} from './defrevilleParts'
import { lucyBay, tallBay, terraceBacks } from './hamiltonPlan'
import { battlements, bayHip, doorway, facedBay, hood, ridgeCrest, steps } from './hamiltonParts'
import { floor, wing } from './chestertonTerrace'
import { downpipe, leaves, rake } from './tenisonMasonry'

// Nos. 86 and 88 Chesterton Road, houses of Lucy Cavendish College.
// https://lucy.cam.ac.uk/node/1896
// 88 follows the right edge of a photograph of The Hamiltons from June 2014:
// red brick under a wide gable with toothed brick below the tiles, white stone
// round the windows and a canted bay.
// https://www.geograph.org.uk/photo/4020871
// No photograph shows the front of 86. Its height, its gable and the cross roof
// come from the survey of 2022; bricks, windows and door are estimates after 84.
const red = coat('brick:#a7644c'),
  gault = coat('gault:#b9ac8b'),
  slate = coat('slate:#63605d')
const split = 7.7,
  end = 16.2,
  { lucyRear: back, wings } = terraceBacks

function redHouse(k: Kit) {
  const eaves = 8.5,
    apex = 11.45,
    mid = 3.92
  const pitch = (apex - eaves) / mid
  const look: Look = { brick: red, red: flat(white), stone: white }
  const right = apex - pitch * (split - mid)
  const attic = (x: number): Light => ({ x, w: 0.98, low: 7.47, top: 9.14, head: 'none' })
  wall(
    k,
    [0, 0],
    [split, 0],
    [
      [0, eaves],
      [mid, apex],
      [split, right],
    ],
    look,
    {
      lights: [
        attic(2.88),
        attic(4.92),
        { x: 1.54, w: 0.5, low: 8.04, top: 8.6, head: 'none' },
        { x: 1.5, w: 0.9, low: 4.43, top: 6.14, rise: 0.08, head: 'none' },
        { x: 1.55, w: 1.05, low: 0.5, top: 3.1, panes: 'open', head: 'none', deep: 0.18 },
      ],
      more: () => {
        for (const x of [2.88, 4.92]) {
          k.box(x, 9.29, 0.03, 1.34, 0.23, 0.1, white)
          for (const s of [-1, 1]) k.box(x + s * 0.42, 7.33, 0.05, 0.1, 0.16, 0.12, white)
        }
        // Stone round the window over the door, joined to the string course.
        for (const s of [-1, 1]) k.box(1.5 + s * 0.55, 5.4, 0.025, 0.2, 2.1, 0.09, white)
        k.box(1.5, 6.33, 0.03, 1.3, 0.38, 0.1, white)
        k.box(1.5, 6.54, 0.05, 1.46, 0.09, 0.16, white)
        k.box(split / 2, 4.32, 0.03, split, 0.16, 0.09, white)
        // Door between white stone jambs.
        const x = 1.55
        for (const s of [-1, 1]) k.box(x + s * 0.62, 1.8, 0.03, 0.22, 2.65, 0.12, white)
        k.box(x, 3.28, 0.04, 1.48, 0.36, 0.14, white)
        k.box(x, 3.48, 0.07, 1.62, 0.09, 0.22, white)
        sheet(k, x - 0.52, x + 0.52, 0.5, 3.1, -0.18, '#dcdad2')
        k.box(x, 2.82, -0.14, 0.88, 0.42, 0.03, 'glass:#3a4650')
        leaves(k, x, 0.53, 0.88, 2, -0.14, 1, '#2f3d52', [
          [0.18, 0.85, false],
          [1, 1.82, true],
        ])
        steps(k, x, 1.5, 0.5, 0.5, 3, '#b8b2a4')
        // Teeth of brick under the sloping tiles.
        const n = 15
        for (const [a, b] of [
          [
            [0.12, eaves - 0.1],
            [mid, apex - 0.18],
          ],
          [
            [mid, apex - 0.18],
            [split - 0.05, right - 0.14],
          ],
        ] as [Vec2, Vec2][]) {
          rake(k, a, b, 0.05, 0.13, 0.12, dim('#b0694c', 1), 0, 0.05)
          rake(k, a, b, 0.03, 0.05, 0.07, dim('#b0694c', 0.9), -0.24)
          for (let i = 0; i < n; i++) {
            const t = (i + 0.5) / n
            k.box(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - 0.13, 0.035, 0.1, 0.12, 0.08, '#8e4a36')
          }
        }
        // Four pale bricks set in the gable.
        for (const [dx, dy] of [
          [-1, 0],
          [1, 0],
          [0, 1],
          [0, -1],
        ])
          k.box(mid + dx * 0.1, 10.45 + dy * 0.09, 0.006, 0.1, 0.08, 0.02, '#cdb98c')
        const { half, front, out } = lucyBay
        const line = splay(lucyBay.at[0], half, front, out)
        facedBay(k, {
          line,
          tint: white,
          foot: red,
          from: 1.18,
          top: 3.5,
          floors: [{ low: 1.35, top: 3.1, rise: 0.06 }],
        })
        facedBay(k, {
          line,
          tint: white,
          foot: red,
          base: 3.5,
          from: 4.28,
          top: 6.72,
          floors: [{ low: 4.5, top: 6.2, rise: 0.08 }],
        })
        bayHip(k, line, 6.72, 0.22, flat('#5d6265'), white, 0.7)
        downpipe(k, 0.2, eaves - 0.1, 0)
      },
    }
  )
  // The side towards The Hamiltons is of gault brick.
  const side: Look = { brick: gault, red: gault, stone: '#cfc4aa' }
  wall(k, [0, back], [0, 0], eaves, side, {
    lights: [
      { x: 3.1, w: 0.8, low: 4.7, top: 6.1, head: 'brick' },
      { x: 6.4, w: 0.7, low: 5.4, top: 6.6, head: 'brick' },
    ],
  })
  wall(
    k,
    [split, back],
    [0, back],
    [
      [0, right],
      [split - mid, apex],
      [split, eaves],
    ],
    side,
    {
      lights: [
        { x: 3.8, w: 1, low: 8, top: 9.6, head: 'brick' },
        { x: 1.6, w: 1.1, low: 4.7, top: 6.4, head: 'brick' },
        { x: 1.6, w: 1.2, low: 1.3, top: 3, head: 'brick' },
      ],
    }
  )
  roof(k, {
    u: [0, split],
    v: [0, back],
    along: 'v',
    at: mid,
    eaves: [eaves, right],
    ridge: apex,
    ends: ['gable', 'gable'],
    verge: 0.14,
    over: [0.2, 0],
    cover: slate,
    board: '#8a5240',
  })
  ridgeCrest(k, [mid, apex + 0.03, 0.1], [mid, apex + 0.03, -back - 0.1], '#a85b41')
  wing(k, {
    ...wings[88],
    eaves: [6.2, 5.4],
    ridge: 7.6,
    brick: gault,
    cover: slate,
    end: [[2.4, 0.95, 3.9, 5.4]],
    right: [
      [1.5, 0.85, 3.7, 4.9],
      [2, 1.1, 1, 2.5],
    ],
  })
  const about = {
    brick: coat('gault:#a59778'),
    red: coat('brick:#9d5640'),
    tint: '#c2a987',
    rows: 2,
    high: 0.7,
    flare: 0.24,
  }
  stack(k, { ...about, u: [6.85, 8.2], v: [2.9, 3.85], foot: 8.4, top: 13.1, bands: [12], pots: 4 })
  stack(k, { ...about, u: [6.95, 7.9], v: [7.2, 8], foot: 8.4, top: 12.6, bands: [11.6], pots: 4 })
}

function tallHouse(k: Kit) {
  const eaves = 9.6,
    apex = 13.2,
    mid = (split + end) / 2,
    half = (end - split) / 2
  const pitch = (apex - eaves) / half
  const look: Look = { brick: gault, red: flat(white), stone: white }
  const w = end - split
  const at = (u: number) => u - split
  const sash = (x: number, wide: number, low: number, top: number, rise = 0.13): Light => ({
    x,
    w: wide,
    low,
    top,
    rise,
    head: 'none',
    deep: 0.12,
  })
  const door: Light = { ...sash(1.3, 0.98, floor, 3.7, 0.49), panes: 'open', deep: 0.2 }
  const gable: Vec2[] = [
    [0, eaves],
    [half, apex],
    [w, eaves],
  ]
  wall(k, [split, 0], [end, 0], gable, look, {
    lights: [
      door,
      sash(1.3, 1.02, 5.25, 7.2),
      sash(at(mid) - 0.62, 0.95, 8.9, 10.6),
      sash(at(mid) + 0.62, 0.95, 8.9, 10.6),
    ],
    more: () => {
      doorway(k, { x: door.x, w: door.w, sill: floor, head: door.top }, { hood: white, door: '#2d3a33' })
      hood(k, { x: 1.3, w: 1.02, head: 7.2 }, white)
      hood(k, { x: at(mid) - 0.62, w: 0.95, head: 10.6 }, white, [1, 0])
      hood(k, { x: at(mid) + 0.62, w: 0.95, head: 10.6 }, white, [0, 1])
      const line = splay(at(tallBay.at[0]), tallBay.half, tallBay.front, tallBay.out)
      facedBay(k, {
        line,
        tint: white,
        foot: gault,
        from: 1.45,
        top: 7.4,
        cellar: [0.02, 0.72],
        pair: true,
        floors: [
          { low: 1.74, top: 3.72, rise: 0.16 },
          { low: 4.9, top: 6.85, rise: 0.16 },
        ],
      })
      battlements(k, line, 7.4, 0.3, white)
      steps(k, 1.3, 1.5, floor, 0.42, 5, '#a69d8b')
      downpipe(k, 2.5, eaves - 0.1, 0)
    },
  })
  const rear = back
  const side: Look = { ...look, red: gault, stone: '#cfc4aa' }
  wall(k, [split, rear], [split, 0], eaves, side, { base: 6 })
  wall(k, [end, 0], [end, rear], eaves, side, { base: 6 })
  wall(k, [end, rear], [split, rear], gable, side, {
    lights: [
      { x: half, w: 1, low: 9, top: 10.6, head: 'brick' },
      { x: 5.4, w: 1.05, low: 5, top: 6.8, head: 'brick' },
      { x: 7.3, w: 0.8, low: 5.2, top: 6.6, head: 'brick' },
      { x: 6.2, w: 1.3, low: 1.5, top: 3.4, head: 'brick' },
    ],
  })
  roof(k, {
    u: [split, end],
    v: [0, rear],
    along: 'v',
    eaves,
    ridge: apex,
    ends: ['gable', 'gable'],
    verge: 0.24,
    over: [0.12, 0.05],
    cover: slate,
    board: white,
  })
  // Cross roof towards 84, whose ridge is a little lower.
  roof(k, {
    u: [mid, end],
    v: [1.9, 8.7],
    along: 'u',
    eaves: 9.9,
    ridge: 12.95,
    ends: ['plain', 'plain'],
    over: 0.02,
    gutter: false,
    cover: slate,
  })
  for (const v of [1.9, 8.7]) {
    const s = v < 5 ? 1 : -1
    const y0 = 9.9,
      p = 3.05 / 3.4
    const point = (y: number): [number, number, number] => [
      mid + (apex - y) / pitch,
      y,
      -(v + (s * (y - y0)) / p),
    ]
    valley(k, point(y0), point(12.9), [-1, 0], [0, -s], 0.12)
  }
  ridgeCrest(k, [mid, apex + 0.03, 0.2], [mid, apex + 0.03, -rear - 0.2], '#4d4a47')
  // Gable of the cross roof above No. 84.
  wall(
    k,
    [end, 1.9],
    [end, 8.7],
    [
      [0, 9.6],
      [3.4, 12.95],
      [6.8, 9.6],
    ],
    side,
    { base: 9.5 }
  )
  wing(k, {
    ...wings[86],
    eaves: 6.7,
    ridge: 8.5,
    brick: gault,
    cover: slate,
    end: [[1.9, 0.95, 4.2, 5.8]],
    right: [
      [2, 0.85, 4.4, 5.8],
      [3, 1.1, 1, 2.6],
    ],
    left: [[2.4, 0.85, 4.4, 5.8]],
  })
}
export function lucyVillas(k: Kit) {
  redHouse(k)
  tallHouse(k)
}
