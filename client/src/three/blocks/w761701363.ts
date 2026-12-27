import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import { foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../roadPlan'
import type { BuildingDetail } from './types'

// Facing Granta Place. The big slate ramp over the drive in the 2016
// appraisal has given way to glass and a metal canopy.
// https://www.greatercambridgeplanning.org/media/s2poqswe/granta-place.pdf
// https://hospitalitysnapshots.com/projects/20036/cambridge-graduate-hotel/
// https://www.visitcambridge.org/place/graduate-cambridge/
const gault = 'stock:#e0c7a4',
  slate = 'slate:#898784',
  bronze = 'metal:#735540',
  joinery = 'enamel:#423635',
  rail = 'enamel:#873432',
  concrete = 'stone:#c4ab8c',
  zinc = 'metal:#857e74'
const lights = ['glass:#43555a', 'glass:#556066', 'glass:#3e4a51', 'glass:#635d59']
const ledge = 10.28,
  ridge = 16.65,
  flat = 13.9,
  pool = 8.045

function lobby(k: Kit, w: number) {
  const step = 0.418,
    bay = (w - 0.54) / 6
  k.box(0, 1.859, 0.019, w - 0.41, 2.94, 0.063, 'glass:#364444')
  for (let i = -3; i <= 3; i++) {
    const x = i * bay
    if (i) k.box(x, 1.886, 0.102, 0.096, 2.98, 0.162, bronze)
    if (Math.abs(i) === 3) k.box(x, 1.716, 0.039, 0.31, 3.274, 0.229, 'portland:#e0d6bf')
  }
  for (const y of [2.725, 3.35]) k.box(0, y, 0.131, w - 0.37, 0.097, 0.167, bronze)
  k.box(0, 0.266, 0.086, w - 0.42, 0.303, 0.262, 'portland:#aea69b')
  for (const s of [-1, 1]) {
    k.box(s * 0.475, 1.555, 0.075, 0.932, 2.278, 0.042, 'glass:#283538')
    k.box(s * 0.92, 1.55, 0.123, 0.063, 2.27, 0.064, bronze)
    k.box(s * 0.61, 1.445, 0.144, 0.633, 0.052, 0.045, 'metal:#d2ad69')
    // Facets of the revolving door drum, tucked under the projecting brow.
    k.box(s * 1.166, 1.542, 0.148, 0.454, 2.25, 0.065, 'glass:#586362', 0, s * 0.28)
    k.box(s * 1.385, 1.55, 0.115, 0.076, 2.28, 0.098, bronze)
    k.box(s * 2.8, 1.468, 0.104, 0.043, 0.598, 0.118, 'metal:#cda968')
  }
  k.box(0, 1.55, 0.144, 0.057, 2.27, 0.048, bronze)
  k.box(0, step + 0.036, 0.17, 2.82, 0.082, 0.243, bronze)
  k.box(0, 2.904, 0.225, 2.98, 0.38, 0.593, bronze)
  k.box(0, 3.231, 0.763, w - 0.54, 0.13, 1.56, 'metal:#46342b')
  k.box(0, 3.244, 1.523, w - 0.41, 0.205, 0.104, bronze)
  for (const x of [-2.47, 0, 2.47]) k.box(x, 3.58, 1.461, 0.047, 0.594, 0.061, bronze)
  k.sign(0, 3.715, 1.539, 5.86, 0.831, 'Graduate Hotels', 'transparent', '#e8c574', 0, {
    font: 'Georgia,serif',
    weight: 600,
    raised: true,
    border: false,
    height: 0.78,
  })
  // Sloping upper glass and standing seams, with a stone surround.
  const reach = 1.386,
    run = ledge - 3.316,
    angle = -Math.atan(reach / run),
    pitch = Math.hypot(reach, run)
  k.box(0, ledge - run / 2, reach / 2 + 0.04, w - 0.51, pitch, 0.094, 'glass:#54646b', angle)
  for (let i = -3; i <= 3; i++)
    k.box(
      i * bay,
      ledge - run / 2,
      reach / 2 + 0.102,
      Math.abs(i) === 3 ? 0.29 : 0.065,
      pitch,
      0.149,
      Math.abs(i) === 3 ? concrete : bronze,
      angle
    )
  for (const t of [0.31, 0.64, 0.988])
    k.box(0, ledge - run * t, reach * t + 0.122, w - 0.366, 0.052, 0.145, bronze, angle)
  for (const x of [-3 * bay, 3 * bay])
    k.tri([x, 3.32, 0], [x, 3.32, reach + 0.076], [x, ledge, 0], concrete, [
      [0, 0],
      [reach, 0],
      [0, run],
    ])
}

function windowPair(k: Kit, x: number, y: number, w: number, h: number, shade: number, frame = joinery) {
  k.box(x, y, 0.048, w + 0.134, h + 0.135, 0.117, frame)
  k.box(x, y, 0.119, w, h, 0.038, lights[shade % 4])
  k.box(x, y, 0.147, 0.056, h, 0.047, frame)
}

// Large restaurant windows and the projecting band below the balconies.
// Break up the curtain wall with piers at the meeting of adjacent pairs.
function screen(k: Kit, w: number, n: number, base: number, entry = -1) {
  const dx = (w - 0.48) / n,
    top = 3.21
  k.box(0, (top + base) / 2, 0.025, w - 0.401, top - base, 0.064, 'glass:#354947')
  k.box(0, top + 0.199, 0.116, w - 0.055, 0.39, 0.395, concrete)
  k.box(0, 2.694, 0.128, w - 0.38, 0.078, 0.146, joinery)
  k.box(0, (base - 0.236) / 2, 0.084, w - 0.381, base + 0.236, 0.192, 'stone:#998574')
  for (let i = 0; i <= n; i++) {
    const x = (i - n / 2) * dx,
      pier = i % 2 === 0 || i === n
    k.box(
      x,
      (top + base) / 2,
      pier ? 0.101 : 0.086,
      pier ? 0.254 : 0.078,
      top - base,
      0.215,
      pier ? concrete : joinery
    )
    if (i === n) continue
    k.box(x + dx / 2, (top + base) / 2, 0.1, 0.066, top - base, 0.1, joinery)
    if (i === entry)
      for (const s of [-1, 1]) {
        k.box(x + dx / 2 + s * 0.127, 1.18, 0.17, 0.048, 0.639, 0.078, 'metal:#ccab78')
        k.box(x + dx / 2 + s * 0.601, 1.41, 0.081, 0.066, 2.54, 0.093, joinery)
      }
  }
}

// The red guards span several openings. Keep them continuous where the
// balconies meet, with shorter guards on the projecting Granta Place bays.
function balcony(k: Kit, x: number, y: number, w: number, d: number) {
  k.box(x, y - 0.108, d / 2, w, 0.39, d + 0.068, concrete)
  for (const rise of [0.28, 0.61, 0.94]) k.box(x, y + rise, d - 0.064, w - 0.058, 0.067, 0.076, rail)
  for (const s of [-1, 1]) {
    const u = x + s * (w / 2 - 0.074)
    k.box(u, y + 0.506, d - 0.073, 0.063, 0.921, 0.066, rail)
    k.box(u, y + 0.942, d / 2, 0.068, 0.061, d, rail)
  }
}

// A dormer is set into the slope. Its triangular sides return to the
// actual slate plane, at half a metre of run per metre of rise.
function dormer(k: Kit, x: number, y: number, z: number, w: number, shade: number) {
  k.box(x, y + 0.854, z, w, 1.69, 0.085, joinery)
  k.box(x, y + 0.85, z + 0.042, w - 0.121, 1.5, 0.037, lights[shade % 4])
  k.box(x, y + 0.849, z + 0.083, 0.059, 1.585, 0.065, joinery)
  k.box(x, y + 0.102, z + 0.003, w + 0.056, 0.239, 0.199, rail)
  k.box(x, y + 1.705, z - 0.405, w + 0.089, 0.11, 1.041, slate)
  for (const s of [-1, 1]) {
    // Set the cheeks inside the frame, with the sill projecting past both.
    const u = x + s * (w / 2 - 0.021)
    k.tri([u, y - 0.06, z], [u, y + 1.7, z], [u, y + 1.7, z - 0.94], '#514548', [
      [0, 0],
      [0, 1.76],
      [0.94, 1.76],
    ])
  }
}

function rooms(k: Kit, w: number, n: number, fen = false) {
  const dx = (w - 0.455) / n
  if (fen) {
    // The east range has a second, low skirt of slate above tall slit windows.
    k.box(0, 5.102, 0.84, w, 3.726, 0.097, slate, -Math.atan(0.5))
    for (const s of [-1, 1])
      k.tri([(s * w) / 2, 3.461, 0], [(s * w) / 2, 3.461, 1.726], [(s * w) / 2, 6.761, 0], slate, [
        [0, 0],
        [1.726, 0],
        [0, 3.3],
      ])
    k.box(0, 3.483, 0.823, w + 0.081, 0.133, 1.93, zinc)
  } else screen(k, w, n, 0.167, Math.floor(n / 2))
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5 - n / 2) * dx,
      ww = dx * 0.699
    if (fen) {
      k.box(x, 2, 0.066, 0.87, 2.325, 0.146, joinery)
      k.box(x, 2, 0.149, 0.664, 2.11, 0.043, lights[i % 4])
      k.box(x, 1.982, 0.176, 0.042, 2.117, 0.056, joinery)
      dormer(k, x, 3.958, 1.443, ww * 0.848, i + 1)
    } else windowPair(k, x, 5.077, ww, 2.199, i)
    windowPair(k, x, 8.526, ww, 2.139, i + 1)
    dormer(k, x, ledge + 0.521, -0.22, ww * 0.941, i + 2)
  }
  for (let i = 0; i < n; i += 3) {
    const count = Math.min(n - i, 3)
    const x = dx * (i + (count - n) / 2),
      width = dx * count - 0.42
    if (!fen) balcony(k, x, 3.921, width, 0.686)
    balcony(k, x, 7.372, width, fen ? 0.382 : 0.984)
    if (i) {
      const u = (i - n / 2) * dx
      k.box(u, 13.451, -1.469, 0.268, 7.261, 0.404, slate, -Math.atan(0.5))
    }
  }
  k.box(0, 13.649, -1.584, w + 0.09, 0.207, 0.407, slate)
  k.box(0, ledge - 0.012, 0.121, w + 0.17, 0.157, 0.418, zinc)
}

