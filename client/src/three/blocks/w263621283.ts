import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import { outline, pierced, type Hole } from '../regional/quaysideParts'
import { along, strip } from '../regional/wallFrame'
import { panel } from '../wallPanel'
import { boarded, iron, pipe, pots, sash, slate, stone, tile, white } from './corfieldCourt'
import type { BuildingDetail } from './types'

// Lichfield House, No. 1 All Saints’ Passage. The survey rises sharply
// at the east end of this polygon, against the former Philosophical
// Society. Carry its Gault brick return round the bend beside the gable.
// https://historicengland.org.uk/listing/the-list/list-entry/1126243
// https://commons.wikimedia.org/wiki/File:1_All_Saints%27_Passage,_Cambridge.jpg
// https://www.geograph.org.uk/photo/5315385 and /6815564.
const render = 'plaster:#f2e8dd',
  painted = 'paintedStock:#ece9df',
  base = '#867973'
const dark = 'stock:#958774',
  pale = 'portland:#d6c5a4'
const eave = 5.941,
  ridge = 8.604
const pair = [-1, 1]

/** A pair or triplet of pointed timber lights with a slim drip mould. */
function gothic(k: Kit, { x, sill, w, h }: Hole, n: number) {
  const span = (w - 0.09) / n
  panel(k, x, sill + h / 2, -0.059, w, h, white)
  for (let i = 0; i < n; i++) {
    const c = x + span * (i - (n - 1) / 2),
      b = sill + 0.057,
      t = sill + h - 0.07,
      r = span / 2 - 0.04
    plate(
      k,
      [
        [c - r, b],
        [c + r, b],
        [c + r, t - 0.397],
        [c + 0.76 * r, t - 0.18],
        [c, t],
        [c - 0.76 * r, t - 0.18],
        [c - r, t - 0.397],
      ],
      [],
      'glass:#344055',
      -0.041
    )
    k.box(c, b + h * 0.412, -0.021, span - 0.043, 0.043, 0.05, white)
  }
  for (let j = 0; j <= n; j++) k.box(x + span * (j - n / 2), sill + h / 2, -0.007, 0.047, h, 0.103, white)
  k.box(x, sill - 0.045, 0.014, w + 0.132, 0.096, 0.195, white)
  k.box(x, sill + h + 0.075, 0.035, w + 0.252, 0.101, 0.145, white)
  for (const s of pair) k.box(x + s * (w / 2 + 0.088), sill + h - 0.054, 0.053, 0.081, 0.198, 0.11, white)
}

function dormer(k: Kit, c: number) {
  k.at(c, 0, -0.357, 0, () => {
    const o = { x: 0, w: 0.803, h: 0.868, sill: 6.061 }
    k.box(0, 6.374, -0.913, 1.11, 1.412, 1.518, render)
    pierced(k, rect(-0.55, 5.838, 0.55, 7.078), [o], render)
    gothic(k, o, 2)
    k.box(0, 7.091, -0.664, 1.27, 0.087, 1.503, white)
    const a: Point = [-0.691, 7.14, 0.188],
      b: Point = [0.691, 7.14, 0.188]
    const c: Point = [0, 7.601, -0.348],
      d: Point = [0, 7.601, -2.484]
    pitch(k, [a, b, c], tile)
    pitch(k, [a, c, d, [-0.691, 7.14, -2.484]], tile)
    pitch(k, [b, c, d, [0.691, 7.14, -2.484]], tile)
  })
}

