import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { grounds, onPlot } from '../regional/defrevilleGrounds'
import {
  coat,
  course,
  crest,
  dentilCourse,
  dim,
  flat,
  ground,
  lid,
  on,
  quoins,
  roof,
  slope,
  spread,
  stack,
  stoneBay,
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

// 35 and 37 De Freville Avenue, two houses under one roof at the end of
// Humberstone Road. The De Freville Conservation Area Appraisal of May 2020
// proposes them for the local list but shows no picture, and no other dated
// photograph was found. The Environment Agency survey of 2022 gives the mass:
// steep slopes on all four sides up to a lead flat at 10.7 m, two cross roofs
// toward the avenue and one tall stack on the party line. The fronts are an
// estimate. They follow the pairs 67 to 73, photographed in December 2015
// (https://www.geograph.org.uk/photo/6026772): gault with red courses and
// toothed corners, stone bays of two storeys and round-headed doors.
const look: Look = { brick: coat('gault:#c0b186'), red: coat('brick:#9a6b56'), stone: '#d3bf94' }
const slate = coat('slate:#686c71'),
  clay = '#ad634c'
const wide = 11.4,
  face = 0.7,
  back = 11.88
const eaves = 6.7,
  flatTop = 10.65,
  apex = 10.35
const middle = wide / 2
/** Middles of the front gables, half their width, and the doors beside the party line. */
const gables = [2.55, wide - 2.55],
  half = 2.15,
  doors = [4.93, wide - 4.93]
/** Inset of the lead flat on each side. */
const inset = 2.9

const sash = (x: number, low: number, top: number, w = 0.86): Light => ({ x, w, low, top })
function front(k: Kit) {
  const { red, stone, brick } = look
  const tops: Vec2[] = [
    [0, eaves],
    [gables[0] - half, eaves],
    [gables[0], apex],
    [gables[0] + half, eaves],
    [gables[1] - half, eaves],
    [gables[1], apex],
    [gables[1] + half, eaves],
    [wide, eaves],
  ]
  const attic = gables.map(
    (x): Light => ({ x, w: 0.72, low: 7.3, top: 8.75, rise: 0.36, panes: [1, 1], head: 'brick' })
  )
  const door = doors.map(
    (x): Light => ({ x, w: 0.98, low: 0.06, top: 2.62, rise: 0.49, panes: 'open', deep: 0.002 })
  )
  wall(k, [0, face], [wide, face], tops, look, {
    lights: [...attic, ...door, ...doors.map((x) => sash(x, 4.3, 5.9, 0.8))],
    more: (w) => {
      const bays = gables.map((x): Vec2 => [x - 1.6, x + 1.6])
      const arches = doors.map((x): Vec2 => [x - 0.74, x + 0.74])
      course(k, w, 3.3, 0.09, red, bays)
      course(k, w, 2.02, 0.09, red, [...bays, ...arches])
      course(k, w, 4.2, 0.09, red, [...bays, ...doors.map((x): Vec2 => [x - 0.5, x + 0.5])])
      dentilCourse(k, w, 6.3, red, bays)
      quoins(k, 0, 1, -0.1, 6.28, red)
      quoins(k, w, -1, -0.1, 6.28, red)
      gables.forEach((x) => {
        const line = stoneBay(k, { x, look, top: 6.42 })
        // Lead top behind a low kerb of stone.
        const edge = spread(line, 0.1)
        lid(k, edge, 6.44, '#84898c')
        const cross = (y: number) => ((apex - y) / (apex - eaves)) * half - 0.03
        for (const y of [7, 9.05]) {
          const h = cross(y + 0.09)
          k.at(x - h, 0, 0, 0, () =>
            course(k, 2 * h, y, 0.09, red, [[h - 0.5, h + 0.5]].filter(() => y < 9) as Vec2[])
          )
        }
      })
      doors.forEach((x, i) => {
        archedDoor(k, x, 0.14, brick.tint, stone, i ? '#33473f' : '#3b4350')
        k.box(x, 2.78, 0.05, 0.17, 0.34, 0.09, stone)
        k.box(x, 0.02, 0.36, 1.25, 0.12, 0.44, 'stone:#a9a294')
        const s = i ? 1 : -1
        k.box(x - s * 0.72, 1.55, 0.012, 0.17, 0.13, 0.02, '#e9e6dc')
        k.sign(x - s * 0.72, 1.55, 0.024, 0.16, 0.12, i ? '37' : '35', '#e9e6dc', '#22262b', 0, {
          border: false,
          height: 0.72,
          pixelsPerMetre: 700,
        })
      })
      downpipe(k, middle, 6.35, 0.05)
    },
  })
}
function rest(k: Kit) {
  const { red } = look
  // Both ends stand free. Stair windows sit between the floors.
  const end = (flip: boolean) => {
    const at = (x: number) => (flip ? back - face - x : x)
    return {
      lights: [
        sash(at(2.1), 4.35, 5.85, 0.62),
        { ...sash(at(5.2), 2.9, 4.7, 0.74), rise: 0.37 },
        sash(at(8.6), 4.35, 5.85, 0.8),
        sash(at(8.6), 0.95, 2.75, 0.8),
      ],
      more: (w: number) => {
        course(k, w, 6.38, 0.09, red)
        course(k, w, 4.2, 0.09, red, [[at(5.2) - 0.5, at(5.2) + 0.5]])
        quoins(k, flip ? w : 0, flip ? -1 : 1, -0.1, 6.36, red)
        downpipe(k, at(10.6), 6.35, 0.05)
      },
    }
  }
  wall(k, [wide, face], [wide, back], eaves, look, end(false))
  wall(k, [0, back], [0, face], eaves, look, end(true))
  const door = [2.1, wide - 2.1]
  wall(k, [wide, back], [0, back], eaves, look, {
    lights: [
      ...[1.4, 4.1, wide - 4.1, wide - 1.4].map((x) => sash(x, 4.35, 5.85, 0.9)),
      ...[4.2, wide - 4.2].map((x): Light => ({ ...sash(x, 0.9, 2.7, 1.5), panes: [2, 1] })),
      ...door.map((x): Light => ({ x, w: 1.5, low: 0.06, top: 2.35, panes: 'open', head: 'stone' })),
    ],
    more: (w) => {
      course(k, w, 6.38, 0.09, red)
      for (const x of door) {
        k.box(x, 1.2, -0.085, 1.5, 2.3, 0.02, white)
        leaves(k, x, 0.08, 1.4, 2.2, -0.05, 2, white, [
          [0.12, 0.5, false],
          [0.6, 2.05, true],
        ])
      }
      downpipe(k, w / 2, 6.35, 0.05)
    },
  })
}

function roofs(k: Kit) {
  const over = 0.24
  const pitch = (flatTop - eaves) / inset
  const low = eaves - over * pitch
  const ring = (by: number, y: number): Point[] => [
    [by, y, -(face + by)],
    [wide - by, y, -(face + by)],
    [wide - by, y, -(back - by)],
    [by, y, -(back - by)],
  ]
  const [a, b] = [ring(-over, low), ring(inset, flatTop)]
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    slope(k, [a[i], a[j], b[j], b[i]], slate)
    k.rod(...a[i], b[i][0], b[i][1] + 0.02, b[i][2], 0.055, clay, 5)
    crest(k, [b[i][0], flatTop + 0.05, b[i][2]], [b[j][0], flatTop + 0.05, b[j][2]], clay)
  }
  slope(k, b, flat('#878c8f'))
  // Rolls in the lead.
  for (let i = 1; i < 8; i++)
    k.box(
      inset + ((wide - 2 * inset) * i) / 8,
      flatTop + 0.02,
      -(face + back) / 2,
      0.05,
      0.05,
      back - face - 2 * inset,
      '#7b8083'
    )
  // Boards below the eaves, and gutters where no gable stands.
  const edge: Vec2[] = [
    [0, face],
    [wide, face],
    [wide, back],
    [0, back],
  ]
  edge.forEach((p, i) =>
    on(k, p, edge[(i + 1) % 4], (l) => {
      k.box(l / 2, low + 0.05, over / 2, l + 2 * over, 0.04, over, dim(white, 0.66))
      const runs: Vec2[] = i
        ? [[-over, l + over]]
        : [
            [-over, gables[0] - half - 0.2],
            [gables[0] + half + 0.2, gables[1] - half - 0.2],
            [gables[1] + half + 0.2, l + over],
          ]
      for (const [s, t] of runs) k.box((s + t) / 2, low, over + 0.04, t - s, 0.1, 0.11, '#26282a')
    })
  )
  const steep = (apex - eaves) / half
  for (const x of gables) {
    roof(k, {
      u: [x - half, x + half],
      v: [face, face + (apex - eaves) / pitch],
      along: 'v',
      eaves,
      ridge: apex,
      ends: ['gable', 'plain'],
      over: 0.18,
      verge: 0.24,
      cover: slate,
      crest: clay,
      gutter: false,
    })
    for (const s of [-1, 1]) {
      const at = (y: number): Point => [x + s * (half - (y - eaves) / steep), y, -(face + (y - eaves) / pitch)]
      valley(k, at(eaves), at(apex - 0.05), [s, 0], [0, -1], 0.12)
    }
  }
}

