import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { absolute, later, type Kit } from '../../kit'
import { clump } from '../../plants'
import { length, nearest, yawOf } from '../../roadPlan'
import { buswayBarrier } from '../buswayBarrier'
import { stationsOf } from '../madingleyRoad'
import type { Place } from '../placePainters'
import type { P3 } from '../placeParts'
import { roadFinish } from '../roadFinish'
import { roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import { offset } from '../yardPlan'
import {
  barrier,
  bend,
  distance,
  end,
  entrance,
  path,
  rail,
  sign,
  start,
  straight,
  walk,
} from './plans/longRoadBusway'

type Section = ReturnType<typeof roadSection>
const concrete = 'aggregate:#aaa698'
const steel = 'metal:#cbd0cf'
const yellow = 'enamel:#ffda22'

// Join the three ways southbound before offsetting the beams. Where the
// two simplified centrelines approach one another, ease the concrete east
// to leave the 3 m path, fence and edge stripe clear. Keep the mapped ways
// and every rider on their surveyed axes.
const way = (id: string) => region.roads.find((f) => f.id === id)!
const middle = way(bend)
const asphalt = roadFinish(way(path))
const axis = [
  way(entrance).points[0],
  ...middle.points.slice().reverse(),
  ...way(straight).points.slice(0, -1).reverse(),
]
const trail = [...way('w457227626').points.slice(0, -1), ...walk]
const gap = ([x, z]: Vec2) => Math.sqrt(Math.min(...trail.slice(1).map((b, i) => nearest(x, z, trail[i], b))))
const centres = axis.map((p, i) => {
  if (!i) return p
  const gaps = [gap(p)]
  for (const q of [axis[i - 1], axis[i + 1]]) {
    if (!q) continue
    const half: Vec2 = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
    // The closest approach can be a turn of the cycle path between
    // two widely spaced guideway nodes, particularly past Long Road.
    gaps.push(gap(half), ...trail.map(([x, z]) => Math.sqrt(nearest(x, z, p, half))))
  }
  const a = axis[i - 1]
  return offset([a, p], length(a, p), Math.min(0, Math.min(...gaps) - 5))
})
const route = { ...middle, points: centres }
const stations = stationsOf(centres)

// Hugh Venables, Geograph 7358819. Retain the restriction and drain.
// The red and white temporary barriers were removed in March 2024.
// https://www.cambridgeshire.gov.uk/news/guided-buses-return-to-two-way-running
function apron(k: Kit, s: Section) {
  later(k, () => buswayBarrier(k, barrier))
  const t = 17.92 / s.d
  strip(k, s, -2.95, 2.95, 'asphalt:#817e7b', -0.009, 0, t)
  strip(k, s, 2.95, 3.98, 'asphalt:#96908a', -0.019)
  strip(k, s, 2.88, 2.98, 'grate:#ada89d', -0.005, 0, t)
  for (const r of [2.55, 2.68]) strip(k, s, r, r + 0.055, 'marking:#e8ca74', -0.002, 0, t)
  for (let u = 0; u < 17; u += 3) strip(k, s, -0.044, 0.044, 'marking:#e0ded3', -0.002, u / s.d, (u + 1) / s.d)
  strip(k, s, -3.15, 3.15, concrete, -0.013, t, 29 / s.d)

  const [x, z] = sign
  k.at(x, 0, z, Math.atan2(13.9, -30.2), () => {
    k.cyl(0, 1.46, 0, 0.038, 0.038, 3.1, 'metal:#909697', 8)
    k.cyl(0, 2.92, 0.055, 0.275, 0.275, 0.04, steel, 24, Math.PI / 2)
    k.cyl(0, 2.92, 0.08, 0.265, 0.265, 0.014, 'enamel:#bc2021', 24, Math.PI / 2)
    k.box(0, 2.92, 0.096, 0.43, 0.105, 0.012, '#f8f5ed')
    k.box(0, 2.43, 0.06, 0.58, 0.29, 0.034, '#232626')
    k.box(0, 2.43, 0.08, 0.55, 0.26, 0.006, '#f3f0e8')
    for (const [i, text] of ['Except', 'guided buses'].entries())
      k.sign(0, 2.49 - i * 0.12, 0.085, i ? 0.53 : 0.29, 0.11, text, '#f3f0e8', '#161718', 0, {
        font: 'Arial,sans-serif',
        border: false,
        height: 0.76,
      })
  })
}

// 2.6 m clear lanes with an estimated 0.8 m division. The 18 cm guide
// faces stand above the two strips where the tyres run. Grass grows in
// between, as in John Sutton's view north, Geograph 6283908, 1 Oct 2019.
// https://transeko.pl/publik/konf2011/1.1_Maslowski-Autobus_sterowany_Cambridgeshire_Guided_Busway.pdf#page=13
function guideway(k: Kit, s: Section, station: number, begin = 0, limit = 1) {
  const first = station === 0
  if (first) apron(k, s)
  const from = first ? 20.1 / s.d : 0
  const edge = first ? 23.4 / s.d : begin
  const open = first ? 29 / s.d : begin
  strip(k, s, -3.16, 3.16, 'grass:#87854e', -0.025, open, limit)
  for (const side of [-1, 1]) {
    for (const r of [0.4 * side, 3 * side]) {
      const out = (Math.abs(r) < 1 ? -1 : 1) * side
      strip(k, s, r, r - out * 0.63, concrete, -0.008, edge, limit)
      strip(k, s, r - out * 0.12, r - out * 0.46, 'aggregate:#908e83', -0.005, edge, limit)
      const kerb = (a: number, b: number, u: number, v: number) => {
        strip(k, s, [a, b], [a + out * 0.145, b + out * 0.145], 'castConcrete:#979389', 0.172, u, v)
        for (const inset of [0, out * 0.145]) {
          const p = (y: number) => s.point(u, a + inset, y)
          const q = (y: number) => s.point(v, b + inset, y)
          k.groundWall(p(-0.03), p(0.172), q(0.172), q(-0.03), inset ? concrete : 'castConcrete:#615e56')
        }
      }
      if (first) {
        const mouth = r + 0.19 * out
        kerb(mouth, r, from, edge)
        const p = (x: number, y: number) => s.point(from, mouth + out * x, y)
        k.groundWall(p(0, -0.02), p(0, 0.172), p(0.145, 0.172), p(0.145, -0.02), 'metal:#595750')
      }
      kerb(r, r, edge, limit)
    }
    // Break the cast strips at the 15 m beam joints. A few tufts stand
    // in the grassy centre of each channel, clear of the wheel paths.
    const joint = Math.max(0, Math.ceil((station - 29) / 15))
    for (let i = joint; 29 + 15 * i < station + s.d * limit; i++) {
      const t = (29 + 15 * i - station) / s.d
      if (t < begin) continue
      const u = Math.min(limit, t + 0.028 / s.d)
      for (const r of [0.4, 2.37]) strip(k, s, side * r, side * (r + 0.63), 'asphalt:#6b685b', -0.003, t, u)
      const [x, , z] = s.point(t, side * (1.7 + 0.29 * Math.sin(i * 3.71)), 0)
      absolute(k, () => clump(k, [x, k.ground(x, z) - 0.06, z], 0.21, 0.58, '#8a8749', { seed: i, cards: 5 }))
    }
  }
}

// Galvanised panels in the new asphalt edge with yellow fold-back gates
// and small mammal openings. Gate spacing is estimated from Geograph
// 7782422 and 7741151. The council confirms 1.5 m high separation fencing.
// https://www.kite-projects.co.uk/projects/cambridge-busway
function panel(k: Kit, w: number, gate: boolean, hole: boolean, last: boolean) {
  const finish = gate ? yellow : steel
  const foot = k.ground(0, 0)
  const rise = (k.ground(w, 0) - foot) / w
  const at = (x: number, h: number, z = 0): P3 => [x, foot + rise * x + h, z]
  const quad = (a: P3, b: P3, c: P3, d: P3) => {
    k.tri(a, b, c, finish)
    k.tri(a, c, d, finish)
  }
  const beam = (x: number, y: number, u: number) => {
    quad(at(x, y), at(u, y), at(u, y - 0.037), at(x, y - 0.037))
    quad(at(x, y, -0.02), at(x, y, 0.02), at(u, y, 0.02), at(u, y, -0.02))
  }
  k.box(...at(0, 0.72), 0.072, 1.56, 0.072, steel)
  if (last) k.box(...at(w, 0.72), 0.072, 1.56, 0.072, steel)
  beam(0, 1.465, w)
  if (hole) {
    beam(0, 0.11, w / 2 - 0.145)
    beam(w / 2 - 0.145, 0.34, w / 2 + 0.145)
    beam(w / 2 + 0.145, 0.11, w)
  } else beam(0, 0.11, w)
  if (gate) {
    for (const x of [0.084, w - 0.084]) k.box(...at(x, 0.76), 0.072, 1.41, 0.065, yellow)
    for (const y of [0.29, 1.18]) k.box(...at(0.058, y, 0.044), 0.1, 0.084, 0.06, yellow)
  }
  // Two thin crossed faces keep the pales legible along the path.
  const count = Math.round(w / 0.131)
  for (let i = 1; i < count; i++) {
    const x = (w * i) / count
    const low = hole && Math.abs(x - w / 2) < 0.14 ? 0.325 : 0.09
    for (const z of [0.01, -0.01])
      quad(at(x - 0.01, low, z), at(x + 0.01, low, -z), at(x + 0.01, 1.45, -z), at(x - 0.01, 1.45, z))
  }
}

function sharedPath(k: Kit, s: Section, i: number) {
  strip(k, s, -s.half, s.half, asphalt, -0.017)
  if (distance[i] < start || distance[i] >= end) return
  const u = Math.min(1, (end - distance[i]) / s.d)
  strip(k, s, 1.42, 1.73, 'asphalt:#625f5c', -0.013, 0, u)
  strip(k, s, 1.29, 1.36, 'marking:#eeede4', -0.009, 0, u)
  const p = (r: number): Vec2 => {
    const [x, , z] = s.point(r, rail, 0)
    return [x, z]
  }
  const a = p(0),
    b = p(u),
    d = length(a, b)
  const n = Math.max(1, Math.round(d / 2.5))
  const yaw = yawOf(a, b)
  const at = (j: number) => distance.at(-1)! - distance[i] - (j * u * s.d) / n
  later(k, function* () {
    for (let j = 0; j < n; j++) {
      // The first small opening in the Long Road view is two panels
      // nearer than the yellow gate. Their spacings are independent.
      const crosses = (step: number, phase: number) =>
        Math.floor((at(j) + phase) / step) !== Math.floor((at(j + 1) + phase) / step)
      const gate = crosses(100, 9)
      const [x, z] = p((u * j) / n)
      absolute(k, () =>
        k.at(x, 0, z, yaw, () => panel(k, d / n, gate, !gate && crosses(21, -4.5), j === n - 1 && u < 1))
      )
      if (j % 10 === 9) yield
    }
  })
}

export default {
  ribbon(k, f, i, section) {
    if (f.id === path) return sharedPath(k, section, i)
    const last = f.id === bend ? middle.points.length - 1 : centres.length - 2
    const index = f.id === entrance ? 0 : last - i
    const s = roadSection(route, index)
    // The imported Long Road spans are still drawn on the terrain.
    // Keep the guideway beneath w117314070 and both cycle decks clear
    // of visible kerbs, concrete, beam joints and grass.
    const a = centres[index][1]
    const b = centres[index + 1][1]
    if (a < 2706.6 && b > 2689) {
      if (a < 2689) guideway(k, s, stations[index], 0, (2689 - a) / (b - a))
      if (b > 2706.6) guideway(k, s, stations[index], (2706.6 - a) / (b - a))
    } else guideway(k, s, stations[index])
  },
} satisfies Place
