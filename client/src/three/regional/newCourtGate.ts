import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { cloister, gatehouse, gates } from './newCourtPlan'
import {
  aged,
  arch,
  both,
  buttress,
  course,
  cover,
  deep,
  dressed,
  fillet,
  headLine,
  hoodMould,
  ketton,
  label,
  lead,
  oak,
  orders,
  pale,
  parallel,
  parapet,
  pierced,
  pinnacle,
  quad,
  ring,
  roundel,
  strip,
  string,
  wall,
  type Point,
} from './newCourtStone'
import { vaultRib } from './newCourtWalk'
import { sweep } from './selwynStone'

// The gatehouse in the middle of the cloister. Its panelled front to the Backs
// ends in a low gable with the eagle of St John. Measured from photographs.
const { west, east, middle, south, north, front, back, side } = gatehouse
const foot = -0.6
const half = 2.7
/** Underside of the coping of the south gable. */
const rake = (x: number) => 10.16 - Math.abs(x) * 0.42
const { deep: deepThick, thick, splay: reach } = gatehouse
const hall = {
  w: west + thick,
  e: east - thick,
  s: south - deepThick,
  n: north + thick,
  crown: 7.1,
  spring: 3.35,
}

export function* gate(k: Kit) {
  k.at(middle, 0, south, 0, () => southFront(k))
  yield
  k.at(middle, 0, south, 0, () => {
    eagle(k)
    for (const s of both) flank(k, s)
  })
  yield
  sides(k)
  yield
  k.at(middle, 0, north, Math.PI, () => northFront(k))
  yield
  interior(k)
}

const main = arch(0, front, foot, 3.5, 3.24, 0, dressed)

