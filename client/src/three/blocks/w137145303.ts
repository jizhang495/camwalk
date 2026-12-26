import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { face, slope } from '../regional/barnabasChurch'
import {
  aisle,
  buttress,
  churchId,
  churchPoint,
  flint,
  flintWalls,
  glass,
  nave,
  origin,
  piers,
  rail,
  railLines,
  tombs,
  turn,
  vestry,
  wing,
} from '../regional/christChurchPlan'
import { coat } from '../regional/homeFinish'
import { along, pave } from '../regional/placeParts'
import { chapelWindow, cutFace, reveal, skin, type Opening } from '../regional/stEdmundsChapelStone'
import type { BuildingDetail } from './types'

// Christ Church, Newmarket Road, by Ambrose Poynter, 1837 to 1839, with a glass
// entrance of 2012 to 2013. Listed grade II, entry 1126147.
//
// Seen: https://www.geograph.org.uk/photo/3911287 (11 January 2014), the entrance front:
// turrets, stepped gable, four-light window, canopy, glass porch, its lettering and the wings.
// https://www.geograph.org.uk/photo/3165719 (6 October 2012), the south end and the vestry.
// https://www.geograph.org.uk/photo/6078396 (3 March 2019), from above: roofs, domes, parapets.
// https://www.geograph.org.uk/photo/5659202 (1 October 2017), a bay of the west side.
// https://www.geograph.org.uk/photo/3165835 (6 October 2012), the east side and the flint wall.
// https://www.geograph.org.uk/photo/5716879 (12 November 2017), the corner of Christchurch Street.
// Measured: walls, parapets and ridge in the Environment Agency survey of 11 December 2019.
// Estimates: turret heights (from the proportions of the photographs), the lower halves of
// the side windows, the room behind the glass, and the places of the headstones.
const brick = coat('brick:#a35a3e').tint,
  upper = coat('brick:#7f5243').tint,
  old = coat('brick:#86503f').tint,
  fresh = coat('brick:#a85f43').tint,
  stone = 'portland:#e4d8bc',
  weathered = 'portland:#b3a88e',
  dome = 'portland:#9d977c',
  slate = 'slate:#7f868d',
  zinc = 'metal:#a7afb3',
  frame = 'metal:#33383d',
  knapped = 'flint:#b9b3a8',
  foot = -0.5

/** A brick wall from a to b, seen from outdoors, with windows cut into it. */
function wall(
  k: Kit,
  a: Vec2,
  b: Vec2,
  top: number | Vec2[],
  { from = foot, finish = brick, windows = [] as Opening[], paint = (_: number) => {} } = {}
) {
  face(k, a, b, (w) => {
    const line = typeof top === 'number' ? ([[w, top], [0, top]] as Vec2[]) : top // prettier-ignore
    cutFace(k, [[0, from], [w, from], ...line], windows.map(reveal), finish) // prettier-ignore
    for (const o of windows) chapelWindow(k, o)
    paint(w)
  })
}

/** Alternate long and short corner stones at x, turned to the side s. */
function quoins(k: Kit, x: number, s: number, from: number, to: number, long = 0.42, short = 0.24) {
  const n = Math.round((to - from) / 0.3),
    h = (to - from) / n
  for (let i = 0; i < n; i++) {
    const w = i % 2 ? short : long
    k.box(x + (s * w) / 2, from + (i + 0.5) * h, 0, w, h, 0.05, stone)
  }
}

/**
 * Crow steps from left to right. Each tread has a coping, and the back of the
 * wall shows above the roof behind it.
 */
const steps = (x0: number, y0: number, x1: number, y1: number, n: number): Vec2[] =>
  Array.from({ length: n }, (_, i): Vec2[] => {
    const y = y0 + ((y1 - y0) * i) / (n - 1)
    return [
      [x0 + ((x1 - x0) * i) / n, y],
      [x0 + ((x1 - x0) * (i + 1)) / n, y],
    ]
  }).flat()
