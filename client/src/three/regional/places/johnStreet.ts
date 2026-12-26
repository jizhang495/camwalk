import type { Vec2 } from '../../../geo'
import { rng } from '../../../art/pixel'
import { absolute, terrain, type Kit } from '../../kit'
import { foliage, leafCard } from '../../plants'
import { kerbside, road, walk } from '../kerbside'
import { wirePole } from '../parkerFurniture'
import { parkedCar, streetParking } from '../parking'
import type { Place } from '../placePainters'
import { along, lampColumn, pave, shrub } from '../placeParts'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import {
  at,
  bays,
  bed,
  between,
  bollards,
  cars,
  edges,
  frontShrubs,
  gardenGate,
  gardenWall,
  gateway,
  graftonFoot,
  island,
  lamps,
  lines,
  mouth,
  on,
  open,
  poles,
  settsFrom,
  shrubs,
  sideGate,
  sign,
  way,
  yardWall,
} from './plans/johnStreet'

// The street, its island and its furniture. plans/johnStreet.ts has the sources.
const sides = { [-1]: kerbOf(edges[-1], open[-1], []), 1: kerbOf(edges[1], open[1], []) }
const slabs = 'flags:#b9b4ab',
  blocks = 'setts:#aa9f90'
const strip = (s0: number, s1: number, r0: number, r1: number): Vec2[] => [at(s0, r0), at(s1, r0), at(s1, r1), at(s0, r1)]

const inside = ([x, z]: Vec2, ring: Vec2[]) => {
  let odd = false
  ring.forEach(([a, b], i) => {
    const [c, d] = ring[(i + 1) % ring.length]
    if (b > z !== d > z && x < ((c - a) * (z - b)) / (d - b) + a) odd = !odd
  })
  return odd
}
/** How far a point lies within a ring. */
const depth = ([x, z]: Vec2, ring: Vec2[]) =>
  Math.min(
    ...ring.map(([a, b], i) => {
      const [c, d] = ring[(i + 1) % ring.length],
        t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2)))
      return Math.hypot(x - a - (c - a) * t, z - b - (d - b) * t)
    })
  )

/** Ivy that rises from its edge to a low mound: a dark sheet with leaves over it. */
function* ivy(k: Kit, ring: Vec2[], high: number, tint: string, seed: number) {
  const r = rng(seed),
    look = foliage(tint),
    step = 0.3
  const xs = ring.map((p) => p[0]),
    zs = ring.map((p) => p[1])
  const rise = (p: Vec2) => (inside(p, ring) ? high * Math.min(1, 0.35 + depth(p, ring) * 1.1) : 0.02)
  const point = (x: number, z: number): [number, number, number] => [x, k.ground(x, z) + rise([x, z]), z]
  let n = 0
  for (let x = Math.min(...xs) - 0.1; x < Math.max(...xs); x += step)
    for (let z = Math.min(...zs) - 0.1; z < Math.max(...zs); z += step) {
      if (!inside([x + step / 2, z + step / 2], ring)) continue
      absolute(k, () => {
        const [a, b, c, d] = [point(x, z), point(x, z + step), point(x + step, z + step), point(x + step, z)]
        const uv = [a, b, c, d].map(([u, , v]): Vec2 => [u, v])
        k.tri(a, b, c, look.core, [uv[0], uv[1], uv[2]], [0.85, 0.85, 0.9])
        k.tri(a, c, d, look.core, [uv[0], uv[2], uv[3]], [0.85, 0.9, 0.9])
        for (let i = 0; i < 2; i++) {
          const [u, y, v] = point(x + r(step), z + r(step)),
            turn = r(Math.PI * 2),
            reach = 0.32 + r(0.16),
            lift = 0.1 + r(0.16),
            [c1, s1] = [Math.cos(turn), Math.sin(turn)],
            wide = 0.26 * reach
          leafCard(
            k,
            (across, up) => [
              u + c1 * reach * up - s1 * wide * across,
              y + 0.02 + lift * Math.sin(up * 2.4),
              v + s1 * reach * up + c1 * wide * across,
            ],
            look.tints[i % look.tints.length],
            [0.75, 1.1]
          )
        }
      })
      if (++n % 40 === 0) yield
    }
}

/**
 * The photographs show flags where `kerbside` lays tarmac, and setts on the road at the east end.
 * Their joints run along the street.
 */
function flagged(k: Kit, paint: () => void) {
  const plain = k.tri,
    own = Object.hasOwn(k, 'tri'),
    [x0, z0] = at(0, 0),
    [u, v] = on(0, 0).along
  k.tri = (a, b, c, finish, coords, shade) => {
    const uv = [a, b, c].map(([x, , z]): Vec2 => [(x - x0) * u + (z - z0) * v, (z - z0) * u - (x - x0) * v])
    const laid = finish === walk ? slabs : finish === road && uv.every(([s]) => s > settsFrom - 0.01) ? blocks : ''
    plain.call(k, a, b, c, laid || finish, laid ? uv : coords, shade)
  }
  try {
    paint()
  } finally {
    if (own) k.tri = plain
    else delete (k as { tri?: Kit['tri'] }).tri
  }
}

/** Low edging of granite round a bed. */
function edging(k: Kit, ring: Vec2[], finish = 'stone:#d9d5cb') {
  along(k, [...ring, ring[0]], 1, (size) => k.box(0, 0.04, 0, size + 0.05, 0.22, 0.13, finish))
}

