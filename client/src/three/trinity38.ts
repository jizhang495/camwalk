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

// Shallow suspended running tops and leggings. Two shaped halves meet at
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

function cases(k: Kit, w: number) {
  // Pale lining behind the much shallower two lights round the corner.
  panel(k, w * 0.065, 1.512, 0.039, 0.108 * w, 1.605, '#9f9488', 0.41, 0.85)
  for (const [l, r] of [
    [0.119, 0.442],
    [0.695, 0.96],
  ]) {
    const x = ((l + r) * w) / 2,
      span = (r - l) * w
    panel(k, x, 1.512, 0.04, span, 1.605, l < 0.5 ? '#80605d' : '#393839', 0.49, 0.97)
    k.box(x, 0.742, 0.12, span, 0.034, 0.165, '#795745')
    k.box(x, 2.25, 0.12, span, 0.092, 0.166, '#574338')
    k.box(x, 2.183, 0.106, span, 0.024, 0.022, 'metal:#b6a471')
    for (const s of [-1, 1])
      k.box(x + s * (span / 2 - 0.06), 2.202, 0.106, 0.019, 0.035, 0.018, 'metal:#b6a471')
  }
  // The wider south display has room for two sets before the mullion.
  kitOnRail(k, 0.166 * w, '#b67b7a', '#534459', true)
  kitOnRail(k, 0.239 * w, '#37496e', '#282838')
  kitOnRail(k, 0.758 * w, '#7a8580', '#303339')
  for (const t of [0.356, 0.886]) {
    const x = t * w
    for (const [row, y] of [0.936, 1.391, 1.844].entries()) {
      k.box(x, y, 0.119, 0.538, 0.034, 0.157, '#977157')
      for (let i = 0; i < 3 - (row % 2); i++) {
        const fabric = ['#46415b', '#bc7c77', '#ddc6b5', '#283342'][(i + row + (t > 0.5 ? 2 : 0)) % 4]
        k.box(x, y + 0.052 + i * 0.07, 0.117, 0.368 - i * 0.027, 0.067, 0.129, fabric)
      }
    }
  }
  // The painted fielded panels stop short of the two low iron grilles.
  for (const [centre, span] of [
    [0.164, 0.37],
    [0.732, 0.319],
  ]) {
    k.box(w * centre, 0.313, 0.224, span, 0.401, 0.016, '#a8a8a6')
    k.box(w * centre, 0.313, 0.232, span - 0.036, 0.365, 0.019, paint)
  }
  const x = w * cornerDoor
  panel(k, x, 0.991, 0.05, w * 0.146, 1.846, 'glass:#272528')
  panel(k, x, 2.145, 0.05, w * 0.146, 0.368, '#96897b', 0.66, 0.41)
  for (const y of [0.96, 1.306]) k.box(x + 0.321, y, 0.08, 0.02, 0.021, 0.06, iron)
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
