import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { grounds, onPlot } from '../regional/defrevilleGrounds'
import {
  archedSash,
  coat,
  course,
  dentilCourse,
  dim,
  flat,
  ground,
  leadRoof,
  panel,
  quoins,
  roof,
  slope,
  spread,
  stack,
  stoneBay,
  turret,
  wall,
  white,
  type Light,
  type Look,
} from '../regional/defrevilleParts'
import { deodar } from '../regional/defrevilleTrees'
import { kingsfordPorch, onMap, place, plots } from '../regional/defrevillePlan'
import { downpipe, leaves } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// 24 De Freville Avenue, Kingsford House, behind the deodar which the De
// Freville Conservation Area Appraisal of May 2020 names. The appraisal proposes
// the house for the local list but shows no picture, and no other dated
// photograph was found. The Environment Agency survey of 2022 gives the mass: a
// hipped main block, a lower wing behind it, and to the north a narrow gabled
// wing with a low link, set back from the front. The entrance front, bays, porch, windows, stacks and
// colours are an estimate by the type of the villas beside it.
// https://www.greatercambridgeplanning.org/media/etxlayzq/de-freville-2020.pdf
const look: Look = { brick: coat('gault:#bcad83'), red: coat('brick:#955c46'), stone: '#ddd2b6' }
const slate = coat('slate:#66696e'),
  clay = '#a85f49'
const wide = 9.14,
  face = 0.7,
  back = 10
const eaves = 6.75,
  ridge = 10.3
const sash = (x: number, low: number, top: number, w = 0.92): Light => ({ x, w, low, top })

