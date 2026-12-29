import type { Kit } from '../kit'
import { limestone as ashlar } from '../limestone'
import { aisleBays, porchFoot, westBayOffset, westFoot } from './andrewPorchPlan'
import type { BuildingDetail } from './types'

// Poynter's St Andrew the Great, facing Christ's College across St Andrew's Street.
// https://facultyonline.churchofengland.org/CHR/ChurchDetails.aspx?id=4521
// https://www.geograph.org.uk/photo/7712261
// https://www.geograph.org.uk/photo/2952540
// https://www.stag.org/wp-content/uploads/2023/08/StAG-Cambridge-a-history.pdf#page=11
const limestone = ashlar('#bbaf97')
const dress = ashlar('#c9c1ae')
const plinth = ashlar('#ac9f8a', 0.42)
const coping = ashlar('#a8a291', 0.52)
const moulding = 'honedStone:#c2b49d'
const shade = 'honedStone:#796e5e'
const iron = 'metal:#3e403e'
const pair = [-1, 1]
type Point = [number, number, number]

// One half of a four-centred arch. The shoulder and crown circles share
// a tangent at (0.8, 0.4). Use the same curve to trim the upright mullions.
function head(u: number) {
  const x = Math.abs(u)
  return (
    (x > 0.8 ? Math.sqrt(Math.max(0, 0.25 - (x - 0.5) ** 2)) : Math.sqrt(9 - (x + 1) ** 2) - 2) /
    (Math.sqrt(8) - 2)
  )
}

function opening(k: Kit, r: number, sill: number, spring: number, rise: number, fill: string) {
  const height = spring - sill
  const y = spring - height / 2
  k.box(0, y, 0.032, 2 * r, height, 0.05, fill)
  for (const s of pair) {
    const at = (i: number, offset: number, z: number): Point => {
      const u = Math.cos((i * Math.PI) / 16)
      return [s * (r + offset) * u, spring + (rise + offset) * head(u), z]
    }
    const sweep = (i: number) => {
      const section = (offset: number, z: number): Point =>
        i < 0 ? [s * (r + offset), sill, z] : at(i, offset, z)
      return [
        section(0, 0.057),
        section(0.067, 0.156),
        section(0.115, 0.156),
        section(0.155, 0.109),
        section(0.219, 0.174),
        section(0.251, -0.008),
      ]
    }
    let last = sweep(-1)
    const colors = [shade, moulding, plinth, dress, limestone]
    for (let i = 0; i <= 8; i++) {
      const next = sweep(i)
      if (i > 0) {
        k.tri([0, spring, 0.057], last[0], next[0], fill)
        const a = last[4],
          b = next[4]
        k.box(
          (a[0] + b[0]) / 2,
          (a[1] + b[1]) / 2,
          0.116,
          Math.hypot(a[0] - b[0], a[1] - b[1]) + 0.024,
          0.095,
          0.22,
          dress,
          0,
          0,
          Math.atan2(b[1] - a[1], b[0] - a[0])
        )
      }
      colors.forEach((color, j) => {
        k.tri(last[j], next[j], next[j + 1], color)
        k.tri(last[j], next[j + 1], last[j + 1], color)
      })
      last = next
    }
    k.box(s * (r + 0.23), spring - 0.026, 0.116, 0.244, 0.137, 0.236, dress)
  }
}

// The cusps are thin strips of stone in front of the leaded panes.
function cusps(k: Kit, x: number, y: number, width: number, rise: number) {
  const half = width / 2
  const curve = [
    [1, 0],
    [0.95, 0.31],
    [0.72, 0.41],
    [0.77, 0.58],
    [0.65, 0.73],
    [0.43, 0.7],
    [0.35, 0.88],
    [0, 1],
  ]
  for (const s of pair) {
    const p = (i: number, inset: number): Point => [
      x + s * curve[i][0] * (half - inset),
      y + curve[i][1] * (rise - inset),
      0.152,
    ]
    for (let i = 1; i < curve.length; i++) {
      k.tri(p(i - 1, 0), p(i, 0), p(i - 1, 0.052), moulding)
      k.tri(p(i - 1, 0.052), p(i, 0), p(i, 0.052), moulding)
    }
  }
}

