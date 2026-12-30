import { opening, panel, sheet, stroke } from './blocks/botolphMasonry'
import { foldedPane } from './blocks/collegeGlazing'
import type { Kit } from './kit'
import { coat, face, panel as facing, soldiers, type Point } from './regional/homeFinish'
import { sash } from './regional/trumpingtonRowParts'
import { shadedReveal } from './trinityReveal'
import { cornerDoor, cornerSills, cornerTrim } from './trinityWest'
import { westLoops } from './trinityWestWindows'

// No. 38, seen looking west from Trinity Street in Smb1001's 17 September
// 2022 view. The Trinity Lane return belongs to the Angel Court model.
const brick = coat('brick:#6b4c42:#806f64:0.92'),
  red = coat('brick:#a7573d:#b48c72:0.72'),
  ivory = '#eee9e0',
  paint = '#c6c7c6',
  iron = 'enamel:#242328',
  glass = 'plateGlass:#abbcc9',
  height = 3.48,
  z = 0.096

function light(k: Kit, x: number, w: number, sill: number, head: number, clear: boolean) {
  const width = w - 0.075
  k.at(0, sill, 0, 0, () => shadedReveal(k, x, [width / 2, 0.016], [w / 2, z], head - sill, ivory, 0.62))
  // The south light above the shop reflects sky. In the others pale
  // curtains stop short of the head, behind the outside pane.
  if (!clear) {
    const drop = (head - sill) * 0.83
    panel(k, x, (head + sill + drop) / 2, 0.008, width, head - sill - drop, '#514e47')
    foldedPane(k, x - width / 2, sill + drop / 2, 0.008, width, drop, 'matte:#cac6b8')
  }
  sash(k, opening(x, width, sill, head, -0.016), {
    frame: ivory,
    glass: clear ? 'glass:#6f899f' : glass,
    sill: '',
  })
}

function windows(k: Kit, w: number, top: number) {
  const base = height - 0.02,
    rise = top - base,
    openingWidth = 0.177 * w,
    span = 0.197 * w
  for (const [i, [t, low, high]] of cornerSills.entries()) {
    const upper = i >= 3,
      x = t * w,
      left = i % 3 ? ((cornerSills[i - 1][0] + t) * w) / 2 : 0,
      right = i % 3 === 2 ? w : ((cornerSills[i + 1][0] + t) * w) / 2,
      a = x - openingWidth / 2,
      b = x + openingWidth / 2,
      y = base + low * rise,
      sill = y + 0.0365,
      foot = upper ? 6.6 : base,
      head = upper ? 9.05 : 5.88,
      crown = head + (upper ? 0.33 : 0.37)
    // Darker weathered courses just under the iron guards. Keep the
    // joint phase continuous across the piers and both ends of the sill.
    const apron = (l: number, r: number, start: number, end: number) =>
      face(
        k,
        [
          [l, foot, z],
          [r, foot, z],
          [r, sill, z],
          [l, sill, z],
        ],
        brick,
        [
          [l, foot],
          [r, foot],
          [r, sill],
          [l, sill],
        ],
        [1, 1, end, start]
      )
    apron(left, a, 1, 0.68)
    apron(a, b, 0.68, 0.68)
    apron(b, right, 0.68, 1)
    facing(k, left, a, sill, head, z, brick)
    facing(k, b, right, sill, head, z, brick)
    facing(k, left, right, crown, upper ? top : 6.6, z, brick)
    // The red gauged bricks splay out into the darker field. Cut their
    // trapezoid out of the continuous courses, preserving the UV phase.
    const wing = (l: number, r: number, u: number, v: number) => {
      const points: Point[] = [
        [l, head, z],
        [r, head, z],
        [v, crown, z],
        [u, crown, z],
      ]
      face(
        k,
        points,
        brick,
        points.map(([u, v]) => [u, v])
      )
    }
    wing(left, a, left, a - 0.15)
    wing(b, right, b + 0.15, right)
    soldiers(
      k,
      [
        [a, head, z],
        [b, head, z],
        [b + 0.15, crown, z],
        [a - 0.15, crown, z],
      ],
      red,
      crown - head,
      a,
      b + 0.15
    )
    light(k, x, openingWidth, sill, head, i === 0)

    // The upper rails have parallel bars. Only the lower tier has crosses.
    westLoops(k, x, base + high * rise, span)
    panel(k, x, y + 0.172, 0.249, span, 0.016, iron)
    if (upper) panel(k, x, y + 0.114, 0.249, span, 0.015, iron)
    else
      for (let j = 0; j < 4; j++) {
        const l = x + (j / 4 - 0.5) * span,
          r = l + span / 4
        stroke(k, l, y + 0.056, r, y + 0.172, 0.247, 0.014, iron)
        stroke(k, l, y + 0.172, r, y + 0.056, 0.247, 0.014, iron)
      }
  }
  // Close only the exposed end of the street veneer at the lane.
  face(
    k,
    [
      [0, base, 0],
      [0, base, z],
      [0, top, z],
      [0, top, 0],
    ],
    brick,
    [
      [0, base],
      [z, base],
      [z, top],
      [0, top],
    ]
  )
  k.box(w / 2, top - 0.55, 0.115, w, 0.205, 0.072, 'portland:#e2c498')
  k.box(w / 2, top - 0.052, 0.069, w, 0.128, 0.352, 'portland:#b6aea1')
}