function front(k: Kit) {
  const { red, stone } = look
  const middle = wide / 2
  const bays = [2.02, wide - 2.02]
  const pair = [-0.42, 0.42].map((d): Light => ({ ...sash(middle + d, 4.35, 6.05, 0.66), rise: 0.33 }))
  wall(k, [0, face], [wide, face], eaves, look, {
    lights: [
      ...pair,
      { x: middle, w: 1.9, low: 0.1, top: 2.8, rise: 0.3, panes: 'open', deep: 0.24, head: 'none' },
    ],
    more: (w) => {
      const gaps = bays.map((x): Vec2 => [x - 1.5, x + 1.5])
      course(k, w, 3.42, 0.09, red, [...gaps, [middle - 1.25, middle + 1.25]])
      course(k, w, 4.16, 0.09, red, gaps)
      dentilCourse(k, w, 6.36, red, [...gaps, [middle - 0.9, middle + 0.9]])
      quoins(k, 0, 1, -0.1, 6.34, red)
      quoins(k, w, -1, -0.1, 6.34, red)
      for (const x of bays) {
        const line = stoneBay(k, {
          x,
          half: 1.5,
          front: 0.92,
          out: 0.78,
          look,
          top: 6.55,
          panels: false,
          low: [
            [0.9, 2.98],
            [4.4, 6.12],
          ],
        })
        turret(k, spread(line, 0.2), 6.62, [x, 8.35, -0.4], 1.7, slate, { crest: clay, gutter: '#26282a' })
      }
      // Shared stone sill and a shaft between the two upper lights.
      k.box(middle, 4.3, 0.05, 1.86, 0.1, 0.2, stone)
      k.cyl(middle, 5.05, 0.02, 0.06, 0.07, 1.35, stone, 10)
      k.box(middle, 5.76, 0.03, 0.2, 0.1, 0.16, stone)
      entrance(k, middle)
      for (const x of [3.62, wide - 3.62]) downpipe(k, x, 6.4, 0.05)
    },
  })
}
/** Panelled door with side lights behind a flat porch on two pairs of posts. */
function entrance(k: Kit, x: number) {
  const { stone } = look
  const { out, half, inset } = kingsfordPorch,
    floor = 0.24
  panel(k, x - 0.95, x + 0.95, 0.1, 2.8, -0.24, flat(white))
  leaves(k, x, floor, 0.98, 2.1, -0.19, 1, '#34463f', [
    [0.16, 0.86, false],
    [1.02, 1.96, false],
  ])
  k.ball(x + 0.38, 1.25, -0.14, 0.03, 0.03, 0.03, 'metal:#c0a365')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.72, 1.55, -0.21, 0.26, 1.35, 0.03, 'glass:#354153')
    k.box(x + s * 0.72, 0.55, -0.21, 0.3, 0.6, 0.04, dim(white, 0.94))
  }
  archedSash(k, { x, w: 1.7, sill: 2.42, head: 2.76, rise: 0.26 }, -0.2, white, 3, false)
  // Two steps and a tiled floor.
  k.box(x, floor - 0.14, out / 2, 2 * half + 0.3, 0.28, out + 0.1, 'stone:#b0a892')
  k.box(x, 0.02, out + 0.22, 2 * half - 0.2, 0.2, 0.42, 'stone:#a9a18c')
  k.box(x, floor + 0.006, out / 2, 2 * half - 0.1, 0.012, out - 0.1, '#74483a')
  for (const s of [-1, 1]) {
    const u = x + s * (half - inset)
    for (const z of [0.1, out - inset]) {
      k.box(u, floor + 0.12, z, 0.28, 0.24, 0.28, stone)
      k.cyl(u, floor + 1.32, z, 0.095, 0.115, 2.16, stone, 14)
      for (const [y, r] of [
        [0.28, 0.14],
        [2.38, 0.13],
      ])
        k.cyl(u, floor + y, z, r, r, 0.07, stone, 14)
      k.box(u, floor + 2.5, z, 0.3, 0.16, 0.3, stone)
    }
  }
  // Entablature with a small cornice, and lead on top.
  const y = floor + 2.58
  k.box(x, y + 0.17, out / 2, 2 * half + 0.1, 0.34, out + 0.06, stone)
  k.box(x, y + 0.37, out / 2 + 0.03, 2 * half + 0.24, 0.07, out + 0.14, stone)
  k.box(x, y + 0.45, out / 2 + 0.06, 2 * half + 0.36, 0.1, out + 0.24, stone)
  k.box(x, y + 0.515, out / 2 + 0.05, 2 * half + 0.2, 0.03, out + 0.14, leadRoof.tint)
}

