import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { archedSash, coat, dim, flat, on, panel, rooflight, slope, spread, wall, white, type Light, type Look, type Point } from '../regional/defrevilleParts'
import { overstream } from '../regional/mitchamsEdges'
import { apron, chimney, climb, eavesOn, lead, onFront, pitched, roofAt, spikes, stoneBay } from '../regional/mitchamsParts'
import { arch, downpipe, leaves } from '../regional/tenisonMasonry'
import { overstreamBay, overstreamDeep, overstreamFront } from '../regional/mitchamsPlan'
import type { BuildingDetail } from './types'

// Overstream House, 23 Victoria Avenue, beside Victoria Bridge. A tall gault brick
// house with a very steep slate roof, white scalloped boards and a stone bay.
// Capturing Cambridge, 21 November 2020:
// https://capturingcambridge.org/chesterton-2/victoria-avenue/overstream-house-victoria-avenue/
// Its stacks over Cloughmore House, 28 July 2022: https://www.geograph.org.uk/photo/7240008
const brick = coat('gault:#a88f6e'),
  shade = coat('gault:#8f7960'),
  slate = coat('slate:#33363f'),
  stone = '#dcd8ca'
const look: Look = { brick, red: coat('gault:#97805f'), stone: '#dedacd', frame: white },
  west: Look = { ...look, brick: shade }
const long = 11,
  deep = overstreamDeep,
  half = deep / 2
const eaves = 6.2,
  ridge = 10.5,
  pitch = (ridge - eaves) / half
const navy = '#1d2b52'

function quad(k: Kit, a: Point, b: Point, c: Point, d: Point, tint: string) {
  k.tri(a, b, c, tint)
  k.tri(a, c, d, tint)
}
/** Scalloped white boards under a verge. `h` is the half width and `rise` the height of the slope. */
function boards(k: Kit, m: number, low: number, rise: number, h: number, z: number, waves: number, deepBoard: number) {
  const l = Math.hypot(rise, h),
    turn = Math.atan2(rise, h)
  for (const s of [-1, 1]) {
    k.box(m + (s * h) / 2 + s * 0.03, low + rise / 2 + 0.06, z, l + 0.2, 0.13, 0.09, white, 0, 0, -s * turn)
    // Each wave is a shallow fan which hangs from the straight board.
    const at = (t: number, drop: number): Vec2 => [m + s * (h * t) - s * Math.sin(turn) * drop, low + rise * (1 - t) - Math.cos(turn) * drop]
    const steps = waves * 6
    for (let i = 0; i < steps; i++) {
      const [t, q] = [i / steps, (i + 1) / steps]
      const wave = (v: number) => deepBoard * (0.62 + 0.38 * Math.abs(Math.sin(v * waves * Math.PI)))
      const ring = [at(t, -0.02), at(q, -0.02), at(q, wave(q)), at(t, wave(t))].map(([x, y]): Point => [x, y, z + 0.02])
      const order = s > 0 ? ring.slice().reverse() : ring
      k.tri(order[0], order[1], order[2], white)
      k.tri(order[0], order[2], order[3], white)
      k.tri(order[2], order[1], order[0], dim(white, 0.7))
      k.tri(order[3], order[2], order[0], dim(white, 0.7))
    }
  }
}
function spire(k: Kit, x: number, y: number, z: number, size: number) {
  const part = (at: number, a: number, b: number, h: number) => k.cyl(x, y + at * size, z, a * size, b * size, h * size, white, 8)
  part(0.05, 0.08, 0.08, 0.7)
  part(0.45, 0.13, 0.08, 0.1)
  part(0.56, 0.05, 0.12, 0.12)
  part(0.72, 0.11, 0.06, 0.16)
  part(1.15, 0.008, 0.09, 0.72)
  part(-0.42, 0.09, 0.05, 0.12)
  part(-0.56, 0.06, 0.09, 0.14)
  part(-0.72, 0.045, 0.005, 0.18)
}

