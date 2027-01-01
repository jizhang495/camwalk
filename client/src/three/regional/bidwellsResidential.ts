import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { chair } from './girtonReading'
import { glazed, sheet, type P3 } from './placeParts'
import { back, corner, end, front, turn, wing } from './places/plans/bidwellsResidential'
import { desk } from './regentOffices'

export const render = 'render:#e9e7df'
export const larch = 'weatheredOak:#bd966e'
const frame = 'metal:#33383a'
const gold = 'enamel:#dca13a'
const dark = 'glass:#334955'
const clear = 'plateGlass:#7699a4'
const head = 2.951,
  door = 14.31
const south: P3 = [0, 6.273, 0]
const joint: P3 = [8.219, 5.805, 2.473]
const tip: P3 = [17.45, 3.186, 4.866]
const a: P3 = [0, 10.175, -3.859]
const b: P3 = [17.792, 10.175, -0.81]
const at = (x: number, y: number, off = 0): P3 => [x, y, front(x) + off]
const mid = (a: P3, b: P3, t: number): P3 => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
]

// Millworks MW6 boards continue over the diagonal folds. Carry the V
// coordinate up each run and offset adjacent starts to vary the grain.
function boards(k: Kit, count: number, section: (t: number) => P3[], tones: string[]) {
  const length = ([x, y, z]: P3, [u, v, w]: P3) => Math.hypot(x - u, y - v, z - w)
  for (let i = 0; i < count; i++) {
    const l = section(i / count),
      r = section((i + 1) / count)
    const tint = tones[(i * 3 + (i % 5) * 2 + Math.floor(i / 2)) % tones.length]
    const u = i * 0.123
    let v = (i % 7) * 0.411
    for (let j = 1; j < l.length; j++) {
      const ll = l[j - 1],
        lr = r[j - 1],
        ul = l[j],
        ur = r[j]
      const dl = length(ll, ul),
        dr = length(lr, ur),
        finish = 'weatheredOak:' + tint
      if (dr > 0.001)
        k.tri(ll, lr, ur, finish, [
          [u, v],
          [u + 0.123, v],
          [u + 0.123, v + dr],
        ])
      if (dl > 0.001)
        k.tri(ll, ur, ul, finish, [
          [u, v],
          [u + 0.123, v + dr],
          [u, v + dl],
        ])
      v += (dl + dr) / 2
    }
  }
}

function canopy(k: Kit) {
  // One ridge, three front facets. The corner over the sign projects
  // beyond both the white gable and the angled line of the glazing.
  const c = mid(a, b, 0.465)
  const weathered = ['#8c6c52', '#856b51', '#ae815f', '#a17857', '#73583f', '#996d4b', '#b48c63']
  const warm = ['#dbaa6f', '#d39e66', '#edbd79', '#d7a267', '#c79562', '#e3b17a', '#eabe82']
  boards(k, 64, (t) => [mid(south, joint, t), mid(a, joint, t), mid(a, c, t)], weathered)
  boards(k, 73, (t) => [mid(joint, tip, t), mid(joint, b, t), mid(c, b, t)], weathered)
  const seam = '#63462d'
  for (const p of [south, a, b, tip]) k.rod(...joint, ...p, 0.014, seam, 4)
  // Stagger the horizontal end joints on alternate parts of the roof.
  k.rod(...mid(south, a, 0.184), ...mid(joint, a, 0.184), 0.009, seam, 4)
  k.rod(...mid(joint, b, 0.171), ...mid(tip, b, 0.171), 0.009, seam, 4)
  const edge = mid(south, joint, 4.707 / joint[0])
  boards(
    k,
    37,
    (t) => {
      const x = t * edge[0]
      return [at(x, head + (Math.max(0, x - 4.194) * (edge[1] - head)) / 0.513, 0.108 * t), mid(south, edge, t)]
    },
    warm
  )
  sheet(k, [at(4.194, head, 0.096), at(4.194, head, -0.148), at(4.707, edge[1], -0.148), edge], seam)
  const jamb = at(8.577, 5.41)
  const shoulder = at(door, 3.225)
  const tail = at(end, 2.47)
  boards(k, 30, (t) => [mid(at(4.707, 5.73), jamb, t), mid(edge, joint, t)], warm)
  const crease = mid(joint, tip, 0.691)
  boards(k, 48, (t) => [mid(jamb, shoulder, t), mid(joint, crease, t)], warm)
  boards(k, 22, (t) => [mid(shoulder, tail, t), mid(crease, tip, t)], warm)
  sheet(k, [tail, [end, 9.908, b[2]], b, tip], larch)
}