function windowBay(k: Kit, width: number, sill: number, top: number, lights: number, bells = false) {
  const r = width / 2,
    pitch = width / lights
  const rise = width * (lights === 1 ? 0.78 : 0.465)
  const spring = top - rise
  const height = spring - sill
  const east = lights === 5
  const glazing = east ? 'leaded:#afb9c2' : 'leaded:#818784'
  opening(k, r, sill, spring, rise, bells ? '#1d1e20' : glazing)
  k.box(0, sill - 0.105, 0.078, width + 0.564, 0.18, 0.376, limestone)
  k.box(0, sill - 0.024, 0.127, width + 0.622, 0.092, 0.341, dress, 0.13)
  if (bells) {
    for (let y = sill + 0.084; y < spring; y += 0.161) k.box(0, y, 0.089, width, 0.078, 0.125, '#5a5146', -0.62)
  } else {
    for (let y = sill + 0.535; y < spring - 0.11; y += 0.535) k.box(0, y, 0.082, width, 0.032, 0.035, iron)
  }
  if (lights === 1) return
  const crown = (x: number) => spring + rise * head(x / r)
  const shoulder = spring - 0.43 * pitch
  // The east glass has a straight transom, with the cusps confined to the head.
  // The full-height aisle windows have the same division in three lights.
  const transom = sill + height * (east ? 0.51 : 0.49)
  const bead = east ? 'honedStone:#c39c69' : moulding
  if (east || (lights === 3 && height > 4)) {
    k.box(0, transom, 0.13, width, 0.115, 0.14, shade)
    k.box(0, transom + 0.022, 0.205, width, 0.073, 0.042, bead)
  }
  for (let i = 0; i < lights; i++) {
    const edge = i * pitch - r,
      x = edge + pitch / 2
    if (i) {
      const end = crown(edge)
      k.box(edge, (end + sill) / 2, 0.114, 0.12, end - sill, 0.147, limestone)
      k.box(edge, (end + sill) / 2, 0.18, east ? 0.086 : 0.055, end - sill, 0.056, bead)
    }
    cusps(k, x, shoulder, pitch - 0.065, pitch * 0.56)
    const start = shoulder + pitch * 0.52
    k.box(x, (start + crown(x)) / 2, 0.116, 0.057, crown(x) - start, 0.088, moulding)
    for (const s of pair) {
      const u = x + (s * pitch) / 4
      const arch = Math.min(0.32 * pitch, crown(u) - start)
      cusps(k, u, crown(u) - arch, pitch / 2, arch)
    }
  }
}

function door(k: Kit, porch = false) {
  const oak = '#4b3628'
  const spring = porch ? 1.925 : 2.36
  const rise = porch ? 0.513 : 0.85
  const top = spring + rise + 0.344
  k.box(0, top / 2, -0.128, 2.747, top, 0.281, limestone)
  opening(k, 1, 0.06, spring, rise, '#39291e')
  for (let i = -6; i < 6; i++) {
    const x = (i + 0.5) / 6
    const y = spring + rise * head(Math.abs(x) + 1 / 12)
    k.box(x, y / 2, 0.084, 0.156, y, 0.047, i % 2 ? oak : '#553a29')
  }
  for (const s of pair) {
    k.box(s * 1.33, spring / 2 + 0.024, 0.105, 0.155, spring + 0.048, 0.343, limestone)
    k.box(s * 1.34, 0.343, 0.137, 0.231, 0.686, 0.374, plinth)
    for (const y of [0.534, spring - 0.397]) {
      k.box(s * 0.672, y, 0.129, 0.646, 0.059, 0.038, iron)
      k.box(s * 0.336, y, 0.13, 0.107, 0.107, 0.04, iron, 0, 0, Math.PI / 4)
    }
    k.box(s * 0.13, 1.131, 0.111, 0.123, 0.345, 0.041, iron)
    k.rod(s * 0.13, 1.029, 0.169, s * 0.13, 1.233, 0.169, 0.028, 'metal:#b39255')
    for (const y of [1.029, 1.233]) k.ball(s * 0.13, y, 0.146, 0.038, 0.038, 0.064, 'metal:#b39255')
  }
  k.box(0, top - 0.03, 0.123, 2.872, 0.156, 0.361, dress)
  k.box(0, 0.078, 0.285, 2.98, 0.156, 0.853, plinth)
}