function avenueGable(k: Kit) {
  // The gable to the avenue, with a bay of white stone through two floors.
  wall(k, [0, deep], [0, 0], [[0, eaves], [half, ridge], [deep, eaves]], west, {
    base: -0.5,
    lights: [{ x: half - 0.1, w: 0.78, low: 6.75, top: 8.35, rise: 0.39, panes: 'open', head: 'none' }],
    more: (w) => {
      const hole = { x: half - 0.1, w: 0.78, sill: 6.75, head: 8.35, rise: 0.39 }
      archedSash(k, hole, -0.1, white, 2)
      arch(k, hole, 0.215, '#85705a')
      k.box(hole.x, 6.7, 0.04, 1, 0.1, 0.2, white)
      const line = stoneBay(k, {
        ...overstreamBay,
        base: -0.5,
        storeys: [
          { sill: 0.78, head: 2.5, panes: [1, 1] },
          { sill: 3.82, head: 5.52, panes: [1, 1] },
        ],
        top: 6.02,
        brick: shade,
        stone,
        wide: 2,
        pier: 0.24,
      })
      // Lead roof with a dark edge.
      const edge = spread(line, 0.2)
      slope(k, edge.map(([x, z]): Point => [x, 6.12, z]), flat('#4c5156'))
      for (let i = 1; i < edge.length; i++) {
        const [a, b] = [edge[i - 1], edge[i]]
        quad(k, [a[0], 6.02, a[1]], [b[0], 6.02, b[1]], [b[0], 6.12, b[1]], [a[0], 6.12, a[1]], '#33373b')
      }
      bandsOf(k, w, shade)
      // White pipe beside the bay, and the tall sign of the charity in the house.
      downpipe(k, 4.3, eaves - 0.35, 0.02, '#e9e8e3', 0.1)
      k.rod(4.3, eaves - 0.35, 0.1, deep + 0.05, eaves - 0.02, 0.12, 0.045, '#e9e8e3', 6)
      k.box(4.76, 1.85, 0.03, 0.55, 1.15, 0.04, navy)
      k.sign(4.76, 2.02, 0.053, 0.5, 0.17, 'winter', 'transparent', '#eef0f4', 0, { border: false, font: 'Arial,sans-serif', height: 0.78, weight: 600, pixelsPerMetre: 420 })
      k.sign(4.76, 1.86, 0.053, 0.5, 0.17, 'comfort', 'transparent', '#eef0f4', 0, { border: false, font: 'Arial,sans-serif', height: 0.78, weight: 600, pixelsPerMetre: 420 })
      for (let i = 0; i < 3; i++) k.box(4.76, 1.6 - i * 0.08, 0.053, 0.36 - 0.06 * i, 0.025, 0.004, '#aab3c8')
      boards(k, half, eaves - 0.55, ridge - eaves + 0.62, half + 0.33, 0.32, 7, 0.3)
      spire(k, half, ridge + 0.1, 0.34, 1.05)
    },
  })
}
/** Courses of darker brick between the floors. */
function bandsOf(k: Kit, w: number, base = brick, gaps: Vec2[] = []) {
  for (const [y, h] of [
    [3.02, 0.08],
    [3.24, 0.08],
  ]) {
    let from = 0
    for (const [a, b] of [...gaps, [w, w]]) {
      if (a - from > 0.05) k.box((from + a) / 2, y, 0.012, a - from, h, 0.05, base === brick ? '#7a664c' : '#66543f')
      from = b
    }
  }
}

