import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import type { Hole } from './franklinRange'
import { coat } from './homeFinish'
import { plane, ribbon, sides, type Point } from './newnhamLibrary'
import { climber, creeper } from './newnhamPlanting'
import { black, capping, dark, door, eaves, footing, gable, glass, rainPipe, run, slopes, threshold, walled, white } from './newnhamWalk' // prettier-ignore
import { pightle, pightleWalls } from './newnhamWalkPlan'

// The Pightle, a gault brick house of two storeys under hipped slate roofs.
// See blocks/w121517487.ts for the sources and estimates.
const wall = coat('gault:#aca083'),
  later = coat('gault:#a89d84')
export const brick = wall.tint,
  slate = 'slate:#8b8e92'
const stone = 'stone:#d3c9b6',
  pale = 'stone:#e0d8c8',
  ridgeTile = '#75777a',
  soffit = '#e6e4dc'
const { east, deep, south, bay } = pightleWalls
const over = 0.5,
  verge = 0.25,
  eave = 7.42,
  pitch = 0.63,
  plate = 7.12

// The edges of the roof. North and south ranges have a ridge each, and a
// short one at right angles joins them.
const n = -over,
  e1 = east + over,
  s1 = deep + over,
  w2 = south.west - over,
  n2 = south.north - over,
  s2 = south.south + over,
  e2 = south.east + over
const r1 = (n + s1) / 2,
  r2 = (n2 + s2) / 2,
  r3 = (w2 + e1) / 2
const run1 = r1 - n,
  run2 = r2 - n2,
  run3 = r3 - w2
const up = (reach: number) => eave + pitch * reach
const p1: Vec2 = [w2 + run1, r1],
  p2: Vec2 = [r3, n + run3],
  p3: Vec2 = [r3, s2 - run3],
  p4: Vec2 = [e1 - run2, r2],
  p5: Vec2 = [e2 - run2, r2]

// The canted bay carries a small hip of its own that dies into the south slope.
const half = Math.hypot(bay[1][0] - bay[0][0], bay[1][1] - bay[0][1]),
  nu = (bay[1][1] - bay[0][1]) / half,
  nv = (bay[1][0] - bay[0][0]) / half,
  mid = (bay[0][0] + bay[3][0]) / 2,
  foot = bay[0][0] * nu - bay[0][1] * nv
const bayFront = bay[1][1] + over
/** Distance in from the canted eaves of the bay on its west side. */
const canted = (u: number, v: number) => u * nu - v * nv - foot + over
const uOn = (v: number) => (foot - over + v * nv) / nu
const tip = (canted(mid, 0) - bayFront) / (nv - 1),
  back = (canted(mid, 0) - s2) / (nv - 1)

function roofs(k: Kit) {
  slopes(
    k,
    [
      [(_, v) => up(v - n), [[-verge, n], [e1, n], p1, [-verge, r1]], [[e1, n], p2, p1]], // prettier-ignore
      [(_, v) => up(s1 - v), [[-verge, r1], p1, [w2, s1], [-verge, s1]]], // prettier-ignore
      [(u) => up(u - w2), [[w2, s1], [w2, s2], p3, p2, p1]], // prettier-ignore
      [(_, v) => up(s2 - v), [[w2, s2], [e2, s2], p5, p4], [[w2, s2], p4, p3]], // prettier-ignore
      [(u) => up(e2 - u), [[e2, s2], [e2, n2], p5]], // prettier-ignore
      [(_, v) => up(v - n2), [[e1, n2], [e2, n2], p5, p4]], // prettier-ignore
      [(u) => up(e1 - u), [[e1, n], [e1, n2], p4, p3, p2]], // prettier-ignore
      [(_, v) => up(bayFront - v), [[uOn(bayFront), bayFront], [2 * mid - uOn(bayFront), bayFront], [mid, tip]]], // prettier-ignore
      [(u, v) => up(canted(u, v)), [[uOn(s2), s2], [uOn(bayFront), bayFront], [mid, tip], [mid, back]]], // prettier-ignore
      [(u, v) => up(canted(2 * mid - u, v)), [[2 * mid - uOn(s2), s2], [2 * mid - uOn(bayFront), bayFront], [mid, tip], [mid, back]]], // prettier-ignore
    ],
    slate
  )
  const top = ([u, v]: Vec2, rise: number): Point => [u, up(rise) + 0.02, v]
  for (const [a, b] of [
    [top([-verge, r1], run1), top(p1, run1)],
    [top(p2, run3), top(p3, run3)],
    [top(p4, run2), top(p5, run2)],
    [top([e1, n], 0), top(p2, run3)],
    [top([w2, s2], 0), top(p3, run3)],
    [top([e2, s2], 0), top(p5, run2)],
    [top([e2, n2], 0), top(p5, run2)],
    [top([uOn(bayFront), bayFront], 0), top([mid, tip], bayFront - tip)],
    [top([2 * mid - uOn(bayFront), bayFront], 0), top([mid, tip], bayFront - tip)],
    [top([mid, tip], bayFront - tip), top([mid, back], canted(mid, back))],
  ] as [Point, Point][])
    capping(k, a, b, ridgeTile, 0.07)
  // White soffits and fascias with dark gutters round every edge.
  const edge = (a: Vec2, b: Vec2) => eaves(k, a, b, plate, over, { soffit })
  edge([e1, n], [-verge, n])
  edge([e1, n2], [e1, n])
  edge([e2, n2], [e1, n2])
  edge([e2, s2], [e2, n2])
  edge([w2, s2], [uOn(s2), s2])
  edge([uOn(s2), s2], [uOn(bayFront), bayFront])
  edge([uOn(bayFront), bayFront], [2 * mid - uOn(bayFront), bayFront])
  edge([2 * mid - uOn(bayFront), bayFront], [2 * mid - uOn(s2), s2])
  edge([2 * mid - uOn(s2), s2], [e2, s2])
  edge([w2, s1], [w2, s2])
  edge([-verge, s1], [w2, s1])
}