function crowned(k: Kit, line: Vec2[], back: number, thick = 0.42) {
  for (let i = 0; i < line.length - 1; i++) {
    const [a, p] = line[i],
      [b, q] = line[i + 1],
      l = Math.min(a, b)
    if (Math.abs(p - q) > 1e-6) {
      k.box(a, (p + q) / 2, -thick / 2, 0.06, Math.abs(p - q), thick - 0.02, upper)
      continue
    }
    k.box(
      l + Math.abs(b - a) / 2,
      p + 0.045,
      -thick / 2 + 0.03,
      Math.abs(b - a) + 0.12,
      0.09,
      thick + 0.14,
      weathered
    )
  }
  k.at(0, 0, -thick, Math.PI, () => {
    const top = line.map(([x, y]): Vec2 => [-x, y])
    const [first] = top,
      last = top[top.length - 1]
    cutFace(k, [[last[0], back], [first[0], back], ...top], [], upper) // prettier-ignore
  })
}
function cross(k: Kit, x: number, y: number, z: number) {
  k.box(x, y + 0.12, z, 0.34, 0.26, 0.34, weathered)
  k.box(x, y + 0.62, z, 0.1, 0.9, 0.1, weathered)
  k.box(x, y + 0.72, z, 0.62, 0.1, 0.1, weathered)
  for (const [u, v] of [[-0.31, 0.72], [0.31, 0.72], [0, 1.07]] as const) // prettier-ignore
    k.box(x + u, y + v, z, 0.17, 0.17, 0.12, weathered)
}

type Stage = [from: number, to: number, across: number, plain?: true]
/** An octagonal turret with stone at its corners, a chequered top stage and an ogee dome. */
function turret(k: Kit, u: number, v: number, stages: Stage[], out: number) {
  k.at(u, 0, v, 0, () => {
    const r8 = Math.PI / 8,
      corner = (across: number, i: number): Vec2 => {
        const r = across / 2 / Math.cos(r8),
          a = i * 2 * r8 + r8
        return [r * Math.cos(a), -r * Math.sin(a)]
      }
    stages.forEach(([from, to, across, top], s) => {
      for (let i = 0; i < 8; i++)
        face(k, corner(across, i), corner(across, i + 1), (w) => {
          const patch = (x: number, y: number, wide: number, h: number, z: number, tint: string) =>
            cutFace(k, [[x, y], [x + wide, y], [x + wide, y + h], [x, y + h]], [], tint, z) // prettier-ignore
          patch(0, from, w, to - from, 0, top ? stone : s ? upper : brick)
          const n = Math.round((to - from) / 0.3),
            h = (to - from) / n
          if (top) {
            // Squares of dark brick in the stone, in every other course.
            for (let j = 1; j < n - 1; j += 2) patch(w * 0.33, from + j * h, w * 0.34, h, 0.012, upper)
            return
          }
          const thin = w * 0.17,
            tooth = w * 0.33
          for (const right of [false, true]) {
            patch(right ? w - thin : 0, from, thin, to - from, 0.012, stone)
            for (let j = 0; j < n; j += 2)
              patch(right ? w - tooth : thin, from + j * h, tooth - thin, h, 0.012, stone)
          }
          // Narrow stair lights on the outer faces.
          if (i % 2 && s && to - from > 3) k.box(w / 2, (from + to) / 2, 0.01, 0.12, 0.75, 0.04, '#2b2926')
        })
      const next = stages[s + 1]
      if (!next) return
      // A weathered set-off below each narrower stage.
      const rings: Vec2[] = [
        [across + 0.02, to - 0.16],
        [across + 0.2, to - 0.1],
        [across + 0.2, to],
        [next[2], to + 0.16],
      ]
      skin(
        k,
        rings.length,
        8,
        (j, i) => [corner(rings[j][0], i)[0], rings[j][1], corner(rings[j][0], i)[1]],
        stone
      )
    })
    const [, top, across] = stages[stages.length - 1]
    const rings: Vec2[] = [
      [1.0, 0],
      [1.13, 0.06],
      [1.13, 0.2],
      [1.0, 0.28],
      [1.06, 0.62],
      [0.99, 0.95],
      [0.8, 1.28],
      [0.52, 1.5],
      [0.27, 1.68],
      [0.15, 1.98],
      [0.28, 2.06],
      [0.28, 2.2],
      [0.02, 2.36],
    ].map(([a, y]): Vec2 => [a * across, top + y * out])
    skin(
      k,
      rings.length,
      8,
      (j, i) => [corner(rings[j][0], i)[0], rings[j][1], corner(rings[j][0], i)[1]],
      dome
    )
  })
}

