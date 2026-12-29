import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { strip } from '../regional/barnabasChurch'
import { boatDoor, footing, lights, onPlan, planOf, slab, stud, taper } from '../regional/boathouseParts'
import {
  coat,
  flat,
  ground,
  on,
  sheet,
  slope,
  wall,
  type Light,
  type Look,
  type Point,
} from '../regional/defrevilleParts'
import { face as board } from '../regional/homeFinish'
import { eaves, frontRoof, peak, ridge, tile } from './goldiePediment'
import type { BuildingDetail } from './types'

// Goldie Boathouse. Stephen Craven's two views from Midsummer Common,
// 23 August 2025, https://www.geograph.org.uk/photo/8137502 and /8137504.
// Measure u from the west end of edge 9 and v landwards. Heights are
// above the concrete at the doors. The floor falls away towards the Cam.
const slip = -0.31
const red = coat('brick:#643c35:#806356:0.79')
const cream = coat('render:#a1a8a5')
const white = '#c6d0cf',
  mint = '#75aaa4',
  iron = 'enamel:#26292b'
const look: Look = { brick: red, red, stone: '#b8ad9a', frame: white }
const wing: Look = { ...look, brick: coat('brick:#804731:#9b785c:0.81') }
const sides = [-1, 1]
const right = 16.33,
  deck = 3.39,
  passage = 3.29,
  face = 1.07,
  rear = 5.28
type Grade = (u: number, v: number) => number
const point = ([u, v]: Vec2, h: number): Point => [u, h, -v]
const span = (a: Vec2, b: Vec2) => Math.hypot(a[0] - b[0], a[1] - b[1])
const opening = (x: number, w: number, low: number, top: number, deep = 0.12): Light => ({
  x,
  w,
  low,
  top,
  deep,
  head: 'none',
  panes: 'open',
})

function front(k: Kit, grade: Grade, base: number) {
  const door = 12.29,
    width = 3.36
  const low = footing(grade, door, width)
  const pairs = [
    opening(2.98, 1.7, 1.4, 2.82),
    opening(6.91, 1.7, 1.4, 2.82),
    ...[2.98, 6.91, 10.18, 14.02].map((x) => opening(x, 1.75, deck + 0.08, 5.79)),
  ]
  // The dark wall stands behind both the iron posts and the gallery.
  wall(k, [0.01, face], [right, face], eaves, look, {
    base,
    lights: [...pairs, opening(door, width, low, 3.1, 0.17)],
    more: () => {
      for (const { x, w, low, top } of pairs) {
        const upper = low > deck
        for (const s of sides) {
          lights(k, x + (s * w) / 4, low, top, w / 2, [3, upper ? 4 : 3], white, {
            edge: 0.052,
            bar: 0.028,
            z: -0.104,
            glass: s < 0 ? 'glass:#3b4849' : 'glass:#293636',
          })
          k.box(x + s * (w / 2 + 0.028), (low + top) / 2, 0.011, 0.066, top - low, 0.062, mint)
        }
        k.box(x, top + 0.023, 0.005, w + 0.127, 0.058, 0.067, mint)
        if (!upper) {
          k.box(x, low - 0.048, 0.024, w + 0.191, 0.095, 0.18, 'portland:#c9c1af')
          strip(
            k,
            [
              [x - 0.9, top + 0.07],
              [x - 0.52, top + 0.159],
              [x, top + 0.185],
              [x + 0.52, top + 0.159],
              [x + 0.9, top + 0.07],
            ],
            0.042,
            0.004,
            0.065,
            '#7b493d'
          )
        }
      }
      boatDoor(k, door, low, 3.1, width, '#61948e', { z: -0.147, dark: 0.8, trim: '#739f96' })
      k.box(door, (low + 3.1) / 2, -0.113, 0.021, 3.1 - low, 0.013, '#3e5d59')
      for (const s of sides) {
        k.box(door + s * (width / 2 + 0.043), 1.55, 0.021, 0.085, 3.1, 0.099, '#99b7af')
      }
      // The notice case is permanent. The contents are not legible.
      k.box(4.94, 1.846, 0.056, 1.61, 1.068, 0.108, iron)
      k.box(4.94, 1.846, 0.118, 1.51, 0.973, 0.033, white)
      sheet(k, 4.282, 5.598, 1.421, 2.267, 0.14, 'glass:#294463')
      k.box(4.94, 2.179, 0.151, 1.16, 0.098, 0.017, '#c0c6c4')
    },
  })
  // Return the low foundation to the two mapped corners. Leave the
  // centre flush where boats come out onto the concrete apron.
  for (const [a, b] of [
    [0, 0.92],
    [16.03, right],
  ])
    slab(k, [a, b], [0, face], 0.106, 0.38, 'castConcrete:#887e72')
  if (k.scope === 'district')
    k.at(0, -slip, 0, 0, () => {
      // Only the recess within edge 9. boatAprons continues to the river.
      ground(
        k,
        [
          [0.92, 0],
          [16.03, 0],
          [16.03, face],
          [0.92, face],
        ],
        'castConcrete:#7a7363',
        -0.027
      )
    })
}

