import { opening, panel, sheet, stroke, type Point } from './blocks/botolphMasonry'
import type { Kit } from './kit'
import { coat, panel as facing } from './regional/homeFinish'
import { sash } from './regional/trumpingtonRowParts'

// Nos 35–37 Trinity Street, Tilman2007's May 2026 views and the earlier
// view of the northern bays without pennants by Magnus Manske (35.jpg).
// Measured from the two rectified views. Centre, span, first and second sill.
export const westSills = [
  [1.53, 1.48, 4.35, 9.92],
  [3.92, 1.49, 4.39, 9.97],
  [6.21, 0.88, 4.51, 9.9],
  [8.45, 1.27, 4.27, 9.56],
  [10.59, 1.29, 4.29, 9.6],
  [12.74, 1.34, 4.29, 9.53],
  [14.79, 1.37, 4.25, 9.68],
] as const

const paint = '#f5eee0',
  stone = 'portland:#f1d5a9',
  iron = 'metal:#252528',
  brick = coat('brick:#bc6346:#885f4d:0.68'),
  fired = coat('brick:#613d39:#705248:0.47')

// Dark fired diamonds are confined to the piers beside the end windows.
// The pattern steps by a half-stretcher as it turns inwards. A whole
// stretcher runs under the quoin on these narrow piers and clips the tips.
function diamond(k: Kit, x: number, y: number) {
  const step = 3 / 26
  for (let row = -3; row <= 3; row++) {
    const radius = ((3 - Math.abs(row)) * step) / 2
    const bottom = y + row * 0.075
    for (const dx of radius ? [-radius, radius] : [0])
      facing(k, x + dx - step / 2, x + dx + step / 2, bottom, bottom + 0.075, 0.123, fired)
  }
}

function lights(k: Kit, x: number, w: number, sill: number, head: number, transom: boolean, glass: string) {
  const count = w < 0.8 ? 1 : 2
  const top = transom ? head - (head - sill) * 0.26 : head
  sash(k, opening(x, w, sill, top, -0.012), { across: 1, up: 1, frame: paint, glass, sill: '' })
  if (count === 2) k.box(x, (head + sill) / 2, 0.065, 0.072, head - sill, 0.092, paint)
  if (transom) {
    panel(k, x, (head + top) / 2, 0.029, w, head - top, glass, 0.91, 0.68)
    for (const s of [-1, 1])
      k.box(x + s * (w / 2 - 0.032), (head + top) / 2, 0.064, 0.064, head - top, 0.078, paint)
    k.box(x, head - 0.043, 0.064, w - 0.125, 0.086, 0.078, paint)
    k.box(x, top, 0.082, w, 0.08, 0.096, paint)
  }
}

export function westWindows(k: Kit, w: number, bottom: number, eaves: number) {
  // Stop each run of brick at the stone jamb. The pale sash frames sit
  // behind the faces of the alternating long and short stones.
  let left = 0
  for (const [i, [x, span, first, second]] of westSills.entries()) {
    const a = x - span / 2,
      b = x + span / 2
    facing(k, left, a, bottom, eaves, 0.115, brick)
    const lower = i < 3 ? 8.46 : 8.37,
      upper = i < 3 ? 13.71 : 13.45
    for (const [lo, hi] of [
      [bottom, first],
      [lower, second],
      [upper, eaves],
    ])
      facing(k, a, b, lo, hi, 0.115, brick)
    left = b
    for (const [sill, head] of [
      [first, lower],
      [second, upper],
    ]) {
      k.box(x, sill, 0.078, span, 0.112, 0.18, stone)
      k.box(x, head - 0.13, 0.074, span + 0.16, 0.26, 0.171, stone)
      const y = sill + 0.056,
        top = head - 0.26
      for (const s of [-1, 1]) {
        k.box(x + s * (span / 2 - 0.027), (y + top) / 2, 0.079, 0.141, top - y, 0.157, stone)
        for (let j = 1; j < 8; j += 2)
          k.box(x + s * (span / 2 + 0.097), y + ((top - y) * j) / 8, 0.135, 0.111, (top - y) / 8, 0.039, stone)
      }
      lights(k, x, span - 0.193, y, top, sill === first, i % 3 === 1 ? 'glass:#637a8a' : 'glass:#455f77')
    }
  }
  facing(k, left, w, bottom, eaves, 0.115, brick)
  for (const x of [5.035, 7.37, 15.923]) {
    for (const y of [5.025, 7.2, 10.35, 12.375]) diamond(k, x, y)
  }
  for (const x of [0.128, 5.377, 6.951, w - 0.125]) {
    k.box(x, (bottom + eaves) / 2, 0.135, 0.166, eaves - bottom, 0.082, stone)
    for (let y = bottom + 0.356; y < eaves - 0.2; y += 0.828) k.box(x, y, 0.147, 0.246, 0.414, 0.065, stone)
  }
  k.box(w / 2, eaves - 0.286, 0.127, w, 0.224, 0.19, stone)
  k.box(w / 2, eaves - 0.391, 0.166, w, 0.055, 0.174, stone)
}