function southFront(k: Kit) {
  pierced(
    k,
    -half,
    half,
    foot,
    [
      [-half, rake(half)],
      [0, rake(0)],
      [half, rake(half)],
    ],
    parapet,
    [parallel(main, reach)]
  )
  orders(k, main, reach, 0, deepThick, 6, [dressed, pale, ketton])

  // The label follows the arch, then sweeps up to the finial under the eagle.
  const head = headLine(parallel(main, reach + 0.09), 8)
  const cut = 1.06
  const flank = head.filter(([x]) => x < -cut),
    [a, b] = [flank[flank.length - 2], flank[flank.length - 1]],
    t = Math.hypot(b[0] - a[0], b[1] - a[1])
  const tangent: Vec2 = [(b[0] - a[0]) / t, (b[1] - a[1]) / t]
  const ogee = sweep(b, [b[0] + tangent[0] * 0.75, b[1] + tangent[1] * 0.75], [-0.16, 8.25], [-0.02, 9.68], 8)
  const hood = [...flank, ...ogee.slice(1)]
  for (const s of both) {
    const line = hood.map(([x, y]): Vec2 => [-s * x, y])
    if (s > 0) line.reverse()
    fillet(k, line, 0, 0.19, 0.2, dressed)
    // Leaves climb both sides of the ogee and thin out below it.
    let run = 0
    for (let i = 1; i < hood.length; i++) {
      const [p, q] = [hood[i - 1], hood[i]],
        l = Math.hypot(q[0] - p[0], q[1] - p[1])
      while (run < l) {
        const f = run / l,
          nx = -(q[1] - p[1]) / l,
          ny = (q[0] - p[0]) / l,
          x = p[0] + (q[0] - p[0]) * f,
          y = p[1] + (q[1] - p[1]) * f
        if (y > 4.4 && y < 9.4)
          leafKnot(k, -s * (x + nx * 0.14), y + ny * 0.14, 0.13, 0.15, Math.atan2(ny, -s * nx))
        run += 0.44
      }
      run -= l
    }
    const [x, y] = hood[0]
    k.ball(-s * x, y - 0.08, 0.14, 0.19, 0.2, 0.19, dressed)
  }
  // Foliage carved on a sunk bed fills the point of the ogee.
  const inner = headLine(parallel(main, reach), 8)
  const under = (x: number) => {
    for (let i = 1; i < inner.length; i++)
      if (x <= inner[i][0]) {
        const [p, q] = [inner[i - 1], inner[i]]
        return p[1] + ((q[1] - p[1]) * (x - p[0])) / (q[0] - p[0])
      }
    return 0
  }
  const over = (x: number) => {
    for (let i = 1; i < hood.length; i++)
      if (x <= hood[i][0]) {
        const [p, q] = [hood[i - 1], hood[i]]
        return p[1] + ((q[1] - p[1]) * (x - p[0])) / (q[0] - p[0])
      }
    return 9.6
  }
  const n = 9
  for (const s of both)
    for (let i = 0; i < n; i++) {
      const [u, v] = [(-1.05 * i) / n, (-1.05 * (i + 1)) / n]
      const p = (x: number, y: number): Point => [-s * x, y, 0.02]
      quad(k, p(u, under(u)), p(v, under(v)), p(v, over(v)), p(u, over(u)), deep)
    }
  for (let j = 0; j < 9; j++) {
    const y = 7.5 + j * 0.155
    for (let i = -4; i <= 4; i++) {
      const x = i * 0.17 + (j % 2) * 0.085
      if (Math.abs(x) > 0.97 || y < under(-Math.abs(x)) + 0.1 || y > over(-Math.abs(x)) - 0.16) continue
      leafKnot(k, x, y, 0.05, 0.095, i * 2.1 + j * 1.3)
    }
  }

  // Tall cusped panels climb to the rake, each under its own roundel.
  const pitch = half / 7
  for (const s of both)
    for (let i = 0; i < 7; i++) {
      const x = s * (i + 0.5) * pitch,
        top = rake(x) - 0.12,
        y = top - 0.26,
        spring = y - 0.52
      const base = Math.max(i > 3 ? Math.min(over(-Math.abs(x)), 6.2) : over(-Math.abs(x)), under(-Math.abs(x)))
      if (y - 0.1 > over(-Math.abs(x))) roundel(k, x, y, 0.182, 0, 0.09, dressed, aged)
      const edge = s * (i + 1) * pitch
      if (i < 6) {
        const low = over(-Math.abs(edge))
        fillet(
          k,
          [
            [edge, low],
            [edge, rake(edge) - 0.1],
          ],
          0,
          0.1,
          0.1
        )
      }
      if (spring > base - 0.1) {
        const r = pitch / 2 - 0.02
        for (const f of both) {
          fillet(
            k,
            f > 0
              ? [
                  [x, spring + 0.31],
                  [x + r * 0.55, spring + 0.2],
                  [x + r, spring],
                ]
              : [
                  [x - r, spring],
                  [x - r * 0.55, spring + 0.2],
                  [x, spring + 0.31],
                ],
            0,
            0.055,
            0.075
          )
          k.tri(
            [x + f * r * 0.96, spring + 0.02, 0.05],
            [x + f * r * 0.36, spring + 0.05, 0.055],
            [x + f * r * 0.7, spring + 0.2, 0.05],
            dressed
          )
        }
      }
    }
  for (const s of both) {
    fillet(
      k,
      s < 0
        ? [
            [-half, rake(half) - 0.02],
            [0, rake(0) - 0.02],
          ]
        : [
            [0, rake(0) - 0.02],
            [half, rake(half) - 0.02],
          ],
      0,
      0.16,
      0.16
    )
  }
  // The gable has a deep tabled coping, stepped like slabs of stone.
  for (const s of both) {
    const at = (x: number, up: number, z: number): Point => [s * x, 10.16 - x * 0.42 + up, z]
    for (let j = 0; j < 4; j++) {
      const [z, y] = [0.24 - j * 0.3, 0.13 + j * 0.055],
        next = z - 0.3
      const [p, q, r, t] = [at(0, y, z), at(half + 0.06, y, z), at(half + 0.06, y, next), at(0, y, next)]
      quad(k, at(0, y - 0.09, z), at(half + 0.06, y - 0.09, z), q, p, aged)
      const uv: Vec2[] = [
        [0, 0],
        [2.9, 0],
        [2.9, 0.3],
        [0, 0.3],
      ]
      quad(k, p, q, r, t, 'stone:#968c7d', uv)
    }
  }

  for (const s of both)
    for (const x of [2.95, 4.4]) {
      buttress(
        k,
        s * x,
        0.46,
        foot,
        [
          { top: 3.55, out: 0.66 },
          { top: 6.05, out: 0.54 },
          { top: 8.51, out: 0.42 },
        ],
        pale
      )
      strip(
        k,
        s * x - 0.34,
        s * x + 0.34,
        0,
        [
          [0.94, foot],
          [0.94, 0.62],
          [1, 0.68],
          [1, 0.8],
          [0.86, 0.88],
          [0.8, 1.04],
          [0, 1.04],
        ],
        dressed
      )
      pinnacle(k, s * x, 0.18, { foot: 8.4, neck: 10.36, top: 12.62, half: 0.21 }, { levels: 6 })
    }
}