function gallery(k: Kit, grade: Grade) {
  const posts = [1.04, 4.96, 8.765, 12.53, 16.023],
    l = posts[0],
    r = posts[4]
  slab(k, [l - 0.108, r + 0.108], [0, face], deck, 0.257, '#aeb7b5')
  k.box((l + r) / 2, deck - 0.056, 0.022, r - l + 0.31, 0.103, 0.095, white)
  // Recessed beam behind the four brackets and the pale lip of the deck.
  k.box((l + r) / 2, deck - 0.291, -0.173, r - l, 0.093, 0.137, 'enamel:#484c47')
  const rail = (a: number, b: number) => {
    const count = Math.round((b - a) / 0.154)
    for (const h of [deck + 0.062, deck + 1.036]) k.box((a + b) / 2, h, -0.061, b - a, 0.076, 0.078, white)
    for (let j = 0; j < count; j++) {
      const x = a + ((b - a) * (j + 0.5)) / count
      k.box(x, deck + 0.545, -0.061, 0.048, 0.945, 0.052, '#becac9')
    }
  }
  for (const [i, u] of posts.entries()) {
    const low = i % 2 ? deck : grade(u, 0.05) - 0.096
    k.box(u, (low + 5.856) / 2, -0.09, 0.149, 5.856 - low, 0.156, iron)
    if (i < 4) rail(u + 0.074, posts[i + 1] - 0.074)
    if (i % 2) continue
    k.box(u, 3.026, -0.09, 0.22, 0.28, 0.19, iron)
    k.box(u, 2.921, -0.09, 0.242, 0.046, 0.209, 'metal:#888d86')
    for (const s of sides) {
      if ((u === l && s < 0) || (u === r && s > 0)) continue
      const arc = Array.from({ length: 9 }, (_, j): Vec2 => {
        const a = (j * Math.PI) / 18
        return [u + s * (0.066 + 1.306 * (1 - Math.cos(a))), 2.102 + 1.048 * Math.sin(a)]
      })
      strip(k, arc, 0.048, -0.131, 0.094, white)
      stud(k, [u + s * 0.11, 2.634], [u + s * 0.536, 3.143], 0.076, white, -0.098, 0.061)
    }
  }
  for (const x of [l, r]) k.at(x, 0, 0, Math.PI / 2, () => rail(0.17, face))
  slab(k, [0, right], [0, face], eaves, 0.214, '#afb6b0')
  k.box(right / 2, 5.827, -0.021, right + 0.16, 0.08, 0.136, white)
  k.rod(-0.087, 6.027, 0.017, right + 0.108, 6.027, 0.017, 0.066, 'metal:#484641', 8)
  for (const x of [0.318, 16.218]) k.cyl(x, 2.965, -0.946, 0.057, 0.057, 6.02, iron, 8)
}

