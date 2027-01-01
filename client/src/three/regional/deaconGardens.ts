import type { Vec2 } from '../../geo'
import { north, south, park, west, east, type House } from './deaconPlots'
import { parked, type Edge, type Yard } from './yardPlan'

const brick = 'herringbone:#ce917a'
const light = 'herringbone:#dbc998'
const stone = 'herringbone:#d6c7b2'
const earth = 'aggregate:#876d57'
const paving: NonNullable<Yard['paving']> = []
const edges: Edge[] = []
export const gardenRails: Edge[] = []
const shrubs: NonNullable<Yard['shrubs']> = []
const cars: NonNullable<Yard['cars']> = []
const bins: NonNullable<Yard['bins']> = []
const sheds: NonNullable<Yard['sheds']> = []

function strip(h: House, a: number, b: number, l: number, r: number, finish: string, y = -0.031) {
  const p = h.at
  paving.push({ ring: [p(a, l), p(b, l), p(b, r), p(a, r)], finish, y })
}

function gate(a: Vec2, b: Vec2) {
  edges.push({ kind: 'board', height: 1.795, line: [a, b], tint: '#877258' })
}
function bush(p: Vec2, s: number, leaf = '#6b813e') {
  shrubs.push([...p, s, leaf])
}

function gap(a: House, b: House, front: number, end: number, tint: string) {
  const left = (r: number) => a.at(a.w / 2, r),
    right = (r: number) => b.at(-b.w / 2, r)
  paving.push({ ring: [left(front), right(front), right(end), left(end)], finish: tint, y: -0.025 })
}

// A slim band of planting beside the door and an open block drive
// along the right side. A lower wall ends the parking at 48.
function northSide() {
  for (const [i, h] of north.entries()) {
    const { n, at } = h
    const next = north[i + 1]
    strip(h, -2.257, 2.257, -0.13, 0.792, light)
    if (n === 48 || n === 46 || n === 42 || n === 38 || n === 30) {
      strip(h, -2.26, -1.648, 0.017, 0.548, earth, -0.015)
      bush(at(-1.968, 0.296), 0.678, '#88936e')
    }
    if (next) {
      gap(h, next, 0.814, -7.819, light)
      const a = at(h.w / 2, -7.813),
        b = next.at(-next.w / 2, -7.813)
      if (n === 48) {
        const mid = at(3.308, -7.813)
        gate(a, mid)
        edges.push({
          kind: 'wall',
          line: [mid, b],
          height: 1.716,
          tint: 'brick:#935d48:#aa8a75',
          coping: 'castConcrete:#ad9f88',
        })
      } else gate(a, b)
      if (n === 50 || n === 38 || n === 32)
        cars.push(parked(at(3.671, -3.224), at(3.671, -6), n === 50 ? 6 : n === 38 ? 2 : 3, 0.916))
      if (n === 46 || n === 36 || n === 28) bins.push([...at(2.882, -6.881), h.yaw, '#44504c'])
    }
    // Allow a paved terrace behind the kitchen. The fenced garden and
    // timber store are shown in the agent details at 48.
    strip(h, -2.241, 3.412, -h.d + 0.027, -h.d - 1.93, 'flags:#b6a592')
    gate(at(-2.251, -h.d - 0.082), at(-2.251, -16.884))
    if (next) gate(at(-2.251, -16.884), next.at(-2.251, -16.884))
    if (n === 48) {
      sheds.push({
        at: at(0.671, -15.785),
        yaw: h.yaw,
        size: [2.515, 1.671, 1.846, 2.142],
        walls: 'matte:#907255',
        roof: 'metal:#636361',
        door: '#785132',
      })
      bush(at(2.674, -15.731), 0.823)
    }
  }
}