function court(k: Kit, w: number) {
  const door = { x: 1.714, w: 0.893, sill: 0.224, h: 2.488, arch: 0.447 }
  const cuts: Hole[] = [door]
  for (const x of [0.506, door.x, 3.058, 4.37]) {
    for (const y of [1.024, 3.618]) {
      if (x === door.x && y === 1.024) continue
      const o = { x, sill: y, w: x < 1 ? 0.752 : 0.81, h: y < 3 ? 1.566 : 1.63 }
      cuts.push(o)
      sash(k, o)
      for (const s of pair) k.box(x + (s * o.w) / 2, y + o.h / 2, 0.012, 0.069, o.h + 0.118, 0.085, white)
      k.box(x, y + o.h + 0.065, 0.043, o.w + 0.154, 0.089, 0.141, white)
      if (y > 3)
        for (const lift of [0.012, 0.073, 0.134]) k.box(x, y + lift, 0.122, o.w + 0.144, 0.016, 0.018, iron)
    }
  }
  pierced(k, rect(0, -0.67, w, eave), cuts, render)
  k.box(w / 2, 0.019, 0.007, w, 0.406, 0.051, base)
  k.box(w / 2, 5.854, 0.053, w, 0.101, 0.178, white)
  pipe(k, w - 0.173, eave)
  const { x } = door
  plate(k, outline(door), [], 'glass:#3e484d', -0.165)
  plate(k, outline({ ...door, h: 2.629, w: 1.186, arch: 0.593 }), [outline(door)], white, 0.024)
  boarded(k, { ...door, h: 2.038 }, 'enamel:#524b4e', '#312c2e')
  k.box(x, 2.254, -0.062, 0.924, 0.065, 0.09, white)
  const apex: Point = [x, 3.104, 0.144]
  for (const s of pair) {
    const u = x + s * 0.543
    k.box(u, 1.146, 0.041, 0.134, 2.259, 0.116, white)
    k.box(u, 2.238, 0.051, 0.192, 0.095, 0.177, white)
    k.box(u, 0.729, 0.187, 0.026, 1.124, 0.027, iron)
    k.box(u, 1.288, 0.101, 0.036, 0.035, 0.197, iron)
    strip(k, [x + s * 0.757, 2.827, 0.144], apex, 0.087, 0.236, white)
    strip(k, [x + s * 0.77, 2.883, 0.152], [x, 3.164, 0.152], 0.028, 0.249, 'metal:#7b7a76')
  }
  plate(
    k,
    [
      [x - 0.728, 2.806],
      [x + 0.728, 2.806],
      [x, 3.113],
    ],
    [],
    stone,
    0.081
  )
  k.box(x, 2.81, 0.087, 1.499, 0.089, 0.21, white)
  k.box(x, 0.117, 0.027, 1.278, 0.211, 0.27, stone)
  k.box(x, 0.036, 0.184, 1.382, 0.079, 0.128, pale)
  k.box(x + 0.704, 1.526, 0.042, 0.185, 0.287, 0.084, 'metal:#96784d')
  for (const u of [1.004, 3.706]) k.box(u, 2.15, 0.094, 0.164, 0.12, 0.17, iron)
  for (const u of [0.798, 2.506, 4.181]) dormer(k, u)
}

function tallReturn(k: Kit, w: number, bays: number[]) {
  const holes: Hole[] = []
  for (const x of bays) {
    const o = { x, w: 1.089, h: 3.08, sill: 1.938, arch: 0.545 }
    const top = { x, w: 1.066, h: 1.634, sill: 10.577 }
    holes.push(o, top)
    plate(k, outline(o), [], 'glass:#525a60', -0.132)
    sash(k, { ...o, h: 2.531 })
    sash(k, top)
    for (const s of pair) k.box(x + s * 0.18, 4.661, -0.082, 0.034, 0.482, 0.031, white, 0, 0, -s * 0.714)
    const blocked = { ...o, sill: 6.318, h: 2.846 }
    for (const arch of [o, blocked]) {
      plate(
        k,
        outline({ ...arch, w: 1.367, h: arch.h + 0.151, arch: 0.681 }),
        [outline(arch)],
        'stock:#ac9f84',
        0.017
      )
    }
    plate(k, outline(blocked), [], 'stock:#827664', 0.008)
    k.box(x, 6.276, 0.061, 1.234, 0.093, 0.179, pale)
    panel(k, x, 0.722, 0.052, 1.03, 0.827, '#2e2e2e')
    for (let i = -3; i <= 3; i++) k.box(x + i * 0.129, 0.711, 0.091, 0.029, 0.922, 0.046, iron)
  }
  pierced(k, rect(0, -0.77, w, 13.3), holes, dark)
  k.box(w / 2, 0.44, 0.009, w, 2.065, 0.065, 'stock:#796d5b')
  for (const y of [1.486, 5.836, 9.843, 12.803, 13.192])
    k.box(w / 2, y, 0.079, w, y > 12 ? 0.174 : 0.103, 0.195, y === 1.486 ? pale : 'stock:#b9aa92')
}