function roof(k: Kit, plan: Vec2[], base: number) {
  const [, , , , , , , p7, p8, p9] = plan
  const end: Vec2 = [right, p7[1]]
  wall(
    k,
    p8,
    p9,
    [
      [0, rear],
      [p8[1] - peak, ridge],
      [span(p8, p9), eaves],
    ],
    look,
    {
      base,
      lights: [{ x: 2.29, w: 1.45, low: 3.43, top: 4.91, panes: [3, 2], head: 'brick' }],
    }
  )
  wall(
    k,
    [right, 0],
    end,
    [
      [0, eaves],
      [peak, ridge],
      [end[1], rear],
    ],
    look,
    { base: passage }
  )
  wall(k, p7, p8, rear, look, { base })
  frontRoof(k, 0, right)
  const leftTop: Point = [0, ridge, -peak],
    rightTop: Point = [right, ridge, -peak]
  slope(k, [leftTop, rightTop, point(end, rear), point(p7, rear)], tile)
  slope(k, [leftTop, point(p7, rear), point(p8, rear)], tile)
  // Slotted terracotta crest, interrupted by a tall tapering chimney.
  for (const [a, b] of [
    [0, 7.82],
    [8.81, right],
  ]) {
    const n = Math.round((b - a) / 0.14)
    k.box((a + b) / 2, ridge + 0.064, -peak, b - a, 0.177, 0.143, '#975337')
    for (let i = 0; i < n; i++) {
      const u = a + ((i + 0.5) * (b - a)) / n
      k.box(u, ridge + 0.206, -peak, 0.103, 0.113, 0.065, '#a75b3e')
    }
  }
  k.cyl(0.105, ridge + 0.47, -peak, 0.026, 0.044, 0.57, iron, 6)
  k.ball(0.105, ridge + 0.77, -peak, 0.052, 0.071, 0.052, iron)
  // The survey catches the brick shoulder at (903.54, -799.24).
  // The narrower pot above it is measured against the gallery width.
  const stack = coat('brick:#49352e:#8d7c69:0.9')
  const x = 8.3
  k.box(x, 10.54, -peak, 0.854, 1.339, 0.82, stack.tint)
  taper(k, x, peak, [11.19, 11.43], [0.429, 0.412], [0.311, 0.315], stack)
  k.cyl(x, 12.185, -peak, 0.235, 0.295, 1.562, stack.tint, 12)
  k.cyl(x, 12.972, -peak, 0.251, 0.252, 0.082, '#483d36', 12)
}