function garden(k: Kit) {
  // Long side toward the bridge, with a narrow gablet over a round-headed window.
  const c = 5.5,
    h = 1.22,
    peak = 9
  const sash: Light[] = [2.35, 8.55].map((x) => ({ x, w: 0.9, low: 4.02, top: 5.68, panes: [1, 1], head: 'brick' }))
  const tall = { x: h, w: 0.92, sill: 3.55, head: 5.9, rise: 0.46 }
  wall(k, [0, 0], [c - h, 0], eaves, look, {
    base: -0.5,
    lights: [sash[0], { x: 2.5, w: 1, low: 0.12, top: 2.62, panes: 'open', head: 'brick' }],
    more: (w) => {
      // Glazed double door with a light over it, a lamp each side and the blue board.
      leaves(k, 2.5, 0.13, 0.94, 2, -0.07, 2, '#e9e8e3', [[0.12, 1.9, true]])
      k.box(2.5, 2.38, -0.07, 0.94, 0.42, 0.02, 'glass:#46525c')
      for (const [y, t] of [
        [2.16, 0.07],
        [2.59, 0.06],
      ])
        k.box(2.5, y, -0.05, 1, t, 0.08, '#e9e8e3')
      for (const x of [2.03, 2.5, 2.97]) k.box(x, 2.38, -0.05, 0.055, 0.42, 0.08, '#e9e8e3')
      k.box(2.5, 0.06, 0.12, 1.2, 0.14, 0.4, '#a49e92')
      for (const x of [1.72, 3.3]) k.ball(x, 1.95, 0.05, 0.12, 0.12, 0.07, '#c9cbc8')
      k.box(0.86, 1.72, 0.03, 1.12, 0.62, 0.04, navy)
      k.sign(0.72, 1.83, 0.053, 0.72, 0.22, 'winter', 'transparent', '#eef0f4', 0, { border: false, font: 'Arial,sans-serif', height: 0.86, weight: 600, pixelsPerMetre: 420 })
      k.sign(0.74, 1.6, 0.053, 0.8, 0.22, 'comfort', 'transparent', '#eef0f4', 0, { border: false, font: 'Arial,sans-serif', height: 0.86, weight: 600, pixelsPerMetre: 420 })
      // The house drawn in white lines behind the words.
      for (const [x0, y0, x1, y1] of [
        [1.18, 1.52, 1.18, 1.92],
        [1.18, 1.92, 1.28, 2],
        [1.28, 2, 1.38, 1.92],
        [1.38, 1.92, 1.38, 1.52],
      ])
        k.rod(x0, y0, 0.053, x1, y1, 0.053, 0.009, '#eef0f4', 4)
      k.box(0.3, 3.62, 0.08, 0.2, 0.26, 0.14, '#ddd9c8')
      bandsOf(k, w)
    },
  })
  wall(k, [c - h, 0], [c + h, 0], [[0, eaves], [h, peak], [2 * h, eaves]], look, {
    base: -0.5,
    lights: [{ x: tall.x, w: tall.w, low: tall.sill, top: tall.head, rise: tall.rise, panes: 'open', head: 'none' }],
    more: (w) => {
      archedSash(k, tall, -0.09, white, 3)
      for (const t of [0.22, 0.44, 0.74]) k.box(h, tall.sill + (tall.head - tall.sill - tall.rise) * t, -0.07, tall.w - 0.08, 0.026, 0.035, white)
      arch(k, tall, 0.215, '#907a5e')
      k.box(h, 3.49, 0.05, 1.16, 0.12, 0.22, white)
      // Round window in the top of the gablet.
      for (let i = 0; i < 18; i++) {
        const [a, b] = [(i * Math.PI) / 9, ((i + 1) * Math.PI) / 9]
        k.rod(h + 0.28 * Math.cos(a), 7.02 + 0.28 * Math.sin(a), 0.03, h + 0.28 * Math.cos(b), 7.02 + 0.28 * Math.sin(b), 0.03, 0.055, white, 6)
      }
      k.cyl(h, 7.02, 0.005, 0.25, 0.25, 0.03, 'glass:#46525c', 20, Math.PI / 2)
      for (const x of [0.03, w - 0.03]) downpipe(k, x, eaves - 0.12, 0.02, '#1f2124', 0.09)
      boards(k, h, eaves - 0.2, peak - eaves + 0.36, h + 0.12, 0.16, 9, 0.2)
      k.ball(h, peak + 0.24, 0.16, 0.07, 0.09, 0.07, white)
      bandsOf(k, w)
      // White side door in its frame, then the closed hood with an arched top.
      k.box(0.62, 1.2, 0.06, 0.98, 2.4, 0.12, '#e4e1d8')
      k.box(0.62, 1, 0.13, 0.8, 1.96, 0.03, '#cfcabd')
      k.box(0.62, 2.22, 0.125, 0.86, 0.3, 0.03, '#8c887d')
      for (let i = 0; i < 6; i++) k.rod(0.22 + i * 0.14, 2.09, 0.15, 0.36 + (i % 2 ? -0.1 : 0.06) + i * 0.13, 2.35, 0.15, 0.013, '#efece4', 4)
    },
  })
  wall(k, [c + h, 0], [long, 0], eaves, look, {
    base: -0.5,
    lights: [
      { ...sash[1], x: sash[1].x - c - h },
      { x: 1.55, w: 0.8, low: 0.8, top: 2.55, panes: [1, 1], head: 'brick' },
    ],
    more: (w) => {
      bandsOf(k, w)
      downpipe(k, w - 0.25, 3, 0.1, '#2b2c2e', 0.07)
    },
  })
  // Hood over the garden door: a box of white boards with a rounded top.
  k.at(6.72, 0, 0, 0, () => {
    const [w, z] = [1.35, 0.85]
    const top: Vec2[] = Array.from({ length: 9 }, (_, i) => {
      const t = i / 8
      return [(t - 0.5) * w, 2.36 + 0.24 * Math.sin(t * Math.PI)]
    })
    for (let i = 1; i < top.length; i++) {
      const [a, b] = [top[i - 1], top[i]]
      quad(k, [a[0], 1.38, z], [b[0], 1.38, z], [b[0], b[1], z], [a[0], a[1], z], '#eceae3')
      slope(k, [[a[0], a[1], z + 0.05], [b[0], b[1], z + 0.05], [b[0], b[1], 0], [a[0], a[1], 0]], flat('#5a564e'))
    }
    for (const s of [-1, 1]) k.box((s * w) / 2, 1.88, z / 2, 0.05, 1.0, z, '#e4e2da')
    for (const s of [-1, 1]) k.box((s * w) / 2, 0.7, z - 0.04, 0.07, 1.4, 0.07, '#e4e2da')
    k.box(0, 1, 0.03, 1.05, 2, 0.05, '#27352c')
  })
}

