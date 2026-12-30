import type { Kit } from './kit'
import { passageArch, passageSash } from './marketPassageArches'
import { marketBlind } from './blocks/marketJoinery'
import { coat, face, panel, type Point } from './regional/homeFinish'

// Looking west from Sidney Street, Hugh Venables, 25 January 2023.
// https://www.geograph.org.uk/photo/7393572
// The corner view corroborates the timber cases and fine iron brackets.
// https://www.geograph.org.uk/photo/6702644
const ink = '#243442',
  rail = 'enamel:#395366'
const glass = 'plateGlass:#85939c'
export const opticianReturnLength = 8.8
const end = opticianReturnLength
const sides = [-1, 1]

// A pair on a shallow tray. Thin rims are folded strips rather than
// cylinders so a whole cabinet fits in one small triangle batch.
function spectacles(k: Kit, x: number, y: number, index: number) {
  const rim = ['#231e1a', '#724636', '!#cc985c', '#362e33', '#9d4c35'][index % 5]
  const height = 0.019 + (index % 3) * 0.003
  const width = 0.032 - (index % 2) * 0.002
  for (const side of sides) {
    const cx = x + side * 0.037
    const point = (i: number, inset: number): Point => {
      const a = ((i + 0.5) * Math.PI) / 4
      return [
        cx + (width - inset) * Math.cos(a),
        y + (height - inset) * Math.sin(a),
        0.211 + height * Math.sin(a) * 0.18,
      ]
    }
    let a = point(0, 0),
      b = point(0, 0.005)
    for (let i = 1; i <= 8; i++) {
      const c = point(i, 0),
        d = point(i, 0.005)
      k.tri(a, c, b, i === 2 ? '!#eac090' : rim)
      k.tri(b, c, d, rim)
      if (index % 4 === 1) k.tri([cx, y, 0.211], b, d, '#403531')
      a = c
      b = d
    }
    // Folded arms slope down to the shelf behind the front rims.
    const u = cx + side * (width - 0.003)
    const p: Point = [u, y + 0.008, 0.212]
    const q: Point = [u - side * 0.009, y - 0.014, 0.094]
    const r: Point = [u, y + 0.001, 0.212]
    const t: Point = [u - side * 0.009, y - 0.019, 0.094]
    k.tri(p, q, t, rim)
    k.tri(p, t, r, rim)
  }
  k.tri([x - 0.011, y + 0.005, 0.211], [x + 0.011, y + 0.005, 0.211], [x, y + 0.013, 0.211], rim)
}

