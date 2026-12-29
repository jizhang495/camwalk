import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import type { Kit } from '../../kit'
import { length, roadWidth } from '../../streetPlan'
import { reveal } from '../eddingtonElevations'
import { entrancePath } from '../housing'
import type { Place } from '../placePainters'
import { walls, threshold, type P3 } from '../placeParts'
import { glass, hole, pierced, quad, type Hole } from '../wychfieldParts'

// Alison Brooks, Rubicon. Turing Way faces north-east. Keep the open
// court of A, the three interlocking S plans and the shorter return of E.
// The May 2026 RIBA views show rounded corners, tall warehouse glazing,
// communal lobbies and folding roof edges, including over the east end
// where the map still says flat. The colour runs west from green to blue.
// https://www.ribaj.com/riba-awards/2026/east/alison-brooks-architects-rubicon-housing-cambridge
// https://www.internationalarchitectureawards.com/project/62990
// https://www.hill.co.uk/sites/default/files/2022-04/KP_Rubicon_brochure-%20final_30557.pdf#page=10
// OSM rings and four levels on B–E at b4224293. No reliable EA regional
// fits. Heights, pitch, balcony positions, the allocation of recessed
// bays and the entrances on B–E are estimates. A has a mapped approach.

const frame = 'metal:#424948',
  rail = 'metal:#454c4d'
const track = region.roads.find((f) => f.id === 'w814870694')!
const mix = ([x, z]: Vec2, [u, v]: Vec2, t: number): Vec2 => [x + (u - x) * t, z + (v - z) * t]

// Every exposed right angle gets a small round brick return. Keep the
// source edge index for the long wall after the curve.
function soften(points: Vec2[]) {
  const ring: Vec2[] = [],
    sides: number[] = []
  points.forEach((p, i) => {
    const a = points[(i + points.length - 1) % points.length],
      b = points[(i + 1) % points.length]
    if ((p[0] - a[0]) * (b[1] - p[1]) < (p[1] - a[1]) * (b[0] - p[0])) {
      const l = mix(p, a, 0.64 / length(p, a)),
        r = mix(p, b, 0.64 / length(p, b))
      for (const t of [0, 0.25, 0.5, 0.75]) {
        ring.push(mix(mix(l, p, t), mix(p, r, t), t))
        sides.push(-1)
      }
      ring.push(r)
    } else ring.push(p)
    sides.push(i)
  })
  return { ring, sides }
}

// Work in half-pitches along Turing Way. Split the roof triangles
// and the wall tops at identical stations, including in A's court.
const station = ([x, z]: Vec2) => ((x + 2261) * 0.831 + (z + 1486.6) * 0.556) / 14
const height = (u: number) => 12.25 + 1.53 * Math.abs(u - 2 * Math.round(u / 2))
function cut(ring: Vec2[], limit: number, sign: number) {
  const kept: Vec2[] = []
  ring.forEach((p, i) => {
    const q = ring[(i + 1) % ring.length]
    const a = sign * (station(p) - limit),
      b = sign * (station(q) - limit)
    if (a >= 0) kept.push(p)
    if (a * b < 0) kept.push(mix(p, q, a / (a - b)))
  })
  return kept
}
function roof(k: Kit, outline: Vec2[], courts: Vec2[][]) {
  const points = [...outline, ...courts.flat()]
  const vectors = (ring: Vec2[]) => ring.map(([x, z]) => new Vector2(x, z))
  const lift = ([x, z]: Vec2): P3 => [x, height(station([x, z])), z]
  for (const indices of ShapeUtils.triangulateShape(vectors(outline), courts.map(vectors))) {
    const tri = indices.map((i) => points[i])
    const u = tri.map(station)
    for (let s = Math.floor(Math.min(...u)); s < Math.max(...u); s++) {
      const piece = cut(cut(tri, s, 1), s + 1, -1).map(lift)
      for (let i = 2; i < piece.length; i++) k.tri(piece[0], piece[i], piece[i - 1], 'metal:#687477')
    }
  }
}