function rest(k: Kit) {
  const { red } = look
  const courses = (k: Kit, w: number, y = 6.42) => {
    course(k, w, y, 0.09, red)
    course(k, w, 3.42, 0.09, red)
  }
  // South side of the main house, then the wing behind.
  wall(k, [wide, face], [wide, back], eaves, look, {
    lights: [sash(2.2, 4.35, 6), sash(6.6, 4.35, 6), sash(2.2, 0.95, 2.95), sash(6.6, 0.95, 2.95, 1.1)],
    more: (w) => {
      courses(k, w)
      quoins(k, 0, 1, -0.1, 6.34, red)
      downpipe(k, w - 0.4, 6.4, 0.05)
    },
  })
  wall(k, [wide, back], [6.8, back], eaves, look)
  const wing = 6.4
  wall(k, [6.8, back], [6.8, 17.27], wing, look, {
    lights: [
      sash(1.8, 4.1, 5.6),
      sash(5.2, 4.1, 5.6),
      sash(5.2, 0.95, 2.8),
      { ...sash(1.8, 0.04, 2.5, 1.5), panes: 'open' },
    ],
    more: (w) => {
      courses(k, w, 6.1)
      panel(k, 1.05, 2.55, 0.04, 2.5, -0.09, flat(white))
      leaves(k, 1.8, 0.08, 1.4, 2.36, -0.05, 2, white, [
        [0.12, 0.5, false],
        [0.62, 2.2, true],
      ])
    },
  })
  wall(k, [6.8, 17.27], [0, 17.27], wing, look, {
    lights: [sash(1.7, 4.1, 5.6), sash(5.1, 4.1, 5.6), sash(1.7, 0.95, 2.8, 1.2), sash(5.1, 0.95, 2.8, 1.2)],
    more: (w) => courses(k, w, 6.1),
  })
  wall(k, [0, 17.27], [0, back], wing, look, {
    lights: [sash(2, 4.1, 5.6), sash(5.6, 4.1, 5.6, 0.7), sash(2, 0.95, 2.8)],
    more: (w) => courses(k, w, 6.1),
  })
  wall(k, [0, back], [0, face], eaves, look, {
    lights: [sash(8.55, 4.35, 6, 0.7)],
    more: (w) => {
      course(k, w, 6.42, 0.09, red)
      quoins(k, w, -1, -0.1, 6.34, red)
    },
  })
  // The narrow gabled wing at the north end.
  const { u, link, v0, v1, low, top } = service
  const w = link - u
  const small = (x: number, y: number, h = 1.25): Light => ({ ...sash(x, y, y + h, 0.8), head: 'brick' })
  const gable: Vec2[] = [
    [0, low],
    [w / 2, top],
    [w, low],
  ]
  wall(k, [u, v0], [link, v0], gable, look, {
    lights: [small(w / 2, 3.45, 1.4), small(w / 2, 0.95, 1.6)],
    more: (l) => {
      course(k, l, 3, 0.09, red)
      quoins(k, 0, 1, -0.1, 5, red)
      quoins(k, l, -1, -0.1, 5, red)
    },
  })
  wall(k, [link, v1], [u, v1], gable, look, { lights: [small(w / 2, 3.45), small(w / 2, 1, 1.5)] })
  wall(k, [u, v1], [u, v0], low, look, {
    lights: [small(2.4, 3.55), small(7.6, 3.55), small(5, 1, 1.5)],
    more: (l) => course(k, l, 3, 0.09, red),
  })
  wall(k, [link, v0], [link, v1], low, look)
  // Scullery in front of the link, with the yard door, and the link's back.
  wall(k, [link, v0], [0, v0], 2.5, look, {
    lights: [
      small(0.85, 1.1, 1.05),
      { x: 2.2, w: 0.92, low: 0.06, top: 2.12, panes: 'open', head: 'brick', deep: 0.12 },
    ],
    more: () =>
      leaves(k, 2.2, 0.08, 0.92, 2.04, -0.08, 1, '#34463f', [
        [0.16, 0.88, false],
        [1.04, 1.9, true],
      ]),
  })
  wall(k, [0, v1], [link, v1], 4.2, look, { lights: [small(1.5, 2.9, 1), small(1.5, 0.95, 1.4)] })
  wall(k, [0, back], [0, v1], 4.2, look)
}
/** North wing, its link to the house and its heights, from the survey. */
const service = { u: -6.4, link: -3, v0: 2, v1: 12.4, low: 5.1, top: 6.95 }
function roofs(k: Kit) {
  const finish = { cover: slate, crest: clay, gutter: '#26282a' }
  roof(k, {
    ...finish,
    u: [0, wide],
    v: [face, back],
    along: 'v',
    at: 4.35,
    eaves,
    ridge,
    ends: ['hip', 'hip'],
    hip: 3.6,
  })
  roof(k, {
    ...finish,
    u: [0, 6.8],
    v: [back - 2.6, 17.27],
    along: 'v',
    at: 3.2,
    eaves: 6.4,
    ridge: 8.6,
    ends: ['plain', 'hip'],
    hip: 3,
  })
  const { u, link, v0, v1, low, top } = service
  const plain = { ...finish, crest: undefined }
  roof(k, {
    ...plain,
    u: [u, link],
    v: [v0, v1],
    along: 'v',
    eaves: low,
    ridge: top,
    ends: ['gable', 'gable'],
    verge: 0.2,
  })
  roof(k, {
    ...plain,
    u: [link - 1.4, 0],
    v: [5, 10.4],
    along: 'u',
    eaves: 4.3,
    ridge: 6.6,
    ends: ['plain', 'plain'],
    over: 0.1,
    gutter: false,
  })
  // Lean-to over the scullery and a lead flat behind the link.
  slope(
    k,
    [
      [link, 2.4, -(v0 - 0.18)],
      [0, 2.4, -(v0 - 0.18)],
      [0, 4.4, -5.1],
      [link, 4.4, -5.1],
    ],
    slate
  )
  k.box(link / 2, 2.38, -(v0 - 0.23), -link, 0.1, 0.11, '#26282a')
  k.box(link / 2, 4.24, -(10.3 + v1) / 2, -link, 0.1, v1 - 10.3 + 0.1, leadRoof.tint)
}

