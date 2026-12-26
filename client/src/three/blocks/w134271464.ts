import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, sheet, type Point } from '../regional/homeFinish'
import {
  board,
  door,
  eavesBoard,
  lights,
  onFront,
  opening,
  pipe,
  ridge,
  sash,
  sill,
  slope,
  stack,
  verge,
  wall,
  type Bands,
  type Site,
} from '../regional/gwydirParts'
import {
  archStones,
  blossom,
  boards,
  boundary,
  brickWall,
  flatArch,
  gaugedBricks,
  irons,
} from '../regional/sturtonCorners'
import { bakehouse } from '../regional/sturtonCornersPlan'
import type { BuildingDetail } from './types'

// The Old Bakehouse, 117A Sturton Street, built by John Burford in 1884 for the
// corner shop at 1 Milford Street and now a house. One narrow gable to the
// street with a stone plaque over a tall loading door that is a window today.
// All pictures are on https://capturingcambridge.org/sturton-town/sturton-street/the-old-bakehouse-117a-sturton-street/ :
// the front on 24 April 2022, the plaque, and the north side in an undated
// older photograph, which gives its windows and the stack. The sizes are scaled
// from these. The height follows the 2019 survey. The back is an estimate, and
// so is whether the stack still stands.
const sooty = coat('gault:#968d7b'),
  patched = coat('gault:#b8a98e'),
  shade = coat('gault:#8d8474'),
  dark = coat('gault:#6b6459'),
  slates = coat('slate:#6d6764')
const stone = '#ddd0b0',
  worn = '#99948a',
  white = '#f1f1ee',
  iron = '#222427'
const eaves = 6.05,
  top = 7.9,
  hip = 2
const front: Bands = [
  [2.98, patched],
  [99, sooty],
]

function plaque(c: CanvasRenderingContext2D, w: number, h: number) {
  c.fillStyle = '#d8c9a5'
  c.fillRect(0, 0, w, h)
  c.fillStyle = 'rgba(80,66,44,0.28)'
  c.fillRect(0, 0, w, h * 0.13)
  c.fillRect(0, 0, w * 0.05, h)
  const cut = (text: string, x: number, y: number, size: number, font: string) => {
    c.font = `${font} ${size}px "Times New Roman",Georgia,serif`
    c.fillStyle = '#efe3c4'
    c.fillText(text, x + w * 0.008, y + w * 0.008)
    c.fillStyle = '#4b4230'
    c.fillText(text, x, y)
  }
  cut('J', w * 0.42, h * 0.42, h * 0.42, 'italic 700')
  cut('B', w * 0.56, h * 0.42, h * 0.42, '700')
  ;[...'1884'].forEach((n, i) => cut(n, w * (0.23 + i * 0.18), h * 0.75, h * 0.24, 'italic 700'))
}