// The older, flat-topped wing retained its dark tile band. Set the
// added floor and the roof plant apart with paler metal and framing.
function oldWing(k: Kit, w: number, n: number, overPool = false) {
  const low = overPool ? pool : 7.252
  k.box(0, (low + 10.356) / 2, 0.03, w, 10.356 - low, 0.105, '#71493e')
  k.box(0, 12.056, 0.039, w, 3.346, 0.115, zinc)
  k.box(0, 13.807, 0.046, w + 0.089, 0.167, 0.216, 'metal:#5e5c57')
  if (!n) return
  const dx = (w - 0.62) / n
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5 - n / 2) * dx
    for (let j = overPool ? 1 : 0; j < 3; j++)
      k.at(x, overPool && j === 1 ? 9.051 : 5.455 + j * 3.247, 0.072, 0, () =>
        windowPair(k, 0, 0, Math.min(2.324, 0.613 * dx), 1.594, i + j, '#d6d2c8')
      )
  }
}

function leisure(k: Kit, w: number, i: number) {
  k.box(0, pool - 0.113, 0.032, w, 0.218, 0.231, zinc)
  if (i === 3 || i === 5) {
    screen(k, w, 5, 0.32)
    for (let j = -2; j <= 2; j++) {
      const x = (j * w) / 5.17
      windowPair(k, x, 5.866, 2.713, 2.088, j + 3)
      k.box(x, 4.702, 0.093, 2.935, 0.128, 0.247, concrete)
    }
  } else if (i === 4) {
    screen(k, w * 0.802, 5, 0.451)
    for (const s of [-1, 1]) k.box(s * w * 0.443, 5.941, 0.058, 0.825, 2.565, 0.135, joinery)
  } else if (i === 1 || i === 7) {
    screen(k, w, i === 1 ? 4 : 3, 0.084, 1)
    k.box(0, 5.846, 0.042, w - 0.94, 1.868, 0.112, 'glass:#43565c')
    for (let j = -2; j <= 2; j++) k.box((j * (w - 0.94)) / 5, 5.846, 0.112, 0.074, 1.904, 0.075, bronze)
  }
}

