import type { Feature, Vec2 } from '../../geo'
import { wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { coat, flat, sheet, type Point } from './homeFinish'
import { paintWall, type Hole } from './homeFronts'
import { bounds, clip, toLocal, type Frame } from './homePlan'
import { convexParts } from './homeRoof'
import { facing, frameOn, onPlan } from './planBlocks'
import { sheet as slope } from './placeParts'
import { strip } from './wallFrame'

// Portal frames at Coldhams Road and Mercers Row. Each wall is indexed in
// the original ring, bays read left to right from outside. A dot leaves a
// panel blind. An empty string keeps the sheet but omits all party-wall trim.
// G loading shutter, D glazed double doors, P personnel door, S showroom,
// W office, O office on both floors, H high lights, L ventilation louvres.
type Shed = {
  eave: number
  heights: [eaves: number, ridge: number]
  spans?: number
  brick: string
  sheet: string
  shutter: string
  roof?: string
  walls: Record<number, string | ((k: Kit, width: number, base: number, ground: (u: number) => number) => void)>
  lights?: number
}

const frame = 'metal:#434d51'
const seal = '#29383a'
const alloy = 'metal:#bbbfbb'

// Deep reveals are cut by paintWall. All the infill sits behind the jambs.
function opening(k: Kit, kind: string, hole: Hole, paint: string) {
  const { x, w, low, top, deep, lights } = hole
  const z = -deep,
    h = top - low,
    y = (low + top) / 2
  const left = x - w / 2,
    right = x + w / 2
  const roller = kind === 'G',
    grille = kind === 'L',
    door = kind === 'D' || kind === 'P'
  if (roller || grille) {
    sheet(k, left, right, low, top, z, grille ? seal : paint)
    const count = Math.ceil(h / (grille ? 0.12 : 0.29))
    for (let i = 1; i < count; i++) {
      const at = low + (i * h) / count
      sheet(k, left, right, at - 0.017, at, z + 0.015, grille ? alloy : frame)
    }
    if (roller) {
      k.box(x, top + 0.087, 0.006, w + 0.3, 0.2, 0.27, frame)
      k.box(x, low + 0.06, z + 0.04, w, 0.12, 0.08, seal)
    }
  } else {
    sheet(k, left, right, low, top, z, 'glass:#435a64')
    const rail = kind === 'P' ? 1.25 : door ? 0.28 : h * 0.72
    if (door) sheet(k, left, right, low, low + rail, z + 0.006, paint)
    k.box(x, low + rail, z + 0.025, w, 0.055, 0.067, frame)
    for (let j = 1; j < lights; j++) k.box(left + (j * w) / lights, y, z + 0.05, 0.062, h, 0.08, frame)
    if (door) {
      for (let j = 0; j < lights; j++) {
        const u = lights === 1 ? right - 0.16 : x + (j ? 0.13 : -0.13)
        k.box(u, low + 1.13, z + 0.091, 0.036, 0.44, 0.05, alloy)
      }
      if (kind === 'D') {
        k.box(x, top + 0.18, 0.42, w + 0.68, 0.14, 1.03, frame)
        k.box(x, top + 0.17, 0.945, w + 0.7, 0.16, 0.054, paint)
      }
    }
  }
  for (const u of [left + 0.04, right - 0.04]) k.box(u, y, z / 2, 0.08, h, deep + 0.034, roller ? alloy : frame)
  k.box(x, top - 0.039, z / 2, w, 0.08, deep + 0.032, frame)
  if (!roller) k.box(x, low + 0.028, z / 2, w, 0.06, deep + 0.105, door ? alloy : frame)
}

function bays(k: Kit, spec: Shed, code: string, width: number, ground: (u: number) => number) {
  const h = spec.heights[0],
    pitch = width / code.length
  const holes: Hole[] = []
  for (let i = 0; i < code.length; i++) {
    const kind = code[i]
    if (kind === '.') continue
    const x = (i + 0.5) * pitch
    const foot = ground(x)
    function fit(w: number, low: number, top: number, deep = 0.15) {
      w = Math.min(pitch - 0.32, w)
      const lights = kind === 'D' ? 2 : Math.ceil(w / 1.28)
      const hole: Hole = { kind: 'window', x, w, low, top, lights, deep }
      holes.push(hole)
      opening(k, kind, hole, spec.shutter)
    }
    switch (kind) {
      case 'G': {
        const d = Math.min(pitch - 0.4, 4.7)
        const low = Math.min(foot, ground(x - d / 2), ground(x + d / 2)) - 0.06
        fit(d, low, Math.min(foot + 4.42, h - 0.42), 0.2)
        break
      }
      case 'P':
        fit(1.08, foot - 0.04, foot + 2.17)
        break
      case 'D':
        fit(2.07, foot - 0.05, foot + 2.45, 0.27)
        break
      case 'L':
        fit(1.53, h - 1.48, h - 0.5)
        break
      case 'S':
        fit(5.8, foot + 0.22, Math.min(foot + 3.65, h - 0.48))
        break
      case 'H':
        fit(pitch * 0.81, h - 1.51, h - 0.64)
        break
      case 'O':
        fit(pitch * 0.78, h - 2.07, h - 0.61)
      // Ground-floor windows share the same heads as the neighbouring doors.
      case 'W':
        fit(pitch * 0.78, foot + 0.88, foot + 2.31)
        break
    }
  }
  return holes
}

// Cut each pair of roof slopes to the survey outline. Wall heads meet
// the same folds even at the notches in the backs of the loading halls.
export function works(spec: Shed) {
  return (k: Kit, site: Feature) => {
    const { points } = site,
      {
        eave,
        heights: [eaves, ridge],
        spans = 1,
      } = spec
    const local: Frame = frameOn(points[eave], points[(eave + 1) % points.length])
    const ring = points.map((p) => toLocal(local, p))
    const { u0, u1, v0, v1 } = bounds(ring)
    const half = (v1 - v0) / (2 * spans)
    const height = (v: number) =>
      eaves + (ridge - eaves) * (1 - Math.abs(((Math.max(0, v - v0) / half) % 2) - 1))
    const roof = spec.roof ?? 'metal:#929a9c'
    const upper = flat(spec.sheet),
      lower = coat(spec.brick)
    onPlan(k, site, local, eaves, (bed) => {
      const pieces = convexParts(ring)
      for (let j = 0; j < 2 * spans; j++) {
        const start = v0 + j * half
        for (const piece of pieces) {
          const part = clip(clip(piece, [0, 1, -start]), [0, -1, start + half])
          if (!part.length) continue
          const draw = (p: Vec2[], rise: number, tint: string) => {
            const face = p.map(([u, v]): Point => [u, height(v) + rise, -v])
            slope(k, face, tint)
          }
          draw(part, 0, roof)
          if (spec.lights) {
            const pitch = (u1 - u0) / spec.lights
            const band = clip(clip(part, [0, 1, -start - 0.23 * half]), [0, -1, start + half * 0.77])
            for (let l = 0; l < spec.lights; l++) {
              const u = u0 + (l + 0.5) * pitch
              draw(clip(clip(band, [1, 0, -u + 0.58]), [-1, 0, u + 0.58]), 0.035, 'metal:#cfd6d2')
            }
          }
        }
      }
      ring.forEach((p, i) => {
        const next = (i + 1) % ring.length,
          q = ring[next]
        const a = points[i],
          b = points[next]
        const base = k.scope === 'building' ? -0.12 : wallProfile(a, b, bed.level, -0.12).base
        const code = spec.walls[i]
        facing(bed, p, q, (w) => {
          const ground = (u: number) =>
            k.scope === 'building'
              ? 0
              : walkHeight(
                  a[0] + ((b[0] - a[0]) * u - (b[1] - a[1]) * 0.3) / w,
                  a[1] + ((b[1] - a[1]) * u + (b[0] - a[0]) * 0.3) / w
                ) - bed.level
          if (typeof code === 'function') return code(k, w, base, ground)
          const holes = code ? bays(k, spec, code, w, ground) : []
          const tops: Vec2[] = [
            [0, height(p[1])],
            [w, height(q[1])],
          ]
          if (ridge > eaves && Math.abs(q[1] - p[1]) > 0.01) {
            for (let n = 1; n < 2 * spans; n++) {
              const v = v0 + n * half
              const x = ((v - p[1]) * w) / (q[1] - p[1])
              if (x > 0.001 && x < w - 0.001) tops.push([x, height(v)])
            }
            tops.sort((a, b) => a[0] - b[0])
          }
          const split = Math.min(3.05, eaves * 0.54)
          paintWall(k, { base, w, tops, holes, paint: (y) => (y < split ? lower : upper) })
          if (code === '') return
          for (let j = 1; j < tops.length; j++) {
            const [x, y] = tops[j - 1],
              [X, Y] = tops[j]
            strip(k, [x, y - 0.064, 0], [X, Y - 0.064, 0], 0.18, 0.21, frame)
          }
          // Downpipes and the narrow standing seams on the profiled steel.
          const runs = Math.max(1, Math.round(w / 1.1))
          for (let j = 0; j < runs; j++) {
            const x = ((j + 0.5) * w) / runs
            const y = height(p[1] + ((q[1] - p[1]) * x) / w) - 0.15
            const low = Math.max(
              split,
              ...holes.filter((h) => Math.abs(h.x - x) < h.w / 2 + 0.19).map((h) => h.top + 0.2)
            )
            if (y > low + 0.06) sheet(k, x - 0.02, x + 0.02, low, y, 0.015, frame)
          }
          if (w > 4) k.box(0.13, (base + tops[0][1]) / 2, 0.068, 0.104, tops[0][1] - base, 0.128, frame)
        })
      })
    })
  }
}