/** Dentils under the soffit: two rows of small bricks between plain courses. */
function cornice(k: Kit, w: number) {
  k.box(w / 2, plate - 0.045, 0.06, w + 0.1, 0.09, 0.14, brick)
  k.box(w / 2, plate - 0.3, 0.025, w + 0.03, 0.07, 0.07, brick)
  const count = Math.max(2, Math.round(w / 0.23))
  for (let i = 0; i < count; i++) {
    k.box(((i + 0.5) * w) / count, plate - 0.145, 0.05, 0.115, 0.11, 0.1, brick)
    k.box(((i + 0.5) * w) / count, plate - 0.235, 0.03, 0.075, 0.06, 0.07, brick)
  }
}

const low: Vec2 = [0.42, 2.5],
  high: Vec2 = [4.2, 6.02]
/** One sash over another in white frames, in a stone surround. The ground floor carries a cornice. */
function sash(k: Kit, x: number, upper: boolean, seed: number, w = upper ? 0.92 : 0.96) {
  const [y0, y1] = upper ? high : low,
    h = y1 - y0,
    y = (y0 + y1) / 2,
    z = -0.17
  k.box(x, y, z - 0.03, w, h, 0.03, glass)
  const f = 0.065
  for (const s of sides) {
    k.box(x + s * (w / 2 - f / 2), y, z + 0.03, f, h, 0.12, white)
    // Upper sash in front of the lower one.
    k.box(x + s * (w / 2 - f - 0.02), y + h / 4, z + 0.005, 0.045, h / 2, 0.05, white)
  }
  k.box(x, y1 - 0.05, z + 0.03, w, 0.1, 0.12, white)
  k.box(x, y0 + 0.055, z + 0.03, w, 0.11, 0.12, white)
  k.box(x, y + 0.02, z + 0.015, w - 0.1, 0.06, 0.07, white)
  // Net curtains hang to about the same height behind most of the windows.
  const net = [0.52, 0.94, 0, 0.5, 0.86][seed % 5] * h
  if (net) k.box(x, y0 + net / 2, z - 0.012, w - 0.12, net, 0.008, 'glass:#9aa09c')
  const j = upper ? 0.19 : 0.21,
    out = 0.075
  for (const s of sides) {
    k.box(x + s * (w / 2 + j / 2 - 0.003), y + 0.02, out / 2 - 0.06, j + 0.006, h + 0.04, out + 0.12, stone)
    k.box(x + s * (w / 2 + j - 0.022), y + 0.02, out / 2 + 0.03, 0.06, h + 0.04, out - 0.03, pale)
    k.box(x + s * (w / 2 - 0.012), y, -0.1, 0.03, h, 0.2, stone)
  }
  k.box(x, y1 + j / 2 - 0.004, out / 2 - 0.06, w + 2 * j, j + 0.008, out + 0.12, stone)
  k.box(x, y1 + j - 0.022, out / 2 + 0.03, w + 2 * j + 0.036, 0.06, out - 0.01, pale)
  k.box(x, y0 - 0.054, 0.03, w + 2 * j + 0.1, 0.12, 0.3, stone)
  k.box(x, y0 - 0.004, 0.05, w + 2 * j + 0.04, 0.04, 0.31, pale)
  if (upper) return
  // Frieze and cornice, darker with age on top.
  k.box(x, y1 + j + 0.08, 0.01, w + 2 * j - 0.04, 0.16, 0.12, stone)
  k.box(x, y1 + j + 0.19, 0.06, w + 2 * j + 0.1, 0.07, 0.24, stone)
  k.box(x, y1 + j + 0.255, 0.09, w + 2 * j + 0.2, 0.07, 0.32, pale)
  k.box(x, y1 + j + 0.3, 0.06, w + 2 * j + 0.12, 0.035, 0.26, 'stone:#a59c8c')
  for (const s of sides) k.box(x + s * (w / 2 + j - 0.07), y1 + j + 0.09, 0.09, 0.1, 0.17, 0.12, pale)
}
const holes = (xs: number[], floors: boolean[] = [false, true]): Hole[] =>
  xs.flatMap((x) =>
    floors.map((upper): Hole => {
      const w = upper ? 0.92 : 0.96,
        [y0, y1] = upper ? high : low
      return [x - w / 2, x + w / 2, y0, y1]
    })
  )