function rear(k: Kit) {
  wall(k, [long, deep], [0, deep], eaves, west, { base: 2.2, lights: [{ x: 8.6, w: 0.9, low: 4.02, top: 5.5, panes: [1, 1], head: 'brick' }, { x: 2.4, w: 0.9, low: 4.02, top: 5.5, panes: [1, 1], head: 'brick' }] })
  on(k, [long, deep], [0, deep], (w) => panel(k, 0, w, -0.4, 2.25, 0, shade))
  wall(k, [long, 0], [long, deep], [[0, eaves], [half, ridge], [deep, eaves]], west, { base: -0.4, lights: [{ x: 1.35, w: 0.8, low: 6.8, top: 8.1, panes: [1, 1], head: 'brick' }] })
}

function roof(k: Kit) {
  pitched(k, [[-0.42, -0.3], [long + 0.2, -0.3], [long + 0.2, deep + 0.3], [-0.42, deep + 0.3]], [climb([0, 0], [1, 0], eaves + 0.1, pitch), climb([1, deep], [0, deep], eaves + 0.1, pitch)], slate)
  const top = ridge + 0.1
  k.rod(-0.4, top + 0.03, -half, long + 0.2, top + 0.03, -half, 0.07, '#2b2d33', 6)
  const gutter = '#eceae4'
  for (const [a, b] of [
    [-0.4, 4.24],
    [6.76, long + 0.2],
  ])
    eavesOn(k, [a, 0], [b, 0], eaves - 0.32, 0.26, gutter, white)
  eavesOn(k, [long + 0.2, deep], [-0.4, deep], eaves - 0.32, 0.26, gutter, white)
  // Gablet over the round-headed window, with lead in its valleys.
  const h = 1.22,
    c = 5.5,
    peak = 9.12
  for (const s of [-1, 1]) {
    const low = eaves - 0.2
    const back = (y: number) => (y - eaves - 0.1) / pitch
    slope(
      k,
      [
        [c, peak, 0.2],
        [c + s * (h + 0.14), low, 0.2],
        [c + s * (h + 0.14), low, -back(low)],
        [c, peak, -back(peak)],
      ],
      slate
    )
    k.rod(c + s * (h + 0.13), low + 0.05, -back(low) + 0.02, c, peak + 0.02, -back(peak) + 0.02, 0.055, '#8e9699', 5)
  }
  k.rod(c, peak + 0.03, 0.2, c, peak + 0.03, -(peak - eaves - 0.1) / pitch, 0.05, '#2b2d33', 6)
  // Two roof lights west of the gablet and one east of it.
  for (const [u, v, w, l] of [
    [1.9, 1.15, 0.95, 1.2],
    [3.45, 1.2, 0.6, 0.95],
    [8.5, 0.95, 0.9, 1.2],
  ])
    rooflight(k, u, eaves + 0.12 + v * pitch, v, 0, Math.atan(pitch), w, l)
  k.rod(6.3, peak - 1, -1.2, 6.3, peak + 1.4, -1.2, 0.02, '#55585b', 5)
  for (let i = 0; i < 4; i++) k.rod(6.0, peak + 1.05 + i * 0.1, -1.2, 6.6, peak + 1.05 + i * 0.1, -1.2, 0.009, '#55585b', 4)
  // Broad stacks on the far slope.
  for (const [u, pots] of [
    [3.4, 5],
    [10.1, 6],
  ])
    chimney(k, { u: [u, u + 0.8], v: [3.2, 4.75], foot: 6.8, top: 11.2, brick: shade, red: coat('gault:#7f6b50'), pots, tint: ['#b28e60', '#9c5b41'], high: 0.42, bands: [10.1] })
}

