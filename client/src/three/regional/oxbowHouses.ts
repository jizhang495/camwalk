import type { Feature, Vec2 } from '../../geo'
import { panel } from '../blocks/botolphMasonry'
import { edge } from '../blocks/kestrelRiseFlats'
import { clearPane } from '../blocks/norfolkJoinery'
import { flatRoof } from '../blocks/sidneyCourts'
import type { Kit } from '../kit'
import { cornerEnd, stack } from './avocetVillas'
import { coat, type Coat } from './homeFinish'
import { hoodedEntry } from './ospreyHouses'
import { metal, wall } from './railwayLights'
import { opening, pipe } from './renardLights'

const warm = coat('gault:#d2b68b:#e3cfaa:0.513')
const buff = coat('gault:#dcbe92:#eed6af:0.546')
const mushroom = coat('brick:#9e8a78:#baa993:0.375')
const pale = 'castConcrete:#eddbb8'
const high = 9.048

function casements(k: Kit, x: number, w: number) {
  return [0, 1].map((j) => {
    const y = 2.839 + j * 2.791
    k.box(x, y, -0.043, w + 0.043, 0.112, 0.225, pale)
    k.box(x, y + 2.553, -0.074, w + 0.023, 0.324, 0.168, pale)
    return opening(x, w, y + 0.051, y + 2.364)
  })
}

// There is no attached garage on these plots. A full-height drive
// separates each house from the blank wall of its neighbour.
function narrow(k: Kit, w: number, brick: Coat, i: number, corner: boolean) {
  const x = w * 0.316,
    r = w * 0.758
  const panes = [...casements(k, x, 1.087), ...casements(k, r, 0.573)]
  const base = 0.153
  const sill = corner ? base : 0.697
  const left = opening(x, 1.187, base, 2.346, corner ? 'window' : 'door')
  const right = opening(r, 0.578, sill, 2.346)
  wall(k, w, high, brick, [...panes, left, right], i * 7 + 3)
  const a = x + left.w / 2,
    b = r - right.w / 2
  stack(k, (a + b) / 2, b - a)
  if (i === 2) {
    // White curtains to the sides of the upper glazing at No. 9.
    for (const o of panes) {
      const h = o.top - o.low - 0.158
      for (const side of [-1, 1])
        panel(k, o.x + side * (o.w / 2 - 0.148), o.low + 0.079 + h / 2, -0.104, 0.145, h, 'glass:#dad9cf')
    }
  }
  if (!corner) {
    const number = [5, 7, 9][i]
    hoodedEntry(k, left, number, 1, w * 0.733, w * 0.514, (a + b) / 2)
    k.box(r, sill - 0.047, -0.067, 0.621, 0.107, 0.221, pale)
  }
}

function side(k: Kit, w: number, brick: Coat, i: number) {
  const holes =
    i === 6 ? [0, 1].map((j) => opening(w * 0.415, 0.632, 1.034 + j * 2.804, 2.232 + j * 2.804)) : []
  wall(k, w, high, brick, holes, i * 3 + 6)
  pipe(k, i === 6 ? w - 0.288 : 0.374, high)
  const x = w - 0.586
  for (const y of [5.277, 8.086]) {
    k.box(x, y, 0.019, 0.187, 0.141, 0.066, 'castConcrete:#c4b69f')
    for (let j = -1; j <= 1; j++) panel(k, x, y + 0.029 * j, 0.054, 0.142, 0.011, '#79716a')
  }
}

function rear(k: Kit, w: number, brick: Coat, i: number) {
  const garden = opening(w / 2, 2.184, 0.136, 2.338)
  const holes = [garden, ...[1, 2].map((j) => opening(w * 0.496, 1.784, j * 2.787 + 0.853, j * 2.787 + 2.327))]
  wall(k, w, high, brick, holes, i + 4)
  k.box(w / 2, 0.084, -0.036, 2.241, 0.123, 0.379, 'castConcrete:#d2c1aa')
  k.box(w / 2, 1.249, -0.025, 0.083, 2.232, 0.093, metal)
  k.box(w / 2 + 0.114, 1.04, 0.046, 0.117, 0.045, 0.064, 'metal:#b4b5b2')
}

