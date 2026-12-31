import type { Kit } from '../kit'
import { coat, face, flat, panel, type Coat } from '../regional/homeFinish'
import type { BuildingDetail } from './types'
import { christsNewCourt, kingStreetShell } from './christsNewCourt'
import { casement } from './kingStreet'
import { mannequin } from './shopDisplays'
import { flannels, morresi } from './kingStreetCourtShops'

// New Court viewed from the east and square on, Mr Ignavy, 1 June 2023.
// https://www.geograph.org.uk/photo/7662534
// https://www.geograph.org.uk/photo/7662536
// John Sutton, 26 November 2024. The shop changed hands but kept the blades.
// https://www.geograph.org.uk/photo/7930297
// https://www.flannels.com/stores/cambridge-king-fl-store-3695
const limestone = 'portland:#fffdf9',
  brick = flat('courtBrick:#fff6ec:#a58c74:0.66', 1.38),
  surround = coat('portland:#f2e8d8'),
  blue = 'enamel:#23394c',
  lead = 'metal:#484749',
  sheet = 'plateGlass:#a4b9c1',
  rail = 'metal:#a9a39b',
  head = 2.44,
  band = 3.13

// The black blades have narrow lettering along the bottom, readable from
// both directions. Keep the foot well above the pavement and use one sign map.
function blade(k: Kit) {
  for (const y of [3.84, 4.69]) k.box(0, y, 0.677, 0.072, 0.078, 0.27, lead)
  k.box(0, 4.26, 1.177, 0.061, 1.055, 0.883, '#323439')
  // An opaque field keeps the thin white strokes when the texture minifies.
  for (const s of [-1, 1])
    k.sign(s * 0.038, 3.935, 1.177, 0.854, 0.281, 'FLANNELS', '#232529', '#fffefd', (s * Math.PI) / 2, {
      font: 'Arial,sans-serif',
      tracking: 0.025,
      height: 0.68,
      weight: 750,
      pixelsPerMetre: 460,
    })
}

type Plan = [x: number, z: number]

// Trace the head, soffit and sill along the same vertices as the glass.
// The stones meet at a shared mitre, including the short turn back into the brick.
function course(k: Kit, a: Plan, b: Plan, low: number, high: number, paint: Coat, lip = 0, rear?: number) {
  const [x0, u] = a,
    [x1, v] = b
  const w = Math.hypot(x0 - x1, u - v)
  face(
    k,
    [
      [x0, low, u + lip],
      [x1, low, v + lip],
      [x1, high, v + lip],
      [x0, high, u + lip],
    ],
    paint,
    [
      [x0, low],
      [x0 + w, low],
      [x0 + w, high],
      [x0, high],
    ]
  )
  if (rear === undefined) return
  // A wide soffit goes back to the shop wall. A narrow sill meets the glazing.
  const l = rear === 0 ? 0 : u + rear,
    r = rear === 0 ? 0 : v + rear
  const uv: Plan[] = [
    [x0, u + lip],
    [x1, v + lip],
    [x1, r],
    [x0, l],
  ]
  face(
    k,
    [
      [x0, high, u + lip],
      [x1, high, v + lip],
      [x1, high, r],
      [x0, high, l],
    ],
    paint,
    uv
  )
  face(
    k,
    [
      [x0, low, l],
      [x1, low, r],
      [x1, low, v + lip],
      [x0, low, u + lip],
    ],
    paint,
    uv.reverse()
  )
}