export default {
  id: 'w263621283',
  name: 'Lichfield House gable and court',
  view: [59.721, -390.856, 65.327, -400.232, 4.478],
  wall: render,
  roof: tile,
  eaves: eave,
  roofRise: ridge - eave,
  mass(k, { points: p }) {
    const join: Vec2 = [67.269, -398.796],
      back: Vec2 = [73.201, -406.899]
    const at = ([x, z]: Vec2, y: number): Point => [x, y, z]
    along(k, p[7], join, (w) => {
      const x = w / 2,
        o = { x: x - 0.119, sill: 0.649, w: 1.598, h: 2.089 },
        pairLight = { x, sill: 3.965, w: 1.286, h: 1.649 }
      pierced(
        k,
        [
          [0, -0.68],
          [w, -0.68],
          [w, eave],
          [x, ridge],
          [0, eave],
        ],
        [o, pairLight],
        render
      )
      sash(k, o, 4, 4)
      gothic(k, pairLight, 2)
      for (const u of [-0.84, 0.84]) k.box(o.x + u, 1.703, 0.026, 0.097, 2.212, 0.114, white)
      k.box(o.x, 2.781, 0.051, 1.845, 0.107, 0.155, white)
      for (const u of [0, w]) {
        strip(k, [u, eave, 0], [x, ridge, 0], 0.178, 0.221, white)
        strip(k, [u, eave + 0.09, 0], [x, ridge + 0.09, 0], 0.072, 0.232, tile)
      }
      k.box(w / 2, 0.027, 0.009, w, 0.42, 0.062, base)
      k.box(w / 2, 3.201, 0.033, w, 0.052, 0.104, white)
      panel(k, x, 7.72, 0.013, 0.373, 0.255, '#49443d')
      for (const y of [7.643, 7.714, 7.787]) k.box(x, y, 0.033, 0.375, 0.019, 0.044, base)
    })
    along(k, p[5], p[7], (w) => court(k, w))
    along(k, p[4], p[5], (w) => {
      const o = { x: w / 2, sill: 3.43, w: 1.759, h: 1.712 }
      const door = { x: w / 2, sill: 0.201, w: 1.617, h: 2.419 }
      pierced(k, rect(0, -0.74, w, 5.935), [o, door], painted)
      gothic(k, o, 3)
      gothic(k, door, 3)
      k.box(w / 2, 0.343, -0.008, 1.686, 0.473, 0.082, white)
      k.box(w / 2, 5.821, 0.043, w, 0.127, 0.132, white)
    })
    for (const i of [1, 2, 3]) {
      along(k, p[i], p[i + 1], (w) => {
        const openings = [0.932, 3.554].map((sill) => ({ x: w / 2, sill, w: 1.022, h: 1.413 }))
        if (i === 1) {
          plate(k, rect(0, -0.6, w, eave), [], painted)
          return
        }
        pierced(k, rect(0, -0.67, w, eave), openings, painted)
        for (const o of openings) sash(k, o)
        k.box(w / 2, eave, 0.014, w, 0.127, 0.161, white)
        if (i === 2) pipe(k, 0.132, eave)
      })
    }
    const mid: Vec2 = [71.791, -401.937]
    const A: Point = [64.6045, ridge, -400.678],
      B: Point = [71.221, ridge, -408.495]
    pitch(k, [A, B, at(p[1], eave), at(p[2], eave), at(p[5], eave), at(p[7], eave)], tile)
    pitch(k, [A, B, at(back, eave), at(join, eave)], tile)
    strip(k, A, B, 0.106, 0.203, tile)
    along(k, back, p[1], (w) =>
      plate(
        k,
        [
          [0, -0.75],
          [w, -0.75],
          [w, eave],
          [w / 2, ridge],
          [0, eave],
        ],
        [],
        render
      )
    )
    pitch(
      k,
      [p[2], p[3], p[4], p[5]].map((p) => at(p, eave)),
      slate
    )

    along(k, join, p[8], (w) => tallReturn(k, w, [w / 2]))
    along(k, p[8], p[0], (w) => {
      tallReturn(k, w, [1.631, 4.717, 8.057])
      pipe(k, w - 0.204, 13.302)
      pots(k, 1.618, -1.761, 13.007, 15.682, dark)
      pots(k, 8.522, -2.029, 12.588, 15.554, dark, 4)
    })
    along(k, p[0], back, (w) => plate(k, rect(0, -0.75, w, 13.302), [], dark))
    along(k, back, join, (w) => plate(k, rect(0, eave - 0.221, w, 13.302), [], dark))
    const apex = at(mid, 15.427)
    for (const [a, b] of [
      [join, p[8]],
      [p[8], p[0]],
      [p[0], back],
      [back, join],
    ])
      pitch(k, [at(a, 13.3), at(b, 13.3), apex], slate)
    return true
  },
} satisfies BuildingDetail