// The low entrance canopy is under the window nearest St Andrew's Street.
// Keep the feet within the existing offsets along Church Walk.
// https://historicengland.org.uk/listing/the-list/list-entry/1331889
function southPorch(k: Kit) {
  k.at(0, 0, 0.208, 0, () => door(k, true))
  const stone = 'honedStone:#d3c9b9'
  for (const s of pair) {
    const x = s * porchFoot.x
    k.box(x, 1.37, 0.257, 0.393, 2.74, 0.56, dress)
    k.box(x, 0.289, porchFoot.z, porchFoot.w, 0.578, porchFoot.d, plinth)
    k.box(x, 2.466, 0.389, 0.46, 0.318, 0.78, limestone)
    k.box(x, 2.625, 0.454, 0.56, 0.137, 1.004, coping)
    k.box(s * 0.899, 3.078, 0.492, 1.979, 0.153, 1.058, stone, 0, 0, -s * 0.39)
  }
  k.box(0, 2.729, 0.459, 3.658, 0.184, 1.098, stone)
  k.tri([-1.68, 2.82, 0.916], [1.68, 2.82, 0.916], [0, 3.45, 0.916], dress)
  windowBay(k, 2.644, 3.775, 7.54, 3)
}

function buttress(k: Kit, x: number, tower = false) {
  const steps = tower ? [0, 0.81, 4.18, 8.68, 12.59, 15.77, 20.37] : [0, 0.81, 3.72, 6.79, 8.524]
  for (let i = 1; i < steps.length; i++) {
    const y = steps[i],
      bottom = steps[i - 1]
    const width = tower ? 1.015 - i * 0.062 : 0.892 - i * 0.067
    const d = tower ? 1.48 - i * 0.169 : 1.04 - i * 0.164
    k.box(x, (y + bottom) / 2, d / 2 - 0.121, width, y - bottom, d + 0.242, i === 1 ? plinth : limestone)
    k.box(x, y - 0.066, d - 0.003, width + 0.041, 0.068, 0.094, shade)
    k.box(x, y + 0.196 * d, d * 0.5, width + 0.073, 0.136, d * 1.1 + 0.105, tower ? dress : coping, 0.39)
    // Pale repairs interrupt the older, stained faces, especially on the churchyard side.
    if (!tower && (i === 2 || i === 3)) {
      const j = Math.abs(Math.round(x * 3) + i) % 3
      k.box(x, bottom + 0.78 + j * 0.316, d - 0.052, width + 0.012, 0.315, 0.144, dress)
      k.box(x, y - 0.247, d - 0.056, width + 0.009, 0.287, 0.141, j ? plinth : coping)
    }
  }
}

function pipe(k: Kit, x: number, top: number) {
  k.cyl(x, top * 0.5, 0.156, 0.066, 0.066, top, iron, 8)
  for (let y = 0.51; y < top; y += 2.21) k.box(x, y, 0.104, 0.186, 0.061, 0.281, iron)
  k.box(x, top - 0.09, 0.119, 0.326, 0.231, 0.336, iron)
}

function tower(k: Kit, h: number) {
  // Relative to the main west entrance. The raw TL4555 returns at the centre
  // of the tower are 21.3–21.6 m. The general roof profile clips at 14.9 m.
  const width = 6.04,
    roof = 21.41
  k.box(0, (h + roof) / 2, -width / 2, width, roof - h, width, limestone)
  k.box(0, roof, -width / 2, width - 0.23, 0.121, width - 0.23, 'metal:#817d77')
  for (let i = 0; i < 4; i++) {
    const yaw = (i * Math.PI) / 2
    k.at((Math.sin(yaw) * width) / 2, 0, ((Math.cos(yaw) - 1) * width) / 2, yaw, () => {
      if (i === 0) {
        k.at(0, 0, 0.208, 0, () => door(k))
        windowBay(k, 2.515, 4.041, 8.072, 3)
        k.sign(-1.96, 1.647, 0.158, 0.905, 0.472, 'St Andrew the Great', '#21445e', '#f0eee6')
        for (const s of pair)
          k.at(s * (width / 2 - 0.236), 0, -0.146, (s * Math.PI) / 4, () => buttress(k, 0, true))
      }
      if (i !== 2) windowBay(k, i === 3 ? 1.527 : 0.571, 9.884, 11.967, i === 3 ? 2 : 1)
      windowBay(k, 0.426, 13.611, 14.904, 1)
      windowBay(k, 2.261, 16.336, 20.459, 3, true)
      if (i !== 0) {
        const sides = i === 2 ? pair : [i === 1 ? 1 : -1]
        for (const s of sides) {
          const x = s * (width / 2 - 0.35)
          k.box(x, (20.45 + h) / 2, 0.13, 0.699, 20.45 - h, 0.461, limestone)
          k.box(x, 20.538, 0.135, 0.755, 0.165, 0.551, dress, 0.47)
          if (i !== 2) k.at(0, h, 0, 0, () => pipe(k, -s * 2.142, 21.003 - h))
        }
      }
      for (const level of [8.68, 12.59, 15.77, 21.135]) {
        if (i !== 0 && level < h) continue
        k.box(0, level - 0.1, 0.034, width + 0.171, 0.136, 0.226, shade)
        k.box(0, level, 0.055, width + 0.312, 0.149, 0.265, dress)
      }
      k.box(0, 21.607, -0.119, width, 0.832, 0.462, limestone)
      k.box(0, 22.01, -0.119, width + 0.217, 0.124, 0.576, moulding)
      for (let j = -1; j <= 2; j++) {
        const x = (j * (width - 0.821)) / 4
        const depth = j === 2 ? 0.821 : 0.488
        k.box(x, 22.322, 0.115 - depth / 2, 0.821, 0.629, depth, limestone)
        k.box(x, 22.658, 0.115 - depth / 2, 0.886, 0.137, depth + 0.099, dress)
      }
    })
  }
}

