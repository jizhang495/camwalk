import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { pavementEdge } from '../../pavementEdge'
import { droppedKerb } from '../footways'
import type { Place } from '../placePainters'
import { alongParts, pave, type P3 } from '../placeParts'
import { footWidth, profiles, roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import plan, { bank, lamp } from './plans/riversideBank'

const road = region.roads.find((f) => f.id === 'w3875326')!
const white = 'metal:#e8e8df'
const zinc = 'metal:#a5aaa7'

// The broad paved margin beside the river narrows to a sliver beyond
// Saxon Road. Meet the rear face of the raised flags at the level of
// their dropped ends. The ordinary kerbs, ramps and walking floor stay.
function walk(k: Kit) {
  const edge: Vec2[] = []
  for (let i = 0; i <= 10; i++) {
    const { point, half, d } = roadSection(road, i)
    const back = (t: number) => {
      const [x, , z] = point(t, -half - footWidth(road), 0)
      edge.push([x, z])
    }
    if (!i) back(3.5 / d)
    back(i === 10 ? 22 / d : 1)
  }
  const top = ([x, z]: Vec2): P3 => [x, droppedKerb, z]
  pave(k, [...edge, ...bank.slice().reverse()], droppedKerb, 'aggregate:#c8c0b3')
  terrain(k, () => {
    pavementEdge(k, top(bank[0]), top(edge[0]))
    pavementEdge(k, top(edge.at(-1)!), top(bank.at(-1)!))
  })
}

// The horizontal members follow the grade from post to post. Set the
// thin bars on that same chord even where the ground changes slope.
function panel(k: Kit, w: number, depth: number, top: number, gate: boolean, end: boolean) {
  const bottom = 0.19
  const upper = top - 0.15
  const left = -w / 2
  const right = w / 2
  const leaf = gate ? w - 0.16 : w
  k.box(0, -0.044, 0, w, 0.18, depth, 'stone:#b6aea1')
  k.box(0, top - 0.025, 0, leaf, 0.05, 0.067, white)
  for (const y of [bottom, upper]) k.box(0, y, 0, leaf, 0.037, 0.043, white)
  for (const x of end ? [left, right] : [left]) {
    k.box(x, top / 2, 0, 0.063, top - 0.045, 0.064, white)
    k.box(x, 0.064, 0, 0.129, 0.04, 0.126, zinc)
    k.box(x, 0.107, 0, 0.082, 0.053, 0.082, 'metal:#d3d3cb')
  }
  const a = k.ground(-leaf / 2, 0)
  const b = k.ground(leaf / 2, 0)
  const n = Math.round(leaf / 0.145)
  absolute(k, () => {
    for (let i = 1; i < n; i++) {
      const t = i / n
      const y = a + (b - a) * t + (bottom + upper) / 2
      k.box(leaf * (t - 0.5), y, 0, 0.022, upper - bottom, 0.024, white)
    }
  })
  if (gate) {
    for (const x of [-leaf / 2, leaf / 2]) k.box(x, (top + bottom) / 2, 0, 0.052, top - bottom, 0.055, white)
    for (const y of [0.3, 0.9]) k.box(left + 0.052, y, 0.034, 0.15, 0.063, 0.024, zinc)
    k.box(right - 0.072, 0.84, 0.04, 0.204, 0.058, 0.03, 'metal:#818787')
  }
}

function twinLamp(k: Kit) {
  const [x, z] = lamp
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, Math.atan2(0.1, 16.4), () => {
      k.cyl(0, 0.59, 0, 0.068, 0.08, 1.24, zinc, 10)
      k.cyl(0, 3.34, 0, 0.039, 0.059, 4.3, zinc, 10)
      k.cyl(0, 5.47, 0, 0.073, 0.063, 0.16, 'metal:#868e90', 10)
      for (const s of [-1, 1]) {
        k.rod(0, 5.46, 0, 0, 5.67, s * 0.53, 0.034, zinc)
        k.box(0, 5.67, s * 0.73, 0.225, 0.112, 0.55, 'metal:#abb2b3')
        k.box(0, 5.605, s * 0.76, 0.176, 0.026, 0.43, '#efecdf')
      }
    })
  )
}

// October 2024 view in the plan. Estimate the length of the dashed
// boxes on the house side and the double yellows beside the water.
// A parked car on the 5.1 m road would pinch the through lane. Leave
// the bays vacant. Carry each dash through the mitres at the bends.
function* markings(k: Kit) {
  const { stations } = profiles.get(road)!
  const first = 16.35
  const last = first + 11 * 6
  const limit = stations[4] - 6.4
  for (let i = 0; i < 4; i++) {
    const section = roadSection(road, i)
    const { d, half } = section
    const line = (a: number, b: number, l: number, r: number, tint = 'marking:#e4e1d5') => {
      const u = Math.max(0, (a - stations[i]) / d)
      const v = Math.min(1, (b - stations[i]) / d)
      if (v > u) strip(k, section, l, r, tint, 0.001, u, v)
    }
    terrain(k, () => {
      const yellow = 'marking:#d9b54b'
      for (const inset of [0.24, 0.39]) {
        const r = half - inset
        line(6.4, limit, -r - 0.03, -r + 0.03, yellow)
        line(6.4, first - 0.21, r - 0.03, r + 0.03, yellow)
        line(last + 0.21, limit, r - 0.03, r + 0.03, yellow)
      }
      for (const at of [first - 0.21, last + 0.15]) line(at, at + 0.06, half - 0.45, half - 0.18, yellow)
      const inner = half - 1.86
      for (let s = first; s <= last; s += 6) {
        for (const gap of [0, 0.67, 1.34]) line(s - 0.03, s + 0.03, inner + gap, inner + gap + 0.45)
        if (s < last)
          for (let j = 0; j < 5; j++) {
            const a = s + j * 1.2 + 0.3
            line(a, a + 0.6, inner, inner + 0.06)
          }
      }
    })
    yield
  }
}

export default {
  *paint(k) {
    walk(k)
    twinLamp(k)
    yield
    yield* markings(k)
    for (const [name, line, depth, height] of plan.walls)
      yield* alongParts(k, line, 2.4, (w, _, last) =>
        panel(k, w, depth, height, name === 'gate', last && name === 'saxon')
      )
  },
} satisfies Place
