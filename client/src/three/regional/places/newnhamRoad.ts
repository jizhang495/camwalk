import type { Vec2 } from '../../../geo'
import { rng } from '../../../art/pixel'
import { rigid, terrain, type Kit } from '../../kit'
import { edge } from '../laidStreet'
import { noWaiting } from '../laidPavement'
import { strip } from '../madingleyRoad'
import { bush, evergreen, laurel } from '../newnhamPlanting'
import { column, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { along } from '../placeParts'
import { cycleStand } from '../stEdmundsCycles'
import { dots, tiled } from '../stationRoadParts'
import {
  bay,
  cabinet,
  cobbles,
  crossing,
  fence,
  fenceHigh,
  growth,
  half,
  hoops,
  lamps,
  overWall,
  rail,
  railHigh,
  signals,
  street,
  wallFoot,
  yellow,
  zigzags,
} from './plans/newnhamRoad'

// The photographs stand in plans/newnhamRoad.ts.
const tar = 'asphalt:#c6c1b7',
  white = 'marking:#dcdad0',
  red = 'pavers:#a2604f',
  black = 'enamel:#1d2122',
  casing = '#191d1d',
  timber = '#a98a5c'
const up = 0.006

/** A band across the road from one distance to another, between two offsets. */
function band(k: Kit, [s, S]: Vec2, [l, r]: Vec2, finish: string, y: number) {
  const n = Math.max(1, Math.ceil((S - s) / 3))
  for (let i = 0; i < n; i++) {
    const [a, b] = [i, i + 1].map((j) => s + ((S - s) * j) / n)
    tiled(k, [street.at(a, l), street.at(b, l), street.at(b, r), street.at(a, r)], y, finish)
  }
}
/** One painted mark between two places, above the strips of fresh tarmac. */
const mark = (k: Kit, a: Vec2, b: Vec2, wide = 0.1) => strip(k, [a, b], -wide / 2, wide / 2, up, up, white)

function lines(k: Kit) {
  for (const [side, from, to] of yellow) {
    // The road lies to the right of a kerb line that runs with it on the east side.
    const kerb = edge(street, [[0, side * half], [300, side * half]], from, to) // prettier-ignore
    noWaiting(k, side < 0 ? kerb : kerb.reverse())
  }
  terrain(k, () => {
    for (const [from, to] of zigzags) {
      // Fresh tarmac hides the broken middle line of the open road here.
      band(k, [from - 0.4, to + 0.4], [-0.3, 0.3], tar, 0.001)
      const n = Math.round((to - from) / 2)
      for (const [middle, wide] of [
        [0, 0.17],
        [-half + 0.32, 0.12],
        [half - 0.32, 0.12],
      ])
        for (let i = 0; i < n; i++) {
          const s = from + ((to - from) * i) / n,
            S = s + (to - from) / n - 0.16,
            t = i % 2 ? 1 : -1
          mark(k, street.at(s, middle - t * wide), street.at(S, middle + t * wide))
        }
    }
    const { s, half: wide } = crossing
    band(k, [s - wide - 1.6, s + wide + 1.6], [-0.3, 0.3], tar, 0.001)
    // Stop lines on the side of the traffic, then the studs.
    band(k, [s - wide - 1.75, s - wide - 1.5], [-half + 0.1, -0.1], white, up)
    band(k, [s + wide + 1.5, s + wide + 1.75], [0.1, half - 0.1], white, up)
    dots(k, street.at(s, -half + 0.2), street.at(s, half - 0.2), 2 * wide)
  })
}

// Strokes of the letters on a grid 2 wide and 4 high, from the bottom left.
const letters: Record<string, [number, number, number, number][]> = {
  L: [[0, 0, 0, 4], [0, 0, 2, 0]], // prettier-ignore
  O: [[0, 0.5, 0, 3.5], [2, 0.5, 2, 3.5], [0, 3.5, 0.6, 4], [1.4, 4, 2, 3.5], [0.6, 4, 1.4, 4], [0, 0.5, 0.6, 0], [1.4, 0, 2, 0.5], [0.6, 0, 1.4, 0]], // prettier-ignore
  A: [[0, 0, 1, 4], [2, 0, 1, 4], [0.4, 1.4, 1.6, 1.4]], // prettier-ignore
  D: [[0, 0, 0, 4], [0, 4, 1.2, 4], [1.2, 4, 2, 3], [2, 3, 2, 1], [2, 1, 1.2, 0], [1.2, 0, 0, 0]], // prettier-ignore
  I: [[1, 0, 1, 4]],
  N: [[0, 0, 0, 4], [0, 4, 2, 0], [2, 0, 2, 4]], // prettier-ignore
  G: [[2, 3.4, 1.4, 4], [1.4, 4, 0.6, 4], [0.6, 4, 0, 3.3], [0, 3.3, 0, 0.7], [0, 0.7, 0.6, 0], [0.6, 0, 1.4, 0], [1.4, 0, 2, 0.6], [2, 0.6, 2, 1.8], [2, 1.8, 1.1, 1.8]], // prettier-ignore
  Y: [[0, 4, 1, 2], [2, 4, 1, 2], [1, 2, 1, 0]], // prettier-ignore
}
function loading(k: Kit) {
  const { from, to, wide } = bay,
    kerb = -half,
    outer = kerb + wide
  terrain(k, () => {
    // A row of red paviors, a broken white line inside it and a bar at each end.
    band(k, [from, to], [outer - 0.02, outer + 0.2], red, 0)
    for (let s = from + 0.2; s < to - 0.8; s += 1.6) mark(k, street.at(s, outer - 0.12), street.at(s + 0.9, outer - 0.12)) // prettier-ignore
    for (const s of [from, to]) mark(k, street.at(s, kerb + 0.15), street.at(s, outer - 0.1))
    // The words stand along the road. They are read from its middle, facing the bay.
    const size = { w: 0.13, h: 0.11, step: 0.36 }
    const write = (text: string, start: number) =>
      [...text].forEach((c, i) => {
        for (const [x, y, X, Y] of letters[c]) {
          const at = (u: number, v: number) =>
            street.at(start + i * size.step + u * size.w, outer + 0.78 - v * size.h)
          mark(k, at(x, y), at(X, Y), 0.05)
        }
      })
    write('LOADING', 121.6)
    write('ONLY', 124.6)
  })
}

/** One head of a traffic signal towards local +Z. The lights are the same in every view: green. */
function head(k: Kit, y: number, z: number) {
  k.box(0, y, z + 0.03, 0.44, 1.12, 0.03, '#26292a')
  k.box(0, y, z + 0.11, 0.3, 0.98, 0.16, casing)
  for (const [i, tint] of ['#4a2a29', '#514027', '#5fd6a0'].entries()) {
    const h = y + 0.31 - i * 0.31
    k.cyl(0, h, z + 0.192, 0.108, 0.108, 0.012, tint, 14, Math.PI / 2)
    k.box(0, h + 0.118, z + 0.27, 0.24, 0.016, 0.17, casing, 0.12)
    for (const s of [-1, 1]) k.box(s * 0.116, h + 0.05, z + 0.26, 0.012, 0.13, 0.15, casing, 0.12)
  }
}
function signal(k: Kit) {
  k.cyl(0, 1.66, 0, 0.055, 0.055, 3.5, black, 12)
  k.cyl(0, 0.1, 0, 0.085, 0.085, 0.3, black, 12)
  // White band and the yellow push button of the crossing.
  k.cyl(0, 1.62, 0, 0.057, 0.057, 0.08, '#e4e2d8', 12)
  k.box(0.09, 1.12, 0, 0.12, 0.28, 0.13, '#d6a021')
  k.box(0.155, 1.12, 0, 0.012, 0.23, 0.1, casing)
  for (const turn of [0, Math.PI]) k.at(0, 0, 0, turn, () => head(k, 2.78, 0.03))
}

function* pond(k: Kit) {
  tiled(k, cobbles, 0.012, 'cobble:#aeb4b8')
  hoops.forEach(({ at, yaw, bikes }, i) => stand(k, at, yaw, () => cycleStand(k, i * 3 + 1, bikes)))
  yield
  along(k, rail, 1.9, (size, _, last) => {
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) {
      k.box(x, railHigh / 2 - 0.05, 0, 0.07, railHigh + 0.1, 0.07, black)
      k.box(x, railHigh + 0.03, 0, 0.1, 0.06, 0.1, black)
    }
    for (const y of [0.46, 0.86]) k.box(0, y, 0, size, 0.05, 0.03, black)
  })
  yield
  // Close pales between two rails, with a flat top rail, in honey-coloured timber.
  along(k, fence, 2, (size, _, last) => {
    for (const x of last ? [-size / 2, size / 2] : [-size / 2])
      k.box(x, fenceHigh / 2 - 0.05, 0, 0.1, fenceHigh + 0.1, 0.1, 'matte:#8f7349')
    k.box(0, fenceHigh + 0.02, 0, size, 0.045, 0.13, timber)
    for (const y of [0.24, 0.9]) k.box(0, y, 0, size, 0.08, 0.05, timber)
    const n = Math.round(size / 0.19)
    for (let i = 0; i < n; i++)
      k.box(((i + 0.5) / n - 0.5) * size, 0.56, 0.036, 0.1, 0.9, 0.02, i % 3 ? timber : '#b8996b')
  })
  yield
  const r = rng(611)
  for (const [x, z, w, h] of growth) bush(k, r, x, z, w, h, laurel)
}