const model: BuildingDetail = {
  id: 'w161576986',
  name: '24 De Freville Avenue',
  aliases: ['Kingsford House'],
  view: [974.6, -1143.5, 986.5, -1138.6, 4.4],
  wall: look.brick.tint,
  roof: 'slate:#a09798',
  eaves,
  mass(k) {
    onPlot(k, 'kingsford', () => {
      front(k)
      rest(k)
      roofs(k)
      const about = { brick: coat('gault:#ad9e75'), red: look.red, tint: '#b06049', high: 0.55 }
      stack(k, { ...about, u: [0.5, 1.35], v: [5.2, 7], foot: 6.8, top: 11.1, bands: [9.9], pots: 5 })
      stack(k, { ...about, u: [7.7, 8.55], v: [5.2, 7], foot: 6.8, top: 11.1, bands: [9.9], pots: 5 })
      stack(k, { ...about, u: [2.7, 3.7], v: [16.1, 16.9], foot: 6.8, top: 9.5, pots: 3, flare: 0.12 })
      if (k.scope === 'building') return
      ground(
        k,
        [
          [3.6, -5.6],
          [6.4, -5.6],
          [6, 0.4],
          [3.1, 0.4],
        ],
        'aggregate:#c6b394'
      )
      ground(
        k,
        [
          [-2.4, -1.2],
          [3.4, -1.2],
          [3.1, 0.4],
          [-1.2, 2],
          [-2.4, 2],
        ],
        'aggregate:#c6b394'
      )
      for (const [[u]] of plots.kingsford.posts.slice(1)) gatePost(k, u)
    })
    grounds(k, 'kingsford', {
      shrubs: [
        { at: [-4.6, -3.6], wide: 2.4, high: 2.4, tint: '#4b6a35' },
        { at: [1.2, -3.9], wide: 1.8, high: 1.6, tint: '#64793d' },
        { at: [16, -3.4], wide: 2.6, high: 2.8, tint: '#56713a' },
      ],
    })
    if (k.scope === 'district') {
      const [[u, v]] = plots.kingsford.posts[0]
      const { x, z, yaw } = place('kingsford')
      const [c, s] = [Math.cos(yaw), Math.sin(yaw)]
      // Boughs end before the walls and the roof.
      deodar(k, onMap('kingsford')(u, v), 14.5, 5.2, (a, y, b) => {
        const along = (a - x) * c - (b - z) * s,
          into = -(a - x) * s - (b - z) * c
        return along > wide + 0.3 || into < -0.6 || y > 8.6 + 0.4 * into
      })
    }
    return true
  },
}
/** Brick pier with a stone cap beside the drive. */
function gatePost(k: Kit, u: number) {
  k.box(u, 0.68, 5.5, 0.42, 1.56, 0.42, look.brick.tint)
  k.box(u, 1.5, 5.5, 0.54, 0.1, 0.54, look.stone)
  k.box(u, 1.6, 5.5, 0.4, 0.1, 0.4, look.stone)
}
export default model