function corner(k: Kit, a: Plan, b: Plan, y: number, h: number, tint: string, curtain: number) {
  const w = Math.hypot(a[0] - b[0], a[1] - b[1])
  k.at((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2, Math.atan2(a[1] - b[1], b[0] - a[0]), () => {
    k.box(0, 0, 0.021, w, h, 0.042, tint)
    for (const s of [-1, 1]) {
      k.box(0, s * (h / 2 - 0.023), 0.053, w, 0.048, 0.057, blue)
      k.box(s * (w / 2 - 0.024), 0, 0.052, 0.056, h, 0.067, blue)
    }
    if (curtain) {
      const draw = w * (curtain > 0 ? 0.34 : 0.25)
      k.box(curtain * (w / 2 - draw / 2 - 0.053), 0, 0.048, draw, h - 0.109, 0.009, 'glass:#d6d2c7')
    }
  })
  course(k, a, b, y - h / 2 - 0.164, y - h / 2, surround, 0.207, -0.005)
  course(k, a, b, y + h / 2, y + h / 2 + 0.144, surround, 0.179, -0.005)
}

// The eastern return has a three-light bow. The western lights fold
// into the narrow recess carrying the blue downpipe.
function bay(k: Kit, w: number, top: number, shop: boolean) {
  const edge = w / 2,
    extent = Math.min(2.02, w * 0.273),
    floor = (top - band) / 2
  const line: Plan[] = [
    [-edge, 0.125],
    [-edge + extent * 0.325, 0.924],
    [-edge + extent * 0.703, 0.924],
    [-edge + extent, 0.585],
    [edge - extent, 0.585],
    [edge - 0.67, 0.585],
    [edge, 0.125],
  ]
  for (let i = 0; i < line.length - 1; i++) {
    const a = line[i],
      b = line[i + 1]
    course(k, a, b, top - 0.132, top, surround, 0.079, 0)
    course(k, a, b, band - 0.38, band, surround, 0.064, -0.071)
    course(k, a, b, head, head + 0.287, surround, 0.057, 0)
    course(k, a, b, head + 0.287, band - 0.38, flat('#837865'), 0.022)
    let low = band
    if (i !== 3) {
      for (const row of [0, 1]) {
        const tint = i === 1 || row === 1 ? 'glass:#a8bac5' : i === 0 ? 'streetWindow:#89939e' : 'glass:#70808d'
        const curtain = i === 2 ? 1 : i === 0 || (i === 4 && row === 0) ? -1 : 0
        const y = band + (row + 0.5) * floor - 0.055
        const h = floor * 0.654
        course(k, a, b, low, y - h / 2 - 0.164, brick)
        corner(k, a, b, y, h, tint, curtain)
        low = y + h / 2 + 0.144
      }
    }
    course(k, a, b, low, top - 0.132, brick)
  }
  for (const row of [0, 1]) {
    const y = band + (row + 0.5) * floor - 0.055
    const h = floor * 0.48
    for (const s of [-1, 1]) {
      k.box(s * (edge - extent - 0.077), y - 0.01, 0.679, 0.16, floor * 0.654 + 0.311, 0.213, limestone)
      const x = s * Math.min(0.61, w * 0.086)
      k.box(x, y, 0.613, 0.641, h, 0.053, row === 0 ? 'glass:#8998a4' : 'glass:#b1c1cb')
      for (const j of [-1, 1]) {
        k.box(x + j * 0.33, y, 0.643, 0.054, h + 0.061, 0.107, blue)
        k.box(x, y + (j * h) / 2, 0.646, 0.717, 0.055, 0.121, blue)
      }
    }
  }
  for (const s of [-1, 1])
    k.box(s * (edge - 0.042), (top + head) / 2, 0.054, 0.084, top - head, 0.126, brick.tint)
  if (shop) blade(k)
}

// The 7.3 m survey eave is the low edge of a whole college court. Along
// 24–32 the first roof returns are 9–10 m. The sloping lip dies into the
// existing sampled roof behind the high lights without changing the ridge.
function clerestory(k: Kit, w: number, sill: number, eave: number) {
  const h = eave - sill
  k.box(0, sill + h / 2, 0.037, w, h, 0.18, 'glass:#4d5154')
  const count = Math.round(w / 1.23)
  for (let i = 0; i <= count; i++)
    k.box((i / count - 0.5) * (w - 0.069), sill + h / 2, 0.195, 0.072, h, 0.17, blue, 0.1)
  // A narrow weathered metal edge casts shade over the upper glazing.
  k.box(0, eave + 0.173, -0.564, w + 0.036, 0.137, 3.084, lead, 0.158)
  k.box(0, eave - 0.077, 0.948, w + 0.047, 0.226, 0.114, 'metal:#615e59', 0.158)
  for (const s of [-1, 1]) {
    // Close the triangular cheeks where the trimmed eave returns to the roof.
    const end = s * (w / 2 - 0.006)
    const a: [number, number, number] = [end, 7.26, -2.07]
    const b: [number, number, number] = [end, eave + 0.376, -2.07]
    const c: [number, number, number] = [end, eave + 0.014, 0.125]
    const d: [number, number, number] = [end, 7.26, 0.125]
    k.tri(a, s > 0 ? b : c, s > 0 ? c : b, lead)
    k.tri(a, s > 0 ? c : d, s > 0 ? d : c, lead)
    const x = s * (w / 2 - 0.29)
    k.rod(x, sill - 0.033, 0.241, x, eave - 0.16, 0.956, 0.066, blue)
  }
}

// Pale square piers stand forward of the glass on weathered plinths.
// All street-level fittings stay within the former 0.38 m projection.
function pier(k: Kit, x: number) {
  k.box(x, 0.155, 0.181, 0.572, 0.65, 0.393, 'portland:#bbad98')
  k.box(x, 0.496, 0.183, 0.532, 0.034, 0.352, lead)
  k.box(x, (head + 0.513) / 2, 0.181, 0.565, head - 0.513, 0.393, limestone)
}

function grille(k: Kit, x: number) {
  k.box(x, 1.17, 0.237, 0.43, 2.503, 0.073, 'metal:#494a49')
  for (let i = -3; i <= 3; i++) k.box(x + i * 0.063, 1.17, 0.278, 0.029, 2.498, 0.036, 'metal:#c1bdb4')
  for (const y of [0.72, 1.68]) k.box(x, y, 0.295, 0.436, 0.019, 0.018, rail)
}

// Low shelves behind the outer lights. The stock is indicative, without
// the closing-sale notices and temporary banners in the 2023 view.
function shelves(k: Kit, x: number, w: number, folds: boolean) {
  k.box(x, 0.336, 0.165, w, 0.317, 0.262, '#968471')
  if (folds) for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.017), 0.721, 0.157, 0.034, 0.431, 0.24, rail)
  for (let level = 0; level < 2; level++) {
    const y = 0.519 + level * 0.412
    k.box(x, y, 0.157, w + 0.026, 0.049, 0.266, '#c3ae8a')
    for (let stack = 0; stack < 2; stack++) {
      const u = x + (stack - 0.5) * w * 0.458
      const count = folds ? 3 - stack : 1
      const h = folds ? 0.073 : stack === level ? 0.26 : 0.159
      for (let i = 0; i < count; i++)
        k.box(
          u + i * 0.012,
          y + 0.025 + (i + 0.5) * h,
          0.167,
          w * 0.371,
          h - 0.004,
          0.21,
          ['#bbbdb9', '#707c8e', '#c1a18a', '#e2dac8'][(stack * 2 + level + i) % 4]
        )
    }
  }
}

