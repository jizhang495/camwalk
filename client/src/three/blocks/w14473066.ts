import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { yawOf } from '../streetPlan'
import { panel } from '../wallPanel'
import { flatRoof } from '../regional/bandedWall'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// BDP's Nanoscience Centre. Cambridge Architecture 52 (2005), pp. 4–5,
// shows a low swept lab roof beside The Green, social pod facing the grass,
// a glazed link with doors at both ends and the separate office wing.
// https://www.noguidedbus.com/pdf/CAMBS_ARC_2005_52.pdf#page=4
// OSM December 2026. EA 1 m survey gives 6.5–7.6 m over the main range.
// The curve, seams, glazing divisions and heights of the smaller parts
// are fitted estimates. The laboratory and office have different axes.
const graphite = 'metal:#393f41'
const flashing = 'metal:#b9bcb9'
const clear = 'glass:#536f77'
const flank = 'metal:#666f71'
const roof = 'metal:#797f80'

/** An asymmetric barrel from the northern eave to the glazed court. */
function sweep(k: Kit, site: Feature) {
  const a = site.points[20],
    b = site.points[21]
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const h = (t: number) => 4.35 + 3.3 * (1 - (1 - 1.58 * t) ** 2)
  const point = (u: number, t: number): P3 => [u, h(t), -28.45 * t]
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    for (let i = 0; i < 12; i++) {
      const s = i / 12,
        t = (i + 1) / 12
      sheet(k, [point(-0.48, s), point(w + 0.5, s), point(w + 0.5, t), point(-0.48, t)], roof)
      for (const x of [0, w]) {
        sheet(k, [[x, 4.34, -28.45 * s], point(x, s), point(x, t), [x, 4.34, -28.45 * t]], flank)
        k.rod(...point(x, s), ...point(x, t), 0.095, flashing, 5)
      }
      // Narrow standing seams. Keep each on the inclined surface.
      for (let j = 1; j < 22; j++) {
        const u = (w * j) / 22
        sheet(
          k,
          [point(u, s), point(u, t), [u, h(t) + 0.065, -28.45 * t], [u, h(s) + 0.065, -28.45 * s]],
          flashing
        )
      }
    }
    k.box(w / 2, 4.32, 0.12, w + 1.08, 0.17, 0.38, graphite)
    k.box(w / 2, h(1), -28.45, w + 1.08, 0.17, 0.35, flashing)
    // The long south-facing strip above the glass and under the high eave.
    k.box(w / 2, 5.465, -28.38, w, 2.26, 0.18, flank)
    for (let i = 0; i < 22; i++) k.box((w * (i + 0.5)) / 22, 5.42, -28.49, 2.75, 1.15, 0.08, clear)
  })
}

/** Flush glass with the pale transom and a pair of opening leaves. */
function screen(k: Kit, w: number, h: number, door?: number) {
  const n = Math.max(1, Math.round(w / 1.45))
  panel(k, 0, h / 2, 0.025, w - 0.04, h - 0.29, clear)
  for (let i = 0; i <= n; i++) k.box((i / n - 0.5) * (w - 0.07), h / 2, 0.092, 0.065, h, 0.16, flashing)
  for (const y of [0.23, 2.58, h - 0.22]) k.box(0, y, 0.086, w, 0.09, 0.15, flashing)
  if (door === undefined) return
  for (const s of [-1, 1]) {
    const x = s * 0.52
    k.box(x, door + 1.21, 0.19, 1.04, 2.42, 0.075, graphite)
    panel(k, x, door + 1.28, 0.235, 0.91, 2.12, 'glass:#374e56')
    k.box(s * 0.16, door + 1.04, 0.29, 0.038, 0.68, 0.09, flashing)
  }
  k.box(0, door + 2.57, 0.72, 2.83, 0.13, 1.5, graphite)
  k.box(0, door - 0.045, 0.35, 2.28, 0.09, 0.72, 'stone:#aaa899')
}

const model: BuildingDetail = {
  id: 'w14473066',
  name: 'Nanoscience Centre',
  view: [-1594.9, -648.9, -1601.3, -637.5, 2.35],
  eaves: 4.35,
  roofRise: 3.3,
  wall: graphite,
  mass(k, site) {
    if (site.points.length !== 23) return false
    // A single lid seals the polygon's notches at the transition. The two
    // adjacent walls either side of vertex 16 meet at the front doors.
    const ring = site.points.filter((_, i) => i !== 16)
    flatRoof(k, ring, 4.35, 'matte:#5d6263')
    walls(
      k,
      site,
      4.35,
      (face, base, i) => {
        const { w, h } = face
        const edge = i >= 16 ? i + 1 : i
        const pod = edge < 5
        const office = edge >= 10 && edge <= 13
        const entrance = edge === 7 || edge === 15
        const cladding = pod ? 'metal:#8c5340' : graphite
        panel(k, 0, (h + base) / 2, 0, w, h - base, cladding)
        if (entrance || edge === 5 || edge === 22 || edge === 10 || edge === 13 || edge === 1) {
          screen(k, w, h, entrance ? threshold(k, site, face, 0) : undefined)
        } else if (office) {
          const n = Math.floor(w / 2.25)
          for (let j = 0; j < n; j++) {
            const x = ((j + 0.5) / n - 0.5) * w
            panel(k, x, 2.13, 0.027, w / n - 0.22, 2.5, clear)
            k.box(x, 2.13, 0.08, 0.06, 2.53, 0.11, flashing)
            k.box(x, 0.85, 0.13, w / n - 0.1, 0.11, 0.29, flashing)
          }
          k.box(0, 3.56, 0.36, w, 0.13, 0.85, flashing)
        } else if (edge === 20 || edge === 21) {
          // The Green sees the service face, perforated by louvred intakes.
          const n = Math.round(w / 3.55)
          for (let j = 0; j < n; j++) {
            const x = ((j + 0.5) / n - 0.5) * w
            k.box(x, 2.2, 0.04, w / n - 0.11, 3.7, 0.09, j % 5 === 1 ? flank : 'metal:#494e4d')
            for (let s = 0; s < 9; s++) panel(k, x, 1.14 + s * 0.255, 0.093, w / n - 0.2, 0.064, graphite)
          }
        }
        if (edge !== 20 && edge !== 21) k.box(0, h, 0, w + 0.02, 0.15, 0.28, flashing)
      },
      ring
    )
    sweep(k, site)
    return true
  },
}
export default model
