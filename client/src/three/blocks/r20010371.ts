import { terrainHeight } from '@camwalk/shared'
import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { panel, reveal, shelf, type Point } from '../regional/eddingtonElevations'
import {
  avenue,
  buff,
  chalk,
  cricketFront,
  deck,
  entrance,
  floor,
  frame,
  ground,
  light,
  rail,
  southLight,
  top,
} from './eddingtonGallery'
import type { BuildingDetail } from './types'

// Pollard Thomas Edwards' Lot M3, between Eddington Avenue and Storey's
// Field. The January 2026 brochure has floor plans, an avenue elevation
// and illustrative renders of the cricket front, south corner and gallery.
// https://pollardthomasedwards.com/what-we-do/index/lot-m3-eddington-north-west-cambridge/
// https://theicon-eddington.co.uk/wp-content/uploads/The-Icon-Brochure-LR-2-2-26.pdf
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.20_LANDSCAPE-STRATEGY_MARCH-2026-1-30.pdf#page=28
function cap(k: Kit, ring: Vec2[], height: number, hole?: Vec2[]) {
  const vectors = (points: Vec2[]) => points.map(([x, z]) => new Vector2(x, z))
  const points = [...ring, ...(hole ?? [])].map(([x, z]): Point => [x, height, z])
  for (const [a, b, c] of ShapeUtils.triangulateShape(vectors(ring), hole ? [vectors(hole)] : [])) {
    k.tri(points[a], points[c], points[b], hole ? 'flags:#c0b197' : '#99958d')
  }
}

function edges(k: Kit, ring: Vec2[], paint: (i: number, w: number) => void) {
  ring.forEach(([x, z], i) => {
    const [u, v] = ring[(i + 1) % ring.length]
    k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(z - v, u - x), () => paint(i, Math.hypot(u - x, v - z)))
  })
}

function penthouseBays(k: Kit, w: number, level: number) {
  const n = Math.round(w / 3.7)
  for (let j = 0; j < n; j++) {
    const x = w * ((j + 0.5) / n - 0.5)
    // Extend the projecting bay's soffit 40 mm below the garden deck.
    if (level === 0) k.box(x, deck + floor / 2 - 0.02, 0.362, w / n - 0.01, floor + 0.04, 0.756, buff)
    light(k, x, deck + floor * level + 0.147, w / n - 0.822, 2.36, 3, level ? 0 : 0.74, 0.182)
  }
}

function tower(k: Kit, ring: Vec2[], front: number, gardenSide?: number) {
  cap(k, ring, top)
  edges(k, ring, (i, w) => {
    panel(k, 0, (top + deck) / 2, 0, w, top - deck, i === gardenSide ? chalk : buff)
    if (i !== front) return
    for (const level of [0, 1]) penthouseBays(k, w, level)
  })
}

const along = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
const upperEnd = 0.46,
  returnEnd = 0.56,
  terraceEnd = 0.68

// John Sutton, 30 May 2025, https://www.geograph.org.uk/photo/8060549.
// The high parapet ends about 7.4 m from the notch. It returns one bay
// before widening. Interpolate across the skew end, keeping the court
// and the two original floor levels, with the field lights on the returns.
function southTower(k: Kit, p: Vec2[], q: Vec2[]) {
  const corner = (u: number, v: number) => along(along(p[7], p[8], u), along(q[7], p[9], u), v)
  const a = corner(upperEnd, 0),
    b = corner(upperEnd, 0.2),
    c = corner(returnEnd, 0.2),
    d = corner(returnEnd, 1),
    e = corner(terraceEnd, 0),
    f = corner(terraceEnd, 1)
  const lower = [p[6], p[7], a, e, f, d, q[7], q[8], q[9]]
  const upper = [p[6], p[7], a, b, c, d, q[7], q[8], q[9]]
  const terrace = deck + floor
  cap(k, [a, e, f, d, c, b], terrace)
  cap(k, upper, top)
  edges(k, lower, (i, w) => {
    if (i === 2) {
      // The small glazed recess below the first return is visible just
      // over a broad brick sill. Its depth is estimated from the shadow.
      const bay = (w * (returnEnd - upperEnd)) / (terraceEnd - upperEnd)
      const x = (bay - w) / 2
      const sill = deck + 1.21,
        lintel = deck + 2.47
      panel(k, bay / 2, deck + floor / 2, 0, w - bay, floor, buff)
      panel(k, x, (deck + sill) / 2, 0, bay, sill - deck, buff)
      panel(k, x, (lintel + terrace) / 2, 0, bay, terrace - lintel, buff)
      reveal(k, x, (sill + lintel) / 2, bay, lintel - sill, -0.5, 0, buff)
      light(k, x, sill, bay, lintel - sill, 2, -0.63, 0.13, 'glass:#819fae')
    } else panel(k, 0, deck + floor / 2, 0, w, floor, buff)
    if (i === 3) penthouseBays(k, w, 0)
    if (i >= 2 && i <= 4) {
      k.box(0, terrace + 0.49, -0.1, w, 0.98, 0.2, buff)
      k.box(0, terrace + 0.996, -0.098, w, 0.05, 0.244, frame)
    }
  })
  edges(k, upper, (i, w) => {
    panel(k, 0, (top + terrace) / 2, 0, w, top - terrace, buff)
    k.box(0, top, -0.09, w, 0.071, 0.238, frame)
    if (i === 2 || i === 4) penthouseBays(k, w, 1)
  })
}

