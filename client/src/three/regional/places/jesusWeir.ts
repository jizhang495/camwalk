import type { Vec2 } from '../../../geo'
import { absolute, type Kit } from '../../kit'
import { length, yawOf } from '../../roadPlan'
import type { Place } from '../placePainters'
import type { P3 } from '../placeParts'
import { apron, at, boom, crest, plinth, yaw } from './plans/jesusWeir'

// Jesus Lock from Chesterton Road. Richard Humphrey, 26 August 2018,
// https://www.geograph.org.uk/photo/5893991 and Richard Sutcliffe,
// 21 April 2017, https://www.geograph.org.uk/photo/5368272
// The whole Cam shares one water plane. Keep all heights absolute.
const concrete = 'castConcrete:#9b9581'
const brick = 'brick:#d6c9b9:#b0a791:0.79'
const wet = 'castConcrete:#565b45'
const black = 'enamel:#282f30'
const iron = 'metal:#90978d'
const pale = 'enamel:#eee8d7'
const point = ([x, z]: Vec2, y: number): P3 => [x, y, z]

// The cast-iron footbridge piers meet this cap at y=1.25. The sluice
// frame runs just upstream of the deck, over the existing narrow bank.
function sluice(k: Kit) {
  const {
    centre: [x, z],
    length: w,
    depth,
    top,
  } = plinth
  k.at(x, 0, z, yaw, () => {
    k.box(0, 0.375, 0, w, 1.05, depth, concrete)
    k.box(0, 1, 0, w, 0.2, depth, brick)
    k.box(0, top - 0.075, 0, w, 0.15, depth, 'castConcrete:#a49f8d')
  })
  const [a, b] = at(14.83, 1.44)
  k.at(a, 0, b, yaw, () => {
    const span = 8.37
    k.box(span / 2, 0.363, 0.05, span, 0.966, 0.796, wet)
    k.box(span / 2, 0.929, 0.05, span, 0.172, 0.815, 'metal:#70726a')
    for (const s of [0, span / 2, span]) {
      k.box(s, 0.502, 0, 0.672, 1.228, 0.868, 'castConcrete:#757566')
      k.box(s, 2.322, 0, 0.273, 2.454, 0.316, pale)
      k.box(s, 2.298, -0.168, 0.12, 2.433, 0.044, 'enamel:#c9c6bb')
      k.box(s, 3.395, 0, 0.454, 0.164, 0.424, pale)
      k.box(s, 3.746, 0, 0.269, 0.093, 0.318, iron)
    }
    k.box(span / 2, 3.607, 0, span + 0.376, 0.239, 0.34, pale)
    k.box(span / 2, 3.481, -0.021, span + 0.433, 0.052, 0.405, 'enamel:#d3cdb9')
  })
}

function rail(k: Kit, a: Vec2, b: Vec2, low: number, high: number, last: boolean) {
  const n = Math.ceil(length(a, b) / 1.74)
  const paint = 'enamel:#494f4e'
  for (const h of [0.476, 0.913]) k.rod(...point(a, low + h), ...point(b, high + h), 0.028, paint, 6)
  for (let i = 0; i < n + Number(last); i++) {
    const t = i / n
    const x = a[0] + t * (b[0] - a[0]),
      z = a[1] + t * (b[1] - a[1])
    k.cyl(x, low + t * (high - low) + 0.456, z, 0.031, 0.031, 0.956, paint, 6)
  }
}

// The return on the downstream face shows a broad concrete cheek, dark
// infill, galvanised uprights and the short brick course above them.
function returnWall(k: Kit, a: Vec2, b: Vec2) {
  const w = length(a, b)
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    k.box(0.552, 0.027, -0.105, 1.104, 0.368, 0.562, wet)
    k.box(0.552, 0.923, -0.105, 1.104, 1.424, 0.562, 'castConcrete:#d7cdb1')
    // The first bay under the brick is much darker than the silvery
    // panels towards the weir. Their lower halves catch reflected light.
    const pitch = (w - 1.212) / 5
    k.box(1.142, 0.852, 0.159, 0.093, 1.842, 0.118, pale)
    for (let i = 0; i < 5; i++) {
      const x = 1.142 + pitch * i
      k.box(x + pitch, 0.741, 0.159, 0.093, 1.62, 0.118, 'metal:#e9e9dc')
      const left = i ? x : 1.104
      const right = i === 4 ? w : x + pitch
      const mid = (left + right) / 2
      k.box(mid, 0.309, -0.014, right - left, 0.888, 0.298, i ? 'enamel:#aab2aa' : 'enamel:#929e9d')
      k.box(mid, 1.038, -0.014, right - left, 0.57, 0.298, i ? 'enamel:#878d87' : 'enamel:#596363')
    }
    k.box((w + 1.091) / 2, 1.475, -0.18, w - 1.091, 0.324, 0.574, brick)
    k.box(w / 2, 1.621, -0.433, w + 0.032, 0.098, 1.186, 'castConcrete:#80745d')
  })
}

