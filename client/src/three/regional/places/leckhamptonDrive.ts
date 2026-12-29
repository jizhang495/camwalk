import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { yawOf } from '../../roadPlan'
import { closeBoards } from '../closeBoards'
import type { Place } from '../placePainters'
import { alongParts, gardenWall, pave, type P3 } from '../placeParts'
import { drive, far, fence, leaf, near, notice, wall } from './plans/leckhamptonDrive'

// Looking west on w3997893, N Chadwick, 20 May 2017.
// https://www.geograph.org.uk/photo/5525340
// The render is dark under the coping, in irregular streaks down its
// face and at the foot. Shade the wall itself so the marks stay in
// place at a grazing angle. Carry the UVs through each length of wall.
const lime = 'plaster:#d8d6d0'
const coping = 'stone:#999378'

function* garden(k: Kit, line: Vec2[]) {
  let start = 0
  yield* alongParts(k, line, 3.2, (size, i) => {
    const half = size / 2
    const a = k.ground(-half, 0)
    const b = k.ground(half, 0)
    k.box(0, 0.95, -0.012, size, 2.24, 0.22, lime)
    k.box(0, 2.116, 0, size, 0.104, 0.306, coping)
    k.box(0, 2.176, 0, size, 0.041, 0.282, i % 3 ? 'stone:#81804e' : 'stone:#9a9762')

    rigid(k, a, () => {
      const n = Math.round(size / (start < 20 ? 0.15 : 0.42))
      const column = (j: number) => {
        const u = (size * j) / n
        const v = start + u
        const y = ((b - a) * j) / n
        const damp = Math.pow(0.5 + 0.5 * Math.sin(2.6 * v + Math.sin(17 * v)), 2)
        const strip = (h: number, light: number) => ({
          p: [u - half, y + h, 0.11] as P3,
          uv: [v, h] as Vec2,
          light,
        })
        return [
          strip(-0.12, 0.45),
          strip(0.18 + 0.08 * Math.cos(9 * v), 0.91),
          strip(1.93 - 0.87 * damp, 0.96),
          strip(2.06, 0.62 - 0.46 * damp),
        ]
      }
      let left = column(0)
      for (let j = 1; j <= n; j++) {
        const right = column(j)
        for (let t = 0; t < 3; t++) {
          const p = left[t],
            q = right[t],
            r = right[t + 1],
            s = left[t + 1]
          k.tri(p.p, q.p, r.p, lime, [p.uv, q.uv, r.uv], [p.light, q.light, r.light])
          k.tri(p.p, r.p, s.p, lime, [p.uv, r.uv, s.uv], [p.light, r.light, s.light])
        }
        left = right
      }
    })
    start += size
  })
}

function gateway(k: Kit) {
  // The photograph shows one inset dark opening, a pale square post
  // and a hard apron. Estimate the unseen join behind each jamb.
  pave(
    k,
    [drive(27.1, -1.8), drive(27.6, leaf), drive(30.6, leaf), drive(31.2, -1.8)],
    -0.016,
    'aggregate:#b6ac95'
  )
  closeBoards(k, [drive(27.8, leaf), drive(30.4, leaf)], 1.9, ['#443a32', '#504637', '#433d38'])
  terrain(k, () => {
    for (const u of [27.68, 30.52]) {
      const [x, z] = drive(u, wall - 0.075)
      k.at(x, 0, z, yawOf(near[0], near[1]), () => {
        k.box(0, 1.04, 0, 0.37, 2.32, 0.51, 'render:#c0afa0')
        k.box(0, 2.216, 0, 0.42, 0.075, 0.56, 'stone:#aca491')
      })
    }
  })
}

// From the drive the grain runs up to a narrow rail, with grey heads
// and a darker damp foot. As on Clare Road, a single face per board
// leans out at the overlap. A dark backing closes the gaps.
function* boards(k: Kit) {
  const shades = ['#81796f', '#81776e', '#91877a', '#756e65', '#8d867d']
  yield* alongParts(k, [fence[1], fence[0]], 1.82, (size, bay, last) => {
    const half = size / 2
    for (const x of last ? [-half, half] : [-half]) k.box(x, 0.75, 0, 0.074, 1.64, 0.102, '#686156')
    k.box(0, 0.73, -0.021, size, 1.58, 0.064, '#484239')
    k.box(0, 1.55, 0, size, 0.047, 0.118, '#736c5c')
    k.box(0, 1.29, 0.051, size, 0.042, 0.036, '#665d51')
    const a = k.ground(-half, 0),
      rise = k.ground(half, 0) - a
    const n = Math.round(size / 0.135)
    rigid(k, a, () => {
      for (let j = 0; j < n; j++) {
        const i = bay * n + j
        const l = (size * j) / n - half,
          r = l + size / n - 0.004
        const y = (rise * j) / n,
          z = (rise * (j + 1)) / n
        const p: P3 = [l, y - 0.045, 0.019],
          q: P3 = [r, z - 0.045, 0.04]
        const t: P3 = [r, z + 1.54, 0.04],
          u: P3 = [l, y + 1.54, 0.019]
        const tint = 'weatheredOak:' + shades[Math.floor(i * 1.76) % shades.length]
        const foot = 0.46 + 0.2 * Math.sin(2.16 * i)
        k.tri(p, q, t, tint, undefined, [foot, foot, 1.14])
        k.tri(p, t, u, tint, undefined, [foot, 1.14, 1.06])
      }
    })
  })
}

