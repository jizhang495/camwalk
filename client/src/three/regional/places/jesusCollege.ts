import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { length } from '../../streetPlan'
import { courtWalls } from '../jesusLaneWork'
import { conifer } from '../jesusGarden'
import { arcade, archAt, walks } from '../jesusPlan'
import { collegeDatum } from '../jesusWork'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { lightBicycle } from '../stEdmundsCycles'
import { bicycles, chains, conifers, lamps, libraryBed, libraryBedAt, roundBench } from './plans/jesusCollege'

// Paths, planting and furniture around Chapel Court, Jesus College.
// Gravel on both sides of the flags, and the lamp beside the passage:
//   https://www.geograph.org.uk/photo/168873
//   https://www.geograph.org.uk/photo/1057669 (6 October 2002)
// Baskets in the arches of the cloister, 28 August 2009:
//   https://www.geograph.org.uk/photo/4261737
// Drive with posts, chains, lamps and bicycles, 26 December 2025:
//   https://www.geograph.org.uk/photo/8221935
// Shrubs before the library, 29 August 2000:
//   https://cambridge2000.com/cambridge2000/html/0008/P8292227.html
// Estimated: the width of the gravel, the number of posts and bicycles, and
// every kind of plant.
const gravel = 'aggregate:#c3ae8c',
  iron = 'enamel:#1f2324',
  timber = 'matte:#7d7364'

/** Mapped paths with a margin of gravel, a little below the flags and the lawns. */
const flagged: Vec2[][] = [
  [
    [458.1, -575.1],
    [466.4, -575.3],
  ],
  [
    [515, -626.7],
    [471.6, -627.1],
    [467.6, -628.6],
    [466.4, -575.3],
    [513.3, -573.6],
  ],
  [
    [484.9, -574.6],
    [484, -543.1],
    [484, -530.6],
    [515.1, -530],
    [516, -560.8],
    [513.5, -563.4],
    [513.3, -573.6],
    [513.7, -575.8],
    [515.6, -577],
    [518.4, -577],
    [519.5, -623.7],
    [515, -626.7],
  ],
  [
    [519.2, -601.9],
    [523.9, -601.8],
  ],
]
const margin = 2.6

/** One strip of ground under each piece of a line, and a square over each corner. */
function* margins(k: Kit) {
  for (const line of flagged) {
    for (const [i, b] of line.slice(1).entries()) {
      const a = line[i],
        w = length(a, b),
        [u, v] = [((a[1] - b[1]) / w) * margin, ((b[0] - a[0]) / w) * margin]
      pave(
        k,
        [
          [a[0] + u, a[1] + v],
          [b[0] + u, b[1] + v],
          [b[0] - u, b[1] - v],
          [a[0] - u, a[1] - v],
        ],
        -0.036,
        gravel
      )
      yield
    }
    for (const [x, z] of line.slice(1, -1)) {
      const r = 1.84
      pave(
        k,
        [
          [x - r, z - r],
          [x + r, z - r],
          [x + r, z + r],
          [x - r, z + r],
        ],
        -0.038,
        gravel
      )
    }
  }
}

const chance = (i: number, j: number) => {
  const s = Math.abs(Math.sin(i * 12.9898 + j * 78.233)) * 43758.5453
  return s - Math.floor(s)
}

/** A full basket of white and red flowers on three chains under the crown of an arch. */
function basket(k: Kit, seed: number) {
  const y = 2.18,
    r = 0.36
  for (let i = 0; i < 3; i++) {
    const t = (i * Math.PI * 2) / 3
    k.rod(0.25 * Math.cos(t), y + 0.2, 0.25 * Math.sin(t), 0, 2.79, 0, 0.007, iron, 3)
  }
  leafyShrub(k, [0, y - 0.38, 0], 0.66, 0.72, foliage('#5f8438'), { seed, size: 0.2 })
  for (let i = 0; i < 70; i++) {
    const g = 0.92 - (1.65 * (i + 0.5)) / 70,
      t = i * 2.39996 + seed,
      m = Math.sqrt(1 - g * g),
      size = 0.034 + 0.022 * chance(i, seed),
      tint = chance(seed, i) < 0.26 ? '#c43a33' : chance(i, 3) < 0.2 ? '#e9c84a' : '#f2efe6'
    const [x, z, h] = [r * m * Math.cos(t), r * m * Math.sin(t), y + r * g],
      [a, b] = [-Math.sin(t) * size, Math.cos(t) * size],
      [c, d, e] = [-g * Math.cos(t) * size, -g * Math.sin(t) * size, m * size]
    k.tri([x - a, h, z - b], [x - c, h - e, z - d], [x + a, h, z + b], tint)
    k.tri([x - a, h, z - b], [x + a, h, z + b], [x + c, h + e, z + d], tint)
  }
}
function* baskets(k: Kit) {
  let seed = 1
  for (const { a, b, arches } of Object.values(walks)) {
    const w = length(a, b),
      [u, v] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
    for (let i = 0; i < arches; i++) {
      const s = archAt(w, arches, i),
        back = arcade.thick / 2
      // The wall lies on the left of its line, away from the lawn.
      rigid(k, collegeDatum, () =>
        k.at(a[0] + u * s + v * back, 0, a[1] + v * s - u * back, 0.7 * seed, () => basket(k, seed))
      )
      seed++
    }
    yield
  }
}