function* paint(k: Kit) {
  lines(k)
  yield
  loading(k)
  yield
  for (const { at, yaw } of signals) stand(k, at, yaw, () => signal(k))
  for (const { at, yaw } of lamps) column(k, at, yaw)
  const { at, yaw, wide, deep, high } = cabinet
  rigid(k, k.ground(...at), () =>
    k.at(at[0], 0, at[1], yaw, () => {
      k.box(0, high / 2, 0, wide, high + 0.06, deep, '#454d4b')
      k.box(0, high + 0.02, 0, wide + 0.05, 0.05, deep + 0.05, '#525a57')
      k.box(0, high / 2 + 0.02, deep / 2 + 0.006, 0.012, high - 0.2, 0.012, '#2f3634')
      k.box(0.09, high * 0.6, deep / 2 + 0.012, 0.03, 0.12, 0.02, '#2f3634')
    })
  )
  yield
  tiled(k, wallFoot, 0.04, 'pavement:#c9c2b3')
  const r = rng(5466)
  // Sunk a little, so that their branches reach the ground.
  for (const [x, z, w, h] of overWall) k.at(0, -0.2 * h, 0, 0, () => bush(k, r, x, z, w, 1.2 * h, evergreen))
  yield
  yield* pond(k)
}
export default { paint } satisfies Place