export function frameCabinet(k: Kit, x: number, bay: number) {
  const wood = bay % 2 ? '#634230' : '#50372b'
  k.box(x, 1.444, 0.033, 1.148, 2.004, 0.044, wood)
  k.box(x, 0.638, 0.133, 1.148, 0.398, 0.203, wood)
  k.box(x, 0.842, 0.132, 1.119, 0.012, 0.203, '!#e9bf84')
  k.box(x, 0.94, 0.139, 1.122, 0.019, 0.193, '#938a78')
  for (let j = 0; j < 6; j++)
    k.box(x + (j - 2.5) * 0.169, 0.872, 0.168, 0.141, 0.039, 0.076, (j + bay) % 3 ? '#362d29' : '#8c7047')
  k.box(x, 2.51, 0.099, 1.148, 0.918, 0.181, wood)
  for (let i = 0; i < 9; i++) k.box(x, 2.105 + i * 0.097, 0.191, 1.144, 0.004, 0.006, '#533925')
  for (const side of sides) {
    const u = x + side * 0.546
    k.box(u, 1.726, 0.135, 0.065, 2.53, 0.174, '#836043')
    for (const dx of [-0.017, 0.009]) k.box(u + dx, 1.736, 0.223, 0.012, 2.425, 0.01, '#b58f5d')
  }
  for (let row = 0; row < 5; row++) {
    const y = 1.069 + row * 0.204,
      id = bay * 5 + row
    k.box(x, y, 0.147, 1.026, 0.052, 0.189, '#3e2c24')
    k.box(x, y + 0.028, 0.148, 1.018, 0.008, 0.185, '!#f5dbad')
    k.box(x, y + 0.172, 0.149, 1.015, 0.014, 0.138, '!#ffedc5')
    // Lit edges, shaded cabinet backs and individual stands keep the
    // stock legible at an oblique angle through the moving reflection.
    const a: Point = [x - 0.51, y + 0.031, 0.059],
      b: Point = [x + 0.51, y + 0.031, 0.059]
    const c: Point = [x + 0.51, y + 0.181, 0.059],
      d: Point = [x - 0.51, y + 0.181, 0.059]
    k.tri(a, b, c, '!#e7a758', undefined, [0.06, 0.107, 0.36])
    k.tri(a, c, d, '!#e7a758', undefined, [0.06, 0.36, 0.115])
    k.box(x + 0.392, y + 0.077, 0.169, 0.205, 0.089, 0.022, id % 4 ? '!#f7dba9' : '!#e6bd8f')
    k.box(x + 0.37, y + 0.071, 0.182, 0.093, 0.006, 0.004, '#806947')
    for (let j = 0; j < 4; j++) {
      const u = x - 0.403 + j * 0.193
      if ((id * 7 + j) % 9 === 1 || (bay === 2 && j === 0)) {
        const tint = ['#464575', '#a46a42', '#996c64', '#d69a53'][id % 4]
        k.box(u, y + 0.087, 0.151, 0.171, 0.108, 0.117, tint)
        k.box(u, y + 0.114, 0.212, 0.169, 0.006, 0.006, '!#ceac74')
      } else {
        const stand = (id + j * 3) % 4 === 1
        if (stand) k.box(u, y + 0.048, 0.149, 0.163, 0.03, 0.142, '!#d7aa72')
        spectacles(k, u, y + (stand ? 0.087 : 0.056), id + j)
      }
    }
  }
}

// Wrought corners spring from the fine uprights. The timber case
// dividers behind the plate have their own spacing.
function opticianReturn(k: Kit) {
  k.box(end / 2, 0.202, 0.119, end, 0.473, 0.403, ink)
  k.box(end / 2, 3.405, 0.114, end, 0.747, 0.39, ink)
  for (const [y, h, z] of [
    [0.379, 0.046, 0.331],
    [0.433, 0.032, 0.36],
    [2.995, 0.101, 0.365],
    [3.1, 0.055, 0.353],
    [3.731, 0.084, 0.357],
    [3.836, 0.095, 0.406],
  ])
    k.box(end / 2, y, z - 0.085, end, h, 0.17, ink)
  for (let i = 0; i < 6; i++) frameCabinet(k, 0.975 + i * 1.162, i)
  k.box(end / 2, 0.404, 0.366, end, 0.017, 0.014, 'metal:#bac8c9')
  for (const x of [1.41, 3.83]) {
    k.box(x, 0.253, 0.327, 0.251, 0.083, 0.017, '#171a1b')
    for (const dy of [-0.021, 0, 0.021]) k.box(x, 0.253 + dy, 0.337, 0.219, 0.008, 0.011, '#627079')
  }
  for (const x of [1.56, 3.9, 5.89, 7.68]) k.box(x, 1.711, 0.275, 0.013, 2.53, 0.012, 'metal:#a9926e')
  for (const x of [2.74, 5.04, 6.67]) {
    k.box(x, 1.709, 0.297, 0.052, 2.546, 0.063, rail)
    for (const y of [0.513, 2.728, 2.789]) k.box(x, y, 0.303, 0.069, 0.027, 0.082, rail)
    for (const side of sides) {
      const fillet: Point = [x + side * 0.022, 2.957, 0.331]
      const lip = (i: number): Point => [
        x + side * (0.213 - 0.191 * Math.cos((i * Math.PI) / 12)),
        2.733 + 0.224 * Math.sin((i * Math.PI) / 12),
        0.331,
      ]
      for (let i = 0; i < 6; i++) {
        const a = lip(i),
          b = lip(i + 1)
        k.tri(a, side > 0 ? b : fillet, side > 0 ? fillet : b, rail)
      }
    }
  }
}