function balcony(k: Kit, x: number, y: number, w: number, inset: boolean) {
  const out = inset ? -0.06 : 1.34
  if (!inset) k.box(x, y - 0.065, 0.67, w, 0.14, 1.39, rail)
  // Blade rails across each front, with short side returns on the
  // projecting stacks. Use faces for the individual vertical bars.
  const screen = (width: number) => {
    const n = Math.round(width / 0.135)
    k.box(0, 1.052, 0, width, 0.065, 0.065, rail)
    for (let i = 0; i <= n; i++) {
      const u = width * (i / n - 0.5)
      quad(k, u - 0.018, u + 0.018, 0, 1.03, 0, rail)
    }
  }
  k.at(x, y, out, 0, () => screen(w))
  if (!inset)
    for (const side of [-1, 1]) k.at(x + (side * w) / 2, y, out / 2, (side * Math.PI) / 2, () => screen(out))
}

function glazing(k: Kit, h: Hole, tint: string) {
  const z = -h.deep! + 0.008,
    mid = (h.l + h.r) / 2
  quad(k, h.l, h.r, h.y, h.Y, z, frame)
  quad(k, h.l + 0.068, h.r - 0.068, h.y + 0.082, h.Y - 0.068, z + 0.012, tint)
  for (const s of [-1, 1]) {
    const x = mid + (s * (h.r - h.l)) / 6
    quad(k, x - 0.023, x + 0.023, h.y, h.Y, z + 0.024, frame)
  }
  quad(k, h.l, h.r, h.Y - 0.59, h.Y - 0.54, z + 0.03, frame)
}

// The corner lights have a darker return and pale blinds in the upper flat.
// Split the panes at the paired opening stiles, keeping the rails in front.
function cornerLights(k: Kit, h: Hole, z: number, floor: number, frame: string) {
  const w = (h.r - h.l) / 4
  const centre = ['#41504b', '#41586a', '#3f5f73', '#68848c'][floor]
  const end = ['#626456', '#647670', '#879a96', '#afc2bd'][floor]
  for (const [i, tint] of ['#2b3840', centre, end].entries()) {
    const l = h.l + (i === 2 ? 3 : i) * w
    const lights = i === 1 ? 2 : 1
    glass(k, { ...h, l, r: l + lights * w }, z, { lights, tint: 'glass:' + tint, frame, bar: 0.053 })
  }
}