/** The front on Newnham Walk. Its right part is one blank wall of slightly different brick. */
function street(k: Kit, base: number) {
  const w = east,
    joint = 8.85,
    xs = [2.1, 4.3, 6.4]
  const hatch: Hole = [9.55, 10.4, 0.2, 0.88],
    barred: Hole = [11, 12, 0.34, 1.34]
  walled(k, [0, joint], [base, plate], holes(xs), wall)
  walled(k, [joint, w], [base, plate], [hatch, barred], later)
  k.box(joint, plate / 2 - 0.2, 0.002, 0.012, plate - 0.5, 0.006, '#8b8371')
  xs.forEach((x, i) => {
    sash(k, x, false, i + 1)
    sash(k, x, true, i)
  })
  cornice(k, w)
  // Vents and small boxes between the windows.
  k.box(7.75, 5.72, 0.01, 0.38, 0.38, 0.04, '#d9d6cc')
  for (let i = 0; i < 6; i++) k.box(7.75, 5.59 + i * 0.053, 0.032, 0.31, 0.03, 0.02, '#74787a')
  k.box(5.36, 5.9, 0.02, 0.2, 0.14, 0.05, '#dfddd4')
  k.box(5.34, 5.5, 0.02, 0.11, 0.13, 0.05, '#c9b9a6')
  k.box(9.75, 1.22, 0.01, 0.36, 0.25, 0.04, '#7d8b92')
  for (let i = 0; i < 4; i++) k.box(9.75, 1.14 + i * 0.054, 0.032, 0.3, 0.02, 0.012, '#4c565b')
  // Boarded hatch, and the low window behind bars.
  const [h0, h1, h2, h3] = hatch
  k.box((h0 + h1) / 2, (h2 + h3) / 2, -0.05, h1 - h0, h3 - h2, 0.06, 'matte:#6d3230')
  for (let i = 1; i < 6; i++) k.box(h0 + ((h1 - h0) * i) / 6, (h2 + h3) / 2, -0.017, 0.012, h3 - h2, 0.008, '#431d1c') // prettier-ignore
  const [b0, b1, b2, b3] = barred,
    m = (b0 + b1) / 2
  k.box(m, (b2 + b3) / 2, -0.2, b1 - b0, b3 - b2, 0.03, glass)
  k.box(m, (b2 + b3) / 2, -0.15, 0.17, b3 - b2, 0.08, white)
  for (const s of sides) k.box(m + s * (b1 - b0 - 0.07) * 0.5, (b2 + b3) / 2, -0.15, 0.07, b3 - b2, 0.08, white) // prettier-ignore
  for (const y of [b2 + 0.03, b3 - 0.03]) k.box(m, y, -0.15, b1 - b0, 0.06, 0.08, white)
  for (let i = 0; i < 9; i++) k.box(b0 + 0.06 + (i * (b1 - b0 - 0.12)) / 8, (b2 + b3) / 2, -0.03, 0.02, b3 - b2, 0.02, black) // prettier-ignore
  k.box(m, b2 - 0.05, 0.02, b1 - b0 + 0.12, 0.09, 0.2, stone)
  rainPipe(k, 0.5, base, plate)
  rainPipe(k, 12.95, base, plate)
  k.box(12.5, plate / 2, 0.02, 0.035, plate - 0.3, 0.03, '#6f6b60')
  k.box(w / 2, 3.42, 0.015, w - 0.7, 0.018, 0.02, '#3a3834')
}