const gault = coat('gault:#ffeac2:#b9ab9b:0.74')
const wall = 0.183

// Deep brick jambs return to the sash. Align the courses across the jambs
// and leave out the brickwork behind the glass.
function bay(k: Kit, x: number, y: number, w: number, h: number) {
  const base = y - h / 2,
    top = y + h / 2
  passageSash(k, x, y, 0.042, w, h)
  for (const side of sides) {
    const u = x + (side * w) / 2
    const a = side < 0 ? 0.037 : wall,
      b = side < 0 ? wall : 0.037
    face(
      k,
      [
        [u, base, b],
        [u, base, a],
        [u, top, a],
        [u, top, b],
      ],
      gault,
      [
        [u + b, base],
        [u + a, base],
        [u + a, top],
        [u + b, top],
      ],
      [0.69, 0.69, 0.47, 0.47]
    )
  }
  k.box(x, base - 0.047, 0.14, w + 0.183, 0.096, 0.254, '#3d3734')
  k.box(x, top + 0.057, 0.115, w + 0.039, 0.117, 0.176, '#393432')
}

function upper(k: Kit, w: number, start: number) {
  const centres = [6.17, 8.04, 9.91, 11.94, 14.04, 16.45]
  // Return the front skin to the shallower blind panel on the corner.
  face(
    k,
    [
      [start, 3.8, 0.12],
      [start, 3.8, wall],
      [start, 8.97, wall],
      [start, 8.97, 0.12],
    ],
    gault,
    [
      [0.12, 3.8],
      [wall, 3.8],
      [wall, 8.97],
      [0.12, 8.97],
    ]
  )
  let left = start
  for (const [i, x] of centres.entries()) {
    const width = i < 2 ? 0.919 : 0.856,
      a = x - width / 2,
      b = x + width / 2
    panel(k, left, a, 3.706, 8.97, wall, gault)
    const y = i < 2 ? 5.046 : 4.941
    panel(k, a, b, 3.706, y - 0.803, wall, gault)
    bay(k, x, y, width, 1.606)
    panel(k, a, b, y + 0.803, 6.66, wall, gault)
    bay(k, x, 7.391, width, 1.462)
    panel(k, a, b, 8.122, 8.97, wall, gault)
    left = b
  }
  panel(k, left, w, 3.706, 8.97, wall, gault)
  const x = (18.26 + w) / 2
  passageArch(k, x, 3.92, 5.67, 3.064)
  for (const side of sides) passageSash(k, x + side * 0.53, 7.484, 0.197, 0.901, 1.51)
  k.box(x, 6.668, 0.199, 2.179, 0.092, 0.2, '#63574d')
  k.box((start + w) / 2, 8.99, 0.086, w - start, 0.133, 0.334, '#e4d5bf')
  for (const u of [8.962, 12.83, 17.738]) k.cyl(u, 5.831, 0.213, 0.103, 0.103, 0.089, ink, 9, Math.PI / 2)
  k.cyl(w - 0.193, 6.35, 0.241, 0.044, 0.044, 5.256, ink, 8)
}

// Broad ink strokes on the covered glass. The print is indistinct in
// the January view, so retain the loops and angles without any branding.
function windowPrint(k: Kit, x: number) {
  function stroke(points: [number, number][], tint: string) {
    for (let i = 1; i < points.length; i++) {
      const [a, b] = points[i - 1],
        [u, v] = points[i]
      k.box(
        x + (a + u) / 2,
        (b + v) / 2,
        0.135,
        Math.hypot(u - a, v - b) + 0.031,
        0.037,
        0.006,
        tint,
        0,
        0,
        Math.atan2(v - b, u - a)
      )
    }
  }
  for (const dx of [-1.464, -0.759]) {
    const loop: [number, number][] = []
    for (let i = 0; i <= 16; i++)
      loop.push([dx + 0.302 * Math.cos((i * Math.PI) / 8), 1.29 + 0.212 * Math.sin((i * Math.PI) / 8)])
    stroke(loop, '#75665e')
  }
  stroke(
    [
      [-1.18, 1.393],
      [-1.11, 1.439],
      [-1.03, 1.414],
    ],
    '#645854'
  )
  stroke(
    [
      [0.175, 1.135],
      [0.434, 1.591],
      [0.826, 1.535],
      [1.105, 1.952],
      [1.782, 1.734],
      [1.161, 1.132],
      [1.02, 1.308],
      [0.61, 1.229],
      [0.175, 1.135],
    ],
    '#3b3b43'
  )
}

