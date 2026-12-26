import type { Vec2 } from '../../geo'
import { rigid, type Kit } from '../kit'
import { clump } from '../plants'
import * as plan from './aucklandPlan'
import {
  archedSash,
  block,
  coat,
  dim,
  ground,
  on,
  panel,
  roof,
  sheet,
  slope,
  stack,
  wall,
  white,
  flat,
  type Light,
  type Look,
} from './defrevilleParts'
import { eavesOn } from './mitchamsParts'
import { soldiers } from './modernParts'
import { sited } from './napierParts'
import { arch, type Hole as Arched } from './tenisonMasonry'

// Three neighbours on Auckland Road: the synagogue, the Hairy House and Armstrong Cottages.
const glass = 'glass:#4d5c66'
const both = [-1, 1]
const standing = (k: Kit, u: number, v: number, paint: () => void) =>
  k.at(u, 0, -v, 0, () => rigid(k, k.ground(0, 0), paint))

// Beth Shalom.
//
// Seen: https://www.geograph.org.uk/photo/5643591 (5 January 2018): pale brick on the left, a boarded
// upper floor with white Hebrew letters and one large window, glass and grey panels below it.
// Measured: roofs and the raised lantern in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the sides and the back. Boards weather, so their grey is that of 2018.
const stock = coat('gault:#c9b48e'),
  pale: Look = { brick: stock, red: stock, stone: '#a9a69c', frame: '#5b6062' },
  steel = 'metal:#c2c6c7',
  grey = '#8d9293'