const panel = 'stock:#d3c7ad'
/** Tall stack with sunk round-headed panels on every side. */
function stack(k: Kit, u: number, v: number, from: number, turned = false) {
  const top = 12.6,
    w = 0.86,
    d = 1.42
  k.at(u, 0, v, turned ? Math.PI / 2 : 0, () => {
    const foot = 10.3,
      head = 11.86
    k.box(0, (from + foot) / 2, 0, w + 0.1, foot - from, d + 0.1, brick)
    k.box(0, foot + 0.05, 0, w + 0.2, 0.1, d + 0.2, brick)
    k.box(0, foot + 0.14, 0, w + 0.1, 0.09, d + 0.1, brick)
    k.box(0, (foot + head) / 2, 0, w - 0.14, head - foot, d - 0.14, panel)
    for (const [turn, width, out, count] of [
      [0, w, d / 2, 1],
      [Math.PI, w, d / 2, 1],
      [Math.PI / 2, d, w / 2, 2],
      [-Math.PI / 2, d, w / 2, 2],
    ])
      k.at(0, 0, 0, turn, () => {
        const pier = 0.15,
          open = (width - pier * (count + 1)) / count
        for (let i = 0; i <= count; i++)
          k.box(-width / 2 + pier / 2 + i * (open + pier), (foot + head) / 2, out - 0.04, pier, head - foot, 0.08, brick) // prettier-ignore
        for (let i = 0; i < count; i++) {
          const x = -width / 2 + pier + open / 2 + i * (open + pier),
            spring = head - 0.1 - open / 2
          // Corners above the round head.
          for (let j = 0; j < 8; j++) {
            const [a, b] = [j, j + 1].map((t) => (t * Math.PI) / 8),
              p = [x - (open / 2) * Math.cos(a), spring + (open / 2) * Math.sin(a)],
              q = [x - (open / 2) * Math.cos(b), spring + (open / 2) * Math.sin(b)]
            gable(k, [[p[0], p[1]], [q[0], q[1]], [q[0], head], [p[0], head]], out - 0.001, brick) // prettier-ignore
          }
        }
      })
    k.box(0, head + 0.05, 0, w + 0.06, 0.1, d + 0.06, brick)
    k.box(0, head + 0.15, 0, w + 0.18, 0.11, d + 0.18, brick)
    k.box(0, head + 0.26, 0, w + 0.32, 0.12, d + 0.32, 'stock:#c4b89f')
    k.box(0, head + 0.38, 0, w + 0.16, 0.13, d + 0.16, brick)
    k.box(0, top - 0.13, 0, w, 0.16, d, brick)
    for (const s of sides) {
      k.cyl(0, top + 0.12, s * 0.34, 0.12, 0.15, 0.4, '#c7a27c', 8)
      k.cyl(0, top + 0.323, s * 0.34, 0.085, 0.085, 0.01, dark, 8)
    }
  })
}