// Fascias step down past the optician. The 2023 view shows pale printed
// blinds, then a boarded opening and a return with white joinery. Leave
// unverified tenants and the changing artwork unlabelled.
function shopReturns(k: Kit, w: number) {
  const starts = [end, 14.31, 18.26, w]
  const head = [2.747, 2.858, 2.905]
  for (const [i, h] of head.entries()) {
    const a = starts[i],
      b = starts[i + 1],
      x = (a + b) / 2,
      width = b - a
    const z = [0.181, 0.132, 0.226][i]
    const finish = [ink, '#353032', '#70363b'][i]
    k.box(x, 1.86, 0.021, width, 3.829, 0.04, ink)
    k.box(x, (h + 3.73) / 2, z, width, 3.73 - h, 0.149, finish)
    for (const y of [h, 3.73, 3.817]) k.box(x, y, z, width, 0.079, 0.286, ink)
    k.box(x, 0.107, 0.095, width, 0.319, 0.177, '#333031')
    if (i === 0) {
      const door = a + 1.4
      k.box(a + 0.72, 1.383, 0.095, 1.32, h - 0.043, 0.053, 'glass:#303039')
      k.box(a + 0.72, 2.293, 0.185, 1.34, 0.062, 0.079, ink)
      k.box(door - 0.19, 1.167, 0.213, 0.037, 0.455, 0.071, 'metal:#af9c85')
      for (const u of [door, (door + b) / 2]) k.box(u, 1.485, 0.208, 0.097, 2.577, 0.079, ink)
      marketBlind(k, (door + b) / 2, 0.266, h - 0.035, b - door, 0.125, '#e8e9f1')
      windowPrint(k, (door + b) / 2)
      k.box((door + b) / 2, 1.482, 0.186, b - door, h - 0.328, 0.012, glass)
    } else if (i === 1) {
      for (let j = 0; j < 9; j++)
        k.box(
          a + 0.14 + ((j + 0.5) * (width - 0.28)) / 9,
          1.541,
          z,
          (width - 0.33) / 9,
          h - 0.32,
          0.09,
          j % 2 ? '#bf9970' : '#cda77e'
        )
      for (const y of [0.39, 0.758, 2.756]) k.box(x, y, 0.192, width - 0.18, 0.099, 0.106, '#785038')
    } else {
      k.box(x, 1.627, 0.098, width - 0.29, h - 0.432, 0.046, 'glass:#424449')
      for (const u of [-1, 0, 1]) k.box(x + u * width * 0.26, 1.586, z, 0.077, h - 0.246, 0.09, '#ede7e1')
      for (const y of [0.317, 2.833]) k.box(x, y, z, width - 0.217, 0.095, 0.103, '#ede7e1')
    }
  }
  for (const x of [0, ...starts]) {
    k.box(x, 1.841, 0.207, 0.209, 3.782, 0.343, ink)
    for (const y of [0.206, 2.966, 3.731]) k.box(x, y, 0.246, 0.277, 0.137, 0.381, rail)
    k.box(x, 3.4, 0.341, 0.221, 0.802, 0.232, rail)
    k.cyl(x, 3.829, 0.356, 0.12, 0.12, 0.211, ink, 12, Math.PI / 2)
  }
}

export function passageLane(k: Kit, w: number, start: number) {
  upper(k, w, start)
  opticianReturn(k)
  shopReturns(k, w)
}
