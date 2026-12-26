import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  coat,
  course,
  dentilCourse,
  dim,
  flat,
  lid,
  on,
  panel,
  roof,
  sheet,
  sides,
  splay,
  spread,
  turret,
  wall,
  white,
  type Light,
  type Look,
} from '../regional/defrevilleParts'
import { doorway, facedBay } from '../regional/hamiltonParts'
import { grounds, onSite } from '../regional/kimberleyCornerParts'
import { shopBay, shopSouth as south } from '../regional/kimberleyCorners'
import { cut, downpipe, leaves } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// 57 and 59 Kimberley Road, the end of the terrace at Aylestone Road and once its
// corner shop: baker in 1913, grocer in 1937. White painted brick under a cornice
// of red dentils, a tall white bay with a slate turret, and a timber shopfront.
// The front of 57: https://www.rightmove.co.uk/properties/150282704 (agent's photograph
// of 55, online on 25 December 2026).
// The gable and the windows of the shop about 1930:
// https://capturingcambridge.org/chesterton-2/kimberley-road/59-alwyn-house-kimberley-road/
// The De Freville Conservation Area Appraisal of May 2020 says that the shopfront is
// still there, with display windows in a wooden frame. Roofs follow the height survey of 2019.
const north = 12.73,
  rear = 9.1,
  far = 16.5
const eaves = 5.9,
  ridge = 8.5,
  crown = 3.9,
  back = 5.55
const paint = coat('painted:#efe7d8'),
  gault = coat('gault:#ac9d7e'),
  red = coat('brick:#94604c'),
  slate = coat('slate:#66686c')
const front: Look = { brick: paint, red, stone: white },
  plain: Look = { brick: gault, red, stone: '#d8d0bd' }
const joinery = '#ece7d9'
/** Top of the shopfront, the ends of its two windows and the corner cut off for the door. */
const shop = { top: 2.95, side: 3.45, along: 3.42, splay: 1.05 }

const sash = (x: number, w: number, low: number, top: number, more: Partial<Light> = {}): Light => ({
  x,
  w,
  low,
  top,
  ...more,
})

function streetFront(k: Kit) {
  const w = north - south
  // Sashes and doorway in the wall above and beside the shop.
  wall(k, [south + shop.along, 0], [north, 0], shop.top, front, {
    lights: [sash(0.68, 0.98, 0.1, 2.74, { panes: 'open', rise: 0.49, head: 'none', deep: 0.18 })],
    more: () =>
      doorway(k, { x: 0.68, w: 0.98, sill: 0.1, head: 2.74 }, { hood: '#f0eee6', door: '#2f4a3f', deep: 0.16 }),
  })
  wall(k, [south, 0], [north, 0], eaves, front, {
    base: shop.top,
    lights: [
      sash(1.42, 0.68, 3.78, 5.2, { rise: 0.08, head: 'none' }),
      sash(2.28, 0.68, 3.78, 5.2, { rise: 0.08, head: 'none' }),
      sash(4.1, 0.72, 3.78, 5.2, { rise: 0.08, head: 'none' }),
    ],
    more: () => {
      // White lintels over the sashes, as on the houses next door.
      for (const [x, l] of [
        [1.85, 1.9],
        [4.1, 1.06],
      ]) {
        k.box(x, 5.31, 0.02, l, 0.16, 0.05, white)
        k.box(x, 3.72, 0.05, l - 0.1, 0.12, 0.2, white)
      }
      k.box(1.85, 4.49, 0.01, 0.17, 1.42, 0.05, white)
      dentilCourse(k, w, 5.5, red, [[5.3, 8.5]])
      downpipe(k, 3.42, eaves - 0.15, shop.top + 0.12, '#26282a')
    },
  })
  k.at(south, 0, 0, 0, () => {
    downpipe(k, 3.52, shop.top + 0.12, 0, '#26282a')
    bay(k, shopBay.u - south)
  })
}

function bay(k: Kit, x: number) {
  const line = splay(x, shopBay.half, shopBay.front, shopBay.out)
  const tint = '#efede5'
  facedBay(k, {
    line,
    tint,
    foot: flat(tint),
    from: 0.78,
    top: 5.42,
    floors: [
      { low: 0.98, top: 2.72, rise: 0.09 },
      { low: 3.82, top: 5.16, rise: 0.08 },
    ],
    light: (l) => l - 0.5,
  })
  sides(k, line, (l) => {
    // A moulding over the lower windows, and a sunk panel below the upper ones.
    k.box(l / 2, 3.02, 0.03, l + 0.05, 0.08, 0.1, tint)
    k.box(l / 2, 3.36, 0.004, l * 0.66, 0.36, 0.012, dim(tint, 0.86))
    k.box(l / 2, 3.35, 0.008, l * 0.66 - 0.05, 0.31, 0.014, tint)
    panel(k, 0, l, 5.42, 5.8, 0, red)
    const n = Math.max(2, Math.round(l / 0.22))
    for (let i = 0; i < n; i++) k.box(((i + 0.5) * l) / n, 5.64, 0.02, 0.11, 0.11, 0.05, dim('#94604c', 0.9))
  })
  lid(k, line, 5.8, white, true)
  // Slate turret with pale lead on its hips. It has no spike.
  turret(k, spread(line, 0.24), 5.84, [x, 7.72, -1.05], 1.15, slate, { crest: '#b4b8b8', tip: false })
}

