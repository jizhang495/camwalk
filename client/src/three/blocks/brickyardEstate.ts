import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import type { Elevation } from './types'

// Brickyard Estate, east of the railway at the end of Coldhams Road.
// Individual schedules use the original edges, x measured from the centre.
// All five rings run in wall order, with the yard on local +Z.
const trim = 'metal:#4c4745'
const white = 'enamel:#e7e2d5'
const zinc = 'metal:#a29e94'

export function light(x: number, w: number, y: number, h: number, panes: number, display = false) {
  return { kind: 'window' as const, x, w, y, h, panes, display }
}
export function door(x: number, paint: string, glazed = false) {
  return { kind: 'door' as const, x, w: 1.1, h: 2.22, paint, glazed }
}
export function loading(x: number, w: number, paint: string, folding = false) {
  return { kind: 'loading' as const, x, w, h: 4.02, paint, folding }
}
type Opening = ReturnType<typeof light | typeof door | typeof loading>

function fit(k: Kit, opening: Opening) {
  const { w, h } = opening
  if (opening.kind === 'window') {
    if (opening.display) {
      // Small boxes behind the electrical counter glass.
      k.box(0, h / 2, -0.225, w, h, 0.04, '#363934')
      for (const y of [0.09, 0.54]) {
        k.box(0, y, -0.154, w, 0.032, 0.14, zinc)
        for (let i = 0; i < 6; i++) {
          const high = 0.18 + ((i + Math.round(y * 10)) % 3) * 0.056
          k.box(
            (i - 2.5) * 0.34,
            y + high / 2 + 0.02,
            -0.145,
            0.32,
            high,
            0.108,
            ['#ce843a', '#ede6cd', '#5481a3'][i % 3]
          )
        }
      }
    }
    k.box(
      0,
      h / 2,
      -0.074,
      w,
      h,
      0.022,
      opening.display ? 'plateGlass:#bbc7c6' : opening.y > 2.8 ? 'glass:#596c79' : 'glass:#374754'
    )
    for (let i = 0; i <= opening.panes; i++) {
      k.box((w - 0.065) * (i / opening.panes - 0.5), h / 2, -0.014, 0.065, h, 0.114, white)
    }
    for (const y of [0.036, h - 0.036]) k.box(0, y, -0.006, w, 0.072, 0.12, white)
    if (h >= 1.12) k.box(0, h - 0.295, -0.012, w, 0.045, 0.086, white)
    k.box(0, -0.037, 0.021, w + 0.124, 0.074, 0.21, 'stone:#c8bca9')
    return
  }
  const { paint } = opening
  k.box(0, h / 2, -0.131, w, h, 0.052, paint)
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.05), h / 2, -0.028, 0.1, h, 0.19, trim)
  k.box(0, h - 0.056, -0.015, w, 0.112, 0.228, trim)
  k.box(0, 0.018, 0.022, w + 0.09, 0.046, 0.36, zinc)
  if (opening.kind === 'door') {
    if (opening.glazed) {
      k.box(0, 1.427, -0.08, 0.74, 1.05, 0.075, white)
      k.box(0, 1.427, -0.041, 0.65, 0.963, 0.022, 'glass:#344656')
      k.box(0, 0.23, -0.084, 0.84, 0.22, 0.051, zinc)
    }
    k.box(0.319, 1.04, -0.028, 0.058, 0.273, 0.17, zinc)
    k.box(0.267, 1.1, 0.06, 0.15, 0.032, 0.044, trim)
    return
  }
  if (opening.folding) {
    for (let i = 1; i < 8; i++) k.box((i / 8 - 0.5) * w, h / 2, -0.066, 0.047, h - 0.16, 0.098, trim)
    for (const s of [-1, 1]) k.box(s * 0.14, 1.15, -0.025, 0.053, 0.39, 0.193, zinc)
  } else {
    for (let i = 1; i < 11; i++) k.box(0, (i * h) / 11, -0.088, w - 0.205, 0.03, 0.053, trim)
    k.box(0, h + 0.096, 0.078, w + 0.255, 0.25, 0.278, zinc)
  }
  k.box(0, 0.11, -0.053, w - 0.18, 0.102, 0.158, trim)
}

type Finish = { brick: string; cladding?: string }
type FacePlan = {
  openings?: Opening[]
  pipes?: number[]
  gutter?: boolean
  party?: boolean
}