function street(k: Kit, s: Site) {
  const step = s.grade(2.56, 0.3) + 0.12
  const low = opening(0.9, 0.92, 0.96, 2.58, 0.11),
    entry = opening(2.56, 0.74, step, 2.52, 0.16),
    loading = opening(1.98, 0.9, 3.06, 5.18, 0.15)
  const rise = 0.27
  const gable = (x: number) => eaves + (top + 0.1 - eaves) * (1 - Math.abs(x - 2) / 2)
  // Dark engineering bricks stand at both corners.
  const part = (l: number, r: number, bands: Bands, ops = [] as (typeof low)[]) =>
    wall(k, s, [l, 0], [r, 0], {
      tops: [l, ...(l < 2 && r > 2 ? [2] : []), r].map((x): Vec2 => [x - l, gable(x)]),
      bands,
      phase: l,
      ops: ops.map((o) => ({ ...o, x: o.x - l })),
    })
  part(0, 0.22, [[99, dark]])
  part(0.22, 3.8, front, [low, entry, loading])
  part(3.8, 4, [[99, dark]])

  sash(k, low, { frame: white, lights: 1, glass: 'glass:#5e6b70' })
  sheet(k, low.x - 0.36, low.x + 0.36, 1.03, 1.74, -0.087, '#cfd6d4')
  sill(k, low, white, 0.07, 0.08, 0.06)
  k.box(low.x, 0.845, 0.01, 1.04, 0.07, 0.07, '#4c4a4c')
  gaugedBricks(k, low.x, 2.585, 1.14, 0, 0.24, ['#b9a98c', '#a8987c', '#c3b497', '#a08d76'])
  door(k, entry, { paint: '#a32a38', frame: white, kind: 'boards', step: '#6d655c' })

  flatArch(k, loading, rise, sooty)
  const z = -loading.deep
  // Sash window with a curved head in the old loading door.
  const [l, r, mid] = [loading.x - 0.45, loading.x + 0.45, 4.06]
  for (const x of [l + 0.035, r - 0.035]) k.box(x, 4.02, z + 0.045, 0.07, 1.92, 0.09, white)
  k.box(loading.x, 3.1, z + 0.045, 0.78, 0.08, 0.09, white)
  k.box(loading.x, mid, z + 0.045, 0.78, 0.07, 0.08, white)
  archStones(k, { ...loading, w: 0.9, top: 5.18 }, rise, '#a99f8c', 0.01, 0.004)
  k.at(0, 0, z + 0.06, 0, () => archStones(k, { ...loading, w: 0.76, top: 5.1 }, 0.2, white, 0.085, 0.02))
  sheet(k, l + 0.05, r - 0.05, 3.12, mid, z + 0.02, 'glass:#4b5964')
  sheet(k, l + 0.05, r - 0.05, mid, 5.16, z + 0.008, 'glass:#39485a')
  sill(k, loading, white, 0.06, 0.08, 0.09)
  k.box(loading.x, 2.95, 0.012, 1.1, 0.075, 0.07, '#4c4a4c')
  archStones(k, loading, rise, stone, 0.21, 0.035)
  for (const d of [-1, 1]) {
    k.box(loading.x + d * 0.6, 4.86, 0.012, 0.29, 0.44, 0.046, stone)
    k.box(loading.x + d * 0.66, 5.1, 0.011, 0.17, 0.12, 0.044, stone)
  }
  gaugedBricks(k, loading.x, 5.185 - rise + 0.21, 1.24, rise + 0.07, 0.23, [
    '#a0967f',
    '#968c75',
    '#aa9f88',
    '#9c9079',
  ])

  // Plaque in a stone frame with a flat point.
  const y = 6.14
  k.box(2, y + 0.05, 0.02, 1.12, 0.1, 0.06, stone)
  for (const d of [-1, 1]) k.box(2 + d * 0.35, y + 0.38, 0.02, 0.14, 0.58, 0.06, stone)
  k.box(2, y + 0.7, 0.02, 1.12, 0.1, 0.06, stone)
  const peak: Point[] = [
    [1.44, y + 0.75, 0.05],
    [2.56, y + 0.75, 0.05],
    [2, y + 0.85, 0.05],
  ]
  k.tri(peak[0], peak[1], peak[2], stone)
  k.tri([1.44, y + 0.75, 0], peak[0], peak[2], '#c9bb98')
  k.tri(peak[1], [2.56, y + 0.75, 0], peak[2], '#c9bb98')
  board(k, 2, y + 0.38, 0.012, 0.57, 0.57, plaque, { scale: 420 })

  // Kneelers, the coping of the gable and its blunt point.
  for (const [x, w] of [
    [0.17, 0.34],
    [3.84, 0.34],
  ]) {
    k.box(x, 5.78, -0.01, w, 0.42, 0.09, stone)
    k.box(x + (x < 2 ? -0.03 : 0.03), 6.08, -0.02, w * 0.72, 0.22, 0.1, stone)
  }
  k.box(-0.012, 5.82, -0.27, 0.05, 0.62, 0.46, stone)
  k.box(4.02, 5.95, -0.2, 0.2, 0.34, 0.3, stone)
  const line: Vec2[] = [
    [-0.1, eaves + 0.06],
    [2, top + 0.2],
    [4.12, eaves + 0.04],
  ]
  verge(k, line, -0.12, worn, 0.1, 0.36)
  k.box(2, top + 0.2, -0.12, 0.3, 0.2, 0.38, worn)
  k.box(2, top + 0.32, -0.12, 0.13, 0.1, 0.36, worn)
  k.tri([1.86, top - 0.06, 0.012], [2.14, top - 0.06, 0.012], [2, top + 0.08, 0.012], '#e8e6df')

  pipe(k, 0.12, s.foot([0, 0], [0.4, 0]) + 0.16, 5.5, 0.085, iron, 0.05)
  for (const h of [0.95, 2.1, 3.3, 4.4]) k.box(0.12, h, 0.07, 0.17, 0.07, 0.12, iron)
  k.box(0.12, 5.52, 0.12, 0.3, 0.1, 0.24, iron)
  k.box(0.12, 5.42, 0.11, 0.2, 0.14, 0.18, iron)
  // Clematis over the door, in flower as on 24 April 2022.
  const leaves = ['#6f6a4c', '#7b7552', '#615c43', '#86805a'],
    pink = ['#e4a3ba', '#ecb9ca', '#d88fab', '#f0c9d6']
  blossom(k, [2.05, 2.82, 0.03], [1.7, 0.62, 0.22], leaves, pink, 3)
  blossom(k, [3.12, 2.6, 0.03], [1, 1.5, 0.24], leaves, pink, 8, 1.15)
  blossom(k, [3.62, 1.75, 0.03], [0.5, 1, 0.2], leaves, pink, 5)
}