const big = (x: number, lights: number, sill: number, spring: number): Opening => ({
  x,
  w: 3.7,
  sill,
  spring,
  rise: 1.4,
  slope: 0.45,
  lights,
  frame: 0.2,
  splay: 0.17,
  tooth: 0.14,
})
const lancet = (x: number, sill: number): Opening => ({
  x,
  w: 0.55,
  sill,
  spring: sill + 1.15,
  rise: 0.32,
  slope: 0.5,
  lights: 1,
  frame: 0.13,
  splay: 0.08,
  tooth: 0.08,
  steps: 4,
})
/** Small louvred opening high in each gable. */
function louvre(k: Kit, x: number, y: number) {
  k.box(x, y + 0.6, 0.015, 0.62, 1.35, 0.05, stone)
  k.box(x, y + 0.6, 0.032, 0.3, 1.05, 0.04, '#2f2c29')
  for (let i = 0; i < 5; i++) k.box(x, y + 0.2 + i * 0.2, 0.055, 0.3, 0.04, 0.05, '#6c665c', 0.5)
}

function gables(k: Kit) {
  // Entrance front, seen from the road with east on the left.
  const g = nave.u
  const north = [...steps(0.8, 14.7, g - 0.6, 15.8, 4), [g - 0.6, 16.15], [g + 0.6, 16.15]] as Vec2[]
  const right = steps(0.8, 14.7, g - 0.6, 15.8, 4)
    .map(([x, y]): Vec2 => [2 * g - x, y])
    .reverse()
  const line = [[0, 14.7], ...north, ...right, [2 * g, 14.7]] as Vec2[]
  wall(k, [g, nave.north], [-g, nave.north], [...line].reverse(), {
    windows: [big(g, 4, 5, 11.45)],
    paint: () => {
      k.box(g, 9.2, -0.1, 3.7, 0.1, 0.16, stone)
      for (const x of [1.45, 2 * g - 1.45]) k.box(x, 10.2, 0.04, 1.2, 0.16, 0.12, stone)
      louvre(k, g, 14.05)
      crowned(k, line, 13)
      cross(k, g, 16.2, -0.2)
    },
  })
  for (const s of [-1, 1])
    turret(k, s * 4.7, nave.north + 0.1, [[foot, 10.2, 2.12], [10.2, 16.6, 1.98], [16.6, 19.2, 1.9, true]], 1) // prettier-ignore

  // South end above the vestry.
  const south = [
    [0, 13.8],
    ...steps(0.5, 13.95, g - 0.55, 15.75, 6),
    [g - 0.55, 16.1],
    [g + 0.55, 16.1],
    ...steps(0.5, 13.95, g - 0.55, 15.75, 6).map(([x, y]): Vec2 => [2 * g - x, y]).reverse(), // prettier-ignore
    [2 * g, 13.8],
  ] as Vec2[]
  wall(k, [-g, nave.south], [g, nave.south], [...south].reverse(), {
    windows: [big(g, 3, 5.4, 9.95)],
    paint: () => {
      k.box(g, 8.3, -0.1, 3.7, 0.1, 0.16, stone)
      louvre(k, g, 13.5)
      crowned(k, south, 13)
      cross(k, g, 16.15, -0.2)
    },
  })
  for (const s of [-1, 1])
    turret(k, s * 4.7, nave.south, [[foot, 5.4, 1.85], [5.4, 9.8, 1.62], [9.8, 13.6, 1.42], [13.6, 16.9, 1.26, true]], 0.72) // prettier-ignore
}