/** A curled leaf in low relief. */
function leafKnot(k: Kit, x: number, y: number, z: number, size: number, turn: number) {
  const p = (a: number, r: number, h: number): Point => [
    x + size * r * Math.cos(turn + a),
    y + size * r * Math.sin(turn + a),
    z + size * h,
  ]
  const tip = p(0, 1, 0.5),
    mid = p(0, 0.1, 0.75)
  k.tri(p(-2, 0.75, -0.2), tip, mid, dressed)
  k.tri(tip, p(2, 0.75, -0.2), mid, dressed)
  k.tri(p(2, 0.75, -0.2), p(-2, 0.75, -0.2), mid, aged)
}

/** The narrow panelled bay between each pair of buttresses. */
function flank(k: Kit, s: number) {
  const x = s * 3.675,
    w = 0.5,
    z = -0.04
  quad(k, [x - w, foot, z], [x + w, foot, z], [x + w, 9, z], [x - w, 9, z], ketton)
  strip(
    k,
    x - w,
    x + w,
    0,
    [
      [0.3, foot],
      [0.3, 0.7],
      [0.34, 0.76],
      [0, 1.02],
    ],
    dressed,
    false
  )
  for (const [low, high] of [
    [1.02, 3.44],
    [3.62, 5.94],
    [6.1, 8.42],
  ]) {
    const y = high - 0.25
    for (const f of both) {
      roundel(k, x + f * 0.24, y, 0.215, z, 0.11, dressed, aged)
      const m = x + f * 0.24,
        r = 0.2,
        spring = y - 0.56
      for (const g of both) {
        const line: Vec2[] = [
          [m + g * r, spring],
          [m + g * r * 0.6, spring + 0.19],
          [m, spring + 0.3],
        ]
        if (g > 0) line.reverse()
        fillet(k, line, z, 0.06, 0.09)
        k.tri(
          [m + g * r, spring + 0.02, z + 0.06],
          [m + g * r * 0.35, spring + 0.05, z + 0.06],
          [m + g * r * 0.72, spring + 0.19, z + 0.06],
          dressed
        )
      }
      fillet(
        k,
        [
          [x + f * 0.47, low],
          [x + f * 0.47, high],
        ],
        z,
        0.07,
        0.14
      )
    }
    fillet(
      k,
      [
        [x, low],
        [x, high],
      ],
      z,
      0.09,
      0.14
    )
    strip(
      k,
      x - w,
      x + w,
      z,
      [
        [0, high],
        [0.14, high + 0.03],
        [0.14, high + 0.08],
        [0, high + 0.17],
      ],
      aged,
      false
    )
  }
  // Flat stone top between the buttresses.
  strip(
    k,
    x - 0.76,
    x + 0.76,
    0,
    [
      [0.06, 8.6],
      [0.14, 8.72],
      [0.14, 8.86],
      [0, 8.95],
      [-0.2, 9.15],
      [-1, 9.15],
      [-1, 8.6],
    ],
    aged
  )
}

