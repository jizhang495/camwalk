import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, flat, sheet } from '../regional/homeFinish'
import { paintWall, type Hole } from '../regional/homeFronts'
import { clip, toLocal } from '../regional/homePlan'
import { convexParts } from '../regional/homeRoof'
import { frameOn, onPlan } from '../regional/planBlocks'
import { walls, threshold, sheet as slope } from '../regional/placeParts'
import { strip } from '../regional/wallFrame'
import { glazedEntrance } from './shopDisplays'

// A cross section through the portal frames. Distances run inwards from
// one surveyed eave. The returns, including the two stepped back walls,
// meet the same folds as the roof. The widths below are in metres.
type Hall = {
  eave: number
  section: Vec2[]
  cladding: string
  brick: string
  dado: number
  flashing: string
  roof: string
  rooflights?: number[]
  vents?: Vec2[]
}

type Front = {
  k: Kit
  w: number
  holes: Hole[]
  grade: (x: number) => number
  height: (x: number) => number
  from: number
}

export function hall(k: Kit, site: Feature, spec: Hall, dress: (side: Front, edge: number) => void) {
  const { points } = site
  const { eave, section, roof, flashing, dado } = spec
  const frame = frameOn(points[eave], points[(eave + 1) % points.length])
  const ring = points.map((p) => toLocal(frame, p))
  function level(v: number) {
    for (let i = 1; i < section.length; i++) {
      const [start, a] = section[i - 1],
        [end, b] = section[i]
      if (v <= end || i === section.length - 1) return a + ((b - a) * (v - start)) / (end - start)
    }
    return section[0][1]
  }
  onPlan(k, site, frame, section[0][1], () => {
    for (const part of convexParts(ring)) {
      for (let j = 1; j < section.length; j++) {
        const start = section[j - 1][0],
          end = section[j][0]
        let face = j === 1 ? part : clip(part, [0, 1, -start])
        if (j < section.length - 1) face = clip(face, [0, -1, end])
        if (!face.length) continue
        slope(
          k,
          face.map(([u, v]) => [u, level(v), -v]),
          roof
        )
        const strip = clip(clip(face, [0, 1, -start - (end - start) * 0.24]), [
          0,
          -1,
          end - (end - start) * 0.24,
        ])
        for (const x of spec.rooflights ?? []) {
          const light = clip(clip(strip, [1, 0, 0.56 - x]), [-1, 0, x + 0.56])
          if (light.length)
            slope(
              k,
              light.map(([u, v]) => [u, level(v) + 0.034, -v]),
              'metal:#cfdbd8'
            )
        }
      }
    }
    for (const [u, v] of spec.vents ?? []) {
      const h = level(v)
      k.box(u, h + 0.19, -v, 1.18, 0.64, 0.9, 'metal:#798184')
      k.box(u, h + 0.56, -v, 1.34, 0.12, 1.05, flashing)
    }
  })

  const upper = flat(spec.cladding),
    lower = coat(spec.brick),
    rib = dim(spec.cladding, 0.66)
  walls(k, site, section[0][1], (face, base, i) => {
    const { w } = face
    const p = ring[i][1],
      q = ring[(i + 1) % ring.length][1]
    const height = (x: number) => level(p + ((q - p) * x) / w)
    const grade = (x: number) => threshold(k, site, face, x - w / 2)
    const tops: Vec2[] = [
      [0, level(p)],
      [w, level(q)],
    ]
    if (Math.abs(p - q) > 0.01)
      for (const [v, y] of section.slice(1, -1)) {
        const x = (w * (v - p)) / (q - p)
        if (x > 0.002 && x < w - 0.002) tops.push([x, y])
      }
    tops.sort((a, b) => a[0] - b[0])
    k.at(-w / 2, 0, 0, 0, () => {
      const side: Front = { k, w, height, grade, holes: [], from: 0 }
      dress(side, i)
      const { holes, from } = side
      paintWall(k, { base, w, tops, holes, paint: (y) => (y < dado ? lower : upper) })
      for (let j = 1; j < tops.length; j++) {
        const x = Math.max(from, tops[j - 1][0]),
          end = tops[j][0]
        if (end > x)
          strip(k, [x, height(x) - 0.065, 0.04], [end, height(end) - 0.065, 0.04], 0.18, 0.2, flashing)
      }
      // Lightweight folded joints stop at openings and at the shared
      // wall of the adjoining workshop in the northern yard.
      const n = Math.max(1, Math.round((w - from) / 0.7))
      for (let j = 1; j < n; j++) {
        const u = from + ((w - from) * j) / n
        let low = dado
        const high = height(u) - 0.14
        for (const h of holes.filter((h) => Math.abs(h.x - u) < h.w / 2 + 0.12).sort((a, b) => a.low - b.low)) {
          if (h.top < low) continue
          if (h.low > low + 0.15) sheet(k, u - 0.017, u + 0.017, low, h.low - 0.08, 0.013, rib)
          low = h.top + 0.1
        }
        if (high > low + 0.04) sheet(k, u - 0.017, u + 0.017, low, high, 0.013, rib)
      }
      if (!from) {
        const h = height(0.08)
        // Fold past the corner so the end cap stands clear of the return.
        k.box(0.046, (h + dado) / 2, 0.032, 0.126, h - dado, 0.1, flashing)
      }
    })
  })
  return true
}

