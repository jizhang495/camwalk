import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  between,
  black,
  casements,
  cut,
  downpipe,
  face,
  leaves,
  plane,
  rake,
  reveal,
  ring,
  smallSash,
  type Hole,
  type Point,
} from '../regional/tenisonMasonry'
import { length, yawOf } from '../streetPlan'

// All five plans run counterclockwise in map view, starting at the end away from
// Tenison Road. The cross range turns a quarter turn in its own module.
type Light = 'sash' | 'pair' | 'grid' | 'vent' | 'door' | 'double' | 'loading'
type Opening = [kind: Light, x: number, width: number, sill: number, head: number]
type Side = {
  holes?: Opening[]
  clear?: boolean
  pipe?: number
  // Omit trim at a party line, or the whole end inside a stepped range.
  party?: boolean
  omit?: boolean
  extra?: (k: Kit, w: number, base: number) => void
}
type Range = {
  wall: string
  roof: string
  eaves: number
  ridge: number
  frame: string
  door: string
  mono?: boolean
}

export function divide([x, z]: Vec2, [u, v]: Vec2, t = 0.5): Vec2 {
  return [x + t * (u - x), z + t * (v - z)]
}

function light(k: Kit, o: Hole, kind: Light, style: Range, clear = false) {
  const { x, w, sill, head } = o,
    mid = (head + sill) / 2
  const tint = style.frame
  const hole = ring(o)
  reveal(k, hole, 0, -0.145, style.wall)
  if (kind === 'sash') smallSash(k, o, -0.144, 1, 1, tint)
  else if (kind === 'vent') {
    face(k, hole, -0.145, '#27272a')
    for (let y = sill + 0.05; y < head; y += 0.1) k.box(x, y, -0.09, w, 0.052, 0.1, 'metal:#83817a', 0, 0.3)
  } else if (kind === 'grid' || kind === 'pair') {
    casements(
      k,
      o,
      -0.145,
      kind === 'pair' ? 2 : 1,
      kind === 'pair' ? 1 : Math.round(w / 0.45),
      kind === 'pair' ? 1 : 3,
      tint,
      clear ? 'plateGlass:#a1b7be' : undefined
    )
    if (kind === 'pair') k.box(x, head - 0.32, -0.11, w - 0.08, 0.043, 0.055, tint)
  } else {
    if (!clear) face(k, hole, -0.145, '#28282a')
    const h = head - sill,
      wide = kind !== 'door',
      paint = style.door
    leaves(
      k,
      x,
      sill + 0.02,
      w - 0.12,
      h - 0.09,
      -0.115,
      wide ? 2 : 1,
      paint,
      [
        [0.16, h * 0.46, false],
        [h * 0.51, h - 0.21, kind !== 'loading'],
      ],
      clear
    )
    for (const sign of [-1, 1]) k.box(x + sign * (w / 2 - 0.034), mid, -0.068, 0.068, h, 0.12, paint)
    k.box(x, head - 0.035, -0.062, w, 0.07, 0.12, paint)
    const handle = x + (wide ? 0.09 : w / 2 - 0.14)
    k.box(handle, sill + 0.99, -0.075, 0.04, 0.19, 0.055, 'metal:#afa796')
    k.box(handle - 0.048, sill + 1.02, -0.038, 0.135, 0.024, 0.035, 'metal:#c0b8a8')
    if (kind === 'loading') {
      for (const sign of [-1, 1])
        for (const y of [sill + 0.39, head - 0.43])
          k.box(x + sign * w * 0.37, y, -0.062, w * 0.23, 0.045, 0.028, black)
      k.box(x, head + 0.09, 0.06, w + 0.34, 0.16, 0.23, 'metal:#888883')
    }
    k.box(x, sill - 0.075, 0.04, w + 0.13, 0.17, 0.4, 'stone:#a49c90')
    return
  }
  if (kind !== 'vent') k.box(x, sill - 0.045, -0.004, w + 0.15, 0.093, 0.31, 'stone:#c9c2b3')
  if (kind === 'sash' || kind === 'pair') k.box(x, head + 0.073, -0.02, w + 0.21, 0.146, 0.074, 'stock:#e7c69f')
}

// Join each roof plane to the actual corners, including the tapered end at
// the shop. Local wall frames put masonry courses through the cut openings.
export function yardRange(
  k: Kit,
  site: Feature,
  points: Vec2[],
  style: Range,
  sides: [Side, Side, Side, Side]
) {
  const [a, b, c, d] = points
  const { eaves: h, ridge: r, roof, wall, mono } = style
  const top = ([x, z]: Vec2, y: number): Point => [x, y, z]
  if (mono) plane(k, [top(b, h), top(c, h), top(d, r), top(a, r)], roof)
  else {
    const right = divide(a, b),
      left = divide(c, d)
    plane(k, [top(b, h), top(c, h), top(left, r), top(right, r)], roof)
    plane(k, [top(d, h), top(a, h), top(right, r), top(left, r)], roof)
    const [x, z] = divide(left, right)
    k.box(x, r + 0.013, z, length(left, right) + 0.03, 0.07, 0.19, 'metal:#747475', 0, yawOf(left, right))
  }
  sides.forEach(({ holes = [], pipe, party, omit, extra, clear }, i) => {
    if (omit) return
    between(k, site, points[i], points[(i + 1) % 4], (w, base, ground) => {
      const end = i % 2 === 0
      const l = mono && (i === 0 || i === 3) ? r : h
      const u = mono && (i === 2 || i === 3) ? r : h
      const line: Vec2[] = [[-w / 2, l]]
      if (end && !mono) line.push([0, r])
      line.push([w / 2, u])
      const openings = holes.map(([kind, x, width, sill, head]) => {
        const floor = kind === 'door' || kind === 'loading' || kind === 'double' ? ground(x) + 0.064 : sill
        return { kind, hole: { x, w: width, sill: floor, head } }
      })
      const outline: Vec2[] = [[-w / 2, base], [w / 2, base], ...line.slice().reverse()]
      // Recess a blind party wall just inside the solid. This closes the
      // gable above a lower neighbour without coplanar faces below.
      if (party && !openings.length) {
        cut(k, outline, [], wall, -0.03)
        reveal(k, outline, 0, -0.03, wall)
        return
      }
      cut(
        k,
        outline,
        openings.map((o) => ring(o.hole)),
        wall
      )
      for (const { kind, hole } of openings) light(k, hole, kind, style, clear)
      if (!party) {
        if (end) {
          for (let j = 1; j < line.length; j++)
            rake(k, line[j - 1], line[j], 0.022, 0.105, 0.108, '#464446', -0.028)
        } else {
          k.box(0, l - 0.09, 0.03, w, 0.155, 0.086, style.frame)
          k.box(0, l - 0.045, 0.114, w, 0.092, 0.123, black)
        }
      }
      if (pipe !== undefined) downpipe(k, pipe, l - 0.09, ground(pipe) - 0.018)
      extra?.(k, w, base)
    })
  })
}