/** Display window between pilasters: panelled stall board, three lights and a blank fascia. */
function display(k: Kit, l: number) {
  const low = 0.72,
    top = 2.42
  panel(k, 0, l, -0.16, 0.16, 0.02, gault)
  sheet(k, 0, l, 0.16, low, 0, joinery)
  const n = Math.round(l / 0.8)
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) * l) / n
    k.box(x, 0.42, 0.006, l / n - 0.16, 0.34, 0.014, dim(joinery, 0.8))
    k.box(x, 0.42, 0.012, l / n - 0.22, 0.28, 0.014, joinery)
  }
  sheet(k, 0, l, low, top, -0.1, 'glass:#39444c')
  // Pale blinds behind the lower half: the shop is a home now.
  sheet(k, 0.1, l - 0.1, low, low + 0.95, -0.094, '#c9c5b8')
  k.box(l / 2, low, 0.03, l, 0.08, 0.2, joinery)
  k.box(l / 2, top - 0.02, -0.03, l, 0.07, 0.14, joinery)
  k.box(l / 2, 2, -0.04, l, 0.045, 0.09, joinery)
  for (let i = 0; i <= n; i++) {
    const x = Math.min(l - 0.04, Math.max(0.04, (i * l) / n))
    k.box(x, (low + top) / 2, -0.04, i % n ? 0.05 : 0.08, top - low, 0.12, joinery)
  }
  fascia(k, l)
}
function fascia(k: Kit, l: number) {
  k.box(l / 2, 2.66, 0, l, 0.44, 0.1, joinery)
  k.box(l / 2, 2.66, 0.052, l - 0.12, 0.3, 0.012, dim(joinery, 0.94))
  k.box(l / 2, 2.46, 0.05, l + 0.03, 0.05, 0.08, joinery)
  k.box(l / 2, 2.91, 0.09, l + 0.1, 0.07, 0.24, joinery)
  k.box(l / 2, 2.96, 0.1, l + 0.14, 0.03, 0.28, '#7f8486')
}
function shopfront(k: Kit) {
  const { side, along, splay: cutOff } = shop
  const line: Vec2[] = [
    [south, side],
    [south, cutOff],
    [south + cutOff, 0],
    [south + along, 0],
  ]
  on(k, line[0], line[1], (l) => display(k, l))
  on(k, line[2], line[3], (l) => display(k, l))
  // Door across the corner, below the oversailing brickwork.
  on(k, line[1], line[2], (l) => {
    sheet(k, 0, l, -0.1, 2.6, -0.02, joinery)
    leaves(k, l / 2, 0.12, 0.94, 2, 0.02, 1, '#33473f', [
      [0.85, 1.84, true],
      [0.14, 0.7, false],
    ])
    k.box(l / 2, 2.3, 0, 0.94, 0.26, 0.03, 'glass:#39444c')
    for (const s of [-1, 1]) k.box(l / 2 + s * 0.5, 1.3, 0.01, 0.07, 2.4, 0.08, joinery)
    k.box(l / 2, 2.14, 0.01, 1.04, 0.06, 0.08, joinery)
    k.box(l / 2, 0.02, 0.18, l - 0.1, 0.16, 0.5, '#b9b2a2')
    k.ball(l / 2 + 0.36, 1.1, 0.06, 0.035, 0.035, 0.035, '#b49a5a')
  })
  // The fascia runs on to the corner over the entrance.
  on(k, [south, cutOff], [south, 0], (l) => fascia(k, l))
  on(k, [south, 0], [south + cutOff, 0], (l) => fascia(k, l))
  const under = 2.44
  k.tri([south, under, -cutOff], [south + cutOff, under, 0], [south, under, 0], '#d9d5c8')
  k.cyl(south + 0.12, 1.22, -0.12, 0.055, 0.055, 2.5, joinery, 10)
  k.cyl(south + 0.12, 0.08, -0.12, 0.09, 0.1, 0.24, joinery, 10)
  k.cyl(south + 0.12, 2.36, -0.12, 0.1, 0.07, 0.14, joinery, 10)
  for (const [a, b] of [
    [
      [south, side + 0.2],
      [south, side],
    ],
    [
      [south + along - 0.2, 0],
      [south + along, 0],
    ],
  ] as [Vec2, Vec2][])
    on(k, a, b, (l) => {
      k.box(l / 2, 1.24, 0.03, l + 0.03, 2.7, 0.12, joinery)
      k.box(l / 2, 2.64, 0.09, l + 0.04, 0.5, 0.18, joinery)
    })
}