function southSide() {
  for (const [i, h] of south.entries()) {
    const { n, at, pair, right } = h
    const length = pair ? (n === 21 || n === 23 ? 6.517 : 5.941) : 3.424
    strip(h, -2.151, 2.151, -0.126, length, brick)
    const next = south[i + 1]
    if (next && (!pair || right)) {
      gap(h, next, 1.807, -4.681, light)
      gate(at(2.293, -4.644), next.at(-next.w / 2 - 0.061, -4.644))
    }
    if (pair) {
      if (n === 27 || n === 29) {
        const u = n === 27 ? -0.223 : 0.315
        strip(h, u - 0.341, u + 0.341, length - 1.127, length - 0.674, 'castConcrete:#d5c8ae', -0.015)
        strip(h, -1.931, 1.728, length - 0.242, length - 0.141, 'metal:#7f8481', -0.009)
      }
      const sign = right ? -1 : 1
      strip(h, -0.469 * sign, 2.11 * sign, 0.083, 1.298, earth, -0.02)
      for (let i = 0; i < 4; i++)
        bush(
          at(sign * (-0.091 + 0.613 * i), 0.647 + 0.085 * (i % 2)),
          0.731 - 0.057 * (i % 3),
          i % 2 ? '#3d6734' : '#65743b'
        )
      if (!right) {
        strip(h, 1.829, 2.508, 1.209, length - 0.065, earth, -0.016)
        for (let j = 0; j < 8; j++) bush(at(2.181, 1.453 + 0.555 * j), 0.373 + 0.052 * (j % 2), '#768351')
      }
      strip(h, -2.109, 2.109, -6.438, -8.214, 'flags:#c5b197')
      if (n === 21 || n === 33) cars.push(parked(at(0, 3.669), at(0, 1.212), n === 33 ? 1 : 2, 0.913))
    } else {
      if (n === 25) cars.push(parked(at(4.242, -0.881), at(4.242, -4), 6, 0.932))
      if (n === 15 || n === 35) bush(at(1.228, 0.731), 0.787)
    }
  }
}

// The two streets of linked houses have short iron returns around
// individual beds. Leave the apron in front of each garage open.
function fronts(row: House[], depths: number[]) {
  for (const [i, h] of row.entries()) {
    const { n, at, right } = h
    const d = depths[i]
    const next = row[i + 1]
    strip(h, -h.w / 2, h.w / 2, -0.074, d, stone)
    if (next) {
      const l = h.w / 2,
        r = -next.w / 2
      paving.push({
        ring: [h.at(l, -2.65), next.at(r, -2.65), next.at(r, depths[i + 1]), at(l, d)],
        finish: stone,
        y: -0.025,
      })
    }
    const dir = right ? -1 : 1
    const reach = Math.min(d - 0.097, 1.774)
    const end = at(2.096 * dir, reach)
    gardenRails.push({
      kind: 'rails',
      height: 0.978,
      depth: 0.221,
      line: [at(2.096 * dir, 0.094), end, at(0.178 * dir, reach)],
      tint: 'castConcrete:#aaa18f',
    })
    strip(h, 0.212 * dir, 2.049 * dir, 0.074, reach, earth, -0.013)
    for (let j = 0; j < 3; j++)
      bush(
        at((0.486 + 0.601 * j) * dir, 0.711),
        n === 3 ? 0.931 : 0.651 + 0.051 * (i % 3),
        n % 2 === 0 ? '#6e873d' : '#77834e'
      )
    // The planting flanks the entrance where the pale house meets
    // the junction. Keep the narrow approach to the front step open.
    if (n === 12) {
      strip(h, -2.179, -1.614, 0.103, reach, earth, -0.013)
      for (const z of [0.459, 1.204]) bush(at(-1.883, z), 0.688, '#73884a')
    }
    if (n === 8 || n === 7 || n === 10) {
      const x = n === 8 ? 7.224 : 3.983
      cars.push(parked(at(x, 0.048), at(x, 1.53), n === 8 ? 4 : 2, 0.942))
    }
    if (n === 8) cars.push(parked(at(3.997, 0.164), at(3.997, -1.389), 4, 0.939))
    if (n === 10 || n === 6) bins.push([...at(2.649, -1.874), h.yaw, '#444e56'])
    // The kitchen and larger garden terrace at 12 extend into Anchor Road's study.
    if (n !== 12) strip(h, -1.972, 2.014, -h.d + 0.063, -h.d - 1.761, 'flags:#b9ab98')
  }
}

function parkEnd() {
  for (const [i, h] of park.entries()) {
    const depth = [6.113, 6.12, 5.759, 5.293, 4.765, 4.081][i]
    strip(h, -h.w / 2, h.w / 2, -0.113, depth, stone)
    const next = park[i + 1]
    if (next) {
      gap(h, next, depth - 0.863, -5.38, stone)
      gate(h.at(h.w / 2, -5.37), next.at(-next.w / 2, -5.37))
    }
    bush(h.at(1.128, 0.659), 0.712)
  }
}
northSide()
southSide()
fronts(west, [2.44, 2.61, 2.637, 2.734, 2.818, 2.411, 1.75])
fronts(east, [2.865, 3.254, 3.656, 4.427, 5.946, 6.018])
parkEnd()
export const yards: Yard = { paving, edges, cars, bins, sheds, shrubs }