function band(k: Kit, l: number, r: number, y: number, top: number, tint: string, off = 0) {
  sheet(k, [at(l, y, off), at(r, y, off), at(r, top, off), at(l, top, off)], tint)
}

function mullion(k: Kit, x: number, top: number, w = 0.046) {
  k.box(x, (top + 0.413) / 2, front(x), w, top - 0.413, 0.084, frame)
}

function curtainWall(k: Kit) {
  for (const [l, r] of [
    [0, corner],
    [corner, door],
  ]) {
    band(k, l, r, -0.289, 0.412, gold)
    band(k, l, r, 0.412, head, clear)
    band(k, l, r, 0.363, 0.438, frame, 0.017)
    band(k, l, r, -0.263, 0.092, frame, 0.012)
    band(k, l, r, head - 0.075, head + 0.028, frame, 0.014)
  }
  for (const x of [0, 0.719, 2.144, 6.081, corner, 9.155, 10.175, 11.562, 12.834, door])
    mullion(k, x, head, x === corner || x === door ? 0.086 : 0.033)
  for (const x of [2.07, 3.247, 4.429, 5.685, 6.936, 9.195, 10.572, 11.955, 13.161])
    band(k, x, x + 0.018, 0.081, 0.38, '#976025', 0.009)
  // Above the meeting table the glass rises up to the timber soffit.
  const jamb = 8.577
  sheet(k, [at(jamb, head), at(door, head), at(door, 3.225), at(jamb, 5.41)], clear)
  k.rod(...at(jamb, 5.38, 0.018), ...at(door, 3.197, 0.018), 0.053, frame, 5)
  for (const x of [jamb, 10.175, 11.562, 12.834, door]) {
    const h = 5.41 - ((x - jamb) * 2.185) / (door - jamb)
    k.box(x, (h + head) / 2, front(x), x === jamb ? 0.072 : 0.041, h - head, 0.083, frame)
  }
  const north = 15.547
  sheet(k, [at(door, -0.28), at(end, -0.28), at(end, 2.47), at(door, 3.225)], gold)
  band(k, door, end, -0.28, 0.089, frame, 0.009)
  band(k, north, north + 0.017, 0.089, 2.81, '#9e6927', 0.009)
  // The central gold bay sits in the reveal of the diagonal timber return.
  const crown = (x: number) => 5.73 - (0.32 * (x - 4.707)) / (jamb - 4.707)
  for (const [l, r] of [
    [4.073, corner],
    [corner, jamb],
  ])
    sheet(k, [at(l, head, -0.041), at(r, head, -0.041), at(r, crown(r), -0.041), at(l, crown(l), -0.041)], gold)
  for (const x of [5.165, 6.982, corner]) band(k, x, x + 0.019, head, crown(x) - 0.031, '#835328', -0.026)
  band(k, 5.165, 6.982, 3.635, 5.424, dark, -0.023)
  for (const x of [5.165, 5.77, 6.377, 6.982]) k.box(x, 4.53, front(x), 0.065, 1.817, 0.077, frame)
  for (const y of [3.635, 5.424]) band(k, 5.141, 7.012, y - 0.04, y + 0.04, frame, 0.03)
  for (const x of [5.165, 6.377]) band(k, x, x + 0.605, 3.998, 4.059, frame, 0.023)
}