function sides(k: Kit) {
  const { u, from, to, bays } = aisle,
    pitch = (to - from) / bays,
    long = to - from
  for (const s of [-1, 1]) {
    const ends: [Vec2, Vec2] = [
      [s * u, s > 0 ? to : from],
      [s * u, s > 0 ? from : to],
    ]
    wall(k, ...ends, aisle.wall, {
      // Pairs of lights in a square frame between the buttresses.
      windows: Array.from({ length: bays }, (_, i) => ({
        x: (i + 0.5) * pitch,
        w: 1.9,
        sill: 1.7,
        spring: 6.35,
        rise: 0,
        slope: 0,
        lights: 2,
        frame: 0.17,
        splay: 0.12,
        tooth: 0.1,
      })),
      paint: (w) => {
        for (let i = 0; i < bays; i++) k.box((i + 0.5) * pitch, 4.2, -0.1, 1.9, 0.09, 0.14, stone)
        k.box(w / 2, 7.15, 0.04, w, 0.14, 0.12, weathered)
        k.box(w / 2, 0.35, 0.03, w, 0.16, 0.1, weathered)
        k.box(w / 2, aisle.wall + 0.05, -0.15, w + 0.1, 0.1, 0.5, weathered)
        k.box(w / 2, aisle.wall - 0.35, -0.29, w, 0.7, 0.2, brick)
        for (let i = 0; i <= bays; i++) {
          const x = Math.max(0.36, Math.min(w - 0.36, i * pitch)),
            { out, wide } = buttress
          k.box(x, 0.95, out / 2, wide, 2.9, out, brick)
          k.box(x, 2.45, out * 0.62, wide + 0.04, 0.12, out * 0.76, stone, 0.5)
          k.box(x, 4.35, out * 0.3, wide - 0.04, 4.1, out * 0.6, brick)
          k.box(x, 6.45, out * 0.3, wide + 0.02, 0.14, out * 0.68, stone, 0.5)
          // Blocks of stone and squares of brick take turns up the face.
          for (let j = 0; j < 7; j++) {
            const y = 2.95 + j * 0.52
            k.box(x, y, out * 0.6, wide - 0.02, 0.26, 0.05, stone)
          }
          for (const t of [-1, 1]) k.box(x + t * (wide / 2 - 0.09), 4.55, out * 0.6, 0.18, 3.5, 0.04, stone)
          for (let j = 0; j < 4; j++) k.box(x, 0.4 + j * 0.56, out, wide + 0.02, 0.27, 0.05, stone)
        }
      },
    })
    // Clerestory with a parapet and flat brick strips between its windows.
    const high: [Vec2, Vec2] = [
      [s * nave.u, s > 0 ? nave.south : nave.north],
      [s * nave.u, s > 0 ? nave.north : nave.south],
    ]
    const start = s > 0 ? nave.south - to : from - nave.north
    wall(k, ...high, nave.wall, {
      from: 7.4,
      windows: Array.from({ length: bays }, (_, i) => ({
        x: start + (i + 0.5) * pitch,
        w: 1.3,
        sill: 10.35,
        spring: 11.65,
        rise: 0.5,
        slope: 0.4,
        lights: 2,
        frame: 0.15,
        splay: 0.1,
        tooth: 0.1,
        steps: 5,
      })),
      paint: (w) => {
        k.box(w / 2, 10, 0.05, w, 0.14, 0.14, weathered)
        k.box(w / 2, 13.05, 0.025, w, 0.1, 0.06, old)
        k.box(w / 2, nave.wall + 0.05, -0.12, w, 0.1, 0.44, weathered)
        k.box(w / 2, nave.wall - 0.3, -0.25, w, 0.6, 0.2, brick)
        for (let i = 0; i <= bays; i++)
          for (const t of [-0.22, 0.22]) k.box(start + i * pitch + t, 11.55, 0.02, 0.1, 2.95, 0.05, old)
        k.rod(start + 0.3, 7.6, 0.1, start + 0.3, 13, 0.1, 0.05, 'metal:#2f3133', 6)
      },
    })
    // The nave runs on past both ends of the aisle.
    for (const [a, b] of [[nave.north, from], [to, nave.south]]) // prettier-ignore
      wall(k, [s * nave.u, s > 0 ? b : a], [s * nave.u, s > 0 ? a : b], 7.42)
    // Lead-flashed slates of the aisle, behind the parapet.
    const a = u - 0.35
    slope(k, [[s * a, 7.75, from], [s * a, 7.75, to], [s * nave.u, 9.45, to], [s * nave.u, 9.45, from]], slate) // prettier-ignore

    // Stepped ends of the aisle.
    const inner = nave.u,
      w = u - inner
    const rise = steps(0, 8.7, w - 0.6, 9.9, 4)
    const north = s > 0 ? rise : rise.map(([x, y]): Vec2 => [w - x, y]).reverse()
    const lineN = (s > 0 ? [...north, [w - 0.6, 10.2], [w, 10.2]] : [[0, 10.2], [0.6, 10.2], ...north]) as Vec2[] // prettier-ignore
    wall(k, s > 0 ? [u, from] : [-inner, from], s > 0 ? [inner, from] : [-u, from], [...lineN].reverse(), {
      windows: [lancet(s > 0 ? 1.9 : w - 1.9, 4.6)],
      paint: () => {
        k.box(w / 2, 7.3, 0.03, w, 0.14, 0.1, stone)
        crowned(k, lineN, 7.4, 0.36)
        quoins(k, s > 0 ? 0 : w, s > 0 ? 1 : -1, 3.4, 8.5)
      },
    })
    const lineS = lineN.map(([x, y]): Vec2 => [w - x, y]).reverse()
    wall(k, s > 0 ? [inner, to] : [-u, to], s > 0 ? [u, to] : [-inner, to], [...lineS].reverse(), {
      windows: [lancet(s > 0 ? w - 1.9 : 1.9, 4.2)],
      paint: () => {
        k.box(w / 2, 7.3, 0.03, w, 0.14, 0.1, stone)
        crowned(k, lineS, 7.4, 0.36)
        quoins(k, s > 0 ? w : 0, s > 0 ? -1 : 1, 0.2, 8.5)
      },
    })
    // Main roof, with its ridge from gable to gable.
    slope(k, [[s * 4.2, 13.2, nave.north + 0.3], [s * 4.2, 13.2, nave.south - 0.3], [0, nave.ridge, nave.south - 0.3], [0, nave.ridge, nave.north + 0.3]], slate) // prettier-ignore
  }
  k.box(0, nave.ridge + 0.03, (nave.north + nave.south) / 2, 0.26, 0.1, long + 2.8, 'metal:#74787a')
}