// The east opening is in the short return two metres farther inland.
// The glass upper guard stands clear of the glazed doors behind it.
function annexe(k: Kit, plan: Vec2[], grade: Grade, base: number) {
  const [, a, b, c, d] = plan
  const x = 4.09,
    width = 5.42,
    foot = 3.52
  const low = footing((u, v) => grade(a[0] + u, a[1] + v), x, width)
  const door = opening(x, width, low, 3.27, 0.314)
  wall(k, a, b, foot, wing, {
    base,
    lights: [door],
    more: () => {
      // Four groups of vertical boards. The inset edge of each leaf
      // is in deep shade, with a silvered face towards the next stile.
      const oak = flat('weatheredOak:#514e49')
      const grain = [0.34, 0.37, 0.53, 0.51, 0.74, 0.95, 0.71]
      for (let i = 0; i < 4; i++) {
        const left = x - width / 2 + (i * width) / 4
        for (const [j, shade] of grain.entries()) {
          const a = left + (j * width) / 28,
            b = a + width / 28
          const z = -0.296 + j * 0.011
          board(
            k,
            [
              [a, low, z],
              [b, low, z + 0.011],
              [b, door.top, z + 0.011],
              [a, door.top, z],
            ],
            oak,
            [
              [a, low],
              [b, low],
              [b, door.top],
              [a, door.top],
            ],
            [shade, shade + 0.069, shade * 0.76, shade * 0.63]
          )
        }
        k.box(left + 0.019, (low + door.top) / 2, -0.255, 0.038, door.top - low, 0.113, '#322f2c')
      }
      k.box(x, low + 0.058, -0.22, width, 0.116, 0.188, 'metal:#504e46')
      k.box(x, 3.385, -0.029, width + 0.11, 0.207, 0.192, 'metal:#4d504d')
    },
  })
  const bay = opening(x, width, foot + 0.036, 5.76, 0.927)
  wall(
    k,
    a,
    b,
    5.985,
    { ...wing, brick: cream },
    {
      base: foot,
      lights: [bay],
      more: () => {
        const panes = ['#788685', '#39494a', '#526664', '#96a4a1', '#899994', '#414e4c']
        for (const [i, tint] of panes.entries()) {
          const u = x + ((i - 2.5) * width) / panes.length
          lights(k, u, bay.low, bay.top, width / panes.length, [1, 1], '#4b5351', {
            edge: 0.035,
            z: -0.918,
            glass: 'glass:' + tint,
          })
        }
        for (const i of [-1, 0, 1])
          k.box(x + (width * i) / 4, 4.124, -0.028, 0.027, 1.124, 0.039, 'metal:#9a9d93')
        sheet(k, x - width / 2, x + width / 2, bay.low, 4.662, -0.045, 'plateGlass:#97bdc2')
        k.box(x, 4.671, -0.022, width, 0.062, 0.069, 'metal:#b8b9ad')
        k.box(x, 5.671, -0.06, width, 0.148, 0.283, '#636961')
        for (const s of sides) {
          k.box(x + (s * width) / 2, 4.615, -0.056, 0.095, 2.168, 0.114, iron)
          k.box(x + (s * width) / 4, 5.754, -0.12, width / 2 - 0.065, 0.078, 0.534, '#c0c4ba', 0.18)
          k.box(x + (s * width) / 4, 5.67, 0.127, width / 2 - 0.065, 0.077, 0.039, '#c7c9bb')
        }
      },
    }
  )
  // Two transverse ridges with a long, lower section between them.
  const levels = [
    [0, 5.985],
    [0.172, 8.98],
    [0.316, 8.02],
    [0.731, 8.02],
    [0.875, 8.85],
    [1, 6.14],
  ]
  const between = (p: Vec2, q: Vec2, t: number): Vec2 => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]
  const section = (t: number, h: number) => [point(between(a, d, t), h), point(between(b, c, t), h)]
  for (let i = 1; i < levels.length; i++) {
    const [t, h] = levels[i - 1],
      [next, high] = levels[i]
    const [l, r] = section(t, h),
      [p, q] = section(next, high)
    slope(k, [l, r, q, p], i === 3 ? flat('metal:#767877') : flat('plainClay:#524e49'))
    if (i === 2 || i === 5) k.rod(...l, ...r, 0.082, '#655b51', 7)
  }
  wall(
    k,
    b,
    c,
    levels.map(([t, h]): Vec2 => [t * span(b, c), h]),
    wing,
    {
      base,
      lights: [4.25, 7.05, 9.85].map(
        (x): Light => ({ x, w: 1.61, low: 3.9, top: 5.384, panes: [2, 1], head: 'none' })
      ),
    }
  )
  wall(k, c, d, 6.14, wing, { base })
  wall(k, d, a, levels.map(([t, h]): Vec2 => [(1 - t) * span(a, d), h]).reverse(), wing, { base: passage })
  on(k, a, b, (w) => {
    k.box(w / 2, 5.886, -0.024, w + 0.21, 0.151, 0.202, '#63645f')
    k.box(w / 2, 5.767, -0.026, w + 0.16, 0.091, 0.166, '#e4e0d7')
    k.cyl(w - 0.19, 2.979, -0.013, 0.064, 0.064, 6.016, '#534e47', 7)
  })
}