// Two white gables are visible from the south. The second ridge and
// rear return are estimated where the photos lose sight of the yard.
function southWall(k: Kit) {
  k.at(0, 0, 0, -Math.PI / 2, () => {
    const glass = -2.305
    panel(k, (back + glass) / 2, 2.995, 0, glass - back, 6.556, render)
    panel(k, glass / 2, 0.069, 0, -glass, 0.684, gold)
    panel(k, glass / 2, -0.083, 0.011, -glass, 0.344, frame)
    panel(k, glass / 2, 1.675, 0, -glass, 2.546, clear)
    panel(k, glass / 2, 3.321, 0, -glass, 0.743, gold)
    panel(k, glass / 2, 4.654, 0, -glass, 1.932, dark)
    panel(k, -0.247, 5.935, 0, 0.494, 0.676, larch)
    panel(k, (glass - 0.494) / 2, 5.935, 0, -glass - 0.494, 0.676, render)
    for (const u of [0, glass, -0.46]) k.box(u, 3.008, 0.022, 0.062, 5.238, 0.067, frame)
    for (const u of [-1.696, -1.106]) k.box(u, 4.651, 0.023, 0.054, 1.91, 0.067, frame)
    for (const y of [0.409, head, 3.687, 5.607]) k.box(glass / 2, y, 0.014, -glass, 0.071, 0.074, frame)
    panel(k, -5.07, 4.91, 0.014, 1.472, 1.512, frame)
    panel(k, -5.07, 4.91, 0.019, 1.344, 1.402, dark)
    k.box(-5.07, 4.141, 0.066, 1.551, 0.063, 0.135, 'metal:#b6b0a6')
    panel(k, -1.413, 2.579, 0.037, 1.247, 0.48, '#202737')
    k.sign(-1.413, 2.551, 0.059, 1.072, 0.241, 'BIDWELLS', 'transparent', '#f4f6eb', 0, {
      border: false,
      tracking: 0.14,
    })
  })
  sheet(k, [[0, 6.273, -7.459], south, a], render)
  sheet(
    k,
    [
      [0, 6.273, back],
      [0, 6.273, -7.459],
      [0, 9.947, -10.423],
    ],
    render
  )
  for (const pt of [south, [0, 6.273, -7.459] as P3]) k.rod(...a, ...pt, 0.066, 'metal:#dbd9d0', 5)
}

function northWall(k: Kit) {
  const side = front(end),
    peak: P3 = [end, 9.908, b[2]]
  sheet(k, [at(end, 2.47), [end, 2.47, turn], [end, 6.273, turn], peak], render)
  sheet(k, [peak, [end, 6.273, turn], b], render)
  k.at(end, 0, 0, Math.PI / 2, () => {
    const left = -1.694
    panel(k, (left - side) / 2, 1.295, 0, left + side, 2.352, clear)
    for (const u of [-side, left]) k.box(u, 1.291, 0.063, 0.059, 2.383, 0.069, frame)
    k.box((left - side) / 2, 0.016, 0.024, left + side, 0.351, 0.101, frame)
    panel(k, (left - turn) / 2, 1.098, 0, -turn - left, 2.752, render)
    // Tall glazed entrance and transom along the drive to the rear.
    panel(k, 1.708, 1.616, 0.016, 2.794, 3.396, frame)
    panel(k, 1.708, 1.64, 0.031, 2.647, 3.174, dark)
    for (const u of [0.944, 2.482]) k.box(u, 1.271, 0.039, 0.062, 2.431, 0.079, frame)
    for (const y of [0.116, 2.433]) k.box(1.708, y, 0.059, 2.767, 0.071, 0.08, frame)
    k.box(1.065, 1.179, 0.115, 0.034, 0.572, 0.083, 'metal:#c3c1b6')
    panel(k, 1.816, 4.848, 0.013, 1.647, 1.579, frame)
    panel(k, 1.816, 4.848, 0.022, 1.531, 1.454, dark)
  })
}

