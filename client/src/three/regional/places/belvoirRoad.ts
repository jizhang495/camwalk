import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { part, stripe } from '../madingleyRoad'
import { along, boardFence, hedge, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { at, axis, back, beech, corner, cornerKerb, fence, gate, pillarBox, pollard } from './plans/belvoirRoad'

// Paint and small things of Belvoir Road: broken lines round the parking bays, a white 20
// on the carriageway, a pillar box and the board fence beside 13 with a trellis on top.
//   https://www.geograph.org.uk/photo/4839839 (25 February 2016), from the corner of Aylestone Road
//   https://www.geograph.org.uk/photo/6026762 (13 December 2015), double yellow lines before 33 to 41
// The kerbs follow the mapped width. The real road is up to half a metre wider, so the
// bays are drawn a little narrower. Their ends are estimates. The canopy draws the limes.
const white = 'marking:#dcdad0',
  yellow = 'marking:#ccb15e',
  red = 'enamel:#b5232a',
  black = '#1e1f20',
  half = 2.95

const north = [axis[0], axis[1]],
  south = [axis[1], axis[2]]
/** Line, side (1 is the west), then from and to in metres. */
const bays: [line: Vec2[], side: 1 | -1, from: number, to: number][] = [
  [north, 1, 9, 93],
  [north, -1, 9, 88],
  [south, 1, 9, 60],
  [south, -1, 6, 94],
]
const noWaiting: typeof bays = [
  [north, 1, 94, 99.5],
  [south, 1, 61, 96],
]

/** White roundel for drivers going north, a little longer than wide. */
function roundel(k: Kit) {
  const spot = ([right, up]: Vec2): Vec2 => at(0, 87 - up, -right)
  const curve = (points: Vec2[], width: number) => stripe(k, points.map(spot), 0, width, white)
  const ring = (cx: number, w: number, h: number, width: number) =>
    curve(
      Array.from({ length: 25 }, (_, i) => {
        const a = (i / 24) * Math.PI * 2
        return [cx + Math.cos(a) * w, Math.sin(a) * h]
      }),
      width
    )
  ring(0, 0.62, 1.15, 0.12)
  ring(0.22, 0.13, 0.5, 0.09)
  curve(
    [
      [-0.37, 0.3],
      [-0.31, 0.47],
      [-0.2, 0.52],
      [-0.1, 0.42],
      [-0.09, 0.22],
      [-0.2, -0.08],
      [-0.36, -0.45],
    ],
    0.09
  )
  curve(
    [
      [-0.4, -0.5],
      [-0.06, -0.5],
    ],
    0.12
  )
}

/** Pillar box with its slot to the pavement and the grey box for the postmen's bags beside it. */
function letters(k: Kit) {
  const [x, z] = pillarBox
  k.at(x, 0, z, Math.PI / 2, () => {
    k.cyl(0, 0.1, 0, 0.225, 0.235, 0.24, black, 20)
    k.cyl(0, 0.68, 0, 0.2, 0.2, 0.95, red, 20)
    k.cyl(0, 1.2, 0, 0.215, 0.205, 0.1, red, 20)
    k.cyl(0, 1.29, 0, 0.235, 0.235, 0.09, red, 20)
    k.cyl(0, 1.36, 0, 0.1, 0.235, 0.06, red, 20)
    // Door, slot and the plate with the times.
    k.box(0, 0.68, 0.185, 0.24, 0.8, 0.03, red)
    k.box(0, 1.08, 0.2, 0.2, 0.035, 0.018, black)
    k.box(0, 0.9, 0.203, 0.13, 0.16, 0.008, '#e8e6dc')
  })
  k.at(x, 0, z + 0.48, 0, () => {
    k.box(0, 0.06, 0, 0.3, 0.16, 0.26, black)
    k.box(0, 0.68, 0, 0.4, 1.12, 0.36, 'enamel:#8f9491')
    k.box(0, 1.26, 0, 0.42, 0.05, 0.38, 'enamel:#7f8482')
    k.box(0, 0.7, 0.184, 0.34, 1, 0.012, 'enamel:#989d9a')
    k.box(0.13, 0.74, 0.194, 0.03, 0.08, 0.012, black)
  })
}

/**
 * Old lime by the pillar box, cut back to a ring of short stubs on one thick trunk. The photograph
 * shows it bare in February. The shoots are in leaf here like the other trees.
 */
function lopped(k: Kit) {
  const [x, z] = pollard,
    bark = 'foliage:#b0a18a',
    turn = 2.39996,
    sides = 14
  // Heights and radii of a trunk that swells at the foot and at the fists.
  const rings = [
    [-0.15, 0.5],
    [0.25, 0.41],
    [0.8, 0.36],
    [1.5, 0.37],
    [2.2, 0.34],
    [2.9, 0.35],
    [3.6, 0.31],
    [4.2, 0.32],
    [4.6, 0.42],
    [4.95, 0.52],
    [5.2, 0.4],
    [5.3, 0.02],
  ]
  // Ribs run up the trunk and burrs break them. Hollows are darker.
  const rib = (i: number, j: number) => {
    const a = i % sides
    return 0.09 * Math.sin(a * 2.7 + j * 0.35) + 0.07 * Math.sin(a * 1.3 + j * 2.1)
  }
  const point = (i: number, j: number): [number, number, number] => {
    const [y, r] = rings[j],
      a = (i * Math.PI * 2) / sides,
      out = r * (1 + rib(i, j))
    return [out * Math.cos(a) + 0.03 * Math.sin(y * 1.4), y, out * Math.sin(a) + 0.04 * Math.sin(y)]
  }
  const shade = (i: number, j: number) => 0.85 + 2.2 * rib(i, j)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0, () => {
      for (let j = 1; j < rings.length; j++)
        for (let i = 0; i < sides; i++) {
          const spot = (di: number, dj: number) => point(i + di, j - 1 + dj),
            flat = (di: number, dj: number): Vec2 => [(i + di) * 0.17, rings[j - 1 + dj][0]],
            dim = (di: number, dj: number) => shade(i + di, j - 1 + dj)
          const face = (...at: [Vec2, Vec2, Vec2]) =>
            k.tri(
              spot(...at[0]),
              spot(...at[1]),
              spot(...at[2]),
              bark,
              [flat(...at[0]), flat(...at[1]), flat(...at[2])],
              [dim(...at[0]), dim(...at[1]), dim(...at[2])]
            )
          face([0, 0], [0, 1], [1, 1])
          face([0, 0], [1, 1], [1, 0])
        }
      const shoots = foliage('#6f9248')
      for (let i = 0; i < 9; i++) {
        const [c, s] = [Math.cos(i * turn), Math.sin(i * turn)],
          out = 0.4 + (i % 3) * 0.16
        k.rod(0.3 * c, 4.85, 0.3 * s, out * c, 5.75 - out * 0.5, out * s, 0.085, '#6b6154', 7)
      }
      // The year's shoots close over the stubs into one round head.
      k.ball(0, 5.65, 0, 0.72, 0.5, 0.72, 'grass:#4f6636')
      for (let i = 0; i < 6; i++) {
        const [c, s] = [Math.cos(i * 1.047), Math.sin(i * 1.047)]
        leafyShrub(k, [0.62 * c, 4.95 + (i % 2) * 0.2, 0.62 * s], 1.15, 1.25, shoots, { seed: i })
      }
      leafyShrub(k, [0, 5.55, 0], 1.3, 1.1, shoots, { seed: 7 })
      // Suckers round the foot and half-way up.
      leafyShrub(k, [-0.1, -0.03, 0.22], 1.15, 0.6, shoots, { seed: 2 })
      leafyShrub(k, [0.14, 2.35, 0.1], 0.9, 0.85, shoots, { seed: 4 })
    })
  )
}