function sign(k: Kit) {
  const a = drive(notice, 3.32),
    b = drive(notice, 4.5)
  const [x, z] = drive(notice, 3.91)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yawOf(a, b), () => {
      const iron = 'enamel:#333733'
      for (const side of [-0.57, 0.57]) k.box(side, 0.43, 0, 0.04, 1.03, 0.04, iron)
      k.box(0, 0.64, 0, 1.13, 0.62, 0.038, iron)
      k.box(0, 0.64, 0.02, 1.094, 0.586, 0.016, '#e1e0d7')
      // Only the heading and private access warning are legible.
      const label = { border: false, weight: 500 }
      k.sign(0, 0.877, 0.031, 0.94, 0.094, 'LECKHAMPTON', '#e1e0d7', '#34363a', 0, label)
      k.sign(0, 0.695, 0.031, 0.82, 0.076, 'STRICTLY PRIVATE', '#e1e0d7', '#34363a', 0, label)
      k.box(0, 0.812, 0.03, 0.91, 0.006, 0.005, iron)
    })
  )
}

// Flush stone and a ragged lip of exposed aggregate follow the existing
// asphalt. On the south verge the worn patch widens up to the gateway.
function verge(k: Kit, start: number, end: number, side: number) {
  const edge = (s: number) => {
    const wear = side < 0 ? Math.max(0, 1 - Math.abs(s - 27) / 14) : 0
    return 2.01 + 0.07 * Math.sin(s * 3.7) + 0.04 * Math.cos(s * 1.5) + 0.69 * wear
  }
  terrain(k, () => {
    const n = Math.ceil((end - start) / 1.15)
    for (let j = 0; j < n; j++) {
      const a = start + ((end - start) * j) / n
      const b = start + ((end - start) * (j + 1)) / n
      const strip = (inner: number, l: number, r: number, y: number, finish: string) => {
        const ring = [drive(a, side * inner), drive(a, side * l), drive(b, side * r), drive(b, side * inner)]
        k.convexGround(side > 0 ? ring : ring.reverse(), y, finish)
      }
      strip(1.8, 1.864, 1.864, -0.005, 'stone:#776956')
      strip(1.864, edge(a), edge(b), -0.013, 'aggregate:#a19171')
    }
  })
}

// Layer the shrubs behind the wall and the fence. Their heights are
// estimates from the leaf-on view, not additional surveyed tree stems.
const planting = [
  [16, -6.81, 5.8, 5.2],
  [20, -6.9, 5.5, 4.9],
  [25, -5.7, 3.7, 3.1],
  [30.9, -6.8, 5.4, 4.6],
  [34.4, -6.2, 4.8, 5.9],
  [44, -6, 4.4, 4.7],
  [49, -6.1, 4.8, 4.3],
  [64, -5.4, 3.4, 3.6],
  [16.7, 8.2, 4.6, 3.1],
  [20.4, 8.7, 6.1, 4.5],
  [24.8, 8.8, 6.4, 5.7],
  [29, 8.1, 5.2, 4.3],
  [33.1, 8.2, 5.6, 5.2],
  [37.4, 8.5, 5.9, 4.8],
  [41.2, 7.7, 4.5, 3.8],
  [10.6, 3.27, 1.5, 0.52],
]

export default {
  *paint(k) {
    yield* garden(k, near)
    gateway(k)
    yield
    // Run the more distant, simpler part into the planted boundary.
    const end = drive(46, wall)
    yield* garden(k, [far[0], end])
    gardenWall(k, [end, far[1]], 2.08, lime, coping, 0.24)
    yield
    yield* boards(k)
    sign(k)
    yield
    verge(k, 8, 27.1, -1)
    verge(k, 31.2, 65, -1)
    yield
    terrain(k, () => k.convexGround([drive(8.1, 1.864), ...fence, drive(42.6, 1.864)], -0.024, 'grass:#8eae50'))
    verge(k, 8, 65, 1)
    yield
    const shades = ['#405934', '#486729', '#587b32', '#4b6937']
    for (const [i, [s, r, w, h]] of planting.entries()) {
      const [x, z] = drive(s, r)
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.04, z], w, h, foliage(shades[i % shades.length]), {
          seed: s,
          cards: 72,
          size: 0.2 + h * 0.145,
        })
      )
      yield
    }
  },
} satisfies Place