function vestryRoom(k: Kit) {
  const { l, r, to, top } = vestry,
    w = r - l
  wall(k, [l, to], [r, to], top, {
    paint: () => {
      k.box(w / 2, 0.2, 0.05, w + 0.1, 1.4, 0.12, 'stone:#aaa79d')
      k.box(w / 2, 0.93, 0.05, w + 0.12, 0.1, 0.14, stone)
      k.box(w / 2, 3.5, 0.04, w, 0.13, 0.12, weathered)
      k.box(w / 2, top + 0.06, -0.12, w + 0.16, 0.12, 0.5, weathered)
      quoins(k, 0, 1, 1, top, 0.4, 0.24)
      quoins(k, w, -1, 1, top, 0.4, 0.24)
      for (const x of [w * 0.19, w / 2, w * 0.81]) {
        k.box(x, 2.5, 0.012, 1.02, 1.72, 0.05, stone)
        k.box(x, 2.5, 0.03, 0.66, 1.4, 0.03, 'leaded:#5a6672')
        for (const [
          u,
          y,
          a,
          h,
        ] of [[-0.35, 2.5, 0.05, 1.42], [0.35, 2.5, 0.05, 1.42], [0, 3.22, 0.72, 0.05]] as const) // prettier-ignore
          k.box(x + u, y, 0.05, a, h, 0.06, weathered)
        k.box(x, 1.72, 0.07, 1.1, 0.13, 0.2, stone)
      }
      k.rod(w + 0.1, 0, 0.1, w + 0.1, 4.4, 0.1, 0.05, '#26282a', 6)
    },
  })
  wall(k, [r, to], [r, nave.south], top)
  wall(k, [l, nave.south], [l, to], top)
  slope(k, [[l, 4.62, to - 0.2], [r, 4.62, to - 0.2], [r, 5.1, nave.south], [l, 5.1, nave.south]], 'metal:#7a7f80') // prettier-ignore
  k.box((l + r) / 2, top - 0.2, to - 0.3, w - 0.1, 0.4, 0.2, brick)
}