// A pair of much narrower north-south ridges behind the old boat room.
// First the high roof near u7, then the low one near u12. Follow the
// change in height at the service end without moving the mapped corners.
function sheds(k: Kit, plan: Vec2[], base: number) {
  const [p0, p1, , , p4, p5, p6, p7] = plan
  const a: Vec2 = [right, 0],
    b: Vec2 = [right, p7[1]]
  const back = (u: number) => p5[1] + ((p6[1] - p5[1]) * (p5[0] - u)) / (p5[0] - p6[0])
  const end: Vec2 = [right, back(right)]
  const profile = [
    [p7[0], p6[0], rear, 4.95],
    [7.065, 7.083, 7.53, 7.44],
    [9.46, 9.46, rear, 4.06],
    [12.24, 12.24, 5.94, 5.82],
    [right, right, rear, passage],
  ]
  for (const [i, row] of profile.entries()) {
    if (!i) continue
    const [l, s, h, m] = profile[i - 1],
      [r, t, j, n] = row
    const p: Point = [l, h, -p7[1]],
      q: Point = [r, j, -p7[1]]
    const v: Point = [s, m, -20.67],
      w: Point = [t, n, -20.67]
    const u: Point = [s, passage, -back(s)],
      f: Point = [t, passage, -back(t)]
    const finish = i < 3 ? tile : coat('slate:#6a6864')
    slope(k, [p, q, w], finish)
    slope(k, [p, w, v], finish)
    slope(k, [v, w, f], finish)
    slope(k, [v, f, u], finish)
    if (i % 2) {
      const e = profile[i + 1][0]
      k.tri(p, [e, rear, -p7[1]], q, red.tint, [
        [l, h],
        [e, rear],
        [r, j],
      ])
    }
  }
  wall(
    k,
    p6,
    p7,
    [
      [0, passage],
      [p6[1] - 20.67, 4.95],
      [span(p6, p7), rear],
    ],
    look,
    {
      base,
      lights: [4.82, 8.46, 12.1].map(
        (x): Light => ({ x, w: 1.381, low: 1.69, top: 2.91, head: 'brick', panes: [3, 1] })
      ),
    }
  )
  wall(
    k,
    b,
    end,
    [
      [0, rear],
      [20.67 - p7[1], passage],
      [span(b, end), passage],
    ],
    look,
    { base: passage - 0.01 }
  )
  wall(k, p5, p6, passage, look, { base })
  wall(k, p4, p5, passage, look, { base })
  // Low link in the gap between the two principal ranges.
  wall(k, a, p0, passage, look, { base })
  wall(k, p0, p1, passage, look, { base })
  let l = a,
    r = p0
  for (const q of [p1, p4, p5]) {
    const t: Vec2 = [right, q === p5 ? end[1] : q[1]]
    slope(
      k,
      [point(l, passage), point(r, passage), point(q, passage), point(t, passage)],
      flat('metal:#737371')
    )
    l = t
    r = q
  }
}

const model: BuildingDetail = {
  id: 'w13989043',
  name: 'Goldie Boathouse',
  aliases: ['Cambridge University Boat Club', 'C.U.B.C.', 'University of Cambridge Boat Club'],
  view: [881.46, -766.2, 901.11, -795.71, 4.52],
  eaves: 5.9,
  roofRise: 3.5,
  wall: red.tint,
  roof: tile.tint,
  mass(k, site) {
    const plan = planOf(site, 9)
    onPlan(k, site, 9, slip, (grade) => {
      const base = Math.min(-0.2, ...plan.map(([u, v]) => grade(u, v))) - 0.11
      front(k, grade, base)
      gallery(k, grade)
      roof(k, plan, base)
      annexe(k, plan, grade, base)
      sheds(k, plan, base)
    })
    return true
  },
}
export default model