/** Eagle on an octagonal pedestal that a leaf corbel carries out of the gable. */
function eagle(k: Kit) {
  const z = 0.12
  const plan = ring(0, z, 0.29)
  course(
    k,
    plan,
    [
      [-0.26, 9.5],
      [-0.2, 9.66],
      [-0.06, 9.84],
      [0.1, 9.98],
      [0.12, 10.1],
      [0.03, 10.2],
      [0.06, 10.52],
      [-0.03, 10.66],
      [-0.03, 11.38],
      [0.02, 11.46],
      [0.12, 11.56],
      [0.13, 11.66],
      [0.02, 11.72],
    ],
    dressed,
    { closed: true }
  )
  cover(k, ring(0, z, 0.31), 11.72, aged)
  for (let i = 0; i < 8; i++)
    k.at(0, 0, z, (i * Math.PI) / 4, () => {
      leafKnot(k, 0, 9.92, 0.32, 0.17, Math.PI / 2)
      leafKnot(k, 0.09, 9.72, 0.18, 0.13, 1.2)
      // Small blind lights in each face of the pedestal.
      quad(k, [-0.075, 10.76, 0.266], [0.075, 10.76, 0.266], [0.075, 11.2, 0.266], [-0.075, 11.2, 0.266], deep)
      k.tri([-0.075, 11.2, 0.266], [0.075, 11.2, 0.266], [0, 11.32, 0.266], deep)
    })
  const bird = '#a89b87',
    dark = '#80735f',
    pale = '#bcb09c'
  k.at(0, 0, z, 0, () => {
    // Perched on a rock with the wings half raised, looking to its left.
    k.ball(0, 11.8, 0, 0.25, 0.13, 0.22, dark)
    for (const s of both) {
      k.cyl(s * 0.085, 11.99, 0.03, 0.055, 0.035, 0.26, dark, 7)
      k.ball(s * 0.085, 12.12, 0.02, 0.085, 0.13, 0.1, bird)
      k.box(s * 0.085, 11.88, 0.1, 0.08, 0.05, 0.13, dark)
    }
    k.ball(0, 12.32, 0, 0.19, 0.3, 0.17, bird)
    k.ball(0, 12.42, 0.075, 0.145, 0.2, 0.12, pale)
    k.cyl(0.015, 12.66, 0.04, 0.075, 0.13, 0.26, bird, 9)
    k.ball(0.03, 12.83, 0.05, 0.095, 0.09, 0.11, pale)
    // The beak hooks down.
    k.tri([0.1, 12.88, 0.02], [0.1, 12.82, 0.1], [0.24, 12.82, 0.07], dark)
    k.tri([0.1, 12.8, 0.03], [0.1, 12.88, 0.06], [0.24, 12.82, 0.07], dark)
    k.tri([0.18, 12.84, 0.06], [0.24, 12.82, 0.07], [0.22, 12.75, 0.07], dark)
    k.box(0, 11.98, -0.17, 0.17, 0.42, 0.05, dark, 0.3)
    for (const s of both) {
      const feather = (a: Vec2, b: Vec2, y0: number, y1: number, z0: number, z1: number, tint: string) => {
        quad(k, [s * a[0], y0, z0], [s * a[1], y0 + 0.02, z1], [s * b[1], y1, z1], [s * b[0], y1, z0], tint)
      }
      feather([0.15, 0.27], [0.13, 0.25], 12.38, 12.72, 0.06, -0.03, bird)
      feather([0.27, 0.34], [0.25, 0.3], 12.3, 12.74, -0.03, -0.16, pale)
      for (let i = 0; i < 6; i++) {
        const x = 0.16 + i * 0.03,
          g = -0.02 - i * 0.034
        quad(
          k,
          [s * x, 11.98 + i * 0.035, g],
          [s * (x + 0.036), 12 + i * 0.035, g - 0.03],
          [s * (x + 0.036), 12.44, g - 0.03],
          [s * x, 12.44, g + 0.012],
          i % 2 ? bird : pale
        )
      }
    }
  })
}