/** Slats in both directions above the boards, and the varnished gate at the south end. */
function trellis(k: Kit) {
  const [a, b] = [fence[1], gate[0]],
    long = Math.hypot(b[0] - a[0], b[1] - a[1]),
    yaw = -Math.atan2(b[1] - a[1], b[0] - a[0])
  const slat = 'matte:#9a8a6a',
    size = 0.32,
    n = Math.floor(long / 1.83)
  for (let i = 0; i < n; i++) {
    const t = ((i + 0.5) * long) / n / long,
      wide = long / n
    k.at(a[0] + (b[0] - a[0]) * t, 0, a[1] + (b[1] - a[1]) * t, yaw, () => {
      for (const y of [1.88, 1.88 + size]) k.box(0, y, 0, wide, 0.03, 0.03, slat)
      const m = Math.round(wide / 0.16)
      for (let j = 0; j < m; j++) {
        const u = (j / m - 0.5) * wide
        for (const lean of [-1, 1])
          k.rod(
            u + (lean > 0 ? 0 : 0.16),
            1.88,
            lean * 0.008,
            u + (lean > 0 ? 0.16 : 0),
            1.88 + size,
            lean * 0.008,
            0.009,
            slat,
            4
          )
      }
    })
  }
  const [p, q] = gate
  k.at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, yaw, () => {
    for (const u of [-0.48, 0.48]) k.box(u, 0.9, 0, 0.09, 1.9, 0.09, 'matte:#7d5033')
    for (let i = 0; i < 12; i++) k.box(0, 0.16 + i * 0.145, 0, 0.88, 0.135, 0.03, 'matte:#8f5c38')
    k.box(0.36, 0.95, 0.03, 0.03, 0.14, 0.03, black)
  })
}