// The leaded top lights sit above the turned display. The middle light
// steps up in dark violet squares over the door.
function fanlight(k: Kit, x: number, span: number, cells: number, centre = false) {
  const pitch = span / cells,
    a = x - span / 2
  panel(k, x, 2.662, 0.201, span, 0.561, 'glass:#41444e', 1, 0.69)
  for (let j = 0; j <= cells; j++) panel(k, a + j * pitch, 2.662, 0.209, 0.017, 0.561, iron)
  for (let row = 0; row < 4; row++) {
    const y = 2.382 + row * 0.187
    panel(k, x, y, 0.21, span, 0.018, iron)
    if (centre && row < 3)
      for (const s of [-1, 1]) {
        const u = x + s * (2.5 - row) * pitch
        panel(k, u, y + 0.0935, 0.205, pitch, 0.187, '#222037')
      }
  }
}

// Suspended running tops and leggings. Two shaped halves meet at
// a raised centre fold, with straps over a hanger under the brass rail.
function kitOnRail(k: Kit, x: number, top: string, tights: string, shorts = false) {
  k.box(x, 2.115, 0.109, 0.014, 0.133, 0.015, 'metal:#b6a471')
  k.box(x, 2.045, 0.11, 0.408, 0.023, 0.022, '#b6855b')
  for (const s of [-1, 1]) {
    panel(k, x + s * 0.129, 1.978, 0.134, 0.051, 0.164, top)
    const edge = x + 0.177 * s,
      hem = x + 0.15 * s,
      waist: Point = [x, 1.65, 0.166],
      side: Point = [hem, 1.65, 0.119],
      chest: Point = [x, 1.911, 0.162],
      shoulder: Point = [edge, 1.911, 0.123]
    if (s < 0) sheet(k, side, waist, chest, shoulder, top, 0.73, 1)
    else sheet(k, waist, side, shoulder, chest, top, 0.73, 1)
    const cuff = x + (shorts ? 0.092 : 0.111) * s,
      thigh = x + 0.082 * s,
      half = shorts ? 0.077 : 0.047,
      low = shorts ? 1.335 : 0.889
    sheet(
      k,
      [cuff - half, low, 0.136],
      [cuff + half, low, 0.136],
      [thigh + 0.082, 1.61, 0.151],
      [thigh - 0.082, 1.61, 0.151],
      tights,
      0.73,
      1
    )
    panel(k, cuff, low + 0.042, 0.141, 2 * half - 0.004, 0.016, top)
  }
  k.box(x, 1.61, 0.141, 0.327, 0.095, 0.036, tights)
}

const fabrics = ['#34525c', '#b96573', '#272b3e', '#e7c8ab', '#48415b', '#6e9188']
const oak = '#ac8161'

// The three separate panes of the leaded transom sit above a tiled,
// splayed lobby. Fit the single glazed leaf at the back of the recess.
function sportEntrance(k: Kit, x: number) {
  const d = -0.53
  shadedReveal(k, x, [0.478, d], [0.571, 0.275], 2.329, ivory, 0.44)
  k.box(x, 0.042, -0.125, 1.145, 0.116, 0.826, 'portland:#baa88e')
  for (const u of [-0.271, 0, 0.271]) k.box(x + u, 0.101, -0.127, 0.007, 0.003, 0.812, '#8a7660')
  for (const v of [-0.265, 0, 0.265]) k.box(x, 0.101, -0.127 + v, 1.012, 0.003, 0.008, '#8a7660')
  panel(k, x, 1.126, d, 0.913, 2.018, glass)
  panel(k, x, 2.231, d, 0.913, 0.195, '#d0c5b5')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.456, 1.214, d, 0.062, 2.235, 0.085, ivory)
    k.box(x + s * 0.499, 1.218, d - 0.031, 0.067, 2.241, 0.089, paint)
    k.cyl(x + 0.337, 1.173, d + s * 0.072, 0.014, 0.014, 0.428, iron, 8)
  }
  for (const y of [0.15, 2.122, 2.324]) k.box(x, y, d, 0.938, 0.073, 0.089, paint)
  for (const y of [1, 1.346]) k.box(x + 0.337, y, d, 0.02, 0.021, 0.156, iron)
  k.box(x, 2.342, -0.169, 1.194, 0.055, 0.871, paint)
}