/** Brick rooms beside the porch, then the glass porch under its zinc canopy. */
function entrance(k: Kit) {
  const { inner, front, corner, outer, back, top } = wing
  const room = (w: number, x: number, ends: ('l' | 'r')[]) => {
    k.box(w / 2, 0.2, 0.03, w + 0.06, 0.62, 0.08, stone)
    k.box(w / 2, top + 0.06, -0.12, w + 0.1, 0.16, 0.44, stone)
    if (x) {
      k.box(x, 1.75, 0.012, 0.78, 1.38, 0.04, frame)
      k.box(x, 1.75, 0.03, 0.62, 1.22, 0.03, 'glass:#39434b')
      k.box(x, 0.98, 0.05, 1.1, 0.14, 0.16, stone)
      k.box(x, 2.54, 0.02, 1.1, 0.18, 0.06, stone)
    }
    if (ends.includes('l')) quoins(k, 0, 1, 0.5, top, 0.36, 0.2)
    if (ends.includes('r')) quoins(k, w, -1, 0.5, top, 0.36, 0.2)
  }
  for (const s of [-1, 1]) {
    const run = (a: Vec2, b: Vec2, paint: (w: number) => void) => {
      const [p, q] = [a, b].map(([u, v]): Vec2 => [s * u, v])
      wall(k, ...((s > 0 ? [p, q] : [q, p]) as [Vec2, Vec2]), top, { finish: fresh, paint })
    }
    run([corner, front], [inner, front], (w) => room(w, w / 2, [s > 0 ? 'l' : 'r']))
    run([outer, back], [corner, front], (w) => room(w, w / 2, [s > 0 ? 'r' : 'l']))
    run([outer, aisle.from], [outer, back], (w) => room(w, 0, []))
    const roof: Vec2[] = [[inner, front], [corner, front], [outer, back], [outer, aisle.from], [inner, aisle.from]] // prettier-ignore
    for (let i = 2; i < roof.length; i++) {
      const [a, b, c] = [roof[0], roof[i - 1], roof[i]].map(([u, v]) => [s * u, top - 0.08, v] as [number, number, number]) // prettier-ignore
      k.tri(...((s > 0 ? [a, c, b] : [a, b, c]) as [typeof a, typeof a, typeof a]), 'metal:#6f7678')
    }
  }

  // The room behind the glass.
  const wide = 2 * inner
  k.box(0, 0.02, -2.6, wide - 0.1, 0.06, 3.4, 'flags:#c9bfa9')
  k.box(0, 0.02, -4.1, 2 * glass.half, 0.06, 1.5, 'flags:#c9bfa9')
  k.box(0, glass.top / 2, -0.98, wide, glass.top, 0.1, '#e9dcc0')
  for (const s of [-1, 1]) {
    k.box(s * (inner + 0.03), glass.top / 2, -2.2, 0.06, glass.top, 2.4, '#e6d8ba')
    k.box(s * 3, 1.15, -0.91, 1.5, 2.3, 0.05, '#6b4a30')
    for (const [x, z] of [
      [2.2, -3.2],
      [3.5, -2.6],
    ] as const) {
      // prettier-ignore
      k.box(s * x, 0.3, z, 0.7, 0.42, 0.7, '#5b3a30')
      k.box(s * x, 0.62, z + 0.28, 0.7, 0.5, 0.16, '#5b3a30')
    }
  }
  k.box(0, 1.15, -0.91, 1.7, 2.3, 0.05, '#4e3524')
  k.box(1.6, 0.55, -1.7, 1.8, 1.05, 0.55, '#8a6a48')

  const pane = (a: Vec2, b: Vec2, bars: number[], doors = false) =>
    face(k, a, b, (w) => {
      const h = glass.top
      cutFace(k, [[0, 0.08], [w, 0.08], [w, h], [0, h]], [], 'plateGlass:#a9bcc2', -0.03) // prettier-ignore
      for (const x of [0, ...bars, w]) k.box(x, h / 2, 0, 0.09, h, 0.12, frame)
      for (const y of [0.07, 2.9, h - 0.05]) k.box(w / 2, y, 0, w, 0.1, 0.11, frame)
      if (!doors) return
      const m = w / 2
      for (const x of [m - 0.06, m + 0.06, m - 1.02, m + 1.02]) k.box(x, 1.45, 0.02, 0.09, 2.85, 0.1, frame)
      for (const s of [-1, 1]) {
        k.rod(m + s * 0.17, 0.5, 0.12, m + s * 0.17, 2.4, 0.12, 0.022, 'metal:#c9cbca', 8)
        for (const y of [0.7, 2.2])
          k.rod(m + s * 0.17, y, 0.02, m + s * 0.17, y, 0.12, 0.014, 'metal:#c9cbca', 6)
      }
      const hand = 'Brush Script MT, Segoe Script, Comic Neue, cursive'
      k.box(m, 3.42, -0.005, 2, 0.86, 0.03, '#4b5252')
      k.sign(m, 3.56, 0.018, 1.75, 0.46, 'Christ Church', '#4b5252', '#f1f2e8', 0, { font: hand, weight: 500, height: 0.72, border: false }) // prettier-ignore
      k.sign(m, 3.17, 0.018, 1.45, 0.2, 'CAMBRIDGE', '#4b5252', '#f1f2e8', 0, { font: 'Arial, sans-serif', height: 0.75, tracking: 0.22, border: false }) // prettier-ignore
    })
  pane([glass.half, glass.front], [-glass.half, glass.front], [2.38, 4.42], true)
  pane([inner, front], [glass.half, glass.front], [1.06])
  pane([-glass.half, glass.front], [-inner, front], [1.06])

  // Zinc canopy: a flat top, a sloping edge and a soffit over the glass.
  const y1 = 4.62,
    y0 = 4.0
  const upperEdge: Vec2[] = [[-6, -1], [-6, -3.3], [-4.2, -5.75], [4.2, -5.75], [6, -3.3], [6, -1]], // prettier-ignore
    lowerEdge: Vec2[] = [[-5.1, -1], [-5.1, -3.42], [-3.55, -5.05], [3.55, -5.05], [5.1, -3.42], [5.1, -1]] // prettier-ignore
  const levels = [[lowerEdge, y0], [upperEdge, y1 - 0.14], [upperEdge, y1]] as const // prettier-ignore
  for (let j = 1; j < 3; j++)
    for (let i = 1; i < 6; i++) {
      const [[p, a], [q, b]] = [levels[j - 1], levels[j]]
      const at = (r: Vec2[], n: number, y: number) => [r[n][0], y, r[n][1]] as [number, number, number]
      k.tri(at(p, i, a), at(p, i - 1, a), at(q, i - 1, b), j > 1 ? 'metal:#c3cacd' : zinc)
      k.tri(at(p, i, a), at(q, i - 1, b), at(q, i, b), j > 1 ? 'metal:#c3cacd' : zinc)
    }
  for (let i = 2; i < 6; i++) {
    const at = (r: Vec2[], n: number, y: number) => [r[n][0], y, r[n][1]] as [number, number, number]
    k.tri(at(upperEdge, 0, y1), at(upperEdge, i, y1), at(upperEdge, i - 1, y1), zinc)
    k.tri(at(lowerEdge, 0, y0), at(lowerEdge, i - 1, y0), at(lowerEdge, i, y0), '#d9d6cc')
  }
  k.box(0, y1 - 0.02, -0.2, 12, 0.06, 1.7, zinc)
  for (let i = -5; i <= 5; i++) k.box(i * 0.8, y1 + 0.02, -2.9, 0.04, 0.05, 5.6, 'metal:#c3cacd')
  for (const s of [-1, 1]) k.box(s * 5.3, (top + y1) / 2, -0.3, 1.3, y1 - top, 1.4, zinc)
}