// Three bridges cross the long, open slot. Locate their ends on the
// actual skew gallery walls, which diverge toward the south.
function bridges(k: Kit, q: Vec2[]) {
  for (const z of [-1579.8, -1550.43, -1521.04]) {
    const at = (a: Vec2, b: Vec2) => a[0] + ((z - a[1]) * (b[0] - a[0])) / (b[1] - a[1])
    const l = at(q[0], q[1]),
      r = at(q[4], q[5])
    k.box((l + r) / 2, deck - 0.146, z, r - l + 0.1, 0.285, 1.57, frame)
    for (const side of [-1, 1]) {
      rail(k, (l + r) / 2, deck, r - l, z + side * 0.76)
      k.box((l + r) / 2, deck + 1.043, z + side * 0.76, r - l, 0.064, 0.069, frame)
    }
  }
}

function roofGarden(k: Kit) {
  // East wing roof between the penthouses. Keep the planted strips
  // behind the notched front and clear of the bridge heads.
  for (const x of [-26, -11, 3, 18]) {
    k.box(x, deck + 0.246, -8.22, 10.45, 0.481, 2.86, 'stone:#dad2bd')
    k.box(x, deck + 0.632, -8.22, 10.17, 0.38, 2.59, 'foliage:#8c964b')
    for (const s of [-1, 1]) k.ball(x + 3.6 * s, deck + 1.145, -8.16, 0.77, 1.13, 0.76, 'foliage:#879854')
  }
  for (const x of [-15.57, 14.01]) {
    k.box(x, deck + 1.63, -14.17, 7.58, 3.269, 3.89, chalk)
    k.box(x, deck + 3.291, -14.17, 7.62, 0.065, 3.94, frame)
  }
  for (const x of [-26, -11, 18]) {
    for (const s of [-1, 1])
      for (const z of [-10.24, -12.77]) k.box(x + s * 1.39, deck + 1.278, z, 0.084, 2.565, 0.084, '#83654a')
    for (let i = -3; i <= 3; i++) k.box(x + i * 0.472, deck + 2.635, -11.496, 0.106, 0.165, 2.98, '#936c44')
    for (const s of [-1, 1]) k.box(x + s * 1.39, deck + 2.49, -11.496, 0.129, 0.142, 2.924, '#74523b')
  }
}

function gallery(k: Kit, w: number, west: boolean, grade: (x: number) => number) {
  const n = west ? 22 : 21
  const pitch = w / n
  for (let j = 0; j < n; j++) {
    const x = (j + 0.5 - n / 2) * pitch
    const levels = west || j < 3 ? 5 : 3
    const entry = (j + 1) % 7 === 0
    const step = grade(x)
    if (entry) entrance(k, x, step + 0.019, 1.958, 2.67)
    else if (j % 7 === 0 || j % 7 === 1) {
      panel(k, x, (step + 3.924) / 2, 0.032, pitch, 3.924 - step, 'paintedStock:#ab9e87')
      k.box(x - pitch / 2 + 0.19, (step + 3.961) / 2, 0.091, 0.34, 3.961 - step, 0.272, chalk)
    } else light(k, x, step + 0.731, 1.275, 2.566, 1)
    for (let level = 1; level < levels; level++) {
      const tall = entry || j % 7 === 2
      light(k, x, ground + level * floor + 0.15, tall ? 1.922 : 1.166, 2.351, tall ? 2 : 1)
    }
  }
}