/** Walls towards the walk and above its roof, with a pierced parapet. */
function sides(k: Kit) {
  const mid = (cloister.north + cloister.thick + cloister.south - cloister.thick) / 2
  for (const s of both) {
    const u = s < 0 ? west : east
    const [a, b]: Vec2[] =
      s < 0
        ? [
            [u, north],
            [u, south],
          ]
        : [
            [u, south],
            [u, north],
          ]
    wall(k, a, b, (w) => {
      const x = s < 0 ? mid - north : south - mid
      const o = arch(x, side, foot, 2.5, 2.2, 0, dressed)
      pierced(k, 0, w, foot, 8.36, ketton, [parallel(o, 0.24)])
      orders(k, o, 0.24, 0, 0.6, 3, [dressed, pale])
      strip(k, 0, w, 0, string(6.22, 6.4, 0.1), aged, false)
      strip(k, 0, w, 0, string(8.24, 8.42, 0.13), aged, false)
      // Quatrefoils stand open against the roof.
      const n = 14,
        p = (w - 0.7) / n
      for (let i = 0; i < n; i++) roundel(k, 0.35 + (i + 0.5) * p, 8.7, 0.27, -0.1, 0.09, parapet)
      quad(k, [0, 8.4, -0.2], [w, 8.4, -0.2], [w, 9, -0.2], [0, 9, -0.2], aged)
      strip(
        k,
        0,
        w,
        0,
        [
          [0, 8.98],
          [0.07, 9.0],
          [0.07, 9.06],
          [-0.12, 9.13],
          [-0.28, 9.06],
          [-0.28, 8.96],
        ],
        aged
      )
    })
    // The slope behind the parapet up to a low ridge.
    const eave = u - s * 0.25
    quad(
      k,
      [eave, 8.9, s < 0 ? north : south - 0.7],
      [eave, 8.9, s < 0 ? south - 0.7 : north],
      [middle, 9.72, s < 0 ? south - 0.7 : north],
      [middle, 9.72, s < 0 ? north : south - 0.7],
      lead,
      [
        [0, 0],
        [7.5, 0],
        [7.5, 4.6],
        [0, 4.6],
      ]
    )
  }
  k.rod(middle, 9.74, south - 0.8, middle, 9.74, north, 0.07, lead, 6)
}