function forecourt(k: Kit, w: number, i: number) {
  const n = i === 30 || i === 28 ? 3 : 2
  if (i === 30 || i === 24) {
    for (let j = 0; j <= n; j++)
      k.cyl((j / n - 0.5) * (w - 0.512), 1.822, 0.024, 0.193, 0.193, 3.687, concrete, 8)
    k.box(0, 3.612, 0.368, w, 0.296, 0.931, concrete)
  } else if (i !== 31) screen(k, w, n, 0.621)
  for (let j = 0; j < n; j++) {
    const x = ((j + 0.5 - n / 2) * (w - 0.56)) / n
    for (let row = 0; row < 2; row++) {
      if (i === 30 && ((row === 0 && j === 0) || (row === 1 && j === 2))) continue
      const y = 5.254 + row * 3.282,
        width = Math.min(2.69, (w - 0.56) / n - 0.778)
      windowPair(k, x, y, width, 2.021, j + row)
      if (i === 30 || i === 28 || i === 24) balcony(k, x, y - 1.037, width + 0.285, 0.739)
    }
  }
}

function serviceWing(k: Kit, w: number, i: number) {
  const bays = i === 9 || i === 38 ? 4 : i === 12 ? 3 : w > 4.21 ? 1 : 0
  oldWing(k, w, bays)
  if (i >= 10 && i < 20) {
    k.box(0, 1.679, 0.022, w, 3.89, 0.068, 'brick:#9d5b48')
    k.box(0, 3.636, 0.069, w, 0.16, 0.212, concrete)
    if (w > 4.4) {
      k.box(-w * 0.187, 2.694, 0.087, 1.74, 0.526, 0.083, 'metal:#3c3836')
      for (const y of [2.55, 2.704, 2.858]) k.box(-w * 0.187, y, 0.15, 1.664, 0.049, 0.096, zinc)
      if (i === 12 || i === 18) {
        k.box(w * 0.287, 1.172, 0.081, 2.141, 2.583, 0.103, 'metal:#675950')
        k.box(w * 0.287, 1.172, 0.151, 0.053, 2.536, 0.061, joinery)
      }
    }
  } else if (bays) screen(k, w, bays, 0.111, i === 9 ? 2 : -1)
}