/** Brick garden wall with a rounded brick coping. */
function brickWall(k: Kit, line: Vec2[], high: number, finish: string) {
  along(k, line, 3, (size) => {
    k.box(0, high / 2 - 0.12, 0, size + 0.01, high + 0.24, 0.22, finish)
    k.box(0, high + 0.03, 0, size + 0.01, 0.07, 0.3, finish)
    k.rod(-size / 2, high + 0.07, 0, size / 2, high + 0.07, 0, 0.115, 'brick:#a5836a', 8)
  })
}
function boardedGate(k: Kit, line: Vec2[], high: number, paint: string, line2: string) {
  along(k, line, Infinity, (size) => {
    k.box(0, high / 2 + 0.03, 0, size - 0.06, high - 0.06, 0.05, paint)
    const n = Math.round(size / 0.14)
    for (let i = 1; i < n; i++) for (const s of [-1, 1]) k.box((i / n - 0.5) * size, high / 2, s * 0.027, 0.012, high - 0.12, 0.004, line2)
    for (const s of [-1, 1]) k.box(s * (size / 2 - 0.03), high / 2, 0, 0.07, high + 0.12, 0.1, paint)
    k.box(size * 0.34, 1.02, 0.05, 0.04, 0.13, 0.06, 'metal:#2a2a2a')
  })
}

export default {
  ribbon(k, f, index, section) {
    flagged(k, () => {
      kerbside(k, f, index, section, -1, sides[-1])
      kerbside(k, f, index, section, 1, sides[1])
    })
    streetParking(k, f.id, index)
    if (index === 0) kerbMarks(k, way, edges, lines, bays, sides)
  },
  *paint(k) {
    // Ground before 16 to 20: blocks up to the walls, setts at the doors of the stables.
    pave(k, strip(89.9, 97.7, 4.72, 7.3), 0.012, 'pavers:#b9ada1')
    yield
    pave(k, strip(97.7, 105.2, 4.72, 9.1), 0.012, 'soil:#6a5a49')
    yield
    pave(k, strip(104.7, 113, 4.72, 5.6), 0.014, 'setts:#b5a48c')
    yield
    pave(k, strip(112.6, 119.6, 4.72, 7.35), 0.012, 'flags:#b5afa6')
    pave(k, strip(119.6, 127.2, 4.72, 9.5), 0.012, blocks)
    pave(k, between, 0.011, blocks)
    pave(k, mouth, 0.008, blocks)
    pave(k, gateway, 0.012, 'flags:#b5afa6')
    // The pavement of Grafton Street up to the fronts at its west end.
    pave(k, graftonFoot, 0.014, 'flags:#b5afa6')
    yield
    // Flags before the doors of 15, up to a granite edge.
    pave(k, strip(125.75, 130.9, -1.34, -0.28), 0.024, 'flags:#b5afa6')
    pave(k, strip(125.75, 131, -0.28, -0.12), 0.026, 'stone:#a8a39a')
    yield
    edging(k, island)
    yield* ivy(k, island, 0.55, '#4f7436', 161)
    yield
    yield* ivy(k, bed, 0.42, '#5b8040', 162)
    for (const [x, z, size, tint] of shrubs) shrub(k, x, z, size, tint)
    yield
    for (const [x, z, size, tint] of frontShrubs) shrub(k, x, z, size, tint)
    yield
    boardedGate(k, sideGate, 1.95, '#3b4a44', '#2a3631')
    brickWall(k, gardenWall, 2.1, 'stock:#c2ad84')
    boardedGate(k, gardenGate, 2, '#d8d4c6', '#b5b1a3')
    yield
    brickWall(k, yardWall.slice(0, 1).concat([[1005.7, -59.95]]), 2.1, 'stock:#b7a27a')
    boardedGate(k, [[1005.7, -59.95], [1004.1, -57.8]], 2, '#25272a', '#161718')
    brickWall(k, [[1004.1, -57.8], yardWall[1]], 2.1, 'stock:#b7a27a')
    yield
    for (const car of cars) {
      parkedCar(k, car)
      yield
    }
    const wires: [number, number, number][] = [
      [...high(44, -1.8, 5.6)],
      [...high(58, -1.7, 5.6)],
      [...high(40, 4.5, 5.6)],
      [...high(66, 4.6, 5.6)],
    ]
    wirePole(k, poles[0], [...wires, [poles[1][0], 8.2, poles[1][1]]])
    yield
    wirePole(k, poles[1], [[...high(80, -1.65, 5.7)], [...high(101, -1.5, 5.7)], [...high(88, 4.9, 5.7)], [...high(116, 7.2, 6.3)], [...high(124, -1.3, 5.6)]])
    yield
    for (const { at: p, yaw } of lamps) lampColumn(k, ...p, yaw, 6)
    yield
    noEntry(k, sign)
    for (const p of bollards)
      terrain(k, () =>
        k.at(p[0], 0, p[1], 0, () => {
          k.cyl(0, 0.45, 0, 0.065, 0.075, 1.02, 'metal:#222325', 10)
          k.cyl(0, 0.97, 0, 0.05, 0.075, 0.06, 'metal:#222325', 10)
        })
      )
  },
} satisfies Place

const high = (s: number, r: number, y: number): [number, number, number] => {
  const [x, z] = at(s, r)
  return [x, y, z]
}
/** Red disc with a white bar on a grey post, turned to Dover Street. */
function noEntry(k: Kit, [x, z]: Vec2) {
  terrain(k, () =>
    k.at(x, 0, z, 0.55, () => {
      k.cyl(0, 1.25, 0, 0.035, 0.035, 2.6, 'metal:#8f9495', 10)
      k.cyl(0, 0.5, 0, 0.055, 0.06, 1.1, 'metal:#8f9495', 10)
      k.rod(0, 2.35, 0.035, 0, 2.35, 0.052, 0.3, '#b9202b', 24)
      k.box(0, 2.35, 0.056, 0.44, 0.1, 0.008, '#efefea')
      k.rod(0, 2.35, 0.028, 0, 2.35, 0.034, 0.3, '#8d9192', 24)
    })
  )
}