// Block E's open end, Hugh Venables, Geograph 7359841 (8 Dec 2022).
// Three inset loggias (L) turn into the broad corner bay (C), shuttered
// windows (S) and projecting balconies (P). The dark bands in the upper
// pair are spandrels inside one opening. Widths and recesses are estimated.
function eastBay(k: Kit, openings: Hole[], kind: string, x: number, pitch: number) {
  const loggia = kind === 'L',
    corner = kind === 'C',
    paired = loggia || corner,
    width = loggia ? pitch - 0.42 : corner ? 3.3 : 2.55,
    panel = 'enamel:#252b33',
    jamb = 'enamel:#191f25'
  const top = loggia ? 12.36 : 12.58
  const levels = paired ? [0.37, 3.34, 6.44] : [0.37, 3.34, 6.44, 9.48]
  for (const [f, bottom] of levels.entries()) {
    const high = [2.59, 5.59, paired ? top : 8.7, top][f]
    const depth = loggia ? 1.24 : 0.32
    // A narrow brick lip gives way to the shaded lining. The full depth
    // of a loggia's side wall is visible when looking along the return.
    const h = hole(x, width, bottom, high - bottom, loggia ? 0.045 : depth)
    if (loggia) reveal(k, x, (high + bottom) / 2, width, high - bottom, -depth, -0.045, 'matte:#253038')
    openings.push(h)
    const z = -depth + 0.01
    if (paired) {
      const light = (y: number, Y: number, floor: number) => {
        const opening = { ...h, y, Y }
        if (corner) cornerLights(k, opening, z, floor, jamb)
        else glass(k, opening, z, { lights: 4, tint: 'glass:#2b3a46', frame: jamb, bar: 0.08 })
      }
      light(bottom, f === 2 ? 8.64 : high, f)
      if (f || corner) balcony(k, x, bottom, width - 0.08, true)
      if (f === 2) {
        const lintel = loggia ? top : top - 0.65
        k.box(x, 8.995, -depth / 2, width, 0.71, depth, panel)
        light(9.35, lintel, 3)
        if (loggia) balcony(k, x, 9.35, width - 0.08, true)
        else k.box(x, (lintel + top) / 2, -0.195, width, top - lintel, 0.25, panel)
      }
    } else {
      const r = h.r - 0.83,
        Y = f === 3 ? top - 0.65 : high
      const tint = ['glass:#25312e', 'glass:#38536a', 'glass:#1f3951', 'glass:#15335b'][f]
      glass(k, { ...h, r, Y }, z, {
        lights: 3,
        bars: [0.31, 0.76],
        frame: jamb,
        tint: f && Math.round(x + f) % 3 === 0 ? 'glass:#1d3045' : tint,
      })
      // The slim aluminium edges beside the dark mullions catch the sky.
      for (const i of [1, 2]) {
        const u = h.l + ((r - h.l) * i) / 3
        quad(k, u + 0.03, u + 0.071, bottom + 0.06, Y - 0.06, z + 0.043, 'metal:#ccd1c7')
      }
      k.box((r + h.r) / 2, (bottom + high) / 2, -0.195, h.r - r, high - bottom, 0.25, panel)
      if (f === 3) k.box((h.l + r) / 2, (Y + top) / 2, -0.215, r - h.l, top - Y, 0.21, panel)
      if (kind === 'P' && (f === 1 || f === 3)) balcony(k, x, bottom, width + 0.27, false)
    }
  }
}