function south(k: Kit, w: number, i: number, grade: (x: number) => number) {
  if (i === 5 || i === 15) {
    const step = grade(0)
    panel(k, 0, (deck + step) / 2, 0.014, w, deck - step, 'stock:#80715f')
    entrance(k, 0, step + 0.02, w - 0.192, 2.774, true)
  } else if (i === 3 || i === 7) {
    const west = i === 3
    const x = west ? w / 2 - 2.05 : 4.38 - w / 2
    const narrow = west ? x - 4.25 : 1.33 - w / 2
    light(k, x, grade(x) + 0.409, 2.36, 1.66, 2)
    for (const level of [0, 1, 2, 3, 4]) {
      const y = ground + level * floor
      if (west || level !== 2) southLight(k, x, y + 0.164, west ? 1 : -1)
      if (level < (west ? 2 : 3))
        light(k, narrow, y + 0.278, 1.036, 2.066, 1, 0, 0.122, level === 2 ? 'glass:#83c5ff' : undefined)
      const span = west || level < 3 ? w : w * (level === 3 ? terraceEnd : upperEnd)
      panel(k, (span - w) / 2, y, 0.009, span, 0.026, 'matte:#b4aaa0')
    }
    if (!west) {
      k.box((w * terraceEnd) / 2, deck, -0.09, w * (1 - terraceEnd), 0.071, 0.238, frame)
      entrance(k, w / 2 - 2.47, grade(w / 2 - 2.47) + 0.018, 2.868, 2.388, true)
    }
  } else if (i === 4 || i === 6) {
    // Paired doors face one another inside the shaded slot.
    const x = (i === 4 ? -1 : 1) * (w / 2 - 1.56)
    for (const level of [1, 2, 3, 4])
      light(k, x, ground + level * floor + 0.04, 2.18, 2.37, 2, 0, 0.122, 'glass:#627e8c')
  } else if (i === 8) {
    const pitch = w / 5
    for (let j = 0; j < 5; j++) {
      const x = (j - 2) * pitch
      for (const level of [0, 1, 2]) {
        const b = ground + level * floor
        const open = (level + j) % 2 === 1
        light(k, x, b + 0.13, pitch - 0.83, 2.374, open ? 3 : 2)
        if (open) rail(k, x, b, pitch - 0.81, 0.193)
        else if (level > 0) k.box(x, b + 0.472, 0.372, pitch - 0.04, 0.957, 0.779, buff)
      }
    }
  } else if (i >= 9 && i <= 11) {
    for (const level of [0, 1, 2]) {
      const x = (level % 2 ? 1 : -1) * (w - 3.32) * 0.211
      const b = ground + level * floor
      light(k, x, b + 0.137, 2.828, 2.353, 3, 0, 0.179)
      if (level === 0) rail(k, x, b, 2.86, 0.225)
      else k.box(x, b + 0.451, 0.358, 3.14, 0.912, 0.718, buff)
    }
  }
}

// Short balconies stand across the deep notch in the south end.
// Only the gate at the back of that notch reaches walking height.
function southBridges(k: Kit, p: Vec2[]) {
  const [x, z] = p[4],
    [u, v] = p[7]
  const w = Math.hypot(x - u, z - v)
  k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(z - v, u - x), () => {
    for (const level of [1, 2, 3, 4]) {
      const y = ground + level * floor
      // The two door openings end 2.65 m along the returns. Carry the
      // slab past both jambs and close its back against the splayed walls.
      k.box(-0.093, y - 0.124, -1.43, w + 0.25, 0.242, 2.85, 'metal:#57534d')
      rail(k, -0.117, y, w + 0.131, -2.798)
      // Dark infill behind the guard on the short links. The avenue's
      // projecting platforms have open railings on all three sides.
      panel(k, 0, y + 0.448, -0.107, w - 0.062, 0.785, 'perforated:#656361')
      for (const side of [-1, 1]) k.box(side * (w / 2 - 0.029), y + 0.517, -0.071, 0.059, 1.056, 0.084, frame)
      rail(k, 0, y, w, -0.071)
      k.box(0, y + 1.042, -0.071, w, 0.052, 0.066, frame)
    }
  })
}