function gable(k: Kit) {
  // From the back of the house to the corner of Kimberley Road.
  wall(k, [south, rear], [south, shop.side], shop.top, plain)
  wall(
    k,
    [south, rear],
    [south, 0],
    [
      [0, back],
      [rear - crown, ridge],
      [rear, eaves],
    ],
    plain,
    {
      base: shop.top,
      lights: [sash(rear - 2.05, 0.88, 3.72, 5.22)],
      more: (w) => {
        course(k, w, 5.22, 0.16, red, [[rear - 2.65, rear - 1.45]])
        course(k, w, 3.62, 0.08, red, [[rear - 2.65, rear - 1.45]])
      },
    }
  )
}

function rearRange(k: Kit) {
  const [l, r] = [5.1, 9.4],
    low = 5.2,
    top = 6.4
  wall(k, [north, rear], [r, rear], back, plain, {
    lights: [sash(1.65, 1.1, 0.75, 2.4), sash(1.65, 0.9, 3.6, 5)],
  })
  wall(k, [l, rear], [south, rear], back, plain)
  wall(k, [l, far], [l, rear], low, plain, {
    lights: [
      sash(1.6, 0.9, 1, 2.3),
      sash(4.6, 0.95, 1, 2.3),
      sash(1.7, 0.85, 3.5, 4.8),
      sash(4.9, 0.85, 3.5, 4.8),
      { x: 6.4, w: 0.9, low: 0.08, top: 2.12, panes: 'open', deep: 0.12 },
    ],
    more: () => {
      leaves(k, 6.4, 0.08, 0.9, 2.04, -0.08, 1, '#e6e2d6', [
        [1, 1.84, true],
        [0.14, 0.86, false],
      ])
      downpipe(k, 3.2, low - 0.2, 0)
    },
  })
  wall(k, [r, rear], [r, far], low, plain, { lights: [sash(2.2, 0.9, 1, 2.3), sash(5, 0.85, 3.5, 4.8)] })
  wall(
    k,
    [r, far],
    [l, far],
    [
      [0, low],
      [(r - l) / 2, top],
      [r - l, low],
    ],
    plain,
    { lights: [sash(2.15, 1, 3.4, 4.7)] }
  )
  roof(k, {
    u: [l, r],
    v: [rear - 2, far],
    along: 'v',
    eaves: low,
    ridge: top,
    ends: ['plain', 'gable'],
    over: 0.2,
    verge: 0.12,
    cover: slate,
    board: '#3a3733',
  })
}

function mainRoof(k: Kit) {
  roof(k, {
    u: [south, north],
    v: [0, rear],
    along: 'u',
    at: crown,
    eaves: [eaves, back],
    ridge,
    ends: ['gable', 'plain'],
    over: 0.26,
    verge: 0.16,
    cover: slate,
    board: '#33302d',
  })
  k.box((south + north) / 2, ridge + 0.02, -crown, north - south + 0.3, 0.09, 0.2, '#5b5955')
  // The back slope is a little flatter than that of 55, so the party wall shows above it.
  on(k, [north, 0], [north, rear], () =>
    cut(
      k,
      [
        [crown, ridge - 0.02],
        [crown, 7.6],
        [rear, 5],
        [rear, back],
      ],
      [],
      gault.tint,
      0.01,
      gault.gain
    )
  )
}

const model: BuildingDetail = {
  id: 'w36130112',
  name: '57 and 59 Kimberley Road',
  aliases: ['Alwyn House'],
  view: [855.4, -979.8, 846.2, -989.3, 3.4],
  wall: 'stock:#e5dccb',
  roof: 'slate:#66686c',
  eaves,
  mass(k) {
    onSite(k, 'shop', () => {
      shopfront(k)
      streetFront(k)
      gable(k)
      rearRange(k)
      mainRoof(k)
    })
    grounds(k, 'shop', {
      paving: [
        {
          ring: [
            [0.15, -2.6],
            [south + 4.85, -2.6],
            [south + 4.85, 0],
            [0.15, 0],
          ],
          finish: 'flags:#b3ada0',
        },
        {
          ring: [
            [0.15, 0],
            [south, 0],
            [south, 7.8],
            [0.15, 7.8],
          ],
          finish: 'flags:#aaa598',
        },
      ],
      shrubs: [
        { at: [8.95, -1.9], wide: 1.1, high: 1.1, tint: '#6d5b4a' },
        { at: [10.1, -2], wide: 1.5, high: 1.35, tint: '#9fb23f' },
        { at: [11.4, -1.9], wide: 1.2, high: 0.95, tint: '#7f8f45' },
      ],
    })
    return true
  },
}
export default model
