import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pitch, plate, wall, type Point } from '../regional/magdaleneRiver'
import { basket, lantern } from '../regional/mitreParts'
import { origin, yaw } from '../regional/places/plans/kingsHeadDitton'
import { pierced, type Hole } from '../regional/quaysideParts'
import { panel } from '../wallPanel'
import { rooms } from './kingsHeadDitton'
import { sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// D08 B237. N Chadwick, 8 April 2016, https://www.geograph.org.uk/photo/5033439.
// The parish newsletter shows the lamps, door and boards after the 2025
// refit. Keep the two entrances closed and give each room its own floor.
const render = 'render:#f5eee2',
  pale = 'enamel:#f0ede3',
  iron = 'enamel:#242426'
const darkGreen = 'enamel:#264039',
  gilt = 'metal:#d1aa61',
  gold = '#edc570',
  black = '#1b1c1c'
const tin = 'metal:#48413a'
const upper: Hole[] = [
  { x: 3.086, sill: 2.99, w: 0.982, h: 0.896 },
  { x: 7.607, sill: 2.956, w: 1.073, h: 0.93 },
  { x: 9.686, sill: 2.982, w: 1.103, h: 0.921 },
]
const lower: Hole[] = [
  { x: 3.113, sill: 1.065, w: 1.039, h: 1.123 },
  { x: 5.252, sill: 1.043, w: 0.601, h: 1.14 },
  { x: 8.054, sill: 1.042, w: 1.989, h: 0.817 },
]
const doors: Hole[] = [
  { x: 1.656, sill: 0.193, w: 0.618, h: 2.071 },
  { x: 9.675, sill: 0.025, w: 0.721, h: 1.823 },
]
function door(k: Kit, { x, sill, w, h }: Hole, fan: boolean) {
  const y = sill + h / 2,
    top = sill + h,
    d = fan ? 0.31 : 0
  k.box(x, y, -0.118, w, h, 0.074, 'enamel:#1a1c1e')
  k.box(x, sill - 0.068, 0.013, w + 0.112, 0.136, 0.31, 'stone:#b4a48d')
  for (const s of [-1, 1]) {
    k.box(x + (s * w) / 2, y, -0.018, 0.079, h + 0.031, 0.204, pale)
    for (const r of [0, 1]) {
      const high = (h - d) * 0.427,
        mid = sill + (h - d) * (0.27 + r * 0.472),
        u = x + s * w * 0.209
      k.box(u, mid, -0.067, w * 0.359, high, 0.036, fan ? gilt : iron)
      k.box(u, mid, -0.05, w * 0.312, high - 0.044, 0.014, 'enamel:#222120')
    }
  }
  k.box(x + w * 0.31, sill + 0.89, -0.025, 0.124, 0.027, 0.064, gilt)
  k.box(x, top - d / 2, -0.012, w + 0.104, d + 0.035, 0.194, pale)
  if (fan) {
    k.cyl(x, top - 0.143, 0.088, 0.094, 0.094, 0.042, iron, 12, Math.PI / 2)
    for (let i = -2; i <= 2; i++)
      k.box(x, top - 0.143 + i * 0.029, 0.114, 0.159 - 0.01 * Math.abs(i), 0.012, 0.017, pale)
    k.box(x, top + 0.041, 0.082, w + 0.174, 0.059, 0.161, iron)
  }
}

function window(k: Kit, { x, w, sill, h }: Hole, panes: number) {
  const wide = panes === 9,
    y = sill + h / 2
  panel(k, x, y, -0.102, w, h, 'plateGlass:#b2c3c6')
  for (let i = 0; i <= panes; i++) {
    const outer = i === 0 || i === panes,
      centre = wide && i % 3 === 0
    k.box(x + w * (i / panes - 0.5), y, -0.073, outer ? 0.063 : centre ? 0.057 : 0.018, h, 0.055, pale)
  }
  for (const t of wide ? [0, 0.625, 1] : [0, 0.25, 0.5, 0.75, 1])
    k.box(
      x,
      sill + h * t,
      -0.067,
      w,
      t === 0 || t === 1 ? 0.058 : wide || t === 0.5 ? 0.042 : 0.018,
      0.072,
      pale
    )
  k.box(x, sill - 0.035, 0.017, w + 0.097, 0.067, 0.17, pale)
  if (!wide) k.box(x, sill + h + 0.053, 0.039, w + 0.159, 0.061, 0.133, iron)
}

// The arched gold rim and crowned lion face the two approaches along
// Church Street. Keep the small lettering readable from the pavement.
function hanging(k: Kit) {
  k.box(10.92, 3.35, 0.526, 0.042, 0.046, 1.118, iron)
  k.rod(10.92, 3.11, 0.009, 10.92, 3.355, 1.04, 0.019, iron, 6)
  for (const s of [-1, 1]) {
    k.rod(10.92, 3.357, 0.601 + s * 0.302, 10.92, 3.021, 0.601 + s * 0.302, 0.011, gilt, 5)
    k.at(10.92, 0.0, 0.601, (s * Math.PI) / 2, () => {
      const rim = (w: number, lo: number, hi: number): Vec2[] => [
        [-w, lo + 0.067],
        [0, lo],
        [w, lo + 0.067],
        [w, hi - 0.151],
        [w * 0.741, hi - 0.133],
        [w * 0.441, hi - 0.039],
        [0, hi],
        [-w * 0.441, hi - 0.039],
        [-w * 0.741, hi - 0.133],
        [-w, hi - 0.151],
      ]
      plate(k, rim(0.368, 2.068, 3.129), [], gilt, 0.029)
      plate(k, rim(0.33, 2.103, 3.08), [], darkGreen, 0.033)
      plate(
        k,
        [
          [-0.1, 2.827],
          [0, 2.734],
          [0.1, 2.827],
          [0.092, 2.933],
          [-0.092, 2.933],
        ],
        [],
        gilt,
        0.036
      )
      plate(
        k,
        [
          [-0.101, 2.947],
          [0.101, 2.947],
          [0.106, 3.003],
          [0.06, 2.973],
          [0, 3.012],
          [-0.057, 2.973],
          [-0.11, 3.003],
        ],
        [],
        gilt,
        0.036
      )
      for (const t of [-1, 1]) {
        panel(k, t * 0.041, 2.902, 0.039, 0.037, 0.011, black)
        k.rod(t * 0.028, 2.868, 0.039, t * 0.051, 2.823, 0.039, 0.006, black, 4)
      }
      for (const [i, label] of ['THE', 'KINGS', 'HEAD'].entries())
        k.sign(
          0,
          2.642 - i * 0.185,
          0.044,
          i ? 0.563 : 0.431,
          0.187,
          label,
          'transparent',
          i ? '#e8cd95' : '#8fb2b3',
          0,
          { border: false, weight: 600, height: 0.866 }
        )
    })
  }
  k.box(10.92, 2.574, 0.601, 0.052, 0.831, 0.694, darkGreen)
}

function signs(k: Kit) {
  const ends = (a: number, b: number, c: number, d: number): Vec2[] => [
    [a, c + 0.12],
    [a + 0.084, c + 0.086],
    [a + 0.126, c],
    [b - 0.126, c],
    [b - 0.084, c + 0.086],
    [b, c + 0.12],
    [b, d - 0.12],
    [b - 0.084, d - 0.086],
    [b - 0.126, d],
    [a + 0.126, d],
    [a + 0.084, d - 0.086],
    [a, d - 0.12],
  ]
  k.box(5.207, 2.743, 0.042, 2.957, 0.496, 0.092, darkGreen)
  plate(k, ends(3.607, 6.807, 2.476, 3.01), [], gilt, 0.092)
  plate(k, ends(3.638, 6.776, 2.502, 2.984), [], darkGreen, 0.097)
  k.sign(5.207, 2.747, 0.108, 2.56, 0.399, 'KINGS HEAD', 'transparent', gold, 0, {
    border: false,
    height: 0.82,
    weight: 500,
    raised: true,
  })
  for (const x of [4.537, 5.207, 5.877]) {
    k.cyl(x, 3.061, 0.011, 0.044, 0.044, 0.033, gilt, 8, Math.PI / 2)
    k.rod(x, 3.061, 0.013, x, 3.214, 0.211, 0.013, gilt, 5)
    k.rod(x, 3.214, 0.211, x, 3.215, 0.354, 0.013, gilt, 5)
    k.rod(x, 3.215, 0.354, x, 3.052, 0.451, 0.013, gilt, 5)
    k.cyl(x, 3.049, 0.451, 0.046, 0.099, 0.102, gilt, 9)
    k.cyl(x, 2.995, 0.451, 0.081, 0.082, 0.014, 'light:#ffe1a4', 8)
  }
  k.box(2.256, 2.132, 0.016, 0.08, 0.161, 0.044, iron)
  lantern(k, 2.256, 2.138, 0.186, 0.635)
  for (const x of [2.799, 4.624]) {
    k.box(x, 2.523, 0.021, 0.031, 0.228, 0.051, iron)
    k.rod(x, 2.451, 0.032, x, 2.609, 0.347, 0.011, iron, 5)
    basket(k, x, 2.189, 0.368)
    for (let i = 0; i < 6; i++)
      k.cyl(
        x - 0.162 + i * 0.063,
        2.259 + 0.036 * (i % 3),
        0.533 - 0.018 * (i % 2),
        0.032,
        0.026,
        0.046,
        i % 2 ? '#c55969' : '#ef929d',
        5,
        Math.PI / 2
      )
  }
  hanging(k)
}

function frontage(k: Kit) {
  pierced(
    k,
    [
      [0, -0.296],
      [11.513, -0.296],
      [11.513, 3.981],
      [1.972, 3.981],
      [0, 1.796],
    ],
    [...upper, ...lower, ...doors],
    render,
    0.118
  )
  // A level head over a falling narrow pavement.
  for (const [l, r] of [
    [0, 1.315],
    [1.993, 9.278],
    [10.062, 11.525],
  ])
    plate(
      k,
      [
        [l, -0.291],
        [r, -0.291],
        [r, 0.398 - r * 0.018],
        [l, 0.398 - l * 0.018],
      ],
      [],
      iron,
      0.013
    )
  upper.forEach(({ x, sill, w, h }) => {
    sashWindow(k, x, sill + h / 2, -0.099, w, h, 4, pale)
    k.box(x, sill - 0.039, 0.009, w + 0.121, 0.078, 0.167, pale)
  })
  lower.forEach((o, i) => window(k, o, [4, 2, 9][i]))
  doors.forEach((o, i) => door(k, o, i === 0))
  k.box(8.698, 1.949, 0.07, 3.389, 0.124, 0.215, iron)
  k.box(8.698, 1.916, 0.176, 3.37, 0.023, 0.018, 'metal:#6a6f72')
  for (const x of [6.958, 11.479]) {
    k.cyl(x, 1.92, 0.105, 0.041, 0.043, 4.159, iron, 8)
    for (const y of [0.579, 2.011, 3.554]) k.cyl(x, y, 0.105, 0.055, 0.054, 0.069, iron, 8)
  }
  signs(k)
  rooms(k)
}

// Conservation appraisal §7.26 records corrugated iron, the small
// gablet above a north hip and a second lower slope over the outshut.
function roofs(k: Kit) {
  const ridgeL: Point = [3.94, 6.641, -2.39],
    ridgeR: Point = [11.353, 6.641, -2.39]
  for (const side of [1, -1]) {
    const near = side === 1
    const z = near ? 0.091 : -4.879,
      x = near ? 1.954 : 2.32,
      right = near ? 11.566 : 11.067
    const l: Point = [x, 3.908, z],
      r: Point = [right, 3.908, z]
    const tip: Point = [3.94, 6.246, -2.39 + side * 0.362]
    pitch(k, [l, r, ridgeR, ridgeL, tip], tin)
    // The same narrow pale sheet appears in both the conservation
    // appraisal and the 2016 street photograph.
    if (near) {
      const at = (x: number, t: number): Point => [x, 3.918 + 2.733 * t, z - 2.481 * t]
      pitch(k, [at(6.413, 0.087), at(6.916, 0.087), at(6.916, 0.518), at(6.413, 0.518)], 'metal:#a1a5a8')
    }
    // Each rib runs up to the hip. Taper at the little gable.
    for (let i = 0; i < 113; i++) {
      const u = x + 0.061 + i * 0.085
      if (u > right - 0.032) break
      const t = Math.min(1, Math.max(0, (u - x) / (3.94 - x)) * 0.853 + (u >= 3.94 ? 0.147 : 0))
      const dx = (ridgeR[0] - right) * t * Math.max(0, (u - 3.94) / (right - 3.94))
      const point = (offset: number, top: boolean): Point => [
        u + offset + (top ? dx : 0),
        3.928 + (top ? 2.733 * t : 0),
        z + (top ? (-2.39 - z) * t : 0),
      ]
      const a = point(-0.014, false),
        b = point(0.014, false),
        c = point(0.014, true),
        d = point(-0.014, true)
      const finish = i % 6 ? 'metal:#413f40' : 'metal:#605b53'
      if (near) {
        k.tri(a, b, c, finish)
        k.tri(a, c, d, finish)
      } else {
        k.tri(c, b, a, finish)
        k.tri(d, c, a, finish)
      }
    }
    k.rod(...l, ...r, 0.064, iron, 7)
    k.rod(...r, ...ridgeR, 0.074, iron, 7)
    k.rod(...l, ...tip, 0.054, iron, 7)
  }
  const topL: Point = [3.94, 6.246, -2.752],
    topR: Point = [3.94, 6.246, -2.028]
  pitch(k, [[1.954, 3.908, 0.091], [2.32, 3.908, -4.879], topL, topR], tin)
  k.tri(topR, topL, ridgeL, render)
  pitch(
    k,
    [
      [-0.047, 1.738, 0.119],
      [1.977, 3.98, 0.119],
      [2.368, 3.98, -4.84],
      [0.348, 1.738, -4.84],
    ],
    tin
  )
  k.rod(-0.045, 1.736, 0.112, 1.986, 3.99, 0.112, 0.066, iron, 7)
  k.rod(...ridgeL, ...ridgeR, 0.067, 'metal:#61615c', 9)
  for (const [x, z, base, cap] of [
    [5.636, -2.528, 5.23, 7.55],
    [11.392, -2.386, 4.93, 7.327],
  ]) {
    k.box(x, (base + cap) / 2, z, 0.397, cap - base, 0.539, 'stock:#a49b8b')
    k.box(x, cap - 0.093, z, 0.432, 0.14, 0.58, 'stock:#988c78')
    k.box(x, cap - 0.019, z, 0.421, 0.071, 0.56, 'stone:#817a70')
    if (x > 10) {
      // The south stack projects down the gable to the short garden wall.
      k.box(x, 3.429, z, 0.454, 6.494, 0.59, render)
      k.box(x, -0.041, z, 0.47, 0.48, 0.608, iron)
    }
  }
}

function returns(k: Kit, p: Vec2[]) {
  // The service rooms follow the mapped returns. Their less visible
  // rear roof and stack are estimated from the 1 m TL4560 survey.
  wall(k, p[0], p[1], (w) => {
    const a = w / 2
    plate(
      k,
      [
        [-a, -0.364],
        [a, -0.364],
        [a, 3.969],
        [0, 6.637],
        [-a, 3.969],
      ],
      [],
      render
    )
    panel(k, 0, -0.041, 0.012, w, 0.48, iron)
    // The return to the stack is visible from the memorial island.
    const centre = -a + 1.196
    k.box(centre, 1.047, 0.123, 2.386, 1.762, 0.264, render)
    k.box(centre, 1.956, 0.114, 2.402, 0.076, 0.309, 'stone:#d1c3ae')
    k.box(centre, -0.041, 0.129, 2.386, 0.48, 0.273, iron)
  })
  wall(k, p[1], [0.414, -4.76], (w) => {
    const a = w / 2
    plate(
      k,
      [
        [-a, -0.29],
        [a, -0.29],
        [a, 1.807],
        [a - 1.972, 3.968],
        [-a, 3.968],
      ],
      [],
      render
    )
  })
  wall(k, [0.414, -4.76], p[7], (w) => k.box(0, 0.768, -0.092, w, 2.048, 0.185, render))
  for (let i = 2; i < 7; i++) {
    const b = i === 6 ? ([0.414, -4.76] as Vec2) : p[i + 1]
    wall(k, p[i], b, (w) => {
      k.box(0, 1.286, -0.096, w + 0.026, 3.085, 0.196, render)
      k.box(0, 2.807, 0.024, w + 0.068, 0.133, 0.148, iron)
      if (w > 5) for (const x of [-w * 0.234, w * 0.246]) sashWindow(k, x, 1.642, 0.016, 0.69, 0.823, 2, pale)
    })
  }
  const rear: Vec2[] = [[0.407, -4.762], [7.405, -4.762], ...p.slice(2, 7)]
  pitch(
    k,
    rear.map(([x, z]) => [x, 2.891, z]),
    'metal:#726a5c'
  )
  pitch(
    k,
    [
      [0.42, 2.847, -4.554],
      [2.71, 5.938, -4.554],
      [2.94, 5.938, -8.405],
      [0.697, 2.847, -8.405],
    ],
    tin
  )
  pitch(
    k,
    [
      [2.71, 5.938, -4.554],
      [5.382, 2.847, -4.554],
      [5.605, 2.847, -8.405],
      [2.94, 5.938, -8.405],
    ],
    tin
  )
  k.tri([0.697, 2.847, -8.405], [2.94, 5.938, -8.405], [5.605, 2.847, -8.405], render)
  k.tri([0.42, 2.847, -4.554], [5.382, 2.847, -4.554], [2.71, 5.938, -4.554], render)
}

export default {
  id: 'w211724201',
  name: 'Kings Head, Fen Ditton',
  aliases: ["The King's Head", 'Kings Head'],
  view: [3569.51, -1929.27, 3576.007, -1931.278, 2.21],
  wall: render,
  roof: tin,
  eaves: 3.697,
  roofRise: 2.66,
  mass(k, b) {
    if (b.points.length !== 8) return false
    const c = Math.cos(yaw),
      s = Math.sin(yaw)
    const p = b.points.map(
      ([x, z]): Vec2 => [c * (x - origin[0]) - s * (z - origin[1]), s * (x - origin[0]) + c * (z - origin[1])]
    )
    // The median foundation is 28 cm above the centre of the frontage.
    k.at(origin[0], -0.284, origin[1], yaw, () => {
      returns(k, p)
      roofs(k)
      frontage(k)
    })
    return true
  },
} satisfies BuildingDetail