function display(k: Kit, left: number, right: number, tenant?: 'FLANNELS' | 'MORRESI') {
  const w = right - left,
    x = (left + right) / 2
  k.box(x, 1.22, 0.314, w, 2.402, 0.009, sheet)
  k.box(x, 0.108, 0.155, w, 0.144, 0.288, '#817267')
  const panes = Math.max(1, Math.round(w / 1.86))
  for (let i = 1; i < panes; i++) k.box(left + (i * w) / panes, 1.22, 0.31, 0.023, 2.404, 0.024, rail)
  // A dark track, small inset lamps and graded backing in the recess.
  k.box(x, 2.27, 0.13, w, 0.054, 0.194, '#363631')
  for (let i = 0; i < panes; i++) {
    const at = left + ((i + 0.5) * w) / panes
    k.box(at, 2.235, 0.165, 0.129, 0.033, 0.111, 'light:#fff0c7')
    if (!tenant) k.box(at, 1.191, 0.061, 0.044, 2.02, 0.049, '#837362')
  }
  if (tenant === 'MORRESI') return
  if (!tenant) {
    k.box(x, 1.573, 0.071, w * 0.52, 1.02, 0.026, 'enamel:#aa9c86')
    k.box(x, 1.573, 0.089, w * 0.52 - 0.07, 0.951, 0.016, 'streetWindow:#82919e')
    shelves(k, x, Math.min(1.31, w * 0.51), false)
    return
  }
  // Offset the rails, risers and figures from both the stone piers and
  // the glass joints, so the clothes read from the two street approaches.
  const rack = left + w * (left < 0 ? 0.218 : 0.155)
  k.box(rack, 1.87, 0.151, 1.26, 0.028, 0.034, rail)
  for (const s of [-1, 1]) k.box(rack + s * 0.61, 1.024, 0.151, 0.024, 1.69, 0.025, rail)
  for (let i = 0; i < 6; i++) {
    const u = rack + (i - 2.5) * 0.181
    const h = 0.69 + (i % 3) * 0.136
    k.box(u, 1.792, 0.15, 0.012, 0.146, 0.019, rail)
    k.box(u, 1.74 - h / 2, 0.164, 0.151, h, 0.145, ['#c7baa4', '#47566c', '#ab8070'][i % 3], 0, 0.305)
  }
  const at = left + w * (left < 0 ? 0.566 : 0.595)
  k.box(at, 0.246, 0.155, 1.057, 0.135, 0.282, '#d5c19e')
  k.at(0, 0, -0.106, 0, () => mannequin(k, at, left < 0 ? '#65768a' : '#dbbf9b', left > 0, 0.314))
  if (left < 0) shelves(k, right - 0.883, 1.142, true)
  else shelves(k, left + 2.878, 0.893, true)
}