type Opening = { x: number; w: number; low: number; top: number; split?: number }
function framed(k: Kit, { x, w, low, top, split }: Opening, z: number, frame: string) {
  const [y, h, t] = [(low + top) / 2, top - low, 0.06]
  sheet(k, x - w / 2, x + w / 2, low, top, z, glass)
  for (const s of both) {
    k.box(x + s * (w / 2 - t / 2 - 0.004), y, z + 0.03, t, h, 0.06, frame)
    k.box(x, y + s * (h / 2 - t / 2), z + 0.028, w - 2 * t, t, 0.056, frame)
  }
  if (split) k.box(x + (split - 0.5) * w, y, z + 0.029, t, h, 0.058, frame)
}
function brickSide(k: Kit, a: Vec2, b: Vec2, tops: number | Vec2[], list: Opening[], more?: (w: number) => void) {
  wall(k, a, b, tops, pale, {
    base: -0.6,
    lights: list.map(({ x, w, low, top }): Light => ({ x, w, low, top, panes: 'open', head: 'none', deep: 0.12 })), // prettier-ignore
    more: (w) => {
      for (const o of list) framed(k, o, -0.1, '#5b6062')
      more?.(w)
    },
  })
}
export function bethShalom(k: Kit) {
  const { from, to, deep, high } = plan.porch
  sited(k, plan.shalom, () => {
    const [front, top, tall, back] = [-0.5, 6.7, 7.3, 3]
    brickSide(k, [0, 0], [from, 0], tall, [
      { x: 2.45, w: 0.8, low: 3.9, top: 5.3 },
      { x: 2.3, w: 1.3, low: 0.85, top: 2.2, split: 0.62 },
    ])
    // The boarded floor over the entrance.
    const tints = ['#a19a90', '#aca598', '#978f85', '#b3aca0', '#9c958b', '#a69e92']
    const pane = { x: to - from - 0.95, w: 1.66, low: 3.45, top: 5.5 }
    const planks = (w: number, hole?: Opening) => {
      const n = Math.round((top - high) / 0.14),
        h = (top - high) / n
      panel(k, 0, w, high, top, 0, flat('#4c4844'))
      for (let i = 0; i < n; i++) {
        const y = high + (i + 0.5) * h
        const cut = hole && y > hole.low - 0.02 && y < hole.top + 0.02
        const runs: Vec2[] = cut ? [[0, hole.x - hole.w / 2], [hole.x + hole.w / 2, w]] : [[0, w]] // prettier-ignore
        for (const [a, b] of runs) k.box((a + b) / 2, y, 0.012, b - a, h - 0.014, 0.03, tints[(i * 5) % 6])
      }
    }
    on(k, [from, front], [to, front], (w) => {
      planks(w, pane)
      framed(k, pane, 0.01, '#4e5355')
      k.box(pane.x, pane.low - 0.02, 0.05, pane.w + 0.06, 0.05, 0.12, '#4e5355')
      k.box(pane.x, (pane.low + pane.top) / 2 + 0.2, 0.017, pane.w - 0.14, (pane.top - pane.low) * 0.72, 0.006, '#9fb0b0') // prettier-ignore
      // The name of the congregation in raised letters.
      k.sign(1.35, 5.3, 0.045, 1.75, 0.5, 'בית שלום', 'transparent', '#f4f3ee', 0, { height: 0.82, border: false, font: 'sans-serif', weight: 600, pixelsPerMetre: 400 }) // prettier-ignore
    })
    on(k, [from, 0], [from, front], (w) => planks(w))
    on(k, [to, front], [to, back], (w) => planks(w))
    k.box((from + to) / 2, high - 0.03, -(front + deep) / 2, to - from - 0.01, 0.06, deep - front, '#cfcbc0')
    k.box((from + to) / 2, top + 0.04, -(front + back) / 2, to - from + 0.08, 0.1, back - front + 0.06, '#6e7376')
    // Entrance: two leaves and side lights, then grey panels. A pale disc hangs on them.
    on(k, [from, 0], [from, deep], (w) => panel(k, 0, w, -0.5, high, 0, stock))
    on(k, [from, deep], [to, deep], (w) => {
      sheet(k, 0, 2.5, 0, high, 0, glass)
      for (const x of [0.04, 0.55, 1.5, 2.46]) k.box(x, high / 2, 0.03, 0.08, high, 0.08, '#c9cccb')
      for (const y of [0.06, 2.2, high - 0.05]) k.box(1.25, y, 0.028, 2.5, 0.08, 0.076, '#c9cccb')
      k.box(1.36, 1.1, 0.08, 0.04, 0.6, 0.05, steel)
      for (let i = 0; i < 3; i++) k.box(2.5 + ((i + 0.5) * (w - 2.5)) / 3, high / 2 - 0.1, -0.02, (w - 2.5) / 3 - 0.02, high + 0.2, 0.05, grey) // prettier-ignore
      // Dark backing, so that the joints between the panels stay closed.
      k.box((w + 2.44) / 2, high / 2 - 0.1, -0.06, w - 2.46, high + 0.2, 0.02, '#3b3f41')
      k.cyl(3, 1.55, 0.02, 0.17, 0.17, 0.03, '#e7e8e4', 20, Math.PI / 2)
    })
    on(k, [to, deep], [to, 0], (w) => panel(k, 0, w, -0.5, high, 0, stock))
    // The flat roof of the brick part, and the hall behind with its lantern.
    k.box(from / 2, tall + 0.03, -back / 2, from + 0.1, 0.12, back + 0.1, '#7b8083')
    on(k, [from, back], [from, 0], (w) => panel(k, 0, w, top, tall, 0, stock))
    const [end, notch, half, eaves, ridge] = [20.87, 17.12, 4.43, 7.45, 8.85]
    on(k, [0, back], [to, back], () => {
      k.tri([0, eaves, 0], [to, eaves, 0], [half, ridge, 0], '#7b8083')
      panel(k, from, to, top, eaves, 0, flat('#7b8083'))
    })
    brickSide(k, [0, notch], [0, 0], eaves, [3, 7, 11].map((x) => ({ x, w: 0.9, low: 5, top: 6.6 }))) // prettier-ignore
    brickSide(k, [4.4, notch], [0, notch], [[0, ridge - 0.01], [4.4, eaves]], [{ x: 1.4, w: 1.1, low: 0, top: 2.15 }]) // prettier-ignore
    brickSide(k, [4.4, end], [4.4, notch], ridge - 0.01, [])
    brickSide(k, [8.72, end], [4.4, end], [[0, eaves], [4.32, ridge - 0.01]], [{ x: 2.2, w: 1.6, low: 4.2, top: 5.8 }]) // prettier-ignore
    brickSide(k, [to, 0], [8.72, end], eaves, [])
    const metal = coat('zinc:#777d80')
    slope(k, [[-0.12, eaves, -back], [half, ridge + 0.04, -back], [half, ridge + 0.04, -notch], [-0.12, eaves, -notch]], metal) // prettier-ignore
    slope(k, [[to + 0.12, eaves, -back], [half, ridge + 0.04, -back], [half, ridge + 0.04, -end], [to + 0.05, eaves, -end]], metal) // prettier-ignore
    const [l0, l1, lv0, lv1, up] = [3.5, 5.6, 13, 19.2, 9.9]
    block(k, [l0, l1], [lv0, lv1], [8.2, up], flat('#6d7376'))
    for (const [a, b] of [[[l0, lv1], [l0, lv0]], [[l1, lv0], [l1, lv1]]] as [Vec2, Vec2][]) // prettier-ignore
      on(k, a, b, (w) => {
        for (let i = 0; i < 5; i++) framed(k, { x: ((i + 0.5) * w) / 5, w: w / 5 - 0.1, low: 9, top: 9.75 }, 0.01, '#5b6062') // prettier-ignore
      })
    k.box((l0 + l1) / 2, up + 0.062, -(lv0 + lv1) / 2, l1 - l0 + 0.3, 0.1, lv1 - lv0 + 0.3, '#8a8f91')
    // Dark slabs from the entrance to the pavement, with hoops and posts of steel.
    ground(k, [[0.02, -4.3], [8.84, -4.3], [8.84, 0], [0.02, 0]], 'flags:#a8a39b', 0.012) // prettier-ignore
    ground(k, [[from, 0], [8.64, 0], [8.64, deep], [from, deep]], 'flags:#a8a39b', 0.012) // prettier-ignore
    for (const [u, v] of plan.stands)
      standing(k, u, v, () => {
        for (const s of both) k.cyl(s * 0.33, 0.36, 0, 0.026, 0.026, 0.76, steel, 8)
        k.box(0, 0.75, 0, 0.7, 0.05, 0.05, steel)
      })
    for (const [u, v] of plan.bollards) standing(k, u, v, () => k.cyl(0, 0.48, 0, 0.05, 0.05, 1, steel, 10))
  })
}