// Each side's row gives one letter per bay. Projecting and inset
// balconies alternate with stacked windows and a glazed entrance.
function mill(brick: string, rows: string[]) {
  return (k: Kit, site: Feature) => {
    const outer = soften(site.points)
    const courts = site.holes ?? []
    function elevation(ring: Vec2[], outside: boolean) {
      walls(
        k,
        site,
        12,
        (face, base, i) => {
          const { a, b, w } = face
          const side = outside ? outer.sides[i] : i
          const row = outside ? (rows[side] ?? '') : ['wIww', 'wwww', 'wwIw', 'wwww'][i]
          const openings: Hole[] = []
          const pitch = w / Math.max(1, row.length)
          const head = row.includes('C') ? 12.84 : row.includes('L') ? 12.44 : 12
          for (let j = 0; j < row.length; j++) {
            const x = (j + 0.5 - row.length / 2) * pitch
            if ('LCSP'.includes(row[j])) {
              // The wider end bay pushes the next three windows along the wall.
              const shift = row[j] === 'L' ? 0 : row[j] === 'C' ? 0.27 : 0.49
              eastBay(k, openings, row[j], x + shift, pitch)
              continue
            }
            const width = Math.min(2.57, pitch - 0.54)
            for (let f = 0; f < 4; f++) {
              const level = f * 3.02
              const entrance = !f && row[j] === 'D'
              const inset = f > 0 && row[j] === 'I'
              const bottom = entrance ? threshold(k, site, face, x) + 0.02 : level + (f ? 0.14 : 0.37)
              const top = level + (entrance ? 2.82 : 2.61)
              const h = hole(x, width, bottom, top - bottom, entrance ? 0.48 : inset ? 1.21 : 0.21)
              openings.push(h)
              if (entrance) {
                glass(k, h, -0.46, { lights: 2, bars: [0.81], frame })
                for (const dx of [-0.1, 0.1])
                  k.box(x + dx, bottom + 1.1, -0.36, 0.034, 0.58, 0.048, 'metal:#c0b297')
                k.box(x, bottom - 0.05, -0.1, width + 0.1, 0.09, 0.78, 'stone:#c3bbb1')
                k.box(x, 2.9, 0.46, width + 0.52, 0.13, 1.03, frame)
                if (k.scope === 'district' && site.id !== 'r16554690') {
                  const [p, q] = track.points
                  entrancePath(k, { p, q, edge: roadWidth(track) / 2 }, face.x, face.z, face.yaw, x, 7)
                }
              } else {
                const dim = (j + side + f * 3) % 7 < 2
                glazing(k, h, dim ? 'glass:#5c727b' : 'glass:#45555f')
                if (f > 0 && (row[j] === 'B' || inset))
                  balcony(k, x, level + 0.14, width + (inset ? -0.07 : 0.27), inset)
              }
              if (!f && row[j] === 'V') {
                quad(k, h.l, h.r, 0.025, 0.32, 0.015, frame)
                for (let n = 0; n < 4; n++)
                  quad(k, h.l, h.r, 0.06 + 0.063 * n, 0.085 + 0.063 * n, 0.021, 'metal:#767d7e')
              }
            }
          }
          pierced(
            k,
            [-w / 2, w / 2],
            [Math.min(base, ...openings.map((h) => h.y - 0.06)), head],
            openings,
            brick
          )
          const u = station(a),
            v = station(b)
          const cuts = [0, 1]
          for (let s = Math.floor(Math.min(u, v)) + 1; s < Math.max(u, v); s++) cuts.push((s - u) / (v - u))
          cuts.sort((a, b) => a - b)
          for (let j = 1; j < cuts.length; j++) {
            const p = cuts[j - 1],
              q = cuts[j],
              l = (p - 0.5) * w,
              r = (q - 0.5) * w
            const y = height(u + p * (v - u)),
              Y = height(u + q * (v - u))
            k.tri([l, head, 0], [r, head, 0], [r, Y, 0], brick)
            k.tri([l, head, 0], [r, Y, 0], [l, y, 0], brick)
            k.tri([l, y - 0.09, 0.012], [r, Y - 0.09, 0.012], [r, Y, 0.012], rail)
            k.tri([l, y - 0.09, 0.012], [r, Y, 0.012], [l, y, 0.012], rail)
          }
        },
        ring
      )
    }
    elevation(outer.ring, true)
    for (const court of courts) elevation(court, false)
    roof(k, outer.ring, courts)
  }
}

export default {
  homes: {
    r16554690: mill('stock:#7796a9', ['wIwwBwVwwI', 'wBwwDwwBwVwB', 'wBwwVwwBwI', 'wBIwwBwIwwBw']),
    w1215191864: mill('stock:#a5b9c2', ['wIwwV', 'wBwwIwwB', 'wwB', 'wIww', 'VwIww', 'wBwwDwB', 'Bww', 'wwI']),
    // The photograph shows D warmer than E, with a silvery C beyond.
    w1215191863: mill('stock:#a8bacc:#9eaaae:0.48', [
      'wwIwV',
      'BwwIwBwI',
      'wBw',
      'IwVw',
      'wwIww',
      'wwBDwBw',
      'wwB',
      'wIw',
    ]),
    w1215191862: mill('stock:#b0bbc0:#aaa38c:0.6', [
      'VwIww',
      'wBwwIwwB',
      'Bww',
      'wwIw',
      'wIwwV',
      'wBwDwwB',
      'wBw',
      'Iww',
    ]),
    // Pastel green glazed brick at the eastern end. Retain the bond and
    // lift the joints separately. https://ehsmithclayproducts.co.uk/case_studies/rubicon/
    w1215191861: mill('stock:#779ba3:#90a098:0.78', ['wIwwV', 'LLL', 'CSSPIwwB', 'wBwwDBw', 'wwB', 'wIwV']),
  },
} satisfies Place