function shop(k: Kit, w: number, door: number, piers: number[], tenant?: 'FLANNELS' | 'MORRESI') {
  const salon = tenant === 'MORRESI'
  const limit = w / 2
  if (tenant) {
    k.at(0, 0.089, 0.106, 0, () => {
      if (salon) morresi(k, w - 0.536)
      else flannels(k, w - 0.536)
    })
    for (const s of [-1, 1]) k.box(s * (limit - 0.144), 1.166, 0.079, 0.288, 2.36, 0.206, '#534e49')
  } else panel(k, door - 0.69, door + 0.69, 0, head, 0.022, flat('#423c38'), 0, 0.31, 0.74)
  k.box(0, -0.07, 0.146, w, 0.214, 0.308, 'stone:#81796d')
  k.box(0, head - 0.069, 0.169, w, 0.137, 0.357, '#373532')
  for (const side of [-1, 1]) {
    const left = side < 0 ? -limit : door + 0.69
    const right = side < 0 ? door - 0.69 : limit
    if (!tenant) panel(k, left, right, 0, head, 0.022, flat('#655949'), 0, 0.28, 0.87)
    display(k, left, right, tenant)
    k.box(door + side * 0.69, 1.198, 0.218, 0.062, 2.35, 0.207, rail)
    k.box(door + side * 0.07, 1.101, 0.236, 0.034, 0.611, 0.073, 'metal:#e1d7c5')
    grille(k, side * (limit - 0.218))
  }
  k.box(door, 1.194, 0.198, 1.358, 2.312, 0.009, sheet)
  k.box(door, 1.198, 0.193, 0.035, 2.33, 0.05, rail)
  k.box(door, 2.16, 0.192, 1.378, 0.037, 0.065, rail)
  k.box(door, 0.051, 0.168, 1.377, 0.077, 0.297, rail)
  if (tenant)
    k.sign(0, 2.29, 0.353, salon ? 1.61 : 1.25, 0.216, tenant, '#242426', '#fff9eb', 0, {
      font: salon ? 'Georgia,serif' : 'Arial,sans-serif',
      height: 0.76,
      tracking: 0.065,
      pixelsPerMetre: 380,
    })
  for (const x of piers) pier(k, x)
}