// The Hairy House, 16 Auckland Road: a box of dark slats behind the wall of an older garden.
//
// Seen: http://www.cambridge2000.com/cambridge2000/html/2010/P73043214e.html (30 July 2010), wall,
// gates, slats and grass on the roof, and https://www.geograph.org.uk/photo/5455386 (9 July 2017).
// Measured: height in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the sides away from the road and the return of the wall to the south.
const aged = coat('gault:#a99a77'),
  sooty = coat('gault:#847a61'),
  fresh = coat('gault:#cbb892')
export function hairyHouse(k: Kit) {
  sited(k, plan.hairy, () => {
    const [w, d, top] = [6.96, 8.23, 5.62]
    const slats = (l: number, holes: Opening[]) => {
      sheet(k, 0, l, -0.4, top, 0, '#231c1a')
      const n = 42,
        h = (top + 0.05) / n
      for (let i = 0; i < n; i++) {
        const y = (i + 0.5) * h
        let from = 0
        const cuts = holes.filter((o) => y > o.low && y < o.top).map((o): Vec2 => [o.x - o.w / 2, o.x + o.w / 2])
        for (const [a, b] of [...cuts, [l, l] as Vec2]) {
          if (a - from > 0.05) k.box((from + a) / 2, y, 0.025, a - from, h * 0.56, 0.05, i % 3 ? '#5c4a46' : '#665350') // prettier-ignore
          from = b
        }
      }
      for (const o of holes) framed(k, o, 0.012, '#26282a')
    }
    on(k, [0, 0], [w, 0], (l) => slats(l, [
      { x: 1.37, w: 0.66, low: 2.5, top: 4.62 },
      { x: 4.25, w: 0.72, low: 2.5, top: 4.62 },
      { x: 6.12, w: 1.68, low: 2.5, top: 4.66 },
    ])) // prettier-ignore
    on(k, [w, 0], [w, d], (l) => slats(l, [{ x: 0.75, w: 1.5, low: 2.5, top: 4.66 }, { x: 5, w: 1, low: 3.2, top: 4.6 }])) // prettier-ignore
    on(k, [w, d], [0, d], (l) => slats(l, [{ x: 2, w: 2.2, low: 0.05, top: 2.2, split: 0.5 }, { x: 5, w: 1.4, low: 3.2, top: 4.6 }])) // prettier-ignore
    on(k, [0, d], [0, 0], (l) => slats(l, [{ x: 3, w: 1, low: 3.2, top: 4.6 }]))
    k.box(w / 2, top + 0.03, -d / 2, w + 0.16, 0.08, d + 0.16, '#2b2523')
    k.box(w / 2, top + 0.085, -d / 2, w - 0.3, 0.05, d - 0.3, 'grass:#7c8152')
    for (let i = 0; i < 34; i++) {
      const [a, b] = [(i * 0.618 + 0.2) % 1, (i * 0.7549 + 0.1) % 1]
      clump(k, [0.4 + a * (w - 0.8), top + 0.08, -(0.35 + b * (d - 0.7))], 0.32 + 0.3 * ((i * 0.57) % 1), 0.45, i % 3 ? '#a59a63' : '#87904f', { seed: i, cards: 6 }) // prettier-ignore
    }
    // Garden wall: old bricks to the left, new ones round the gates.
    const { v, from, gate, to, high, thick, back: yardBack } = plan.yard
    const [a, b] = [v - thick / 2, v + thick / 2],
      joint = gate[0] - 0.42,
      lintel = 2.18
    block(k, [from, joint], [a, b], [-0.4, high], aged)
    on(k, [from, a], [joint, a], (l) => {
      // Soot on the upper courses of the old part.
      panel(k, 0.02, l - 0.01, 1.25, high - 0.12, 0.006, sooty)
      panel(k, 0.02, l * 0.45, 0.7, 1.25, 0.006, { ...sooty, gain: sooty.gain * 1.25 })
    })
    block(k, [from, from + thick], [b, yardBack], [-0.4, high], aged)
    block(k, [from + thick, 0], [yardBack - thick, yardBack], [-0.4, high], aged)
    k.box(from + thick / 2, high + 0.05, -(b + yardBack) / 2, thick + 0.02, 0.1, yardBack - b, '#b3a27e')
    block(k, [joint, gate[0]], [a, b], [-0.4, high], fresh)
    block(k, [gate[1], to], [a, b], [-0.4, high], fresh)
    block(k, gate, [a, b], [lintel, high], fresh)
    k.box((from + to) / 2, high + 0.05, -v, to - from, 0.11, thick + 0.02, '#b3a27e')
    on(k, [gate[0], a], [gate[1], a], (l) => {
      soldiers(k, l / 2, lintel, l + 0.2, fresh, 0.24)
      const each = l / 3
      for (let i = 0; i < 3; i++) {
        const x = (i + 0.5) * each
        sheet(k, x - each / 2, x + each / 2, -0.05, lintel, -0.11, '#7c8284')
        for (const s of both) k.box(x + s * (each / 2 - 0.035), lintel / 2, -0.09, 0.065, lintel, 0.06, '#868d90')
        for (const y of [0.06, lintel - 0.05]) k.box(x, y, -0.092, each, 0.1, 0.056, '#868d90')
        // Open mesh, drawn as rows of dark gaps.
        for (let m = 0; m < 26; m++)
          for (let n = 0; n < 7; n++) {
            const g = x + ((n + (m % 2 ? 0.75 : 0.25)) / 7 - 0.5) * (each - 0.16),
              y = 0.16 + (m * (lintel - 0.3)) / 26
            k.tri([g - 0.04, y, -0.1], [g + 0.04, y, -0.1], [g, y + 0.055, -0.1], '#33393b')
          }
      }
    })
    on(k, [from, a], [to, a], () => {
      k.box(gate[0] - from - 0.95, 1.3, 0.03, 0.34, 0.12, 0.05, '#c4c6c2')
      k.box(gate[1] - from + 0.25, 1.32, 0.03, 0.13, 0.17, 0.05, '#2b2e30')
    })
  })
}