/** Low range behind the house: the former dance room, seen only as a slate roof and one gable. */
function low(k: Kit) {
  const eave = 2.35,
    peak = 4.1
  const plain: Look = { ...look, frame: '#e6e4dc' }
  const window = (x: number): Light => ({ x, w: 1.1, low: 0.95, top: 2.05, panes: [2, 1], head: 'brick' })
  const door: Light = { x: 4.6, w: 0.95, low: 0.03, top: 2.05, panes: 'open', head: 'none' }
  wall(k, [long, 0], [20.67, 0], eave, plain, {
    base: -0.4,
    lights: [window(1.7), door, window(7.3)],
    more: () => leaves(k, 4.6, 0.04, 0.93, 2, -0.05, 1, '#3f5147', [[0.15, 0.95, false], [1.05, 1.85, true]]),
  })
  const mid = 2.55
  const over = [climb([0, 0], [1, 0], eave, (peak - eave) / mid), climb([1, deep], [0, deep], eave, (peak - eave) / mid)]
  // These walls are not parallel to the ridge, so each stops just under the slates.
  const under = (roofs: typeof over, a: Vec2, b: Vec2, lights: Light[] = []) =>
    wall(k, a, b, [[0, roofAt(roofs, a) - 0.02], [Math.hypot(b[0] - a[0], b[1] - a[1]), roofAt(roofs, b) - 0.02]], plain, { base: -0.4, lights })
  // No arches here: the slates come down to the heads of these two windows.
  under(over, [20.8, 5.35], [long, deep], [2, 6].map((x) => ({ ...window(x), head: 'none' })))
  // The end beside the last part, which is not so deep.
  under(over, [20.7, 4.6], [20.8, 5.35])
  pitched(k, [[long, -0.25], [21, -0.25], [21, 5.5], [long, 5.5]], over, slate)
  // Last part stands a little forward, with its own gables.
  const e: Vec2[] = [
    [20.7, -0.91],
    [28.24, -0.63],
    [28.16, 3.19],
    [20.85, 4.6],
  ]
  const d = 5.5
  wall(k, e[0], e[1], eave, plain, { base: -0.4, lights: [window(1.6), window(3.7), { ...door, x: 5.8 }], more: () => leaves(k, 5.8, 0.04, 0.93, 2, -0.05, 1, '#3f5147', [[0.15, 0.95, false], [1.05, 1.85, true]]) })
  const m = -0.8 + d / 2
  const slant = (peak + 0.15 - eave) / (d / 2)
  const planes = [climb(e[0], e[1], eave, slant), climb([28.2, 4.1], [20.8, 4.6], eave, slant)]
  wall(k, [20.7, 4.6], e[0], [[0, eave], [d / 2, peak + 0.15], [d, eave]], plain, { base: -0.4 })
  wall(k, e[1], e[2], [[0, eave], [2.55, peak], [3.82, roofAt(planes, e[2]) - 0.02]], plain, { base: -0.4 })
  under(planes, e[2], e[3])
  pitched(k, [[20.55, -1.15], [28.35, -0.9], [28.35, 3.3], [20.6, 4.85]], planes, slate)
  k.rod(long, peak + 0.02, -mid, 21, peak + 0.02, -mid, 0.06, '#2b2d33', 6)
  k.rod(20.6, peak + 0.16, -m, 28.3, peak + 0.13, -m, 0.06, '#2b2d33', 6)
  eavesOn(k, [long, 0], [20.6, 0], eave - 0.16, 0.2, '#e9e8e3', white)
  eavesOn(k, e[0], e[1], eave - 0.16, 0.2, '#e9e8e3', white)
  rooflight(k, 24.2, eave + 1.05, 0.65, 0, Math.atan(slant), 0.7, 0.95)
  rooflight(k, 14.6, eave + 0.95, 1.35, 0, Math.atan((peak - eave) / mid), 0.7, 0.95)
  k.box(15.8, 4.35, -mid, 0.3, 0.6, 0.3, lead)
}