// A shop dummy on the deeper window stage. Matt resin at the neck and
// bare arms, ankle-length tights and pale soles under the training shoes.
function activewear(k: Kit, top: string, leggings: string, step: number) {
  const resin = '#dccec0'
  k.ball(0, 1.593, 0, 0.088, 0.121, 0.095, resin)
  k.cyl(0, 1.458, 0, 0.05, 0.052, 0.134, resin, 7)
  k.ball(0, 1.336, 0, 0.181, 0.139, 0.114, top)
  k.cyl(0, 1.178, 0, 0.119, 0.102, 0.206, top, 9)
  k.ball(0, 0.981, 0, 0.157, 0.159, 0.104, leggings)
  for (const s of [-1, 1]) {
    const stride = s * step
    const elbow = 0.244 * s,
      wrist = (0.241 + stride * 0.112) * s
    k.rod(s * 0.143, 1.391, 0, elbow, 1.11, -stride * 0.064, 0.047, resin, 7)
    k.rod(elbow, 1.11, -stride * 0.064, wrist, 0.856, 0.091, 0.036, resin, 7)
    k.ball(wrist, 0.833, 0.092, 0.032, 0.065, 0.033, resin)
    k.rod(s * 0.081, 0.951, 0, s * 0.108, 0.501, 0.038 + stride * 0.093, 0.069, leggings, 8)
    k.rod(s * 0.108, 0.522, 0.038 + stride * 0.093, s * 0.154, 0.094, stride * 0.109, 0.049, leggings, 7)
    k.ball(s * 0.154, 0.068, stride * 0.109 + 0.047, 0.065, 0.051, 0.122, iron)
    k.box(s * 0.154, 0.02, stride * 0.109 + 0.047, 0.124, 0.033, 0.225, ivory)
  }
}

function folds(k: Kit, x: number, y: number, z: number, i: number) {
  for (let j = 0; j < 3 + (i % 2); j++)
    k.box(
      x,
      y + 0.033 + j * 0.066,
      z,
      0.388 - j * 0.012,
      0.065,
      0.298,
      fabrics[(i + Math.floor(j / 2)) % 6],
      0,
      (j - 1) * 0.037
    )
}

function sportRoom(k: Kit) {
  k.box(3.068, 0.047, -2.926, 5.756, 0.104, 5.942, 'weatheredOak:#bd966f')
  k.box(3.068, 2.912, -2.939, 5.756, 0.096, 5.924, ivory)
  k.box(3.068, 1.464, -5.883, 5.756, 2.898, 0.092, '#ab7565')
  for (const [i, x] of [0.203, 5.916].entries()) {
    k.box(x, 1.47, -2.91, 0.081, 2.918, 5.935, ivory)
    k.at(x, 0, -3.328, i ? -Math.PI / 2 : Math.PI / 2, () => {
      for (const u of [-2.062, 0, 2.062]) k.box(u, 1.363, 0.121, 0.04, 2.495, 0.153, iron)
      for (const y of [0.421, 2.394]) k.box(0, y, 0.212, 4.129, 0.055, 0.409, oak)
      k.box(0, 2.176, 0.297, 4.129, 0.033, 0.035, iron)
      for (const u of [-2.042, 0, 2.042]) k.box(u, 2.179, 0.175, 0.033, 0.031, 0.271, iron)
      k.at(0, 0, 0.188, 0, () => {
        for (let j = 0; j < 8; j++) {
          const n = (j + 3 * i) % 6
          kitOnRail(k, (j - 3.5) * 0.505, fabrics[n], fabrics[n % 2 ? 2 : 4], j % 4 === 2)
          folds(k, (j - 3.5) * 0.505, 0.449, 0.04, n)
        }
      })
    })
  }

  // A low island and yoga mats occupy the south half, leaving a clear
  // diagonal view across the stands to the till and the rear rail.
  k.box(1.819, 0.475, -2.889, 1.244, 0.754, 0.811, ivory)
  k.box(1.819, 0.863, -2.889, 1.338, 0.07, 0.896, oak)
  for (const [i, x] of [1.384, 1.829, 2.274].entries()) folds(k, x, 0.898, -2.679, i + 1)
  for (const [i, x] of [1.517, 1.722, 1.927, 2.132].entries()) {
    k.cyl(x, 1.247, -3.101, 0.088, 0.088, 0.698, fabrics[i + 1], 9)
    k.cyl(x, 1.267, -3.101, 0.09, 0.09, 0.109, ivory, 9)
    k.cyl(x, 1.598, -3.101, 0.033, 0.033, 0.005, iron, 8)
  }
  k.box(3.704, 0.605, -4.63, 1.946, 1.013, 0.706, '#efd0b2')
  k.box(3.704, 1.116, -4.63, 2.017, 0.07, 0.754, oak)
  for (let j = 0; j < 22; j++) k.box(2.781 + j * 0.088, 0.612, -4.271, 0.043, 0.935, 0.031, oak)
  k.box(4.117, 1.24, -4.576, 0.097, 0.199, 0.131, iron)
  k.box(4.117, 1.405, -4.574, 0.405, 0.257, 0.045, iron, -0.184)
  folds(k, 3.179, 1.151, -4.541, 3)
  k.sign(3.691, 2.065, -5.818, 1.984, 0.321, 'Sweaty Betty', 'transparent', '#fff5e4', 0, {
    font: 'Arial,sans-serif',
    weight: 400,
  })
  k.at(1.525, 0, -5.62, 0, () => {
    k.box(0, 2.178, 0.108, 1.39, 0.037, 0.04, iron)
    for (const u of [-0.684, 0.684]) k.box(u, 1.141, 0.108, 0.034, 2.085, 0.042, iron)
    for (const [i, x] of [-0.447, 0, 0.447].entries()) kitOnRail(k, x, fabrics[i + 1], fabrics[4 - i])
  })
  for (const x of [1.192, 3.214, 5.132]) {
    k.box(x, 2.848, -2.949, 0.054, 0.042, 5.496, iron)
    for (const d of [-0.494, -1.763, -3.145, -4.874]) {
      k.cyl(x, 2.754, d, 0.061, 0.066, 0.152, iron, 8)
      k.cyl(x, 2.676, d, 0.059, 0.059, 0.014, '!#fff4d5', 8)
    }
  }
}

