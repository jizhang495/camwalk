import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { deck } from '../regional/accordiaParts'
import { panel } from '../wallPanel'
import { charcoal, ribbon, silver } from './scienceParkOfficeParts'
import { glazedEntrance } from './shopDisplays'
import { along } from './trinityCentreParts'

// Two low industrial blocks west of the arrival court. The X010 and
// X011 photographs show different cladding, opening lights and sills.
// https://docs.planning.org.uk/20251113/179/T593O7DXFI200/7wa125726vgc6uv5.pdf#page=32
export const workshopRoof = 'metal:#8a9090',
  parapet = 4.16
const blue = 'metal:#24539b',
  black = 'metal:#272c32',
  face = 'metal:#b2b9bb'

function head(k: Kit, w: number, low: number, fine: boolean, detail: boolean) {
  const h = parapet - low,
    y = low + h / 2
  k.box(w / 2, y, -0.049, w, h, 0.214, fine ? face : 'ribbedMetal:#bebfb9')
  k.box(w / 2, parapet, 0.044, w + 0.081, 0.089, 0.237, silver)
  k.box(w / 2, low, 0.052, w + 0.051, 0.058, 0.193, black)
  if (!detail) return
  if (fine) {
    // Narrow horizontal folds. The vertical seam lines up with the
    // jamb every fourth module. The safety rail stands behind the rim.
    for (let j = 1; j < 34; j++)
      panel(
        k,
        w / 2,
        low + (j * h) / 34,
        0.064,
        w,
        j === 17 ? 0.025 : 0.012,
        j === 17 ? black : 'metal:#868f94'
      )
    for (let j = 0; j < 6; j++) k.box((j * w) / 6, y, 0.059, 0.033, h, 0.044, silver)
    for (let i = 0; i < 11; i++)
      k.box(0.291 + (i * (w - 0.582)) / 10, parapet + 0.451, -0.717, 0.04, 0.922, 0.04, charcoal)
    for (const a of [0.46, 0.879]) k.box(w / 2, parapet + a, -0.717, w - 0.56, 0.041, 0.04, charcoal)
  } else {
    // Deep vertical ribs. Short return panels around the alarm box.
    const n = Math.round(w / 0.147)
    for (let j = 0; j <= n; j++) k.box((w * j) / n, y, 0.067, 0.055, h, 0.091, silver)
    k.box(5.651, low + 0.329, 0.192, 0.336, 0.418, 0.148, '#dccc7d')
    k.box(5.651, low + 0.109, 0.184, 0.201, 0.047, 0.118, '#605747')
    k.box(1.32, low + 0.861, 0.122, 0.508, 0.4, 0.065, charcoal)
    for (let i = 0; i < 5; i++) k.box(1.32, low + 0.702 + i * 0.079, 0.167, 0.493, 0.034, 0.081, silver)
  }
}

// A glimpse of the vestibule through shut doors. Screen the rest of the
// workspace. Positions and furniture are estimates, especially at 28.
function lobby(k: Kit, x: number, w: number, h: number, tint: string) {
  k.at(x, 0, 0, 0, () => {
    k.box(0, -0.348, -1.746, w + 0.064, 0.92, 3.62, 'castConcrete:#999895')
    k.box(0, h + 0.112, -1.748, w, 0.226, 3.51, '#d9d8d2')
    k.box(0, h / 2, -3.453, w, h, 0.131, '#9a9d9a')
    for (const s of [-1, 1]) k.box(s * (w / 2 - 0.04), h / 2, -1.731, 0.087, h, 3.456, '#c2c6c0')
    k.at(0, 0.109, 0.025, 0, () => glazedEntrance(k, w, h - 0.11, tint, true, true))
    k.box(0.117, 0.592, -2.527, w * 0.72, 0.961, 0.523, 'wood:#967451')
    k.box(0.117, 1.093, -2.527, w * 0.74, 0.057, 0.571, '#deded2')
    k.box(0.357, 1.294, -2.57, 0.569, 0.319, 0.066, charcoal)
    k.box(0, h - 0.02, -1.452, 1.096, 0.043, 0.262, 'light:#f1ece0')
  })
}

function lower(k: Kit, w: number, i: number, unit: 28 | 31, wall: string, high: number) {
  const trim = unit === 28 ? blue : black,
    base = unit === 28 ? 0.767 : 0.985
  const n = Math.max(1, Math.round(w / 1.124)),
    step = w / n
  // Door to the second block lines up with the end of w1254005614.
  const entry = unit === 28 && i === 1 ? 3 : unit === 31 && i === 3 ? 12 : 0
  function run(l: number, r: number) {
    const span = (r - l) * step,
      mid = ((l + r) * step) / 2
    k.box(mid, (base - 0.99) / 2, -0.086, span, base + 0.99, 0.205, wall)
    ribbon(k, l * step, r * step, base, high, r - l, trim)
    k.box(mid, base, 0.069, span, 0.073, 0.151, trim)
    // The service elevation of 31–35 has several blinds lowered behind
    // the glass. Keep the dark reflections between the narrow slats.
    if (unit === 31 && i === 2) {
      for (let j = l; j < r; j++) {
        if (j % 5 === 1) continue
        const drop = [14, 11, 8, 17][j % 4]
        for (let t = 0; t < drop; t++)
          panel(k, (j + 0.5) * step, high - 0.081 - t * 0.081, 0.014, step - 0.057, 0.028, 'glass:#79817c')
      }
    }
    if (unit === 28 && i === 1) {
      for (let j = l; j < r; j++) {
        k.box((j + 0.5) * step, high - 0.439, 0.029, step, 0.072, 0.057, blue)
        k.box(j * step, (base + high) / 2, 0.052, 0.053, high - base, 0.043, blue)
      }
    }
  }
  if (entry) {
    run(0, entry - 1)
    lobby(k, entry * step, 2 * step, high, trim)
    run(entry + 1, n)
  } else run(0, n)
}

export function workshop(k: Kit, p: Vec2[], unit: 28 | 31, wall: string) {
  const fine = unit === 28,
    side = fine ? 1 : 2,
    high = fine ? 2.385 : 2.456
  deck(k, p, parapet, workshopRoof)
  for (let i = 0; i < p.length; i++)
    along(k, p[i], p[(i + 1) % p.length], (w) => {
      head(k, w, high, fine, i === side)
      lower(k, w, i, unit, wall, high)
      if (i !== side) return
      // Raised services visible on the 2022 Environment Agency TL4560
      // 1 m surface. Individual ducts and housings are approximate.
      const z = fine ? -29.61 : -10.98
      for (const x of fine ? [9.71, 14.23, 18.21] : [4.51, 9.309]) {
        k.box(x, parapet + 0.416, z, 2.673, 0.876, 4.258, 'ribbedMetal:#909798')
        k.box(x, parapet + 0.88, z, 2.831, 0.073, 4.396, workshopRoof)
        k.cyl(x, parapet + 1.041, z + 0.443, 0.696, 0.715, 0.252, charcoal, 12)
      }
    })
  return true
}