// Both views show runoff below the uprights and a dark band at water
// level. Shade the concrete itself, keeping the UVs in metres along it.
function apronFace(k: Kit, a: Vec2, b: Vec2, low: number, high: number) {
  const w = length(a, b)
  const bays = Math.ceil(w / 1.74)
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    const head = (x: number): P3 => [x, low + ((high - low) * x) / w, 0]
    const foot = (x: number): P3 => [x, 0.121, 0]
    for (let i = 0; i < bays; i++) {
      const x = (i * w) / bays
      const end = ((i + 1) * w) / bays
      const m = x + (end - x) * (0.41 + 0.12 * Math.sin(i * 2.1 + w))
      const damp = 0.68 + 0.11 * Math.cos(i * 1.3 + w)
      k.tri(foot(x), head(x), head(m), concrete, undefined, [0.37, 0.49, 0.94])
      k.tri(foot(x), head(m), foot(m), concrete, undefined, [0.37, 0.94, damp])
      k.tri(foot(m), head(m), head(end), concrete, undefined, [damp, 0.94, 0.49])
      k.tri(foot(m), head(end), foot(end), concrete, undefined, [damp, 0.49, 0.37])
    }
  })
}

function island(k: Kit) {
  const [c, d, e, f, g, end] = apron
  const a = at(26.62, -0.175),
    b = at(26.62, 1.35),
    h = at(34.22, 6.49)
  const edge = [c, d, e, f, g, h, a]
  const heights = [plinth.top, 1.325, 1.325, 1.51, 1.67, 1.67, plinth.top]
  const top = edge.map((p, i) => point(p, heights[i]))
  const corner = point(b, plinth.top)
  // Fan round the inner corner of the existing island. The two short
  // closing edges touch the plinth directly. No second wall along them.
  for (let i = 1; i < edge.length; i++) {
    const u = edge[i - 1],
      v = edge[i]
    const l = heights[i - 1],
      r = heights[i]
    k.tri(corner, top[i], top[i - 1], 'castConcrete:#736a57', undefined, [0.94, 0.77, 0.77])
    k.groundWall(point(u, -0.119), point(u, 0.121), point(v, 0.121), point(v, -0.119), wet)
    apronFace(k, u, v, l - 0.301, r - 0.301)
    k.groundWall(point(u, l - 0.301), top[i - 1], top[i], point(v, r - 0.301), brick)
    if (i <= 4) rail(k, u, v, l, r, false)
  }
  returnWall(k, end, g)
  rail(k, g, end, 1.67, 1.67, true)
}

function floats(k: Kit) {
  const [a, b] = boom
  const w = length(a, b)
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    k.rod(0, 0.164, 0, w, 0.164, 0, 0.061, 'enamel:#dad7be')
    for (const x of [0, w]) {
      k.cyl(x, 0.521, 0, 0.123, 0.123, 1.238, black, 8)
      k.cyl(x, 0.173, 0, 0.161, 0.161, 0.169, iron, 8)
    }
    // Nine barrel floats with pale metal cable guides in the ends.
    for (let i = 1; i < 10; i++) {
      const x = (i * w) / 10
      const green = i % 3 ? 'enamel:#54a791' : 'enamel:#65ae9a'
      k.rod(x - 0.863, 0.164, 0, x + 0.863, 0.164, 0, 0.414, green, 12)
      for (const s of [-1, 1]) {
        k.cyl(x + s * 0.898, 0.164, 0, 0.363, 0.414, 0.086, green, 12, 0, 0, (-s * Math.PI) / 2)
        k.rod(x + s * 0.928, 0.164, 0, x + s * 1.049, 0.164, 0, 0.138, 'enamel:#d7d6c5')
      }
    }
  })
}

// Suggest the fall with a low wet sill and broken white water down its
// sloping face. Stop each facet below the common plane of both reaches.
function weir(k: Kit) {
  const [a, b] = crest
  const w = length(a, b)
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    k.box(w / 2, 0.061, 0, w, 0.391, 0.287, 'castConcrete:#404334')
    const n = Math.ceil(w / 0.24)
    const lip = (i: number): P3 => [(i * w) / n, 0.255, -0.139]
    const foot = (i: number): P3 => [(i * w) / n, -0.044, -0.423 + 0.096 * Math.sin(i * 2.18)]
    // Share the foam brightness at each edge. The water darkens at the
    // lip and breaks into intermittent white patches towards the foot.
    const foam = (i: number) => 1.34 + 0.48 * Math.cos(i * 1.71) + 0.32 * Math.sin(i * 0.83)
    const tint = '#9badab'
    for (let i = 0; i < n; i++) {
      k.tri(lip(i), lip(i + 1), foot(i + 1), tint, undefined, [0.38, 0.38, foam(i + 1)])
      k.tri(lip(i), foot(i + 1), foot(i), tint, undefined, [0.38, foam(i + 1), foam(i)])
    }
  })
}

export default {
  *paint(k) {
    absolute(k, () => sluice(k))
    yield
    absolute(k, () => island(k))
    yield
    absolute(k, () => {
      weir(k)
      floats(k)
    })
  },
} satisfies Place