/** The court side: an arch in a square panelled head below a low pediment. */
function northFront(k: Kit) {
  const w = (east - west) / 2 - 0.2,
    slope = (x: number) => 9.84 - Math.abs(x) * 0.42
  const o = arch(0, back, foot, 3.2, 3.05, 0, dressed)
  const frame = 2.5,
    square = 7.02
  pierced(
    k,
    -w,
    w,
    foot,
    [
      [-w, slope(w)],
      [0, slope(0)],
      [w, slope(w)],
    ],
    ketton,
    [{ ...arch(0, frame, foot, square, 0, 0.14, dressed) }]
  )
  k.at(0, 0, -0.14, 0, () => {
    pierced(k, -frame, frame, foot, square, ketton, [parallel(o, gatehouse.slope)])
    orders(k, o, gatehouse.slope, 0, 0.5, 5, [dressed, pale])
    hoodMould(k, o, 0.48, 0, 0.09, 0.09, dressed)
    // Tracery in the spandrels.
    for (const s of both) {
      roundel(k, s * 1.85, 6.4, 0.42, 0.005, 0.09, dressed, deep)
      roundel(k, s * 2.13, 5.62, 0.2, 0.005, 0.07, dressed, deep)
      roundel(k, s * 1.22, 6.72, 0.17, 0.005, 0.07, dressed, deep)
      for (let i = 0; i < 4; i++) leafKnot(k, s * 1.85, 6.4, 0.05, 0.2, (i * Math.PI) / 2)
      fillet(
        k,
        [
          [s * 2.3, foot],
          [s * 2.3, 6.9],
        ],
        0,
        0.14,
        0.12
      )
    }
  })
  label(k, 0, frame, square + 0.2, 3.9, dressed)
  for (const s of both) {
    // Slender pinnacled shafts stand on corbels beside the square head.
    pinnacle(k, s * 2.86, 0.16, { foot: 3.35, neck: 4.8, top: 6.1, half: 0.12 }, { levels: 4 })
    k.ball(s * 2.86, 3.3, 0.13, 0.15, 0.2, 0.15, dressed)
    buttress(k, s * 4.2, 0.62, foot, [
      { top: 3.5, out: 0.6 },
      { top: 7.55, out: 0.42 },
    ])
    strip(
      k,
      s * 4.2 - 0.46,
      s * 4.2 + 0.46,
      0,
      [
        [0.84, foot],
        [0.84, 0.32],
        [0.79, 0.4],
        [0.79, 0.76],
        [0.87, 0.84],
        [0.72, 1.04],
        [0, 1.04],
      ],
      dressed
    )
    pinnacle(k, s * 4.2, 0.12, { foot: 7.3, neck: 9.6, top: 11.8, half: 0.22 }, { levels: 6 })
    const at = (x: number, y: number, z: number): Point => [s * x, slope(x) + y, z]
    for (let j = 0; j < 3; j++) {
      const z = 0.2 - j * 0.22,
        y = 0.1 + j * 0.05
      quad(k, at(0, y - 0.1, z), at(w, y - 0.1, z), at(w, y, z), at(0, y, z), aged)
      quad(k, at(0, y, z), at(w, y, z), at(w, y, z - 0.22), at(0, y, z - 0.22), 'stone:#968c7d', [
        [0, 0],
        [w, 0],
        [w, 0.22],
        [0, 0.22],
      ])
    }
  }
  strip(k, -w, w, 0, string(7.72, 7.94, 0.16), aged, false)
  // The arms are carved in the pediment.
  roundel(k, 0, 8.72, 0.5, 0.01, 0.12, dressed, deep)
  course(
    k,
    [
      [-0.26, 0.02],
      [0, 0.16],
      [0.26, 0.02],
    ],
    [
      [0, 8.52],
      [0, 8.98],
    ],
    dressed,
    { caps: false }
  )
  k.tri([-0.26, 8.52, 0.02], [0, 8.28, 0.03], [0, 8.52, 0.16], dressed)
  k.tri([0, 8.28, 0.03], [0.26, 8.52, 0.02], [0, 8.52, 0.16], dressed)
  for (const s of both)
    for (let i = 0; i < 4; i++)
      leafKnot(k, s * (0.85 + i * 0.42), 8.32 - i * 0.05, 0.05, 0.2 - i * 0.02, s > 0 ? 0.3 : 2.8)
}