// The third light has a separate projecting pediment. Model its swept
// stone cornice and volutes without guessing the indistinct inscription.
function pediment(k: Kit) {
  k.box(0, 1.173, 0.165, 1.311, 0.165, 0.182, stone)
  k.box(0, 1.277, 0.182, 1.406, 0.065, 0.219, stone)
  const arc = (i: number, lift: number, z: number): Point => {
    const theta = ((i - 6) * Math.PI) / 12
    return [0.372 * Math.sin(theta), 1.397 + 0.263 * Math.cos(theta) + lift, z]
  }
  for (let i = 0; i < 12; i++) {
    const a = arc(i, 0, 0.205),
      b = arc(i + 1, 0, 0.205)
    sheet(k, [a[0], 1.302, 0.205], [b[0], 1.302, 0.205], b, a, stone, 0.73, 0.58)
    sheet(k, a, b, arc(i + 1, 0.034, 0.282), arc(i, 0.034, 0.282), stone)
    sheet(
      k,
      arc(i, 0.034, 0.282),
      arc(i + 1, 0.034, 0.282),
      arc(i + 1, 0.121, 0.247),
      arc(i, 0.121, 0.247),
      stone
    )
  }
  for (const s of [-1, 1]) {
    k.cyl(s * 0.401, 1.363, 0.219, 0.089, 0.101, 0.151, stone, 10, Math.PI / 2)
    k.cyl(s * 0.401, 1.363, 0.297, 0.038, 0.053, 0.041, stone, 8, Math.PI / 2)
  }
  k.box(0, 1.67, 0.251, 0.126, 0.176, 0.143, stone)
}

// Count from the Rohan end of the surveyed row. The unobstructed view
// in 35.jpg confirms the two plaques beneath the bunting in aesop.jpg.
function dormerHead(k: Kit, number: number) {
  k.tri([-0.921, 1.079, 0.145], [0.921, 1.079, 0.145], [0, 2.095, 0.145], stone)
  if (number === 3) pediment(k)
  else {
    // Stepped panels follow the shared brick map in whole 75 mm courses.
    for (let i = 0; i < 4; i++) {
      const half = ((4 - i) * 3) / 26
      facing(k, -half, half, i ? 1.2 + i * 0.15 : 1.125, 1.35 + i * 0.15, 0.154, brick, (number * 3) / 13)
    }
    if (number === 5 || number === 6) {
      k.box(0, 1.41, 0.169, 0.361, 0.299, 0.042, stone)
      for (const s of [-1, 1]) {
        k.cyl(s * 0.062, 1.416, 0.193, 0.061, 0.051, 0.026, iron, 9, Math.PI / 2)
        k.cyl(s * 0.062, 1.416, 0.208, 0.027, 0.024, 0.018, stone, 8, Math.PI / 2)
      }
    }
  }
  for (const s of [-1, 1]) {
    // Seat the stone verge on the existing slate pitch and return it over
    // the projecting head of each jamb.
    k.box(s * 0.464, 1.572, 0.114, 1.425, 0.124, 0.171, stone, 0, 0, -s * 0.826)
    k.box(s * 0.481, 1.655, 0.099, 1.466, 0.038, 0.167, 'slate:#837c71', 0, 0, -s * 0.826)
    k.box(s * 0.738, 1.088, 0.104, 0.249, 0.128, 0.197, stone)
  }
  k.box(0, 2.112, 0.087, 0.149, 0.221, 0.166, stone)
  k.box(0, 2.225, 0.087, 0.184, 0.062, 0.202, 'portland:#cebda2')
  k.box(0, 2.31, 0.087, 0.139, 0.139, 0.142, stone, 0, 0, Math.PI / 4)
}

export function westDormer(k: Kit, x: number, eaves: number, number: number) {
  k.at(x, eaves, 0.19, 0, () => {
    dormerHead(k, number)
    lights(k, 0, 1.107, 0.081, 0.979, false, 'glass:#8196a5')
    for (const s of [-1, 1]) k.box(s * 0.651, 0.536, 0.067, 0.199, 1.08, 0.156, stone)
    k.box(0, 1.028, 0.079, 1.514, 0.113, 0.183, stone)
    for (const y of [0.199, 0.322]) k.box(0, y, 0.179, 1.296, 0.019, 0.021, iron)
  })
}

// Small return curls above the iron guard rails.
export function westLoops(k: Kit, x: number, y: number, w: number) {
  for (let i = 0; i < 12; i++) {
    const u = x + (i / 12 - 0.5) * w,
      v = u + w / 12,
      m = (u + v) / 2
    stroke(k, u, y, m, y + 0.073, 0.241, 0.014, iron)
    stroke(k, m, y + 0.073, v, y, 0.241, 0.014, iron)
    stroke(k, v, y, m, y - 0.029, 0.241, 0.014, iron)
  }
}