function cases(k: Kit, w: number) {
  sportRoom(k)
  for (const [l, r] of [
    [0.03, 0.465],
    [0.674, 0.968],
  ]) {
    const centre = ((l + r) * w) / 2,
      span = (r - l) * w
    k.box(centre, 0.302, -0.354, span, 0.418, 0.811, '#e5d5c7')
    k.box(centre, 0.517, -0.354, span, 0.054, 0.813, oak)
    k.box(centre, 2.332, 0.06, span, 0.057, 0.318, paint)
    k.box(centre, 2.291, -0.056, span * 0.84, 0.024, 0.043, '!#fff2cc')
  }
  // The September campaign occupies only part of the south window.
  // Pick up the pink and navy in a fabric drop and a dressed mannequin.
  panel(k, 1.688, 1.481, -0.724, 1.011, 1.872, '!#d5969d', 0.385, 1.014)
  k.box(1.688, 2.42, -0.724, 1.06, 0.024, 0.032, iron)
  for (const u of [1.209, 2.167]) k.box(u, 2.643, -0.724, 0.009, 0.442, 0.009, iron)
  k.at(1.525, 0.544, -0.303, -0.39, () => activewear(k, '#354866', '#232539', 0.89))
  k.at(4.622, 0.544, -0.342, 0.116, () => activewear(k, '#648a81', '#36313d', -0.54))
  k.at(5.382, 0.544, -0.16, -0.24, () => activewear(k, '#24232c', '#232633', 0.61))
  folds(k, 0.649, 0.544, -0.185, 4)
  // The painted fielded panels stop short of the two low iron grilles.
  for (const [centre, span] of [
    [0.164, 0.37],
    [0.732, 0.319],
  ]) {
    k.box(w * centre, 0.313, 0.224, span, 0.401, 0.016, '#a8a8a6')
    k.box(w * centre, 0.313, 0.232, span - 0.036, 0.365, 0.019, paint)
  }
  const x = w * cornerDoor
  sportEntrance(k, x)
  fanlight(k, w * 0.282, w * 0.328, 16)
  fanlight(k, x, w * 0.179, 8, true)
  fanlight(k, w * 0.832, w * 0.27, 12)
}

export function trinity38(k: Kit, w: number, top: number) {
  // Keep the listed lamp, stone sills, iron guards, canted glass, white
  // joinery, crossed grilles, sign and recessed entrance together.
  cornerTrim(k, w, height, top, z)
  windows(k, w, top)
  k.box(w / 2, height, z + 0.015, w, 0.107, 0.417, paint)
  k.box(w / 2, height - 0.098, z + 0.025, w, 0.109, 0.261, paint)
  cases(k, w)
}