function rear(k: Kit) {
  const s: P3 = [0, 6.273, -7.459],
    n: P3 = [end, 6.273, turn]
  const c: P3 = [0, 9.947, -10.423],
    d: P3 = [wing, 9.947, -8.355]
  const far: P3 = [wing, 6.273, turn]
  sheet(k, [b, a, s, n], larch)
  sheet(k, [s, n, d, c], larch)
  sheet(k, [n, far, d], larch)
  sheet(k, [d, c, [0, 6.273, back], [wing, 6.273, back]], larch)
  sheet(k, [far, [wing, 6.273, back], d], render)
  const h = 6.554
  k.at(wing, 0, 0, Math.PI / 2, () => {
    panel(k, -(turn + back) / 2, 2.996, 0, turn - back, h, render)
    for (const z of [6.183, 9.895]) glazed(k, z, 3.966, 1.492, 1.492)
  })
  k.at(0, 0, back, Math.PI, () => {
    panel(k, -wing / 2, 2.996, 0, wing, h, render)
    for (const x of [2.37, 6.027, 9.732, 13.471, 17.131])
      for (const y of [0.856, 3.983]) glazed(k, -x, y, 1.343, 1.492)
  })
  panel(k, (wing + end) / 2, 2.996, turn, wing - end, h, render)
  k.box(wing / 2, 3.114, -8.327, wing - 0.078, 0.178, 7.922, '#5d5349')
  k.box(wing / 2, 2.994, -5.317, wing - 0.087, 6.418, 0.196, 'render:#a3988a')
}

// A generic listing on the single large display. Keep the screen behind
// the glazing and the window joints, as in the twilight photograph.
function display(k: Kit) {
  k.at(4.086, 1.643, front(4.086) - 0.151, -Math.atan2(front(corner), corner), () => {
    const navy = '#192d4a'
    k.box(0, 0, 0, 3.953, 2.401, 0.085, navy)
    panel(k, -0.451, 0.043, 0.049, 2.978, 2.202, '#69a4bb')
    panel(k, -0.451, -0.485, 0.055, 2.978, 1.146, '#86a744')
    panel(k, -0.468, 0.033, 0.063, 1.911, 0.727, 'brick:#bf8963')
    sheet(
      k,
      [
        [-1.578, 0.363, 0.066],
        [0.591, 0.363, 0.066],
        [0.312, 0.644, 0.066],
        [-1.266, 0.644, 0.066],
      ],
      '#4c5051'
    )
    for (const x of [-1.185, -0.779, -0.132, 0.271])
      for (const y of [-0.112, 0.193]) {
        panel(k, x, y, 0.073, 0.214, 0.202, '#d3ceaa')
        panel(k, x, y, 0.079, 0.173, 0.154, '#3f4b4c')
      }
    panel(k, -0.447, -0.145, 0.067, 0.238, 0.359, navy)
    sheet(
      k,
      [
        [-0.556, -0.318, 0.074],
        [-0.118, -1.058, 0.074],
        [0.489, -1.058, 0.074],
        [-0.323, -0.318, 0.074],
      ],
      '#b7bca7'
    )
    k.sign(1.489, 0.859, 0.054, 0.741, 0.156, 'BIDWELLS', 'transparent', '#e9e8dd', 0, {
      border: false,
      tracking: 0.114,
    })
    for (const [i, w] of [0.662, 0.471, 0.321, 0.571].entries())
      panel(k, 1.147 + w / 2, 0.342 - i * 0.111, 0.059, w, 0.032, '#b6e5ec')
    panel(k, 1.484, -0.662, 0.054, 0.757, 0.082, '#1391ac')
    for (const x of [-0.97, 0, 0.97]) panel(k, x, 0.039, 0.087, 0.017, 2.231, '#2a373b')
  })
}