// Armstrong Cottages, 10 to 15 Auckland Road: three pairs with a shaped gable over the middle one.
//
// Seen: https://www.geograph.org.uk/photo/5455386 (9 July 2017), the whole row from the south.
// Pictures of the row on capturingcambridge.org without a date were looked at for the gable, its
// two small lights and the plaque. The words on that cannot be read and are left out.
// Measured: ridge, stacks and rear wings in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the rear walls and the colours of the doors.
const gault = coat('gault:#cdbf98'),
  dull = coat('gault:#b3a684'),
  slate = coat('slate:#5f656b'),
  trim = '#d8ceb0',
  cottage: Look = { brick: gault, red: dull, stone: trim, frame: white }
const paints = ['#2f3338', '#3a4150', '#4b2b2a', '#2f4438', '#2b3040', '#33302d']
export function armstrongCottages(k: Kit) {
  sited(k, plan.armstrong, () => {
    const [w, d, eaves, ridge, at, each] = [22.75, 7.87, 5.7, 8.15, 3.85, 3.8]
    const sash = (x: number, low: number, top: number, width = 0.84): Light => ({ x, w: width, low, top, rise: 0.36, deep: 0.13 }) // prettier-ignore
    const doorAt: number[] = [],
      list: Light[] = []
    for (let i = 0; i < 6; i++) {
      const x = i * each,
        flip = (u: number) => (i % 2 ? x + each - u : x + u)
      list.push(sash(flip(1.05), 0.82, 2.4), sash(flip(i === 2 || i === 3 ? 2.45 : 1.25), 3.55, 5.05))
      doorAt.push(flip(2.85))
    }
    const doorways = doorAt.map((x): Light => ({ x, w: 0.84, low: 0.02, top: 2.4, rise: 0.36, panes: 'open', deep: 0.2 })) // prettier-ignore
    // Half of the gable: distance from its middle and height.
    const curve: Vec2[] = [[3.8, 6.32], [3.42, 6.36], [3.3, 6.4], [2.65, 6.92], [2.1, 7.5], [1.68, 8.08], [1.64, 8.46], [1.34, 8.5], [1.08, 8.72], [0.86, 9.08], [0.6, 9.38], [0.3, 9.56], [0, 9.62]] // prettier-ignore
    const [g0, mid] = [2 * each, 3 * each]
    const tops: Vec2[] = [...curve.map(([t, y]): Vec2 => [each - t, y]), ...curve.slice(0, -1).reverse().map(([t, y]): Vec2 => [each + t, y])] // prettier-ignore
    const hood = (o: Light) => {
      const hole: Arched = { x: o.x, w: o.w + 0.06, sill: o.low, head: o.top + 0.03, rise: o.rise }
      arch(k, hole, 0.17, trim, 0.055)
      k.box(o.x, o.top + 0.13, 0.05, 0.16, 0.3, 0.1, trim)
      for (const s of both) k.box(o.x + s * (o.w / 2 + 0.11), o.top - 0.42, 0.035, 0.2, 0.12, 0.1, trim)
    }
    const front = (a: number, b: number, height: number | Vec2[], extra: Light[] = []) => {
      const inside = [...list, ...doorways].filter((o) => o.x > a && o.x < b).map((o) => ({ ...o, x: o.x - a }))
      wall(k, [a, 0], [b, 0], height, cottage, {
        base: -0.5,
        lights: [...inside, ...extra],
        more: () => {
          for (const o of [...inside, ...extra]) hood(o)
          for (const o of inside) if (o.panes === 'open') door(o, Math.round((o.x + a) / 1.9))
          // White paint in the depth of the wall beside each sash.
          for (const o of [...inside, ...extra])
            if (o.panes !== 'open')
              for (const s of both) k.box(o.x + s * (o.w / 2 - 0.02), (o.low + o.top - 0.36) / 2, -0.06, 0.05, o.top - 0.36 - o.low, 0.1, white) // prettier-ignore
        },
      })
    }
    const door = ({ x, w: wide, low, top }: Light, i: number) => {
      const tint = paints[i % paints.length],
        z = -0.18
      archedSash(k, { x, w: wide, sill: 2.02, head: top, rise: 0.36 }, z, white, 1, false)
      k.box(x, (low + 2) / 2, z + 0.02, wide - 0.1, 2, 0.05, tint)
      for (const s of both) k.box(x + s * (wide / 2 - 0.03), 1.02, z + 0.03, 0.06, 2, 0.07, white)
      k.box(x, 2, z + 0.03, wide, 0.06, 0.07, white)
      for (const [y, h] of [[0.55, 0.65], [1.4, 0.8]]) for (const s of both) k.box(x + s * 0.17, y, z + 0.047, 0.24, h, 0.012, dim(tint, 0.75)) // prettier-ignore
      k.box(x, 1.02, z + 0.05, 0.22, 0.045, 0.02, 'metal:#b79b5a')
      k.box(x + 0.27, 1.12, z + 0.06, 0.05, 0.05, 0.05, 'metal:#b79b5a')
    }
    front(0, g0, eaves)
    front(g0, 4 * each, tops, [each - 0.42, each + 0.42].map((x) => ({ ...sash(x, 6.65, 7.75, 0.56), rise: 0.28 }))) // prettier-ignore
    front(4 * each, w, eaves)
    on(k, [g0, 0], [4 * each, 0], () => {
      for (let i = 1; i < tops.length; i++) {
        const [a, b] = [tops[i - 1], tops[i]]
        const l = Math.hypot(b[0] - a[0], b[1] - a[1])
        k.box((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.03, -0.14, l + 0.06, 0.1, 0.42, trim, 0, 0, Math.atan2(b[1] - a[1], b[0] - a[0])) // prettier-ignore
      }
      k.box(each, 8.55, 0.02, 0.62, 0.34, 0.05, trim)
      k.box(each, 6.05, 0.02, 7.3, 0.1, 0.05, dim(trim, 0.92))
      k.ball(each, 9.78, -0.14, 0.12, 0.12, 0.12, trim)
      for (const s of both) k.box(each + s * 3.6, 6.1, 0.02, 0.36, 0.5, 0.1, trim)
      for (const s of both) k.ball(each + s * 1.5, 8.66, -0.14, 0.11, 0.13, 0.11, trim)
    })
    // The back of the gable and the short roof behind it.
    wall(k, [4 * each, 0.3], [g0, 0.3], tops.map(([x, y]): Vec2 => [x, y - 0.02]), { ...cottage, brick: dull }, { base: 5.4 }) // prettier-ignore
    const pitch = (ridge - eaves) / at,
      back = (y: number) => -(y - eaves) / pitch
    for (const s of both) slope(k, [[mid + s * 2.7, 6.3, -0.28], [mid + s * 2.7, 6.3, back(6.3)], [mid, 8.1, back(8.1)], [mid, 8.1, -0.28]], slate) // prettier-ignore
    roof(k, { u: [0, w], v: [0.02, d], along: 'u', eaves: [eaves + 0.04, eaves], ridge: ridge + 0.04, at, ends: ['gable', 'gable'], over: [0, 0.2], verge: 0.12, cover: slate, board: '#3b3d40', gutter: '#2b2d2f' }) // prettier-ignore
    for (const [a, b] of [[0, g0], [4 * each, w]]) // prettier-ignore
      eavesOn(k, [a, 0], [b, 0], eaves - 0.06, 0.12, '#2b2d2f', '#8c8570')
    k.box(w / 2, ridge + 0.09, -at, w + 0.2, 0.08, 0.24, '#54585c')
    const side = (l: number): Vec2[] => [[0, eaves], [l, ridge], [d, eaves]] // prettier-ignore
    wall(k, [0, d], [0, 0], side(d - at), { ...cottage, brick: dull }, { base: -0.5 })
    wall(k, [w, 0], [w, d], side(at), { ...cottage, brick: dull }, { base: -0.6 })
    // Back: sashes in the main wall, and the wings behind four of the houses.
    const plain = (x: number, low: number, top: number): Light => ({ x, w: 0.85, low, top, head: 'brick', deep: 0.1 })
    const rear = { ...cottage, brick: dull }
    wall(k, [w, d], [0, d], eaves, rear, { base: -0.6, lights: [16.2, 18.4, 20.4, 22].flatMap((x) => [plain(x, 0.9, 2.3), plain(x, 3.5, 4.9)]) }) // prettier-ignore
    const [v1, in0, in1] = [11.35, 7.9, 20]
    wall(k, [w, d], [w, v1], [[0, 6.35], [v1 - d, 6.35]], rear, { base: -0.6 }) // prettier-ignore
    wall(k, [w, v1], [in1, v1], 6.35, rear, { base: -0.6, lights: [plain(1.4, 0.9, 2.3), plain(1.4, 3.5, 4.9)] })
    wall(k, [in1, v1], [in1, d], 6.35, rear, { base: 5 })
    wall(k, [in1, v1], [in0, v1], 5.2, rear, { base: -0.6, lights: [1.6, 4.6, 7.6, 10.5].flatMap((x) => [plain(x, 0.9, 2.3), plain(x, 3.4, 4.7)]) }) // prettier-ignore
    wall(k, [in0, v1], [in0, d], [[0, 5.2], [v1 - d, 5.68]], rear, { base: -0.6 }) // prettier-ignore
    slope(k, [[in0 - 0.1, 5.72, -d], [in1, 5.72, -d], [in1, 5.18, -v1 - 0.18], [in0 - 0.1, 5.18, -v1 - 0.18]], slate) // prettier-ignore
    slope(k, [[in1 - 0.1, 6.55, -d + 0.6], [w + 0.1, 6.55, -d + 0.6], [w + 0.1, 6.32, -v1 - 0.18], [in1 - 0.1, 6.32, -v1 - 0.18]], slate) // prettier-ignore
    for (const [x, h] of [[g0, 5.6], [4 * each, 5.6], [each * 1.0, 5.6]]) k.cyl(x, h / 2 - 0.2, 0.06, 0.04, 0.04, h + 0.2, '#6b665a', 8) // prettier-ignore
    // Stacks on the south gable, on both slopes and at the north end.
    const high = { brick: dull, red: gault, flare: 0.12, high: 0.5, tint: '#a04c36' }
    stack(k, { ...high, u: [0.02, 0.62], v: [3.1, 4.5], foot: 6.8, top: 9.6, pots: 2 })
    stack(k, { ...high, u: [7.1, 7.72], v: [1.6, 2.9], foot: 6.2, top: 8.9, pots: 2 })
    stack(k, { ...high, u: [11.7, 12.35], v: [5, 6.2], foot: 6, top: 8.9, pots: 3, tint: '#c9a878' })
    stack(k, { ...high, u: [14.95, 15.55], v: [1.6, 2.9], foot: 6.2, top: 8.9, pots: 2 })
    stack(k, { ...high, u: [w - 0.62, w - 0.02], v: [3.1, 4.5], foot: 6.8, top: 9.3, pots: 2 })
  })
}