function interior(k: Kit) {
  // At lawn distance the moving shadows miss this wall. Keep some shade
  // inside the vault, leaving the sunlit masonry across the court alone.
  const sheltered = 'stone:#99948f'
  const { w, e, s, n, crown, spring } = hall
  const mid = (cloister.north + cloister.thick + cloister.south - cloister.thick) / 2
  wall(k, [e, s], [w, s], (span) =>
    pierced(k, 0, span, foot, crown, sheltered, [arch(e - middle, front, foot, 3.5, 3.24, 0, dressed)])
  )
  wall(k, [w, n], [e, n], (span) =>
    pierced(k, 0, span, foot, crown, sheltered, [arch(middle - w, back, foot, 3.2, 3.05, 0, dressed)])
  )
  wall(k, [w, s], [w, n], (span) =>
    pierced(k, 0, span, foot, crown, sheltered, [arch(s - mid, side, foot, 2.5, 2.2, 0, dressed)])
  )
  wall(k, [e, n], [e, s], (span) =>
    pierced(k, 0, span, foot, crown, sheltered, [arch(mid - n, side, foot, 2.5, 2.2, 0, dressed)])
  )
  const reach = 3.05
  const height = (u: number, v: number) => {
    const d = Math.min(...[w, e].flatMap((a) => [s, n].map((b) => Math.hypot(u - a, v - b))))
    return spring + (crown - spring) * Math.sqrt(Math.max(0, 1 - Math.max(0, 1 - d / reach) ** 2))
  }
  const across = 14,
    along = 12,
    ease = (i: number, n: number) => 0.5 - 0.5 * Math.cos((Math.PI * i) / n)
  const at = (i: number, j: number): Point => {
    const u = w + (e - w) * ease(i, across),
      v = n + (s - n) * ease(j, along)
    return [u, height(u, v), v]
  }
  for (let i = 0; i < across; i++)
    for (let j = 0; j < along; j++) {
      const p = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)]
      const uv = p.map(([x, y, z]): Vec2 => [x, z + y])
      if (i < across / 2 === j < along / 2) {
        k.tri(p[0], p[1], p[3], 'stone:#c9bba3', [uv[0], uv[1], uv[3]])
        k.tri(p[1], p[2], p[3], 'stone:#c9bba3', [uv[1], uv[2], uv[3]])
      } else {
        k.tri(p[0], p[1], p[2], 'stone:#c9bba3', [uv[0], uv[1], uv[2]])
        k.tri(p[0], p[2], p[3], 'stone:#c9bba3', [uv[0], uv[2], uv[3]])
      }
    }
  // Ribs fan out of each corner and meet a pendant in the middle.
  for (const [a, b, turn] of [
    [w, s, -Math.PI / 2],
    [e, s, Math.PI],
    [e, n, Math.PI / 2],
    [w, n, 0],
  ])
    for (let i = 0; i <= 6; i++) {
      const t = turn + (i * Math.PI) / 12
      vaultRib(
        k,
        [0.02, 0.1, 0.24, 0.46, 0.76, 1].map((f): Point => {
          const u = a + reach * f * Math.cos(t) * 0.98,
            v = b + reach * f * Math.sin(t) * 0.98
          return [u, height(u, v) - 0.015, v]
        }),
        0.1,
        0.09
      )
    }
  const [x, z] = [(w + e) / 2, (n + s) / 2]
  course(
    k,
    ring(x, z, 0.24, 16),
    [
      [0, 5.62],
      [0.04, 5.95],
      [0.16, 6.3],
      [0.4, 6.66],
      [0.75, 6.93],
      [1.2, crown - 0.02],
    ],
    'stone:#c9bba3',
    { closed: true, shade: [0.8, 0.9, 1, 1, 1, 1] }
  )
  for (let i = 0; i < 12; i++) {
    const t = (i * Math.PI) / 6
    vaultRib(
      k,
      [
        [0.25, 5.62],
        [0.29, 5.95],
        [0.41, 6.28],
        [0.66, 6.64],
        [1.0, 6.91],
        [1.45, crown - 0.03],
      ].map(([r, y]): Point => [x + r * Math.sin(t), y, z + r * Math.cos(t)]),
      0.08,
      0.07
    )
  }
  course(
    k,
    ring(x, z, 0.26),
    [
      [-0.24, 5.0],
      [-0.1, 5.1],
      [-0.06, 5.32],
      [0.08, 5.42],
      [0.1, 5.56],
      [0.02, 5.66],
    ],
    dressed,
    { closed: true }
  )
  // The gates fold back against the side walls behind the south arch.
  for (const f of both) {
    const { gap, depth, thick: board } = gates,
      u = f < 0 ? w + gap : e - gap
    k.at(u, 0.22, s - 0.05, f < 0 ? Math.PI / 2 : -Math.PI / 2, () => {
      const c = f < 0 ? depth / 2 : -depth / 2
      k.box(c, 2.1, 0, depth, 4.1, board, oak)
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 7; j++)
          k.box(
            c - depth / 2 + (i + 0.5) * (depth / 4),
            0.36 + j * 0.585,
            0.05,
            depth / 4 - 0.1,
            0.46,
            0.04,
            '#3f3427'
          )
      for (const y of [0.7, 3.2]) k.box(c, y, 0.08, depth * 0.9, 0.07, 0.02, '#1d1b19')
    })
  }
}
