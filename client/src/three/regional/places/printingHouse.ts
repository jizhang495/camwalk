import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { deck, opening, sliders, trim } from '../accordiaParts'
import { pierced, sectional, type Opening } from '../ironworksParts'
import type { Place } from '../placePainters'
import { sheet, threshold, walls, type P3 } from '../placeParts'

// Shaftesbury Road, Cambridge University Press. NSC, 1 May 2012, describes
// the 12 ft planning grid, aluminium and mosaic, strip windows and 144 ft
// clear spans of the two arches. The 2018 report records the sedum roof.
// https://www.newsteelconstruction.com/wp/50-years-ago-the-new-cambridge-university-press/
// https://www.admin.cam.ac.uk/reporter/documents/cup/cup-annual-report-2018.pdf
// Local OSM at b4224293, EA 2022 composite 7.2–12 m. The arch curvature,
// transitions to the offices, lower roof finishes, fenestration and service
// doors are estimates. Keep the open courtyard and all returns.
const alloy = 'metal:#bec2c2',
  white = 'stone:#e2e1da',
  black = 'matte:#393d40'
function court(k: Kit, site: Feature, h: number) {
  const outer = site.points,
    holes = site.holes ?? []
  const vertices = (ring: Vec2[]) => ring.map(([x, z]) => new Vector2(x, z))
  const all = [...outer, ...holes.flat()]
  for (const [a, b, c] of ShapeUtils.triangulateShape(vertices(outer), holes.map(vertices))) {
    const point = (i: number): P3 => [all[i][0], h, all[i][1]]
    const [x, , z] = point(a),
      [u, , v] = point(b),
      [p, , q] = point(c)
    const up = (u - x) * (q - z) < (p - x) * (v - z)
    k.tri(point(a), point(up ? b : c), point(up ? c : b), 'grass:#898b68')
  }
}

function roofArches(k: Kit, p: Vec2[], h: number) {
  const across = (a: Vec2, b: Vec2, t: number, y: number): P3 => [
    a[0] + (b[0] - a[0]) * t,
    y,
    a[1] + (b[1] - a[1]) * t,
  ]
  const back: Vec2 = [821.2, 1912.8]
  for (let span = 0; span < 2; span++) {
    const section = (i: number) => {
      const t = i / 18,
        u = (t + span) / 2,
        high = h + 4.8 * 4 * t * (1 - t)
      return {
        near: across(p[8], p[9], u, high),
        far: across(back, p[10], u, high),
        a: across(p[8], p[9], u, h),
        b: across(back, p[10], u, h),
      }
    }
    for (let i = 0; i < 18; i++) {
      const a = section(i),
        b = section(i + 1)
      sheet(k, [a.near, b.near, b.far, a.far], 'matte:#969a96')
      sheet(k, [a.a, b.a, b.near, a.near], alloy)
      sheet(k, [b.b, a.b, a.far, b.far], alloy)
      k.rod(...a.near, ...b.near, 0.098, white, 5)
      k.rod(...a.far, ...b.far, 0.098, white, 5)
    }
  }
}