const model: BuildingDetail = {
  id: 'w161580414',
  name: '35 and 37 De Freville Avenue',
  view: [968.5, -1071.6, 953.3, -1079, 4.6],
  wall: look.brick.tint,
  roof: 'slate:#a09798',
  eaves,
  mass(k) {
    onPlot(k, 'pair', () => {
      front(k)
      rest(k)
      roofs(k)
      stack(k, {
        u: [middle - 0.95, middle + 0.95],
        v: [3.75, 4.6],
        foot: 9,
        top: 11.85,
        brick: coat('gault:#b3a47c'),
        red: look.red,
        bands: [10.8],
        pots: 8,
        rows: 1,
        high: 0.5,
        tint: '#b06049',
      })
      if (k.scope === 'building') return
      const tile = 'aggregate:#b9a48c'
      for (const [s, x] of [
        [4.5, doors[0]],
        [6.9, doors[1]],
      ])
        ground(
          k,
          [
            [s - 0.5, -6],
            [s + 0.5, -6],
            [x + 0.55, 0.3],
            [x - 0.55, 0.3],
          ],
          tile
        )
    })
    grounds(k, 'pair', {
      shrubs: [
        { at: [0.6, -4.9], wide: 1.5, high: 1.3, tint: '#5f7a42' },
        { at: [2.6, -5], wide: 1.7, high: 1.1, tint: '#4b6a35' },
        { at: [2.4, -1.5], wide: 1.2, high: 0.8, tint: '#6d8450' },
        { at: [8.9, -4.9], wide: 1.6, high: 1.2, tint: '#56713a' },
        { at: [10.8, -4.8], wide: 1.6, high: 1.5, tint: '#64793d' },
        { at: [9, -1.4], wide: 1.3, high: 0.9, tint: '#5d7440' },
      ],
    })
    return true
  },
}
export default model