/** Upright boards of slightly different age on the side of a fence towards a point. */
function boards(k: Kit, [a, b]: Vec2[], towards: Vec2) {
  const long = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [dx, dz] = [(b[0] - a[0]) / long, (b[1] - a[1]) / long]
  const side = (towards[0] - a[0]) * -dz + (towards[1] - a[1]) * dx > 0 ? 1 : -1
  const n = Math.round(long / 0.145)
  for (let i = 0; i < n; i++) {
    const t = ((i + 0.5) * long) / n
    k.at(a[0] + dx * t, 0, a[1] + dz * t, -Math.atan2(dz, dx), () =>
      k.box(0, 0.96, side * 0.055, long / n - 0.012, 1.6, 0.018, aged[(i * 5 + (i >> 2)) % aged.length])
    )
  }
}
const aged = ['#655b50', '#5b5248', '#6e6356', '#60574e', '#544c43'].map((c) => 'matte:' + c)

function* paint(k: Kit) {
  terrain(k, () => {
    for (const [line, side, from, to] of bays) {
      const edge = side * (half - 1.93)
      stripe(k, part(line, from, to), edge, 0.06, white, 0.75, 1.05)
      for (const s of [from, to])
        stripe(
          k,
          [at(line === north ? 0 : 1, s, edge), at(line === north ? 0 : 1, s, side * (half - 0.05))],
          0,
          0.06,
          white
        )
    }
    for (const [line, side, from, to] of noWaiting)
      for (const inset of [0.24, 0.38]) {
        const steps = Array.from({ length: Math.ceil((to - from) / 4) - 1 }, (_, i) => from + 4 * (i + 1))
        stripe(k, part(line, from, to, steps), side * (half - inset), 0.055, yellow)
      }
    roundel(k)
  })
  yield
  pave(k, corner, 0.012, 'asphalt:#aea89e')
  along(k, cornerKerb, 0.95, (size) => k.box(0, -0.02, 0, size - 0.008, 0.08, 0.13, 'stone:#b9b1a1'))
  boardFence(k, fence, 1.8, '#4f473f')
  boardFence(k, back, 1.8, '#4f473f')
  hedge(k, beech, 1.5, 0.75, '#8a4c34')
  yield
  terrain(k, () => {
    boards(k, fence.slice(1), axis[1])
    boards(k, back, at(0, 104, 5))
    trellis(k)
    letters(k)
  })
  lopped(k)
}
export default { paint } satisfies Place