/** Railing and low wall toward the avenue, and the green boarded fence beside the drive. */
function yard(k: Kit) {
  const { rail, wall: low, fence } = overstream
  on(k, rail.from, rail.to, (l) => k.box(l / 2, 0.08, 0, l, 0.6, 0.22, '#8b8174'))
  spikes(k, rail.from, rail.to, 0.36, rail.high - 0.36, '#222426')
  for (const { from, to, high } of low)
    on(k, from, to, (l) => {
      k.box(l / 2, high / 2 - 0.25, 0, l + 0.16, high + 0.5, 0.2, brick.tint)
      k.box(l / 2, high + 0.02, 0, l + 0.2, 0.07, 0.26, 'stone:#b3a895')
    })
  for (const { from, to, high } of fence)
    on(k, from, to, (l) => {
      const n = Math.max(2, Math.round(l / 0.15))
      for (let i = 0; i < n; i++) k.box(((i + 0.5) * l) / n, high / 2 - 0.1, 0, l / n - 0.012, high + 0.2, 0.025, i % 7 === 3 ? '#4a5f4c' : i % 2 ? '#42563f' : '#3c4f3c')
      for (const y of [0.35, high - 0.3]) k.box(l / 2, y, -0.035, l, 0.08, 0.05, '#36472f')
      const posts = Math.max(1, Math.round(l / 2.2))
      for (let i = 0; i <= posts; i++) k.box((i * l) / posts, high / 2 - 0.1, -0.06, 0.1, high + 0.22, 0.1, '#36472f')
    })
}

const model: BuildingDetail = {
  id: 'w166374914',
  name: 'Overstream House',
  view: [559.6, -1066.2, 571.5, -1077, 5],
  wall: brick.tint,
  roof: 'slate:#4a4d56',
  eaves,
  mass(k) {
    onFront(k, [571.1, -1075.8], 0.0823, () => {
      avenueGable(k)
      garden(k)
      rear(k)
      roof(k)
      low(k)
      yard(k)
      apron(k, [[0.05, -0.05], [0.4, 5.1], [-3.8, 5.1], [-3.9, -0.4]], 'pavers:#8d8478')
      apron(k, [[-3.9, -0.4], [0.05, 0.05], [long, 0.05], [long, -1.6], [-3.6, -2]], 'asphalt:#6f6c67')
    })
    return true
  },
}
export default model