function north(k: Kit, w: number, i: number, grade: (x: number) => number) {
  const n = i === 13 ? 4 : 5
  for (let j = 0; j < n; j++) {
    const x = w * ((j + 0.5) / n - 0.5)
    if (i === 17) {
      const step = grade(x)
      if (j === 0) entrance(k, x, step + 0.018, 2.285, 3.44, true)
      else light(k, x, step + 0.255, w / n - 0.31, 3.088, 3, 0, 0.209)
    } else light(k, x, Math.max(1.58, grade(x) + 0.219), 2.476, 2.213, 2)
    for (const l of [1, 2, 3, 4]) {
      const small = (l + j) % 4 === 1
      light(
        k,
        x,
        ground + l * floor + (small ? 0.75 : 0.174),
        small ? 1.094 : 2.632,
        small ? 1.788 : 2.312,
        small ? 1 : 2
      )
    }
  }
}

export default {
  id: 'r20010371',
  name: 'Eddington Avenue terraces at Storey’s Field',
  view: [-1918.667, -1566.03, -1961.21, -1564.247, 7.06],
  wall: buff,
  roofRise: 0,
  eaves: deck,
  mass(k, site) {
    const p = site.points,
      q = site.holes?.[0]
    if (p.length !== 20 || q?.length !== 10) return false
    const datum = foundationLevel(site)
    const grade = (ring: Vec2[], i: number, w: number) => (x: number) => {
      const [a, b] = ring[i],
        [u, v] = ring[(i + 1) % ring.length]
      const t = x / w + 0.5
      return k.scope === 'building' ? 0 : terrainHeight(a + t * (u - a), b + t * (v - b)) - datum
    }

    // Use the surveyed courtyard for the lower roof, then the long
    // five-storey western range and the two shorter, raised ends.
    cap(k, p, deck, q)
    const west = [...p.slice(16), ...p.slice(0, 6), q[9], ...q.slice(0, 4)]
    cap(k, west, top)
    edges(k, west, (i, w) => {
      // The avenue painter opens both upper and lower walls for its recessed balconies.
      if (i !== 6) panel(k, 0, (top + deck) / 2, 0, w, top - deck, i >= 10 ? chalk : buff)
      if (i >= 6 && i <= 8) k.box(0, top, -0.09, w, 0.071, 0.238, frame)
    })
    southTower(k, p, q)
    tower(k, [p[13], p[14], q[4], along(q[4], q[5], 3 / 21), along(p[12], p[13], 19 / 24)], 4, 3)
    bridges(k, q)
    southBridges(k, p)
    edges(k, p, (i, w) => {
      const base = grade(p, i, w)
      if (i === 12) {
        cricketFront(k, w, base)
        roofGarden(k)
        return
      }
      if (i !== 2) panel(k, 0, (deck - 2.04) / 2, 0, w, deck + 2.04, buff)
      if (i < 3 || i > 17) {
        avenue(k, w, i, base)
        if (i === 2)
          for (const z of [-2.67, -5.37, -8.07, -10.77]) {
            for (const x of [-23, -7.71, 7.71, 23])
              k.box(x, top + 0.051, z, 14.78, 0.106, 2.41, 'glass:#424b54')
          }
      } else if (i === 13 || i === 17) north(k, w, i, base)
      else south(k, w, i, base)
    })
    edges(k, q, (i, w) => {
      panel(k, 0, (deck - 2.04) / 2, 0, w, deck + 2.04, chalk)
      const base = grade(q, i, w)
      if (i === 0 || i === 4) gallery(k, w, i === 0, base)
      else if (i === 3 || i === 8) entrance(k, 0, base(0) + 0.024, w - 0.31, 2.59, true)
      else if (i === 7 || i === 9) {
        const n = i === 7 ? 2 : 1
        for (let j = 0; j < n; j++) {
          for (let level = 0; level < 5; level++)
            light(k, w * ((j + 0.5) / n - 0.5), ground + level * floor + 0.155, 1.623, 2.278, 2)
        }
      }
      if (i === 0 || i === 4) {
        const height = i === 0 ? top : deck
        shelf(k, 0, height + 0.022, w, -0.171, 0.056, frame)
      }
    })
    return true
  },
} satisfies BuildingDetail