export function pightleHouse(k: Kit, site: Feature) {
  const base = footing(k, site, site.points)
  k.at(pightle.at[0], 0, pightle.at[1], pightle.yaw, () => {
    roofs(k)
    run(k, [east, 0], [0, 0], () => street(k, base))
    // West gable, where a neighbour or an older part once stood.
    run(k, [0, 0], [0, deep], (w) => {
      walled(k, [0, w], [base, plate], [], later)
      gable(k, [[0, plate], [w, plate], [w, up(s1 - deep) - 0.03], [r1, up(run1) - 0.03], [0, up(-n) - 0.03]], 0, later) // prettier-ignore
      const line: Vec2[] = [
        [-over, up(0) - 0.12],
        [r1, up(run1) - 0.12],
        [w + over, up(0) - 0.12],
      ]
      ribbon(k, line, verge - 0.03, 0.2, 0.05, white)
      plane(k, [[-over, up(0) - 0.05, 0], [-over, up(0) - 0.05, verge], [r1, up(run1) - 0.05, verge], [r1, up(run1) - 0.05, 0]], soffit) // prettier-ignore
      plane(k, [[w + over, up(0) - 0.05, 0], [w + over, up(0) - 0.05, verge], [r1, up(run1) - 0.05, verge], [r1, up(run1) - 0.05, 0]], soffit) // prettier-ignore
      // The ends of the boxed eaves.
      for (const x of [-over / 2, w + over / 2]) k.box(x, plate + 0.17, verge - 0.03, over, 0.34, 0.05, white)
    })
    // Back of the west part, and the west side behind it.
    run(k, [0, deep], [south.west, deep], (w) => {
      walled(k, [0, w], [base, plate], holes([w / 2], [true]), wall)
      sash(k, w / 2, true, 3)
      cornice(k, w)
    })
    run(k, [south.west, deep], [south.west, south.south], (w) => {
      walled(k, [0, w], [base, plate], holes([w / 2]), wall)
      sash(k, w / 2, false, 2)
      sash(k, w / 2, true, 4)
      cornice(k, w)
    })
    // Entrance side, off the drive.
    run(k, [east, south.north], [east, 0], (w) => {
      const x = 2.35,
        at = threshold(k, site, pightle.map(east + 0.4, south.north - x))
      const way: Hole = [x - 0.56, x + 0.56, base, 2.92]
      walled(k, [0, w], [base, plate], [way, ...holes([x], [true])], wall)
      sash(k, x, true, 1)
      cornice(k, w)
      const floor = at + 0.16
      k.box(x, (base + floor) / 2, 0.14, 1.7, floor - base, 0.75, stone)
      door(k, x, floor, 0.98, 2.1, '#27392f', -0.16)
      // Fanlight, stone surround and a hood on brackets.
      k.box(x, 2.64, -0.19, 1.06, 0.42, 0.03, glass)
      for (const s of sides) {
        k.box(x + s * 0.66, 1.52 + base / 2, 0.02, 0.24, 2.96 - base, 0.2, stone)
        k.box(x + s * 0.66, 2.86, 0.18, 0.15, 0.34, 0.26, pale)
        k.box(x + s * 0.5, 2.62, -0.15, 0.06, 0.5, 0.08, white)
      }
      k.box(x, 2.36, -0.14, 1.1, 0.09, 0.1, white)
      k.box(x, 2.98, 0.03, 1.56, 0.14, 0.24, stone)
      k.box(x, 3.1, 0.19, 1.86, 0.12, 0.6, pale)
      k.box(x, 3.18, 0.16, 1.7, 0.05, 0.5, 'stone:#a59c8c')
    })
    // Wall towards the drive, all under creeper.
    run(k, [south.east, south.north], [east, south.north], (w) => {
      walled(k, [0, w], [base, plate], [], wall)
      cornice(k, w)
      if (k.scope !== 'district') return
      k.box(w / 2, 3.3, 0.02, w - 0.1, 6.7, 0.06, 'foliage:#4c6639')
      climber(k, 1864, [0, w], (x) => 6.7 + 0.16 * Math.sin(x * 2.1), [], creeper, {
        size: 0.6,
        density: 23,
        z: 0.08,
      })
    })
    run(k, [south.east, south.south], [south.east, south.north], (w) => {
      const xs = [w * 0.28, w * 0.72]
      walled(k, [0, w], [base, plate], holes(xs), wall)
      xs.forEach((x, i) => {
        sash(k, x, false, i + 3)
        sash(k, x, true, i + 1)
      })
      cornice(k, w)
      rainPipe(k, 0.4, base, plate)
    })
    // Garden front with its canted bay.
    for (const [
      a,
      b,
      xs,
    ] of [
      [[south.west, south.south], bay[0], [1.75, 4.6]],
      [bay[3], [south.east, south.south], [1.6, 4.25]],
    ] as [Vec2, Vec2, number[]][]) // prettier-ignore
      run(k, a, b, (w) => {
        walled(k, [0, w], [base, plate], holes(xs), wall)
        xs.forEach((x, i) => {
          sash(k, x, false, i + 2)
          sash(k, x, true, i)
        })
        cornice(k, w)
      })
    for (let i = 0; i < 3; i++)
      run(k, bay[i], bay[i + 1], (w) => {
        const wide = i === 1 ? 1.35 : 0.82
        const cut = [low, high].map(([a, b]): Hole => [(w - wide) / 2, (w + wide) / 2, a, b])
        walled(k, [0, w], [base, plate], cut, wall)
        sash(k, w / 2, false, i + 1, wide)
        sash(k, w / 2, true, i + 2, wide)
        cornice(k, w)
      })
    stack(k, 4.2, r1, up(run1) - 1.1)
    stack(k, 9.7, r2, up(run2) - 1.1)
    stack(k, 14.9, r2, up(run2) - 1.1)
  })
}