export function elevations(
  k: Kit,
  site: Feature,
  eaves: number,
  finish: Finish,
  plan: Record<number, FacePlan>,
  detail?: (edge: number, face: Elevation) => void
) {
  walls(k, site, eaves, (face, base, i) => {
    const { w, h } = face
    const { openings = [], pipes = [], gutter = true, party } = plan[i] ?? {}
    if (party) {
      // Bury both ends 16 cm inside the returns so the brick end caps
      // cannot show through the front or rear metal panels.
      k.box(0, (h + base) / 2, -0.115, w - 0.32, h - base, 0.18, finish.brick)
      return
    }
    const holes = openings
      .map((o) => {
        const y = o.kind === 'window' ? o.y : threshold(k, site, face, o.x)
        k.at(o.x, y, 0, 0, () => fit(k, o))
        return { left: o.x - o.w / 2, right: o.x + o.w / 2, y, top: y + o.h }
      })
      .sort((a, b) => a.y - b.y)
    // Split the wall around real reveals, including doors passing through
    // both the masonry and the profiled upper panels.
    const split = finish.cladding ? 2.54 : h
    const cuts = [-w / 2, w / 2, ...holes.flatMap((o) => [o.left, o.right])].sort((a, b) => a - b)
    for (let j = 1; j < cuts.length; j++) {
      const a = cuts[j - 1],
        b = cuts[j],
        x = (a + b) / 2
      if (b - a < 0.001) continue
      function strip(y: number, top: number) {
        const low = Math.min(top, split)
        if (low > y + 0.001) k.box(x, (low + y) / 2, -0.125, b - a, low - y, 0.25, finish.brick)
        const high = Math.max(y, split)
        if (finish.cladding && top > high + 0.001)
          k.box(x, (high + top) / 2, -0.102, b - a, top - high, 0.204, finish.cladding)
      }
      let y = base
      for (const o of holes) {
        if (x <= o.left || x >= o.right) continue
        strip(y, o.y)
        y = o.top
      }
      strip(y, h)
    }
    if (finish.cladding) {
      for (const [a, b] of cuts.slice(1).map((b, j) => [cuts[j], b])) {
        if (b - a < 0.001 || holes.some((o) => o.y < split && o.top > split && o.left < b && o.right > a))
          continue
        k.box((a + b) / 2, split, 0.031, b - a, 0.085, 0.092, trim)
      }
      const count = Math.ceil(w / 1.12)
      for (let j = 0; j < count; j++) {
        const x = w * ((j + 0.5) / count - 0.5)
        if (holes.some((o) => o.top > split && x > o.left - 0.05 && x < o.right + 0.05)) continue
        k.box(x, (split + h) / 2, 0.018, 0.046, h - split - 0.08, 0.05, trim)
      }
    }
    if (gutter) {
      k.box(0, h - 0.091, 0.027, w, 0.172, 0.135, finish.cladding ?? white)
      k.box(0, h - 0.034, 0.126, w, 0.106, 0.124, trim)
    }
    for (const x of pipes) {
      k.cyl(x, (h + base) / 2 - 0.048, 0.103, 0.065, 0.065, h - base - 0.096, trim, 7)
      for (const y of [0.57, h - 0.48]) k.box(x, y, 0.087, 0.177, 0.066, 0.184, zinc)
    }
    detail?.(i, face)
  })
}

export function board(k: Kit, x: number, y: number, w: number, h: number, text: string, ink: string) {
  k.box(x, y, 0.099, w, h, 0.127, trim)
  k.sign(x, y, 0.177, w - 0.075, h - 0.075, text, '#f5f1e6', ink, 0, {
    font: 'Arial,sans-serif',
    border: false,
    height: 0.61,
  })
}

export function point([x, z]: Vec2, h: number): P3 {
  return [x, h, z]
}
export function between(a: Vec2, b: Vec2, t: number): Vec2 {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
}

// Front left, front right, back right, back left in the original ring.
// Preserve the small skews at the two ends of the shared portal frame.
export function pitch(
  k: Kit,
  ring: Vec2[],
  h: number,
  rise: number,
  roof: string,
  wall: string,
  lights: number[] = [],
  party?: 'left' | 'right'
) {
  const [a, b, c, d] = ring.map((p) => point(p, h))
  const left = between(ring[0], ring[3], 0.5),
    right = between(ring[1], ring[2], 0.5)
  const l = point(left, h + rise),
    r = point(right, h + rise)
  sheet(k, [a, b, r, l], roof)
  sheet(k, [c, d, l, r], roof)
  k.rod(...l, ...r, 0.073, trim, 5)
  function end(p: P3, q: P3, peak: P3) {
    sheet(k, [p, q, peak], wall)
    for (const e of [p, q]) k.rod(...e, ...peak, 0.083, trim, 5)
  }
  if (party !== 'left') end(d, a, l)
  if (party !== 'right') end(b, c, r)
  for (const t of lights) {
    const corner = (x: number, y: number) =>
      point(between(between(ring[0], ring[1], x), between(left, right, x), y), h + rise * y + 0.028)
    const s = 0.49 / Math.hypot(b[0] - a[0], b[2] - a[2])
    sheet(
      k,
      [corner(t - s, 0.34), corner(t + s, 0.34), corner(t + s, 0.8), corner(t - s, 0.8)],
      'metal:#d5d7c9'
    )
  }
}