function churchyard(k: Kit) {
  // Grass up to the wall on Napier Street, which stands outside the mapped lawn.
  const strip = flintWalls[1]
  pave(k, [[1106.5, -456], [1109.9, -402.1], [strip[2][0], -402.4], strip[1], strip[0]], 0.016, 'grass:#78a556') // prettier-ignore
  const court: Vec2[] = [[-9.6, -11.75], [10.4, -11.75], [10, -3.4], [9.4, -1.8], [8, -3.4], [4.9, -3.4], [3.4, -4.9], [-3.4, -4.9], [-4.9, -3.4], [-8, -3.4], [-9.4, -1.8]] // prettier-ignore
  pave(k, court.map(([u, v]) => churchPoint(u, v)), 0.03, 'pavement:#dccdb0') // prettier-ignore
  // The public pavement runs up to the railings. The map leaves grass there.
  const kerbside: Vec2[] = [[-21.6, -11.75], [-21.6, -15.4], [9, -17.2], [23, -18], [23, -11.75]] // prettier-ignore
  pave(k, kerbside.map(([u, v]) => churchPoint(u, v)), 0.02, 'pavement:#c4bfb4') // prettier-ignore
  terrain(k, () => {
    k.box(...grid(0.4, -11.7), 20, 0.02, 0.16, 'metal:#5d6061', 0, turn)
  })
  for (const [j, line] of flintWalls.entries())
    along(k, line, 3, (size, i) => {
      const { high, deep } = flint
      k.box(0, -0.02, 0, size + 0.01, 0.6, deep + 0.05, old)
      k.box(0, 0.85, 0, size + 0.01, 1.2, deep - 0.04, old)
      // The scan of the flints at a third of its size, so that each is a few inches wide.
      for (const s of [-1, 1])
        k.at(0, 0, (s * deep) / 2, s > 0 ? 0 : Math.PI, () => {
          const l = -size / 2,
            [y0, y1] = [0.27, 1.4]
          const uv = (x: number, y: number): Vec2 => [(x + (i + j) * 1.7) * 3, y * 3]
          k.tri([l, y0, 0], [-l, y0, 0], [-l, y1, 0], knapped, [uv(l, y0), uv(-l, y0), uv(-l, y1)])
          k.tri([l, y0, 0], [-l, y1, 0], [l, y1, 0], knapped, [uv(l, y0), uv(-l, y1), uv(l, y1)])
        })
      k.box(0, 1.46, 0, size + 0.01, 0.16, deep + 0.08, old)
      k.box(0, high - 0.17, 0, size + 0.01, 0.28, deep + 0.02, old)
      k.box(0, high, 0, size + 0.01, 0.1, deep + 0.16, weathered)
    })
  terrain(k, () => {
    for (const [x, z] of piers)
      k.at(x, 0, z, turn, () => {
        k.box(0, 0.9, 0, 0.62, 2.4, 0.62, brick)
        for (const y of [0.9, 1.5]) k.box(0, y, 0, 0.65, 0.16, 0.65, stone)
        k.box(0, 2.15, 0, 0.78, 0.14, 0.78, stone)
      })
  })
  for (const line of railLines)
    along(k, line, 2.4, (size, _, last) => {
      const iron = 'enamel:#1f2322'
      k.box(0, 0.06, 0, size + 0.01, 0.34, rail.deep, stone)
      for (const y of [0.36, 1.12]) k.box(0, y, 0, size, 0.04, 0.03, iron)
      const n = Math.round(size / 0.15)
      for (let i = 0; i < n; i++) {
        const x = ((i + 0.5) / n - 0.5) * size
        k.box(x, 0.76, 0, 0.022, 1.06, 0.022, iron)
        k.box(x, 1.31, 0, 0.035, 0.09, 0.012, iron, 0, 0, Math.PI / 4)
      }
      for (const x of last ? [-size / 2, size / 2] : [-size / 2]) k.box(x, 0.72, 0, 0.05, 1.3, 0.05, iron)
    })
  terrain(k, () => {
    for (const [u, v, w, d, h] of tombs)
      k.at(...grid(u, v), turn, () => {
        if (d > 0.5) {
          k.box(0, 0.08, 0, w + 0.3, 0.24, d + 0.3, weathered)
          k.box(0, h / 2, 0, w - 0.12, h, d - 0.12, 'portland:#a49c86')
          k.box(0, h, 0, w + 0.06, 0.14, d + 0.06, weathered)
        } else if (d > 0.2) {
          k.box(0, 0.2, 0, w, 0.5, w, weathered)
          k.box(0, 0.9, 0, 0.18, 1.1, 0.16, weathered)
          k.box(0, 1.12, 0, 0.6, 0.17, 0.16, weathered)
        } else {
          k.box(0, h * 0.4, 0, w, h * 0.9, d, 'portland:#a9a28d')
          k.cyl(0, h * 0.85, 0, w / 2, w / 2, d, 'portland:#a9a28d', 14, Math.PI / 2)
        }
      })
  })
}
/** Map position of a point of the plan, at ground level. */
function grid(u: number, v: number): [number, number, number] {
  const [x, z] = churchPoint(u, v)
  return [x, 0, z]
}

export default {
  id: churchId,
  name: 'Christ Church',
  view: [1087.9, -459.6, 1085.1, -447.3, 6],
  wall: brick,
  eaves: 13.7,
  roofRise: 1.6,
  mass: (k) => {
    k.at(origin[0], 0, origin[1], turn, () => {
      gables(k)
      sides(k)
      vestryRoom(k)
      entrance(k)
    })
    churchyard(k)
    return true
  },
} satisfies BuildingDetail