function sides(k: Kit, s: Site) {
  const [sw, se, ne, nw] = s.ring
  const all: Bands = [[99, shade]]
  // The blind wall beside 117 ends in a lead gutter.
  wall(k, s, sw, se, { tops: eaves, bands: all })
  k.box(0.1, eaves + 0.05, sw[1] / 2, 0.34, 0.035, -sw[1], '#8d98a3')
  k.box(-0.055, eaves - 0.02, sw[1] / 2, 0.03, 0.12, -sw[1], '#8d98a3')

  const uppers = [opening(2.3, 1.14, 4.22, 5.64), opening(6.3, 1.14, 4.22, 5.64)],
    small = [opening(2.75, 0.84, 1.62, 2.66), opening(4.35, 0.76, 1.62, 2.66), opening(6.05, 0.76, 1.62, 2.66)],
    service = opening(8.6, 0.88, s.grade(3.9, -8.6) + 0.06, 2.12)
  wall(k, s, ne, nw, { tops: eaves, bands: [[99, sooty]], ops: [...uppers, ...small, service] }, (w) => {
    for (const o of uppers) {
      sash(k, o, { frame: white, lights: 3 })
      sill(k, o, stone, 0.06, 0.09, 0.06)
      k.box(o.x, o.top + 0.12, 0.006, 1.42, 0.24, 0.03, stone)
    }
    for (const o of small) {
      lights(k, o, { frame: white, parts: 2 })
      sill(k, o, stone, 0.05, 0.08, 0.05)
      k.box(o.x, o.top + 0.12, 0.006, o.w + 0.24, 0.23, 0.03, stone)
    }
    door(k, service, { paint: '#a32a38', frame: white, kind: 'glazed' })
    pipe(k, 0.42, 0.05, 5.6, 0.08, iron)
    k.rod(0.42, 5.6, 0.08, 0.3, eaves - 0.18, 0.2, 0.045, iron, 7)
    pipe(k, w - 0.15, 0.05, eaves - 0.12, 0.08, iron)
  })
  const rear = opening(1.9, 1.1, 3.9, 5.3),
    ground = opening(1.9, 1.5, 0.9, 2.15)
  wall(k, s, nw, sw, { tops: eaves, bands: all, ops: [rear, ground] }, () => {
    sash(k, rear, { frame: white })
    lights(k, ground, { frame: white, parts: 2 })
    for (const o of [rear, ground]) sill(k, o, stone)
  })
}

function roof(k: Kit, s: Site) {
  const [sw, , , nw] = s.ring
  const from = -0.24,
    crest: Point = [2, top, from],
    end: Point = [(sw[0] + nw[0]) / 2, top, sw[1] + hip]
  const past = (p: Vec2, by: number): Point => [
    end[0] + (p[0] - end[0]) * by,
    top - (top - eaves) * by,
    end[2] + (p[1] - end[2]) * by,
  ]
  const [south, north] = [past(sw, 1.02), past(nw, 1.1)]
  const lip = (t: number) => eaves - ((top - eaves) * t) / 2
  slope(k, s, [[-0.04, lip(0.04), from], crest, end, south], slates, eaves)
  slope(k, s, [crest, [4.2, lip(0.2), from], north, end], slates, eaves)
  slope(k, s, [north, [south[0], north[1], north[2]], south, end], slates, eaves)
  ridge(k, crest, end, '#4d5058', 0.1)
  ridge(k, end, south, '#4d5058', 0.08)
  ridge(k, end, north, '#4d5058', 0.08)
  const trim = { trim: '#3a3b3d', gutter: iron, out: 0.2, drop: 0.185 }
  eavesBoard(k, [4, -0.3], nw, eaves, { ...trim, ends: [0, 0.2] })
  eavesBoard(k, nw, sw, eaves, { ...trim, ends: [0.2, 0] })
  stack(k, {
    x: 2,
    z: -4.55,
    wide: 0.62,
    long: 0.9,
    low: 7.2,
    top: 8.75,
    pots: 1,
    brick: sooty,
    clay: '#b06a4c',
    across: true,
    tall: 0.5,
  })
}

const model: BuildingDetail = {
  id: 'w134271464',
  name: 'The Old Bakehouse',
  aliases: ['117A Sturton Street'],
  view: [1567.4, 17.6, 1560.3, 13.1, 3.9],
  mass(k, building) {
    onFront(k, building, 1, (s) => {
      street(k, s)
      sides(k, s)
      roof(k, s)
      if (k.scope === 'building') return
      // Way to the yard between the gable and the former shop.
      boundary(k, s, bakehouse.gate, irons(0.05, '#1f2122', 0.105))
      boundary(k, s, bakehouse.wall, brickWall('gault:#b0a084', '#8f8a7e', { cap: 0.06, over: 0.02 }))
      boundary(k, s, bakehouse.fence, boards('#6b3a30'))
    })
    return true
  },
}
export default model
