import { ShapeUtils, Vector2 } from 'three'
import type { Feature } from '../../geo'
import type { Elevation } from '../blocks/types'
import type { Kit } from '../kit'
import { walls, threshold, type P3 } from './placeParts'
import { panel, reveal } from './westCambridgeLabs'

export const graphite = 'metal:#374047',
  silver = 'metal:#bac3c3',
  panes = 'glass:#435d6b'

// The three relations on the west site all have a court. Their inner rings
// run the other way round, so their local +Z points into the open court.
// Preserve the original edge numbers for the service spurs and returns.
export function envelope(
  k: Kit,
  site: Feature,
  top: number,
  wall: string,
  paint: (face: Elevation, edge: number, court: boolean) => void,
  roof = 'metal:#898f91',
  // A bespoke exterior can replace one wall completely, including its backing.
  replaceWall?: (face: Elevation, edge: number, base: number) => boolean
) {
  const rings = [site.points, ...(site.holes ?? [])]
  const plan = rings.map((ring) => ring.map((p) => new Vector2(...p)))
  const vertices = rings.flat().map(([x, z]): P3 => [x, top, z])
  for (const [a, b, c] of ShapeUtils.triangulateShape(plan[0], plan.slice(1)))
    k.tri(vertices[a], vertices[c], vertices[b], roof)
  for (const ring of rings)
    walls(
      k,
      site,
      top,
      (face, base, i) => {
        if (ring === site.points && replaceWall?.(face, i, base)) return
        const { w } = face
        k.box(0, (top + base) / 2, -0.07, w + 0.012, top - base, 0.14, wall)
        k.box(0, top, 0, w + 0.022, 0.13, 0.22, graphite)
        k.box(0, (0.22 + base) / 2, 0.012, w, 0.22 - base, 0.045, 'stone:#868788')
        paint(face, i, ring !== site.points)
      },
      ring
    )
}

// A continuous framed light. The thin intermediate bars sit in the reveal,
// behind the metal hood. Vary their pitch independently of the window size.
export function band(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  n: number,
  frame = graphite,
  glass = panes
) {
  reveal(k, x, y, 0.032, w, h, 0.126, frame, glass)
  for (let j = 1; j < n; j++) {
    const u = x + w * (j / n - 0.5)
    panel(k, u, y, 0.07, 0.062, h, frame)
    panel(k, u + 0.025, y, 0.081, 0.013, h, 'metal:#848e94')
  }
  panel(k, x, y + h * 0.22, 0.083, w, 0.056, frame)
}

// Fit the twin glazed leaves to the ground at the threshold even when the
// return wall crosses a slope. Keep all the projecting shade above headroom.
export function lobby(k: Kit, site: Feature, face: Elevation, x: number, frame = graphite) {
  const floor = threshold(k, site, face, x)
  k.at(x, floor, 0, 0, () => {
    panel(k, 0, 1.41, 0.095, 3.24, 2.88, frame)
    for (const s of [-1, 1]) {
      panel(k, s * 0.56, 1.16, 0.11, 1.045, 2.22, 'glass:#2c4148')
      panel(k, s * 1.358, 1.16, 0.11, 0.45, 2.22, panes)
      k.box(s * 1.65, 1.42, 0.137, 0.1, 2.93, 0.29, frame)
      k.box(s * 0.117, 1.04, 0.17, 0.034, 0.64, 0.105, silver)
      panel(k, s * 0.57, 0.16, 0.125, 1.028, 0.18, silver)
    }
    panel(k, 0, 2.568, 0.112, 3.095, 0.436, panes)
    k.box(0, 2.94, 0.69, 3.65, 0.134, 1.43, frame)
    k.box(0, 2.98, 1.385, 3.67, 0.063, 0.09, silver)
  })
}

export function louvres(k: Kit, x: number, y: number, w: number, h: number, count: number, tint = silver) {
  panel(k, x, y, 0.03, w, h, graphite)
  for (let row = 0; row < count; row++)
    panel(k, x, y + h * ((row + 0.5) / count - 0.5), 0.058, w - 0.11, (h / count) * 0.54, tint)
  k.box(x, y + h / 2, 0.07, w + 0.06, 0.09, 0.2, tint)
}