// The sales plan shows a shallower first floor than the kitchen
// and dining room. Scale that step to the mapped outline and keep
// the room behind the locked pair of garden doors.
function dining(k: Kit, w: number) {
  const x = w / 2
  const room = { ...opening(x, 2.754, 0.108, 2.283, 'recess'), deep: 2.143 }
  wall(k, w, 2.524, mushroom, [room], 4)
  k.at(x, 0, 0, 0, () => {
    const plaster = 'render:#d1c5ac',
      frame = 'metal:#ede9dc',
      blue = 'matte:#34545e'
    panel(k, 0, 1.193, -2.13, 2.743, 2.166, plaster, 0.653, 0.899)
    k.box(0, 0.141, -1.093, 2.729, 0.067, 2.054, 'flags:#c7bfae')
    k.box(0, 2.267, -1.083, 2.733, 0.041, 2.085, plaster)
    for (const s of [-1, 1]) {
      k.box(s * 1.351, 1.193, -1.066, 0.042, 2.158, 2.113, plaster)
      k.box(s * 0.447, 2.228, -1.227, 0.531, 0.05, 0.909, 'light:#e6e2d5')
      for (const d of [-0.731, -1.663]) {
        k.box(s * 0.571, 0.527, d, 0.425, 0.065, 0.406, blue)
        k.box(s * 0.752, 0.737, d, 0.073, 0.459, 0.425, blue)
        for (const u of [-1, 1])
          for (const v of [-1, 1])
            k.rod(
              s * 0.571 + u * 0.173,
              0.171,
              d + v * 0.173,
              s * 0.571 + u * 0.108,
              0.51,
              d + v * 0.108,
              0.016,
              metal,
              6
            )
      }
    }
    k.box(0, 0.892, -1.239, 0.867, 0.063, 1.643, 'matte:#dfd6c5')
    for (const s of [-1, 1])
      for (const d of [-0.602, -1.887]) k.box(s * 0.334, 0.518, d, 0.074, 0.731, 0.079, 'matte:#c4bba8')
    k.box(-1.281, 0.739, -1.169, 0.101, 0.582, 0.929, frame)
    for (let i = 0; i < 10; i++) k.box(-1.223, 0.742, -1.58 + i * 0.091, 0.024, 0.526, 0.041, frame)
    panel(k, 0, 1.217, -0.074, 2.719, 2.132, clearPane)
    for (const u of [-1.327, -0.816, 0, 0.816, 1.327]) k.box(u, 1.208, -0.077, 0.082, 2.144, 0.096, frame)
    for (const y of [0.163, 2.208]) k.box(0, y, -0.079, 2.721, 0.093, 0.101, frame)
    k.box(0.127, 1.075, -0.013, 0.168, 0.043, 0.066, 'metal:#b5b6a9')
    for (const s of [-1, 1]) {
      k.box(s * 1.067, 0.633, -0.027, 0.465, 1.017, 0.141, mushroom.tint)
      k.box(s * 1.067, 1.165, -0.011, 0.538, 0.069, 0.199, pale)
    }
  })
  // Two rooflights on the short, steeply foreshortened return.
  const slope = 0.127
  k.box(x, 2.681, -0.962, w + 0.043, 0.097, 2.121, metal, slope)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.771, 2.764, -0.984, 0.642, 0.071, 1.113, 'metal:#c3c4bd', slope)
    k.box(x + s * 0.771, 2.804, -0.984, 0.574, 0.036, 1.043, 'glass:#7a8c97', slope)
    k.box(x + s * (x - 0.036), 2.636, -1.214, 0.072, 0.245, 1.453, metal, slope)
  }
}

function nine(k: Kit, [a, b, c, d]: Vec2[]) {
  const step = ([x, z]: Vec2, [u, v]: Vec2): Vec2 => [x + 0.796 * (u - x), z + 0.796 * (v - z)]
  const e = step(a, b),
    f = step(d, c)
  flatRoof(k, [a, e, f, d], high - 0.042, 'metal:#777570')
  edge(k, d, a, (w) => narrow(k, w, mushroom, 2, false))
  edge(k, a, e, (w) => {
    const lights = [0, 1, 2].map((j) =>
      opening(w * (j === 1 ? 0.504 : 0.594), 0.607, 1.131 + j * 2.792, 2.285 + j * 2.792)
    )
    wall(k, w, high, mushroom, lights, 9)
    pipe(k, 0.326, high)
    for (let j = 0; j < 4; j++)
      k.box(w / 2 - 1.611 + j * 1.077, high + 0.079, -1.172, 1.013, 0.102, 1.848, 'glass:#34414c')
  })
  edge(k, f, d, (w) => wall(k, w, high, mushroom, [], 12))
  edge(k, e, f, (w) => {
    const windows = [1, 2].flatMap((j) =>
      [0.283, 0.706].map((r) => opening(w * r, 0.739, j * 2.784 + 0.882, j * 2.784 + 2.285))
    )
    wall(k, w, high, mushroom, windows, 8, 2.638)
  })
  edge(k, e, b, (w) => wall(k, w, 2.524, mushroom, [], 5))
  edge(k, c, f, (w) => wall(k, w, 2.524, mushroom, [], 5))
  edge(k, b, c, (w) => dining(k, w))
}

export function foresterVilla(k: Kit, { points: p }: Feature, i: number) {
  if (i === 2) return nine(k, p)
  const corner = i >= 7
  const brick = i === 0 || i === 4 ? mushroom : i === 1 || i === 5 ? warm : buff
  const short = i === 7 ? 2 : i === 8 ? 0 : 3
  flatRoof(k, p, high - 0.039, 'metal:#7a756f')
  for (const [j, a] of p.entries())
    edge(k, a, p[(j + 1) % 4], (w) => {
      if (j === short) narrow(k, w, brick, i, corner)
      else if (j === 1 && corner) cornerEnd(k, w, brick, i === 7 ? 1 : 3, i === 8)
      else if (j === (short + 2) % 4) rear(k, w, brick, i)
      else if (j === 0 || corner) side(k, w, brick, i)
      else wall(k, w, high, brick, [], i)
    })
}
