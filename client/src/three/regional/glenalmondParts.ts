import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../geo'
import type { Elevation } from '../blocks/types'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { wall } from './eddingtonElevations'
import { pierced, type Opening } from './ironworksParts'
import { threshold, walls, type P3 } from './placeParts'

// The Belvedere, Magenta and the offices have open courts. Keep their mapped
// inner rings, with the opposite winding, for both the roofs and the windows.
export function cap(k: Kit, site: Feature, y: number) {
  const rings = [site.points, ...(site.holes ?? [])].map((line) => line.map((p) => new Vector2(...p)))
  const faces = ShapeUtils.triangulateShape(rings[0], rings.slice(1))
  const points = rings.flat().map(({ x, y: z }): P3 => [x, y, z])
  for (const [a, b, c] of faces) k.tri(points[a], points[c], points[b], 'matte:#858685')
}

const frame = 'metal:#4e5658'
const silver = 'metal:#aeb4b2'
const guard = 'plateGlass:#879fa2'

// Use a single reveal and a common outer frame for each pair of sliders.
export const lights =
  (count: number, door = false, shade = false) =>
  (k: Kit, w: number, h: number) => {
    panel(k, 0, h / 2, 0.002, w, h, frame)
    const step = (w - 0.06) / count
    for (let j = 0; j < count; j++) {
      const x = (j + (1 - count) / 2) * step
      panel(k, x, h / 2, 0.012, step - 0.06, h - 0.12, 'glass:#46555d')
      if (shade && j === 0) panel(k, x, h - 0.27, 0.02, step - 0.06, 0.4, 'glass:#aaa696')
    }
    if (door) {
      for (const s of [-1, 1]) k.box(s * 0.12, 1.1, 0.06, 0.034, 0.64, 0.053, silver)
      panel(k, 0, h - 0.38, 0.02, w, 0.07, frame)
    }
  }

function balcony(k: Kit, x: number, y: number, w: number) {
  const r = x + w / 2,
    l = x - w / 2
  k.box(x, y - 0.09, 0.59, w, 0.16, 1.25, 'matte:#c1c3be')
  wall(k, l, 1.16, r, 1.16, y, y + 1, guard)
  wall(k, l, 0, l, 1.16, y, y + 1, guard)
  wall(k, r, 1.16, r, 0, y, y + 1, guard)
  k.box(x, y + 1.02, 1.16, w, 0.055, 0.058, silver)
  for (const u of [l, r]) panel(k, u, y + 0.5, 1.17, 0.055, 1.06, frame)
}

export type ApartmentFace = (k: Kit, face: Elevation, base: number) => void

type Range = {
  floors: number
  height: number
  // A stepped block keeps one street datum. Draw a range within it and
  // expose each party wall only above the roof of its neighbour.
  outline?: Vec2[]
  adjoining?: Record<number, number>
  doorHead?: number
  // Edges in map order. D marks a shared entrance with a stair above it,
  // B an open balcony, p a panel next to the window, f a taller opening.
  // Keep a lobby and its threshold when only the upper floors differ.
  faces: Record<number, string | ApartmentFace | { ground: string; above: ApartmentFace }>
  accents?: string[]
  plaster?: string
  crown?: string
  court?: string
  // A raised opening in the outer wall can continue through to the garden.
  courtFaces?: Record<number, ApartmentFace>
}

export function apartments({
  floors,
  height,
  outline,
  adjoining,
  doorHead,
  faces,
  accents = [],
  plaster = 'plaster:#ecebe4',
  crown,
  court = 'fwfw',
  courtFaces,
}: Range) {
  return (k: Kit, site: Feature) => {
    const step = height / floors
    cap(k, outline ? { ...site, points: outline } : site, height)
    const draw = (ring: Vec2[], inside: boolean) => {
      walls(
        k,
        site,
        height,
        (face, base, edge) => {
          const neighbour = inside ? undefined : adjoining?.[edge]
          if (neighbour !== undefined) {
            if (neighbour >= height) return
            base = neighbour
          }
          const { w } = face
          const repeat = inside ? court : 'wf'
          const n = w < 2.6 ? 0 : Math.max(1, Math.round(w / 3.6))
          const elevation = inside ? courtFaces?.[edge] : faces[edge]
          if (typeof elevation === 'function') return elevation(k, face, base)
          const divided = typeof elevation === 'object'
          if (divided) elevation.above(k, face, step)
          const bays = divided
            ? elevation.ground
            : (elevation ?? repeat.repeat(Math.ceil(n / repeat.length)).slice(0, n))
          const top = divided ? step : height
          const levels = divided ? 1 : floors
          const pitch = w / (bays.length || 1)
          const holes: Opening[] = []
          for (let f = 0; f < levels; f++) {
            const foot = f * step
            for (let j = 0; j < bays.length; j++) {
              const mark = bays[j]
              if (mark === '.') continue
              const x = (j + (1 - bays.length) / 2) * pitch
              const entry = mark === 'D' && !f
              const deck = mark === 'B' && f > 0
              const sill = entry
                ? threshold(k, site, face, x) + 0.04
                : foot + (mark === 'w' || mark === 'p' ? 0.79 : 0.19)
              const width = Math.min(
                pitch * (mark === 'p' ? 0.46 : 0.72),
                mark === 'w' ? 1.45 : mark === 'p' ? 1.26 : 2.48
              )
              const head = entry && doorHead !== undefined ? doorHead : foot + step - 0.42
              const rise = head - sill
              if (rise <= 0.25) continue
              holes.push({
                x,
                y: sill,
                w: width,
                h: rise,
                plain: true,
                deep: entry ? 0.34 : 0.14,
                lining: frame,
                fill: lights(width > 1.34 || entry ? 2 : 1, entry, !entry && (edge * 3 + j + f * 2) % 11 === 2),
              })
              if (mark === 'p' && accents.length) {
                const colour = accents[(j + f + edge) % accents.length]
                const strip = (pitch - width) / 2 - 0.11
                if (strip > 0.05)
                  panel(k, x + (width + strip) / 2, (sill + foot + step - 0.42) / 2, 0.012, strip, rise, colour)
              }
              if (entry) k.box(x, head + 0.13, 0.59, width + 0.48, 0.12, 1.24, silver)
              if (deck) balcony(k, x, foot + 0.11, Math.min(3.25, pitch - 0.14))
            }
          }
          if (crown && !divided && base < height - step) {
            const split = height - step
            pierced(
              k,
              [-w / 2, w / 2],
              [base, split],
              plaster,
              holes.filter((o) => o.y < split)
            )
            pierced(
              k,
              [-w / 2, w / 2],
              [split, height],
              crown,
              holes.filter((o) => o.y >= split)
            )
          } else pierced(k, [-w / 2, w / 2], [base, top], divided ? plaster : (crown ?? plaster), holes)
          panel(k, 0, top - 0.075, 0.022, w, 0.15, silver)
        },
        ring
      )
    }
    draw(outline ?? site.points, false)
    for (const ring of site.holes ?? []) draw(ring, true)
  }
}