// Keep the quieter end sections at the survey eave and retain the existing
// square casements where the street photos do not resolve the fenestration.
function endWall(k: Kit, w: number, h: number) {
  k.box(0, (h + band) / 2, 0.215, w, h - band, 0.451, limestone)
  k.box(0, band - 0.186, 0.22, w, 0.372, 0.47, limestone)
  k.box(0, head + 0.145, 0.22, w, 0.29, 0.46, limestone)
  k.box(0, head + 0.306, 0.178, w, 0.038, 0.37, lead)
  const count = Math.round(w / 3.17)
  const span = w / count
  for (let i = 0; i < count; i++) {
    k.at(span * (i - (count - 1) / 2), (h + band) / 2, 0.44, 0, () => {
      casement(k, 0, 0.12, span * 0.627, 2.025, '#5c584f', 3)
      for (const s of [-1, 1]) k.box(span * 0.383 * s, 0, 0.109, span * 0.102, 2.957, 0.303, limestone)
      k.box(0, -1.249, 0.071, span * 0.66, 0.42, 0.123, '#838e91')
      k.box(0, -1.49, 0.116, span * 0.87, 0.142, 0.329, limestone)
    })
  }
}

// The high rooms straddle the slight turn at x372.86. Continue their
// line 5.31 m east to the downpipe. The shops below follow each exact
// mapped edge independently, with the previous entrance axes unchanged.
const overlap = 5.31
export default {
  id: 'w13219655',
  name: 'New Court · King Street shops',
  view: [348, -374, 344, -367.2, 3.3],
  shell: kingStreetShell,
  shopOpenings: [
    { from: [356.4, -367.54], to: [340.58, -368.07], head: 2.342, span: [0.516, 0.984] },
    { from: [372.86, -365.63], to: [356.4, -367.54], head: 2.342, span: [0.015, 0.985] },
  ],
  extra: christsNewCourt,
  facade(k, { w, h, x, z, yaw }) {
    // The south face of the cut lies inside the stepped court.
    if (w > 52 && Math.cos(yaw) > 0.98) return true
    if (Math.cos(yaw) > -0.96 || z >= -365 || w <= 6) return false
    if (x > 373) {
      const end = w - overlap
      k.at(-overlap / 2, 0, 0, 0, () => endWall(k, end, h))
      k.cyl(end - w / 2, 4.093, 0.201, 0.071, 0.071, 8.43, blue, 8)
      shop(k, w, w * 0.06, [-w / 2 + 0.71, 2.021, 4.19])
    } else if (x > 356) {
      const run = w + overlap
      const divisions = [0, 5.85, 13.88, run]
      for (let i = 0; i < 3; i++) {
        const span = divisions[i + 1] - divisions[i]
        const mid = w / 2 - divisions[i] - span / 2
        k.at(mid, 0, 0, 0, () => bay(k, span, 8.193, true))
        if (i > 0) {
          const seam = w / 2 - divisions[i]
          k.cyl(seam, 5.65, 0.188, 0.058, 0.058, 5.102, blue, 8)
          for (const s of [-1, 1]) k.rod(seam, 8.13, 0.198, seam + s * 0.821, 9.116, 0.911, 0.064, blue)
        }
      }
      k.at(-overlap / 2, 0, 0, 0, () => clerestory(k, run, 8.193, 9.28))
      shop(k, w, w * 0.06, [-4.978, -2.011, 3.745, 6.927], 'FLANNELS')
    } else if (x > 340) {
      k.at(-w / 4, 0, 0, 0, () => {
        bay(k, w / 2, h, false)
        clerestory(k, w / 2, h, 8.09)
        shop(k, w / 2, w * 0.03, [-2.45, 2.45])
      })
      k.at(w / 4, 0, 0, 0, () => {
        endWall(k, w / 2, h)
        shop(k, w / 2, -w * 0.115, [-3.183, 1.259, 3.438], 'MORRESI')
      })
    } else {
      endWall(k, w, h)
      shop(k, w, w * 0.06, [0.5 - w / 2, w / 2 - 0.5])
    }
    return true
  },
} satisfies BuildingDetail