const metal = 'metal:#b0b8bb',
  seal = 'metal:#303c42'

function opening(side: Front, x: number, w: number, low: number, top: number, deep: number) {
  side.holes.push({ kind: 'window', x, w, low, top, deep, lights: 1 })
}

// The outside face of the plate glass stays on the frame. The extra
// depth behind it is for actual samples, cabinets and display stock.
export function windowBay(
  side: Front,
  x: number,
  w: number,
  low: number,
  top: number,
  lights: number,
  frame = seal,
  display?: (k: Kit, w: number, h: number) => void
) {
  const { k } = side,
    h = top - low
  const depth = display ? 0.55 : 0.15
  opening(side, x, w, low, top, depth)
  k.at(x, low, 0, 0, () => {
    sheet(k, -w / 2, w / 2, 0, h, -depth, display ? '#302e2b' : 'glass:#416076')
    if (display) {
      display(k, w, h)
      sheet(k, -w / 2, w / 2, 0, h, -0.083, 'plateGlass:#bbccd0')
    }
    for (let j = 0; j <= lights; j++)
      k.box((j / lights - 0.5) * (w - 0.065), h / 2, -0.073, 0.065, h, 0.154, frame)
    for (const y of [0.036, h - 0.036]) k.box(0, y, -0.076, w, 0.072, 0.149, frame)
    if (!display && h > 1.1) k.box(0, h * 0.715, -0.1, w, 0.05, 0.086, frame)
    k.box(0, -0.026, -0.014, w + 0.12, 0.064, 0.288, metal)
  })
}

function thresholdAt({ grade }: Front, x: number, w: number) {
  return Math.min(grade(x - w / 2), grade(x), grade(x + w / 2)) - 0.025
}

export function entrance(side: Front, x: number, w: number, frame = seal, double = true, h = 2.45) {
  const low = thresholdAt(side, x, w)
  opening(side, x, w, low, low + h, 0.22)
  side.k.at(x, low, -0.22, 0, () => glazedEntrance(side.k, w, h, frame, double))
}

export function exitDoor(side: Front, x: number, colour: string, w = 1.05) {
  const { k } = side
  const low = thresholdAt(side, x, w)
  opening(side, x, w, low, low + 2.15, 0.125)
  k.at(x, low, 0, 0, () => {
    k.box(0, 1.075, -0.098, w, 2.15, 0.074, colour)
    for (const s of [-1, 1]) k.box(s * (w / 2 - 0.033), 1.08, -0.036, 0.067, 2.16, 0.136, seal)
    if (w > 1.5) k.box(0, 1.07, -0.04, 0.04, 2.14, 0.061, seal)
    k.box(0, 2.12, -0.04, w, 0.064, 0.147, seal)
    k.box(0, 0.053, -0.018, w, 0.106, 0.226, metal)
    k.box((w > 1.5 ? 0 : w / 2) - 0.174, 1.03, -0.008, 0.156, 0.039, 0.116, metal)
  })
}

export function shutter(side: Front, x: number, w: number, h: number, colour: string) {
  const { k } = side,
    foot = thresholdAt(side, x, w)
  opening(side, x, w, foot, foot + h, 0.195)
  k.at(x, foot, 0, 0, () => {
    sheet(k, -w / 2, w / 2, 0, h, -0.195, colour)
    const n = Math.round(h / 0.245)
    for (let j = 1; j < n; j++)
      sheet(k, -w / 2, w / 2, (h * j) / n - 0.019, (h * j) / n, -0.179, dim(colour, 0.54))
    for (const s of [-1, 1]) {
      k.box(s * (w / 2 - 0.054), h / 2, -0.076, 0.108, h, 0.263, seal)
      // The aluminium guide projects into the opening beside the rubber seal.
      k.box(s * (w / 2 - 0.112), h / 2, -0.042, 0.032, h, 0.225, metal)
    }
    k.box(0, h + 0.071, -0.018, w + 0.28, 0.209, 0.372, seal)
    k.box(0, 0.064, -0.145, w, 0.128, 0.105, '#233036')
    k.box(x > side.w / 2 ? -w / 2 - 0.236 : w / 2 + 0.236, 1.22, 0.049, 0.121, 0.238, 0.084, metal)
  })
}

export function pipe({ k, grade, height }: Front, x: number, tint = seal) {
  const low = grade(x) - 0.13,
    top = height(x) - 0.112
  k.cyl(x, (top + low) / 2, 0.101, 0.073, 0.073, top - low, tint, 7)
  for (const y of [low + 0.78, top - 0.6]) k.box(x, y, 0.089, 0.177, 0.063, 0.192, tint)
}

export function board(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  text: string,
  bg: string,
  ink: string
) {
  k.box(x, y, 0.079, w, h, 0.108, 'metal:#373c3f')
  k.sign(x, y, 0.15, w - 0.04, h - 0.04, text, bg, ink, 0, {
    font: 'Arial,sans-serif',
    weight: 700,
    height: 0.71,
    border: false,
  })
}
