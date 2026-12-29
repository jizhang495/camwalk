import { terrainHeight } from '@camwalk/shared'
import type { Feature } from '../../geo'
import { foundationLevel } from '../foundations'
import { later, terrain, type Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'
import { silver } from './mottParts'
import { glazed, sheet, walls, type P3 } from './placeParts'
import { entrance, rails, reach, resonanceWall } from './places/plans/cavendishEast'
import { offset } from './yardPlan'

// w14473027 is separate from the six Cavendish II ranges being stripped.
// Curt1us, 5 December 2016. West bay spacing, joinery, blocks and blind
// drops estimated against the lane, eaves and W044-A (n1760077351).
// https://commons.wikimedia.org/wiki/File:Magnetic_Resonance_Research_Centre_West_Cambridge.jpg
// The July 2025 statement §§2–3 puts the east side against the bank.
// Retain the green roof, guard and existing flue. Positions of the latter
// two and the unseen returns remain estimates. Omit the proposed extension.
// https://docs.planning.org.uk/20250724/179/SZG7XDDXHAN00/py7hg0voxope8kdu.pdf
const dark = 'metal:#484f51',
  shadow = 'matte:#282723',
  timber = 'matte:#766b5f',
  frame = 'enamel:#85898b',
  pale = 'enamel:#c9bea9',
  gasket = 'matte:#433d33',
  joint = 'castConcrete:#847763',
  cap = 'castConcrete:#cdbb9d',
  stone = 'castConcrete:#f1d6a4'

function stretchers(k: Kit, left: number, right: number, z: number, top: number, rows: number, pier = false) {
  const pitch = pier ? right - left : 0.45
  for (let j = 0; j < rows; j++) {
    let a = left - (pier || j % 2 === 0 ? 0 : pitch / 2)
    for (; a < right; a += pitch) {
      const l = Math.max(left, a),
        r = Math.min(right, a + pitch)
      if (r - l > 0.02) panel(k, (l + r) / 2, top - 0.11 - j * 0.22, z + 0.006, r - l - 0.012, 0.208, stone)
    }
  }
}

// Four stretcher courses below a shallow coping. Recess the dark joints
// slightly. Only the ends of the lane fall below the fourth course.
function plinth(k: Kit, left: number, right: number, z: number, pier: boolean) {
  const x = (left + right) / 2,
    w = right - left
  k.box(x, 0.2, z / 2, w, 1.3, z, joint)
  const rows = right > 36 ? 6 : left < 8 || right > 29 ? 5 : 4
  stretchers(k, left, right, z, 0.85, rows, pier)
  panel(k, x, 0.854, z + 0.04, w, 0.026, shadow)
  k.box(x, 0.9, z / 2 + 0.02, w, 0.068, z + 0.046, cap)
}

function upper(k: Kit, x: number, w: number, bay: number) {
  const step = w / 3
  for (let j = 0; j < 3; j++) {
    const u = x + (j - 1) * step,
      index = 3 * bay + j
    // The near bank has the blinds down. Mix warm and sky reflections
    // across the other lights, with reveal shadows behind the metal lips.
    const closed = bay === 11 || index === 31 || index === 21
    const tint = closed ? 'glass:#eee0bd' : index % 3 === 2 ? 'glass:#aaa599' : 'glass:#c5b79e'
    windowGlass(k, u, 4.298, 0.023, step - 0.037, 1.342, index, false, tint)
    if (closed) {
      // Keep the slats close in value to the pane at glancing angles.
      for (let row = 0; row < 32; row++)
        panel(k, u, 3.664 + row * 0.041, 0.029, step - 0.05, 0.006, 'glass:#d6caae')
      panel(k, u + 0.24, 4.298, 0.031, 0.009, 1.335, 'glass:#ada797')
    }
    // Painted spandrels read much less blue than bare metal in shade.
    panel(k, u, 3.121, 0.0945, step - 0.068, 0.9, 'enamel:#959ea9')
    k.box(u - step / 2, 3.805, 0.057, 0.05, 2.392, 0.122, frame)
    panel(k, u - step / 2 + 0.031, 4.298, 0.067, 0.016, 1.34, 'matte:#a28766')
    panel(k, u + step / 2 - 0.029, 4.298, 0.044, 0.015, 1.34, gasket)
  }
  for (const y of [2.639, 3.603, 4.98]) k.box(x, y, 0.061, w, 0.057, 0.127, frame)
  k.box(x, 2.6, 0.146, w, 0.022, 0.141, 'enamel:#b8b3a7')
  panel(k, x, 3.64, 0.066, w - 0.032, 0.019, gasket)
}

// Only these three bays show furniture clearly. A shallow bench behind
// clear glass gives the cases and monitor parallax as the player walks.
function bench(k: Kit, x: number, bay: number) {
  const body = 'matte:#918f78',
    trim = 'matte:#bbb69e'
  k.box(x, 1.198, -0.143, 1.86, 0.045, 0.275, 'matte:#826749')
  if (bay === 11) {
    k.box(x, 1.069, -0.079, 1.82, 0.216, 0.128, body)
    k.box(x - 0.534, 1.421, -0.126, 0.426, 0.414, 0.226, trim)
    k.box(x - 0.534, 1.643, -0.111, 0.481, 0.043, 0.216, 'matte:#4c514e')
    k.box(x - 0.613, 1.446, -0.006, 0.033, 0.223, 0.025, gasket)
    k.box(x + 0.24, 1.636, -0.227, 0.517, 0.821, 0.11, 'matte:#746446')
    panel(k, x + 0.24, 1.93, -0.161, 0.414, 0.095, 'matte:#b89b69')
    k.box(x + 0.081, 1.313, -0.081, 0.058, 0.18, 0.059, 'matte:#bc6034')
    k.rod(x + 0.66, 1.225, -0.122, x + 0.472, 1.896, -0.129, 0.017, trim, 6)
  } else if (bay === 10) {
    k.box(x + 0.384, 1.421, -0.144, 0.046, 0.409, 0.05, shadow)
    k.box(x + 0.384, 1.537, -0.128, 0.469, 0.326, 0.072, body)
    panel(k, x + 0.384, 1.537, -0.088, 0.423, 0.282, 'matte:#111211')
    k.box(x - 0.456, 1.71, -0.211, 0.782, 0.023, 0.127, body)
  } else {
    k.box(x, 1.64, -0.201, 1.64, 0.029, 0.153, body)
    k.box(x + 0.158, 1.798, -0.205, 0.311, 0.289, 0.136, 'matte:#766c55')
    k.box(x - 0.583, 1.383, -0.136, 0.265, 0.316, 0.149, 'matte:#56574e')
  }
}

function lower(k: Kit, x: number, w: number, bay: number) {
  const vent = 0.32,
    pane = w / 2 - vent,
    clear = bay >= 9 && bay <= 11
  plinth(k, x - w / 2 + 0.08, x + w / 2 - 0.08, 0.138, false)
  if (clear) bench(k, x, bay)
  k.box(x, 1.599, 0.052, 0.087, 1.31, 0.11, pale)
  panel(k, x, 1.6, 0.111, 0.011, 1.244, gasket)
  for (const s of [-1, 1]) {
    const u = x + s * (w - vent) * 0.5,
      light = x + (s * pane) / 2
    if (clear) panel(k, light, 1.6, 0.034, pane - 0.044, 1.265, 'plateGlass:#847964')
    else windowGlass(k, light, 1.6, 0.021, pane - 0.044, 1.265, bay, true, 'glass:#65563c')
    for (const v of [pane, w / 2 - 0.02]) k.box(x + s * v, 1.6, 0.058, 0.046, 1.32, 0.12, pale)
    for (const v of [0.051, pane - 0.031]) panel(k, x + s * v, 1.6, 0.063, 0.016, 1.244, gasket)
    for (let j = 0; j < 18; j++) {
      const y = 0.969 + j * 0.071
      const l = u - 0.134,
        r = u + 0.134
      k.tri([l, y, 0.103], [r, y, 0.103], [r, y + 0.033, 0.043], 'metal:#ac9e82')
      k.tri([l, y, 0.103], [r, y + 0.033, 0.043], [l, y + 0.033, 0.043], 'metal:#ac9e82')
    }
    if ([0, 2, 8, 10].includes(bay))
      k.rod(x + 0.07 * s, 0.951, 0.161, x + (w / 2 - 0.09) * s, 2.291, 0.161, 0.009, silver, 5)
  }
  for (const y of [0.963, 2.241]) k.box(x, y, 0.077, w, 0.062, 0.17, pale)
  k.box(x, 0.946, 0.177, w, 0.016, 0.084, 'enamel:#cec2a9')
  panel(k, x, 0.976, 0.164, w, 0.011, gasket)
}

// Splayed shoulders cut down from the door head to the low blockwork.
// The return faces and shaded door are inferred behind the nearer cheek.
function lobby(k: Kit, left: number, right: number, foot: number) {
  const [a, b] = rails,
    h = 2.25
  for (const side of [-1, 1]) {
    const edge = side < 0 ? a : b,
      end = side < 0 ? left : right,
      shoulder = edge + side * 1.08,
      centre = (edge + end) / 2,
      span = Math.abs(end - edge)
    k.box(centre, 0.896, -0.04, span, 2.696, 0.245, 'concreteBlock:#d6c19f')
    k.box(edge + side * 0.06, 0.9, -0.139, 0.14, 2.7, 0.782, joint)
    k.at(edge - side * 0.01, 0, -0.139, (-side * Math.PI) / 2, () => stretchers(k, -0.39, 0.4, 0, h, 12))
    plinth(k, Math.min(edge, end), Math.max(edge, end), 0.252, false)
    const start = Math.min(edge, shoulder),
      stop = Math.max(edge, shoulder)
    k.box((start + stop) / 2, 1.59, 0.147, stop - start, 1.32, 0.236, joint)
    stretchers(k, start, stop, 0.265, h, 6)
    const lip = [shoulder, h, 0.265] as P3,
      toe = [end, 0.934, 0.265] as P3
    const front: P3[] = [[shoulder, 0.934, 0.265], toe, lip]
    const bevel: P3[] = [lip, toe, [end, 0.934, 0.06], [shoulder, h, 0.06]]
    sheet(k, side > 0 ? front : front.reverse(), 'concreteBlock:#e6cfa8')
    sheet(k, side > 0 ? bevel : bevel.reverse(), cap)
    for (let j = 1; j < 6; j++) {
      const width = ((end - shoulder) * j) / 6
      panel(k, shoulder + width / 2, h - j * 0.22, 0.271, Math.abs(width), 0.012, joint)
    }
    k.cyl(edge, foot + 0.88, 0.278, 0.054, 0.054, 0.024, gasket, 8, Math.PI / 2)
    k.cyl(edge, foot + 0.88, 0.291, 0.043, 0.043, 0.014, silver, 8, Math.PI / 2)
    k.rod(edge, foot + 0.88, 0.19, edge, foot + 0.88, reach - 0.058, 0.021, silver)
    k.rod(edge, foot + 0.88, reach - 0.058, edge, foot + 0.822, reach, 0.021, silver)
    k.rod(edge, foot + 0.822, reach, edge, foot - 0.2, reach, 0.021, silver)
  }
  k.at(entrance, 0, -0.517, 0, () => {
    panel(k, 0, 0.9, 0, b - a, 2.7, shadow)
    glazed(k, 0, foot, b - a - 0.22, h - foot, { frame, transom: 0.83, sill: '' })
    k.box(0, 2.282, 0.36, b - a, 0.07, 0.75, timber)
    k.box(0, foot - 0.04, 0.39, b - a, 0.078, 0.84, cap)
  })
  // Bulkhead, call box and plaque. The lettering cannot be resolved.
  k.at(a + 0.01, 0, -0.028, Math.PI / 2, () => {
    k.cyl(0, 1.955, 0.056, 0.146, 0.146, 0.12, shadow, 12, Math.PI / 2)
    k.cyl(0, 1.955, 0.12, 0.117, 0.117, 0.019, 'light:#f2cb87', 12, Math.PI / 2)
    for (const t of [0, Math.PI / 3, -Math.PI / 3]) k.box(0, 1.955, 0.134, 0.273, 0.013, 0.017, shadow, 0, 0, t)
    k.box(0, 1.58, 0.016, 0.17, 0.21, 0.026, 'matte:#fff6e6')
    k.cyl(0, 1.611, 0.032, 0.038, 0.038, 0.011, 'matte:#ad5b49', 10, Math.PI / 2)
    k.cyl(0, 1.611, 0.039, 0.025, 0.025, 0.009, 'matte:#fff6e6', 10, Math.PI / 2)
    for (const y of [1.53, 1.553]) panel(k, 0, y, 0.033, 0.113, 0.009, 'matte:#948877')
    k.box(0, 1.268, 0.032, 0.15, 0.266, 0.074, frame)
    panel(k, 0, 1.285, 0.074, 0.089, 0.126, shadow)
    panel(k, 0, 1.188, 0.075, 0.058, 0.031, pale)
  })
}

function west(k: Kit, w: number, foot: number) {
  const pitch = (w - 0.32) / 14,
    post = (i: number) => 0.16 + i * pitch
  // The ledger runs across the lobby. The shadow plane behind the
  // glazing stops at the jambs so the recess is open from the street.
  panel(k, w / 2, 3.815, 0, w, 3.09, shadow)
  panel(k, rails[0] / 2, 0.91, 0, rails[0], 2.72, shadow)
  panel(k, (post(9) + rails[1]) / 2, 0.91, 0, post(9) - rails[1], 2.72, shadow)
  panel(k, (w + post(12)) / 2, 0.91, 0, w - post(12), 2.72, shadow)
  panel(k, (post(9) + post(12)) / 2, 0.91, -0.31, pitch * 3, 2.72, 'matte:#4f402a')
  for (const x of [post(9), post(12)]) k.box(x, 0.91, -0.153, 0.13, 2.72, 0.314, shadow)
  for (const y of [0.913, 2.262]) k.box(post(9) + pitch * 1.5, y, -0.153, pitch * 3, 0.041, 0.33, gasket)
  k.box(w / 2, 2.44, 0.095, w, 0.346, 0.24, timber)
  sheet(
    k,
    [
      [0, 2.61, 0.22],
      [0, 2.27, 0.22],
      [w, 2.27, 0.22],
      [w, 2.61, 0.22],
    ],
    'weatheredOak:#81786d'
  )
  k.box(w / 2, 2.571, 0.231, w, 0.035, 0.036, 'matte:#998b77')
  k.box(w / 2, 2.293, 0.216, w, 0.021, 0.038, gasket)
  k.box(w / 2, 5.294, 0.43, w + 0.32, 0.13, 1.008, 'matte:#473e34')
  k.box(w / 2, 5.288, 0.948, w + 0.34, 0.144, 0.06, 'enamel:#b7a58e')
  k.box(w / 2, 5.224, 0.975, w + 0.34, 0.024, 0.033, 'matte:#766857')
  lobby(k, post(4), post(7), foot)
  later(k, function* () {
    for (let i = 0; i <= 14; i++) {
      const x = post(i)
      if (i < 14) {
        upper(k, x + pitch / 2, pitch - 0.16, i)
        if (i < 4 || i >= 7) lower(k, x + pitch / 2, pitch - 0.16, i)
      }
      k.box(x, 3.896, 0.135, 0.162, 2.674, 0.208, timber)
      panel(k, x, 3.9, 0.244, 0.161, 2.654, 'weatheredOak:#9a9385')
      for (const s of [-1, 1]) {
        panel(k, x + s * 0.073, 3.9, 0.248, 0.014, 2.654, 'matte:#ada08c')
        k.box(x + s * 0.075, 5.121, 0.461, 0.058, 0.22, 0.902, timber)
        panel(k, x + s * 0.075, 5.121, 0.918, 0.056, 0.22, 'weatheredOak:#928472')
      }
      if (i !== 5 && i !== 6) {
        plinth(k, x - 0.16, x + 0.16, 0.267, true)
        k.box(x, 1.768, 0.142, 0.22, 1.682, 0.28, timber)
        panel(k, x, 1.765, 0.287, 0.218, 1.65, 'weatheredOak:#6c6254')
        k.box(x, 2.457, 0.276, 0.283, 0.28, 0.102, timber)
        k.box(x, 2.321, 0.274, 0.28, 0.116, 0.058, timber, 0.56)
        for (const s of [-1, 1]) {
          panel(k, x + s * 0.054, 1.048, 0.293, 0.032, 0.032, shadow)
          panel(k, x + s * 0.066, 2.459 + s * 0.07, 0.332, 0.039, 0.039, gasket)
          panel(k, x + s * 0.066, 2.459 + s * 0.07, 0.336, 0.015, 0.015, pale)
        }
      }
      yield
    }
  })
}

// The lane w14474013 retains its own surface and centreline. Fill only
// the two strips of forecourt beside it. Leave the cycle junction clear.
export function aprons(k: Kit) {
  const tar = 'asphalt:#c6c1b7',
    at = (u: number, v: number) => offset(resonanceWall, u, v)
  terrain(k, () => {
    k.convexGround([at(-0.15, 0.89), at(37.3, 0.62), at(37.3, -0.08), at(-0.15, -0.08)], -0.028, tar)
    k.convexGround([at(0, 6.6), at(37.15, 6.6), at(38.55, 4.06), at(-0.8, 4.32)], -0.028, tar)
    // The narrow, dirty joint and worn edging stop at the entrance rails.
    // Both lie within the apron, below the walking plane.
    for (const [l, r] of [
      [0, rails[0]],
      [rails[1], 37.15],
    ]) {
      k.convexGround([at(l, 0.373), at(r, 0.373), at(r, 0.11), at(l, 0.11)], -0.022, 'asphalt:#76644d')
      for (let u = l; u < r - 0.04; u += 0.45) {
        const v = Math.min(u + 0.438, r)
        k.convexGround([at(u, 0.35), at(v, 0.35), at(v, 0.196), at(u, 0.196)], -0.016, 'castConcrete:#796d5a')
      }
    }
  })
}

function roof(k: Kit, top: P3[]) {
  sheet(k, top, 'grass:#74824b')
  const [a, b, c, d] = top
  // Set the rail back from the projecting west eaves. The existing
  // flue remains over the centre, seated on the corrected roof plane.
  const inset = (p: P3, q: P3): P3 => p.map((v, i) => v + 0.29 * (q[i] - v)) as P3
  const ring = [a, b, inset(c, b), inset(d, a)]
  ring.forEach(([x, y, z], i) => {
    const [X, Y, Z] = ring[(i + 1) % 4]
    for (const h of [0, 0.53, 1.05]) k.rod(x, y + h, z, X, Y + h, Z, h === 0 ? 0.16 : 0.037, silver, 6)
    const count = Math.round(Math.hypot(X - x, Z - z) / 2.3)
    for (let j = 0; j < count; j++) {
      const t = j / count
      k.box(x + t * (X - x), y + t * (Y - y) + 0.51, z + t * (Z - z), 0.07, 1.1, 0.07, silver)
    }
  })
  const x = (a[0] + c[0]) / 2,
    y = (a[1] + c[1]) / 2,
    z = (a[2] + c[2]) / 2
  k.cyl(x, y + 1.36, z, 0.2, 0.2, 2.82, silver, 12)
  for (const h of [0.42, 2.6]) k.cyl(x, y + h, z, 0.24, 0.24, 0.1, dark, 12)
}

export function resonance(k: Kit, site: Feature) {
  // EA 1 m DSM, west ~13.47 over an ~8.1 m lane above Cam, rising
  // towards the bank. Use the relative rise on the smoother game ground.
  const ground = (v: number) => terrainHeight(...offset(resonanceWall, entrance, v)),
    isolated = k.scope === 'building',
    floor = isolated ? 0 : ground(2.5) - foundationLevel(site),
    foot = isolated ? 0 : ground(0.25) - ground(2.5),
    heights = [6.18, 6.18, floor + 5.36, floor + 5.36]
  roof(
    k,
    site.points.map(([x, z], i): P3 => [x, heights[i], z])
  )
  walls(k, site, heights[0], ({ w }, base, i) => {
    if (i === 2) {
      k.at(-w / 2, floor, 0, 0, () => west(k, w, foot))
      return
    }
    const h = heights[i],
      H = heights[(i + 1) % 4]
    sheet(
      k,
      [
        [-w / 2, base, 0],
        [w / 2, base, 0],
        [w / 2, H, 0],
        [-w / 2, h, 0],
      ],
      'brick:#ac805e'
    )
    const n = Math.round(w / 3.9)
    for (let j = 0; j < n; j++) {
      const x = ((j + 0.5) / n - 0.5) * w
      if (i !== 0) glazed(k, x, 1.1, 2.05, 1.46, { frame: dark, transom: 0.66 })
      glazed(k, x, Math.min(4.21, h - 1.51, H - 1.51), w / n - 0.35, 1.39, { frame: dark, lights: 3 })
    }
  })
}