function aisle(k: Kit, w: number, h: number, south: boolean) {
  // South includes the 4.5 m return of the west vestry.
  const { extension, pitch, start } = aisleBays(w, south)
  const span = 2.644
  const spring = 7.54 - span * 0.465
  for (let i = 0; i <= 5; i++) {
    const x = start + i * pitch
    buttress(k, x)
    if (i === 5) break
    if (i % 2 === 0) pipe(k, x + 0.569, h - 0.23)
    k.at(x + pitch / 2, 0, 0, 0, () => {
      if (south && i === 4) southPorch(k)
      else {
        sillCourse(k, pitch)
        windowBay(k, span, 2.31, 7.54, 3)
        for (const s of pair) {
          const gap = (pitch - span) / 2 - 0.224
          k.box((s * (pitch - gap)) / 2, spring, 0.074, gap + 0.072, 0.124, 0.236, dress)
        }
      }
    })
  }
  if (south) k.at((extension - w) / 2, 0, 0, 0, () => vestry(k))
}

function vestry(k: Kit) {
  for (const sill of [1.334, 5.271]) windowBay(k, 2.151, sill, sill + 2.777, 3)
}

// Behind the church, between the railings and the west door's north buttress.
// Mr Ignavy, 25 October 2021. Depth estimated within the existing offsets.
// https://www.geograph.org.uk/photo/7023928
function westBay(k: Kit) {
  // EA roof returns above [278, -113] continue behind the low bay. The
  // upper light is obscured by leaves, so follow the other west vestry.
  windowBay(k, 2.151, 5.271, 8.048, 3)
  k.box(0, 0.4, 0.2, 4.69, 0.86, 0.442, plinth)
  // Dark deposits are strongest along the pavement and beneath the mullion.
  // Keep the UVs continuous across the face of the wet stone.
  const foot = ashlar('#beb5a1')
  const stains = [0.41, 0.2, 0.33, 0.16, 0.31, 0.22, 0.38]
  for (let i = 1; i < stains.length; i++) {
    const x = (i - 4) * 0.78
    const a: Point = [x, -0.024, 0.432],
      b: Point = [x + 0.78, -0.024, 0.432]
    const c: Point = [x + 0.78, 0.813, 0.432],
      d: Point = [x, 0.813, 0.432]
    // Material-colour exports keep one tint per stone face.
    k.tri(a, b, c, foot, undefined, k.scope === 'district' ? [stains[i - 1], stains[i], 1] : undefined)
    k.tri(a, c, d, foot, undefined, k.scope === 'district' ? [stains[i - 1], 1, 1] : undefined)
  }
  k.box(0, 0.85, 0.326, 4.72, 0.095, 0.25, coping, 0.34)
  k.box(0, 1.044, 0.16, 4.62, 0.424, 0.36, limestone)
  // The pair spans about half the exposed wall from the Ballare branch.
  const frame = 'honedStone:#dbd4c6'
  k.box(0, 1.254, 0.19, 1.695, 0.123, 0.356, frame)
  k.box(0, 1.966, 0.246, 0.121, 1.318, 0.208, dress)
  const blocks = ['honedStone:#c6b692', 'honedStone:#b6a685', 'honedStone:#c9ba9a']
  for (const s of pair) {
    k.box(s * 1.57, 2.012, 0.15, 1.48, 1.512, 0.35, dress)
    k.box(s * 0.763, 1.966, 0.177, 0.147, 1.316, 0.361, frame)
    k.box(s * 0.375, 1.966, 0.176, 0.642, 1.332, 0.065, 'leaded:#85847e')
    k.box(s * 0.375, 1.894, 0.254, 0.641, 0.029, 0.043, iron)
    for (const y of [1.597, 2.249]) k.box(s * 0.375, y, 0.239, 0.641, 0.013, 0.029, iron)
    for (const x of [0.074, 0.676]) k.box(s * x, 1.966, 0.234, 0.028, 1.316, 0.039, iron)
  }
  // Short pale quoins alternate with longer buff stones up to the flashing.
  for (let i = 0; i < 10; i++) {
    const y = 0.974 + i * 0.189
    const left = i % 3 === 1 ? -2.206 : -2.032
    const right = i < 2 ? -0.856 : i % 2 ? -0.938 : -0.836
    const joint = i % 2 ? -1.32 : -1.625
    k.box((-2.31 + left) / 2, y, 0.311, left + 2.31, 0.185, 0.084, frame)
    k.box((left + joint) / 2, y, 0.312, joint - left - 0.005, 0.185, 0.082, blocks[i % 3])
    k.box((joint + right) / 2, y, 0.312, right - joint - 0.005, 0.185, 0.082, blocks[(i + 1) % 3])
  }
  k.box(0, 2.721, 0.177, 1.72, 0.204, 0.36, frame)
  k.box(0, 3.041, 0.153, 4.62, 0.56, 0.374, dress)
  k.box(0, 2.86, 0.356, 4.7, 0.108, 0.233, 'metal:#b1c6d4', 0.81)
  k.box(0, 2.768, 0.432, 4.71, 0.029, 0.125, 'metal:#64717a')
  // A shallow pediment with level coping either side, below the west light.
  k.tri([-1.39, 3.321, 0.34], [1.39, 3.321, 0.34], [0, 3.979, 0.34], dress)
  for (const s of pair) {
    k.box(s * 0.88, 2.863, 0.358, 0.022, 0.128, 0.25, 'metal:#c3cfd4', 0.81)
    k.box(s * 1.865, 3.325, 0.157, 0.997, 0.137, 0.492, coping)
    k.box(s * 0.695, 3.65, 0.157, 1.625, 0.139, 0.493, coping, 0, 0, -s * 0.442)
  }
  // At the tower end a sloping pier abuts the little gable. Its opposite
  // corner is flush with the rail, without a second west-facing buttress.
  k.box(westFoot.x, 1.445, 0.265, 1.377, 2.89, 0.554, limestone)
  k.box(westFoot.x, 0.293, westFoot.z, westFoot.w, 0.636, westFoot.d, plinth)
  k.box(westFoot.x, 0.624, 0.439, 1.475, 0.097, 0.339, coping, 0.32)
  for (const s of pair) {
    const x = westFoot.x + (s * 1.377) / 2
    const a: Point = [x, 2.89, 0.542],
      b: Point = [x, 2.89, 0],
      c: Point = [x, 3.236, 0]
    k.tri(s < 0 ? b : a, s < 0 ? a : b, c, limestone, [
      [0, 0],
      [0.542, 0],
      [s < 0 ? 0 : 0.542, 0.346],
    ])
  }
  k.box(westFoot.x, 3.063, 0.271, 1.451, 0.112, 0.796, dress, 0.57)
}