/** Slatted seat round a trunk, eight sides with a back. */
function bench(k: Kit) {
  rigid(k, k.ground(...roundBench), () =>
    k.at(roundBench[0], 0, roundBench[1], 0.2, () => {
      for (let i = 0; i < 8; i++)
        k.at(0, 0, 0, (i * Math.PI) / 4, () => {
          for (const [r, w] of [
            [1.18, 0.96],
            [1.05, 0.86],
            [0.92, 0.75],
          ])
            k.box(0, 0.45, r, w, 0.035, 0.11, timber)
          for (let j = 0; j < 6; j++) k.box(-0.29 + 0.116 * j, 0.7, 0.78, 0.07, 0.48, 0.025, timber, 0.14)
          for (const y of [0.5, 0.94]) k.box(0, y, 0.78, 0.7, 0.06, 0.05, timber)
          k.at(0, 0, 0, Math.PI / 8, () => {
            k.box(0, 0.22, 1.2, 0.07, 0.44, 0.07, timber)
            k.box(0, 0.48, 0.86, 0.07, 0.96, 0.07, timber)
            k.box(0, 0.39, 1.03, 0.05, 0.07, 0.36, timber)
          })
        })
    })
  )
}

/** Black standard with a square lantern. */
function lamp(k: Kit, x: number, z: number, height: number) {
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0.3, () => {
      k.cyl(0, 0.35, 0, 0.075, 0.12, 0.8, iron, 10)
      k.cyl(0, height / 2, 0, 0.036, 0.055, height - 0.6, iron, 8)
      const y = height - 0.42
      k.cyl(0, y, 0, 0.1, 0.05, 0.08, iron, 6)
      k.at(0, 0, 0, Math.PI / 4, () => {
        k.cyl(0, y + 0.24, 0, 0.2, 0.12, 0.4, 'glass:#dcdcca', 4)
        k.cyl(0, y + 0.51, 0, 0.05, 0.24, 0.15, iron, 4)
      })
      k.cyl(0, y + 0.62, 0, 0.012, 0.03, 0.1, iron, 5)
    })
  )
}

/** Thin iron posts with a ring at the head, and a white chain that hangs between them. */
function* chain(k: Kit, [a, b]: [Vec2, Vec2]) {
  const n = Math.round(length(a, b) / 6.2)
  const at = (t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  for (let i = 0; i <= n; i++) {
    const [x, z] = at(i / n),
      lean = 0.12 * (chance(i, a[1]) - 0.5)
    terrain(k, () => {
      k.rod(x, -0.1, z, x + lean, 0.92, z, 0.014, iron, 5)
      for (let j = 0; j < 6; j++) {
        const [s, t] = [(j * Math.PI) / 3, ((j + 1) * Math.PI) / 3]
        k.rod(
          x + lean + 0.065 * Math.sin(s),
          0.985 - 0.065 * Math.cos(s),
          z,
          x + lean + 0.065 * Math.sin(t),
          0.985 - 0.065 * Math.cos(t),
          z,
          0.01,
          iron,
          4
        )
      }
    })
    if (i === n) break
    const sag = 0.22 + 0.2 * chance(i, 7),
      drop = (t: number) => 0.92 - 4 * sag * t * (1 - t)
    for (let j = 0; j < 6; j++) {
      const [p, q] = [at((i + j / 6) / n), at((i + (j + 1) / 6) / n)]
      terrain(k, () =>
        k.rod(p[0], drop(j / 6), p[1], q[0], drop((j + 1) / 6), q[1], 0.011, 'enamel:#dedcd3', 4)
      )
    }
    yield
  }
}

function grow(k: Kit, x: number, z: number, w: number, h: number, tint: string, seed: number) {
  rigid(k, k.ground(x, z), () =>
    leafyShrub(k, [x, -0.04, z], w, h, foliage(tint), { seed, size: 0.3 + 0.07 * h })
  )
}

export default {
  *paint(k) {
    // The boundary wall and the drive gate on Jesus Lane.
    courtWalls(k)
    yield
    yield* margins(k)
    yield* baskets(k)
    bench(k)
    for (const [x, z, h] of lamps) lamp(k, x, z, h)
    yield
    for (const [i, [x, z, h, reach]] of conifers.entries()) {
      conifer(k, x, z, h, reach, 11 + i, false, '#5f7a55')
      yield
    }
    // Dark evergreens, with a lighter one at the end beside the covered way.
    const dark = ['#3f5230', '#4a5f36', '#37482f', '#56683a']
    for (const [i, [z, w, h]] of libraryBed.entries()) {
      grow(k, libraryBedAt, z, w, h, i ? dark[i % 4] : '#76803c', i + 2)
      yield
    }
    // Tarmac before the gate, with the bicycles on both sides.
    pave(
      k,
      [
        [535.3, -608],
        [538.4, -608],
        [538.4, -596.6],
        [535.3, -596.6],
      ],
      -0.034,
      'asphalt:#9b958c'
    )
    for (const [a, b] of [bicycles.south, bicycles.north]) {
      const n = Math.round((b - a) / 0.46)
      for (let i = 0; i <= n; i++) {
        const z = a + ((b - a) * i) / n
        rigid(k, k.ground(bicycles.x, z), () =>
          k.at(bicycles.x, 0, z, (i % 2) * Math.PI + 0.12 * (chance(i, a) - 0.5), () =>
            lightBicycle(k, i * 3 + Math.round(-a))
          )
        )
      }
      yield
    }
    // Low shrubs along the front. They leave the doors open.
    for (let i = 0; i < 34; i++) {
      const z = -626.8 + 1.5 * i
      if ([-622, -608.5, -602, -596.2, -582.4].some((d) => Math.abs(z - d) < (d === -602 ? 7 : 2.2))) continue
      if (z > -576.8) break
      grow(k, 536.05, z, 1.35, 0.55 + 0.4 * chance(i, 2), dark[(i * 3) % 4], i)
      if (i % 4 === 0) yield
    }
    for (const line of chains) yield* chain(k, line)
  },
} satisfies Place