function meeting(k: Kit) {
  k.box(9.661, 0.741, 0.754, 2.171, 0.091, 1.074, 'weatheredOak:#c6915d')
  for (const x of [8.936, 10.296]) {
    k.box(x, 0.362, 0.736, 0.081, 0.724, 0.937, '#433c35')
    for (const s of [-1, 1])
      k.at(x, 0, 0.754 + s * 0.817, s < 0 ? 0 : Math.PI, () => chair(k, '#404543', frame))
  }
  // Open timber shelves break the view through to the darker partition.
  for (const x of [7.857, 9.283, 10.709]) k.box(x, 1.208, -2.189, 0.067, 2.416, 0.314, frame)
  for (const y of [0.541, 1.123, 1.735, 2.365])
    k.box(9.283, y, -2.189, 2.921, 0.051, 0.308, 'weatheredOak:#be8b5d')
  for (let i = 0; i < 7; i++)
    k.box(9.425 + i * 0.081, 1.301, -2.162, 0.074, 0.319, 0.181, i % 3 ? '#997454' : '#c6bdb1')
  k.cyl(8.738, 1.862, -2.176, 0.062, 0.135, 0.231, '#c69553', 8)
  for (const x of [9.011, 10.303]) {
    k.rod(x, 1.993, 0.733, x, 6.102, 0.733, 0.012, frame, 4)
    k.cyl(x, 1.932, 0.733, 0.073, 0.206, 0.219, 'metal:#bb8e56', 10)
    k.cyl(x, 1.817, 0.733, 0.169, 0.17, 0.016, 'light:#ffe4a4', 9)
  }
}

function office(k: Kit) {
  const y = 0.097
  sheet(k, [[0, y, 0], at(corner, y), at(end, y), [end, y, -5.259], [0, y, -5.259]], 'weatheredOak:#ac8663')
  sheet(k, [[0, head, -4.513], [corner, head, -4.513], at(corner, head), at(0, head)], '#83786c')
  k.box(10.169, 6.137, -1, 4.752, 0.096, 4.298, '#746659')
  k.box(12.038, 4.888, -3.331, 7.933, 4.019, 0.169, 'render:#635c56')
  for (const [x, z] of [
    [0.673, -0.317],
    [8.195, 1.841],
    [14.183, 2.482],
  ])
    k.cyl(x, 1.516, z, 0.141, 0.141, 2.882, '#d4d6c5', 9)
  k.at(0, y, 0, 0, () => {
    for (const x of [1.516, 3.593, 5.677])
      for (const z of [-3.117, -1.071]) k.at(x, 0, z, 0, () => desk(k, '#ddd4bf', '#303948'))
    for (const x of [1.35, 3.875, 6.359]) {
      k.box(x, 2.71, -1.807, 0.147, 0.119, 3.064, frame)
      k.box(x, 2.64, -1.807, 0.095, 0.027, 3.027, 'light:#fff2dd')
    }
    meeting(k)
    k.box(14.373, 1.41, -1.037, 4.429, 2.818, 0.124, 'render:#a48361')
    panel(k, 13.041, 1.394, -0.966, 1.404, 0.968, '#4a4846')
    panel(k, 13.041, 1.394, -0.957, 1.271, 0.829, '#819789')
    for (const [x, z, angle] of [
      [12.116, 1.119, 0.946],
      [13.798, 0.282, -0.973],
    ]) {
      k.at(x, 0, z, angle, () => {
        k.box(0, 0.216, 0, 0.783, 0.431, 0.747, '#526751')
        k.box(0, 0.68, -0.311, 0.802, 0.577, 0.159, '#65795a', -0.16)
        for (const s of [-1, 1]) k.box(s * 0.366, 0.456, -0.028, 0.117, 0.334, 0.724, '#65795a')
      })
    }
    k.cyl(13.091, 0.235, 1.219, 0.089, 0.165, 0.469, frame, 8)
    k.cyl(13.091, 0.488, 1.219, 0.404, 0.404, 0.042, 'weatheredOak:#996848', 13)
  })
  display(k)
}

export function salesOffice(k: Kit) {
  rear(k)
  southWall(k)
  northWall(k)
  curtainWall(k)
  canopy(k)
  office(k)
}