// The dark sill course runs past the edges of the windows across the aisle ends.
function sillCourse(k: Kit, w: number) {
  k.box(0, 2.108, 0.069, w, 0.135, 0.202, plinth)
  k.box(0, 2.173, 0.123, w, 0.085, 0.197, coping, 0.21)
}

// The narrow pointed vent above the five lights, with a deep shadow behind
// the jambs. N Chadwick, 20 February 2016, and Basher Eyre, 9 December 2018.
// https://www.geograph.org.uk/photo/5030238
// https://www.geograph.org.uk/photo/6011912
function gableLight(k: Kit, sill: number) {
  const recess = '#282829'
  k.box(0, sill + 0.458, 0.026, 0.314, 0.916, 0.052, recess)
  k.tri([-0.157, sill + 0.916, 0.052], [0.157, sill + 0.916, 0.052], [0, sill + 1.139, 0.052], recess)
  k.box(0, sill - 0.039, 0.071, 0.637, 0.093, 0.245, dress)
  for (const s of pair) {
    k.box(s * 0.217, sill + 0.462, 0.07, 0.127, 0.923, 0.171, dress)
    k.box(s * 0.108, sill + 1.054, 0.069, 0.391, 0.114, 0.174, dress, 0, 0, -s * 0.946)
  }
}