type Point = [number, number, number]
function cap(k: Kit, p: Vec2[], height: number, tint: string) {
  const top = p.map(([x, z]): Point => [x, height, z])
  for (const [a, b, c] of ShapeUtils.triangulateShape(
    p.map(([x, z]) => new Vector2(x, z)),
    []
  ))
    k.tri(top[a], top[c], top[b], tint)
}

export default {
  id: 'w761701363',
  name: 'Graduate by Hilton Cambridge',
  aliases: ['Graduate Cambridge', 'Garden House Hotel'],
  view: [-63.6, 353.48, -61.9, 364.35, 4.23],
  eaves: ledge,
  roofRise: ridge - ledge,
  wall: gault,
  roof: slate,
  mass(k, site) {
    const p = site.points,
      level = foundationLevel(site)
    // The last eight metres of the second west front belong to the
    // flat-topped wing. The former pool footprint now has rooms above it.
    const joint: Vec2 = [p[37][0] + 0.803 * (p[38][0] - p[37][0]), p[37][1] + 0.803 * (p[38][1] - p[37][1])]
    const main = [...p.slice(20, 38), joint],
      south = [...p.slice(8, 21), joint, ...p.slice(38), p[0], p[1]]
    const spa = p.slice(1, 9)
    function side(a: Vec2, b: Vec2, bottom: number, top: number, material: string, draw?: (w: number) => void) {
      const w = length(a, b)
      k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
        k.box(0, (top + bottom) / 2, -0.107, w + 0.032, top - bottom, 0.214, material)
        draw?.(w)
      })
    }
    // Every exposed elevation follows the original footprint down to grade.
    for (const [i, a] of p.entries()) {
      const b = p[(i + 1) % p.length],
        low = k.scope === 'building' ? -0.12 : wallFooting(a, b, level, -0.12)
      const h = i >= 1 && i < 8 ? pool : i >= 20 && i <= 37 ? ledge : flat
      side(a, b, low, h, i >= 1 && i < 8 ? 'stock:#dacaaf' : gault, (w) => {
        if (i >= 1 && i < 8) leisure(k, w, i)
        else if (i === 35 || i === 37) {
          const run = i === 35 ? w : length(a, joint)
          k.at((run - w) / 2, 0, 0, 0, () => {
            rooms(k, run, i === 35 ? 10 : 8)
            if (i === 37)
              for (let j = -1; j <= 1; j++)
                k.box(j * 3.43, 14.502, -2.032, 2.529, 0.83, 0.134, 'glass:#323d48', -Math.atan(0.5))
          })
          if (i === 37)
            k.at(run / 2, 0, 0, 0, () => {
              k.box(0, (ledge + flat) / 2, -0.107, w - run, flat - ledge, 0.214, gault)
              screen(k, w - run, 2, 0.158)
              oldWing(k, w - run, 2)
            })
        } else if (i === 29) lobby(k, w)
        else if (i === 22) rooms(k, w, 5, true)
        else if ([24, 28, 30, 31, 36].includes(i)) forecourt(k, w, i)
        else if (i < 20 || i >= 38) serviceWing(k, w, i)
        else if (i === 20) {
          k.box(0, 1.646, 0.041, w, 3.89, 0.098, 'brick:#a96d5a')
          k.box(0, 3.635, 0.065, w, 0.16, 0.21, concrete)
          windowPair(k, 0, 5.462, 2.086, 1.486, 2)
          windowPair(k, 0, 8.667, 1.968, 1.486, 3)
        }
      })
    }
    cap(k, spa, pool, 'metal:#807973')
    cap(k, south, flat, 'metal:#807a73')
    side(p[1], p[8], pool, flat, gault, (w) => oldWing(k, w, 2, true))
    // Slide the last two hip corners along the joint with the lower flat roof.
    // The two long slate planes follow the dormer rows on the fen and river.
    const crown = main.map(([x, z], j): Vec2 => {
      const i = 20 + j
      if (i === 20 || i === 38) {
        const t = ((i === 20 ? -1 : 1) * 3.236) / length(p[20], joint)
        return [x + t * (p[20][0] - joint[0]), z + t * (p[20][1] - joint[1])]
      }
      const east = i >= 35 ? 3.185 : i >= 32 ? 0 : -3.185
      const south = (i >= 32 && i <= 35) || i === 29 || i === 30 ? 3.185 : 0
      return [x + east * 0.963 + south * 0.269, z - east * 0.269 + south * 0.963]
    })
    main.forEach(([x, z], i) => {
      const next = (i + 1) % main.length,
        [u, v] = main[next],
        [r, t] = crown[i],
        [s, l] = crown[next]
      const a: Point = [x, ledge, z],
        b: Point = [u, ledge, v],
        c: Point = [s, ridge, l],
        d: Point = [r, ridge, t]
      const finish = [21, 23, 25, 27, 32, 33, 36, 38].includes(i + 20) ? gault : slate
      const w = length(main[i], main[next]),
        h = Math.hypot(ridge - ledge, x - r, z - t)
      k.tri(a, b, c, finish, [
        [0, 0],
        [w, 0],
        [w, h],
      ])
      k.tri(a, c, d, finish, [
        [0, 0],
        [w, h],
        [0, h],
      ])
    })
    cap(k, crown, ridge, 'metal:#7e7772')
    k.box(-65.2, 14.943, 433.9, 10.8, 2.151, 5.038, zinc, 0, 0.271)
    return true
  },
} satisfies BuildingDetail