function printingHouse(k: Kit, site: Feature) {
  const h = 7.2
  const facade = (ring: Vec2[], courtSide = false) =>
    walls(
      k,
      site,
      h,
      (face, base, i) => {
        const { w } = face
        const production = !courtSide && (i === 3 || i === 5 || i === 8 || i === 9)
        const entrance = !courtSide && i === 18
        const bays = w < 2.3 ? 0 : Math.max(1, Math.round(w / (production ? 7.32 : 3.66)))
        const cuts: Opening[] = []
        for (let j = 0; j < bays; j++) {
          const span = w / bays,
            x = (j + 0.5 - bays / 2) * span
          const loading = production && i === 9 && (j === 4 || j === 5)
          if (loading)
            cuts.push(opening(x, threshold(k, site, face, x) + 0.02, 4.81, 4.24, sectional(alloy), 0.36, black))
          else if (entrance && j === 1) {
            const y = threshold(k, site, face, x) + 0.035
            cuts.push(opening(x, y, span - 0.37, 2.85 - y, sliders(3), 0.67, black))
            k.box(x, 3.08, 1.01, 8.95, 0.24, 2.44, white)
          } else if (production || courtSide || i % 3 || j % 6 !== 0) {
            cuts.push(
              opening(
                x,
                0.83,
                span - 0.31,
                production ? 2.32 : 2.04,
                sliders(production ? 5 : 3, (i + j) % 6 === 1 ? 0.41 : 0, true),
                0.145,
                black
              )
            )
          }
          if (!loading)
            cuts.push(
              opening(
                x,
                production ? 4.76 : 3.91,
                span - 0.31,
                production ? 1.39 : 2.29,
                sliders(production ? 5 : 3),
                0.15,
                black
              )
            )
          k.box(x - span / 2 + 0.12, (h + base) / 2, 0.08, 0.24, h - base, 0.26, white)
          if (!production) panel(k, x, 3.46, 0.015, span - 0.27, 0.75, black)
        }
        pierced(k, [-w / 2, w / 2], [base, h], production ? alloy : 'brick:#b58c74', cuts)
        k.box(0, h - 0.38, 0.052, w, 0.62, 0.18, white)
        trim(k, w, h, black)
      },
      ring
    )
  facade(site.points)
  for (const hole of site.holes ?? []) facade(hole, true)
  court(k, site, h - 0.045)
  roofArches(k, site.points, h)
}

// Eastbrook, north of the Press access road. The 2013 conservation area
// appraisal describes its setting. OSM b4224293 gives two wings, a narrow
// central cross-link and a forecourt against the north side of that link.
// https://www.greatercambridgeplanning.org/media/1614/brooklands-avenue-conservation-area-appraisal-2013.pdf
// EA composite 2022, 15.8 m. Four levels, curtain wall divisions, entry,
// material tints and parapet sections estimated. No claims about tenants.
function eastbrook(k: Kit, site: Feature) {
  const h = 15.8,
    silver = 'metal:#a7adae',
    slate = 'metal:#495865'
  walls(k, site, h, (face, base, i) => {
    const { w } = face,
      cuts: Opening[] = []
    const entrance = i === 14,
      core = entrance || i === 4 || i === 24
    const bays = w < 4.1 ? 0 : Math.max(1, Math.round(w / (core ? 4.25 : 5.15)))
    for (let j = 0; j < bays; j++) {
      const span = w / bays,
        x = (j + 0.5 - bays / 2) * span
      for (let floor = 0; floor < 4; floor++) {
        const door = entrance && floor === 0 && j === 1
        const y = door ? threshold(k, site, face, x) + 0.025 : floor * 3.78 + (core ? 0.18 : 0.91)
        cuts.push(
          opening(
            x,
            y,
            span - (core ? 0.16 : 0.83),
            door ? 3.27 - y : core ? 3.31 : 2.08,
            sliders(core ? 2 : 3, (i + j + floor) % 8 === 0 ? 0.64 : 0),
            door ? 0.79 : 0.18,
            slate
          )
        )
        if (door) k.box(x, 3.44, 1.06, w - 0.94, 0.23, 2.46, silver)
      }
      if (j % 2 === 0)
        k.box(x - span / 2 + 0.1, 7.58, 0.047, 0.15, 15.16, 0.24, core ? silver : 'stone:#dbd5c8')
    }
    pierced(k, [-w / 2, w / 2], [base, h], core ? slate : 'stock:#daceba', cuts)
    for (let j = 1; j <= 4; j++) k.box(0, j * 3.78 - 0.05, 0.056, w + 0.02, 0.135, 0.23, silver)
    trim(k, w, h, slate)
  })
  deck(k, site.points, h - 0.04, 'matte:#827f7a')
}

export default {
  homes: { r2048824: printingHouse, w26707960: eastbrook },
} satisfies Place