function sanctuary(k: Kit, w: number, h: number) {
  const rise = 3.34
  const apex = h + rise
  k.tri([-w / 2, h, 0], [w / 2, h, 0], [0, apex, 0], limestone)
  gableLight(k, h + 1.26)
  for (const s of pair) {
    const slope = Math.hypot(w / 2, rise),
      angle = -s * Math.atan2(rise, w / 2)
    k.box((s * w) / 4, h + rise / 2, -1.589, slope + 0.127, 0.131, 3.183, 'slate:#aba9a5', 0, 0, angle)
    k.box((s * w) / 4, h + rise / 2, 0, slope + 0.236, 0.193, 0.449, coping, 0, 0, angle)
    const x = s * (w / 2 - 0.323)
    buttress(k, x)
    // Narrow pinnacles continue the two corner piers above the raking coping.
    k.box(x, h - 0.155, 0.002, 0.528, 1.104, 0.582, limestone)
    k.box(x, h + 0.922, 0.004, 0.375, 1.06, 0.438, plinth)
    k.box(x, h + 1.393, 0.004, 0.452, 0.116, 0.502, shade)
    k.box(x, h + 1.499, 0.004, 0.49, 0.119, 0.54, coping)
    k.box(s * 0.236, apex + 0.65, 0, 0.159, 0.159, 0.178, shade, 0, 0, Math.PI / 4)
  }
  k.cyl(0, apex + 0.163, 0, 0.107, 0.216, 0.392, coping, 8)
  k.box(0, apex + 0.591, 0, 0.159, 0.62, 0.154, shade)
  k.box(0, apex + 0.65, 0, 0.509, 0.137, 0.16, shade)
  k.box(0, apex + 0.881, 0, 0.18, 0.18, 0.178, shade, 0, 0, Math.PI / 4)
  sillCourse(k, w)
  windowBay(k, 4.192, 2.365, 9.32, 5)
  // Keep the welcome, pale field and blue foot of the photographed board.
  // Opening hours and service details are liable to change.
  const paper = '#e6ecee'
  const sans = { font: 'Arial,sans-serif', border: false }
  k.box(0, 1.365, 0.1, 3.85, 1.393, 0.172, paper)
  k.box(0, 0.797, 0.183, 3.85, 0.252, 0.038, '#4286af')
  k.sign(-0.675, 1.818, 0.199, 2.21, 0.356, 'WELCOME TO', paper, '#4c9bc4', 0, sans)
  k.sign(0, 1.45, 0.199, 3.597, 0.335, 'ST ANDREW THE GREAT', paper, '#273c53', 0, sans)
}

export default {
  id: 'w135595981',
  name: 'St Andrew the Great',
  view: [309, -133, 295.9, -116.2, 7.24],
  wall: limestone,
  roof: 'slate:#aeaeae',
  facade(k, { x, w, h, yaw }) {
    const west = Math.sin(yaw) < -0.9,
      east = Math.sin(yaw) > 0.9
    const chancel = east && w > 7
    k.box(0, 0.336, 0.026, w, 0.672, 0.189, plinth)
    k.box(0, 0.682, 0.062, w + 0.13, 0.134, 0.223, limestone)
    if (!chancel) {
      k.box(0, h - 0.315, 0.024, w + 0.111, 0.093, 0.176, shade)
      k.box(0, h - 0.211, 0.076, w + 0.17, 0.151, 0.243, dress)
      k.box(0, h + 0.101, -0.081, w + 0.037, 0.503, 0.306, limestone)
      k.box(0, h + 0.383, -0.072, w + 0.177, 0.124, 0.435, dress)
    }
    if (w > 20) aisle(k, w, h, Math.cos(yaw) > 0)
    else if (chancel) sanctuary(k, w, h)
    else if (east) {
      sillCourse(k, w)
      windowBay(k, 2.644, 2.31, 7.54, 3)
      buttress(k, (w > 5 ? -1 : 1) * (w / 2 - 0.346))
    } else if (west && w > 10) {
      // Entrance node n11451935571 is 3.16 m from the vestry corner.
      k.at(w / 2 - 3.16, 0, 0, 0, () => tower(k, h))
      k.at(-w / 2 + westBayOffset, 0, 0, 0, () => westBay(k))
    } else if (x < 280) vestry(k)
    else sillCourse(k, w)
    return true
  },
} satisfies BuildingDetail
