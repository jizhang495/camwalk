import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { band, envelope, graphite, lobby, silver } from '../regional/babbageParts'
import type { P3 } from '../regional/placeParts'
import { sheet } from '../regional/westCambridgeLabs'
import type { BuildingDetail } from './types'

// The 1985 laboratory roof is a poor match for the 3.7–5.4 m range over
// the two flanking office strips. Fit four suspension frames to the central
// 24 m span. The public view stays on High Cross, west of the laboratory.
// https://www.hopkins.co.uk/projects/workplace/schlumberger-cambridge-research-centre/
// https://aloss.biz/en/14086/
// https://cambridgeshiregardenstrust.org.uk/wp-content/uploads/2019/11/cambridgeshire_gardens_trust_newsletter_2012_11-1.pdf#page=6
const height = 4.15,
  hem = 10.25,
  cloth = '#deded8',
  glass = 'glass:#648290'

type Point = (u: number, v: number, y: number) => P3
type Profile = [bow: number, edge: number, shoulder: number, peak: number, dip: number, middle: number]

// Hugh Venables, 15 Dec 2022, east side across the field.
// https://www.geograph.org.uk/photo/7362881
// Each bay has two lifted folds and a shallow dip between them. Follow one
// sheet from the west parapet, up the skirt, over the roof and down the east.
// The narrow bands replace strips of fabric so there are no overlaid seams.
function membrane(k: Kit, point: Point, start: number, end: number) {
  const along = (t: number) => start + t * (end - start)
  const section = (t: number, [bow, edge, shoulder, peak, dip, middle]: Profile) => {
    const v = along(t)
    const side = (u: number, sign: number) => [
      point(u, v, height),
      point(u + sign * bow, v, 7.12),
      point(u + sign * bow, v, 7.19),
      point(u + sign * bow * 0.65, v, edge),
      point(u - sign / 8, v, shoulder),
    ]
    return [
      ...side(0, -1),
      point(0.25, v, peak),
      point(0.375, v, dip),
      point(0.5, v, middle),
      point(0.625, v, dip),
      point(0.75, v, peak),
      ...side(1, 1).reverse(),
    ]
  }
  // Bow is a fraction of the span. All five heights are in metres.
  const clamp: Profile = [0, hem, hem, hem, hem, hem]
  const slope: Profile = [0.008, 10.03, 11.36, 12.15, 12.08, 12.42]
  const ridge: Profile = [0.054, 11.56, 13.14, 15.36, 15.17, 15.85]
  const valley: Profile = [0.012, 10.96, 12.54, 14.69, 14.52, 15.04]
  const cuts = [
    section(0, clamp),
    section(0.16, slope),
    section(0.33, ridge),
    section(0.337, ridge),
    section(0.5, valley),
    section(0.663, ridge),
    section(0.67, ridge),
    section(0.84, slope),
    section(1, clamp),
  ]
  for (let j = 0; j < cuts.length - 1; j++) {
    const a = cuts[j],
      b = cuts[j + 1]
    for (let i = 0; i < a.length - 1; i++) {
      const panel = Math.min(i, a.length - 2 - i)
      let tint = cloth
      if (j === 2 || j === 5 || panel === 1) tint = '#727d84'
      else if (panel === 0) tint = '#a0abb4'
      else if (panel === 2) tint = '#bfc6ca'
      else if (j === 3 || j === 4) tint = '#cbd0d1'
      sheet(k, a[i], a[i + 1], b[i + 1], b[i], tint)
    }
  }

  // Ties run between the mast heads and the aerial cables. Short drops
  // take the load at the high points of the two reinforced strips.
  const first = along(1 / 3),
    last = along(2 / 3)
  for (const v of [first, last]) {
    const centre = point(0.5, v, 17.62)
    k.rod(...centre, ...point(0.5, v, ridge[5]), 0.04, graphite, 5)
    for (const s of [-1, 1]) {
      const u = 0.5 + s * 0.25
      const boom = point(u, v, 18.38)
      const tip = point(0.5 + s * 0.54, v === first ? start : end, 22)
      k.rod(...tip, ...boom, 0.042, graphite, 5)
      if (v === first) k.rod(...boom, ...point(u, last, 18.38), 0.042, graphite, 5)
      k.rod(...boom, ...centre, 0.053, graphite, 5)
      k.rod(...boom, ...point(u, v, ridge[3]), 0.04, graphite, 5)
    }
  }
}

// A 2.4 m wide frame carries a pair of masts on each side. Glazed
// prismatic trusses divide the three membranes and cap the end panels.
// https://www.tensinet.com/index.php/about/members-of-tensinet?id=3759&view=project
function frame(k: Kit, point: Point, start: number, end: number) {
  const middle = (start + end) / 2
  const top = (u: number) => point(u, middle, hem + 1.5)
  const glazing = 'glass:#283841'
  sheet(k, point(0, start, hem), point(1, start, hem), top(1), top(0), glazing)
  sheet(k, top(0), top(1), point(1, end, hem), point(0, end, hem), glazing)
  k.rod(...top(0), ...top(1), 0.079, graphite, 5)
  for (const side of [0, 1]) {
    const a = side ? start : end,
      b = side ? end : start
    const l = point(side, a, hem),
      r = point(side, b, hem)
    sheet(k, point(side, a, height), point(side, b, height), r, l, glazing)
    k.tri(l, r, top(side), glazing)
    const s = side * 2 - 1
    const u = side + s * 0.04
    k.rod(...point(u, start, 22), ...point(u, end, 22), 0.086, graphite, 5)
    for (const v of [start, end]) {
      const tip = point(u, v, 22)
      const foot = point(u + s * 0.37, v, height)
      k.rod(...point(u, v, height), ...tip, 0.161, graphite, 6)
      k.rod(...point(side, v, hem), ...foot, 0.104, graphite, 5)
      k.rod(...foot, ...tip, 0.047, graphite, 5)
    }
  }
}

function tent(k: Kit, { points: p }: Feature) {
  // Interpolate between the winter garden and service yard. Keep the
  // end clamps on the surveyed walls and fit the bay lengths between.
  const mix = (a: Vec2, b: Vec2, t: number) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t] as Vec2
  const point = (u: number, v: number, y: number): P3 => {
    const [x, z] = mix(mix(p[1], p[2], u), mix(p[8], p[7], u), v)
    return [x, y, z]
  }
  const width = 2.4 / Math.hypot(p[8][0] - p[1][0], p[8][1] - p[1][1])
  const pitch = (1 - width) / 3
  for (let i = 0; i <= 3; i++) {
    const start = pitch * i,
      end = start + width
    frame(k, point, start, end)
    if (i === 3) break
    const next = pitch * (i + 1)
    membrane(k, point, end, next)
    for (const u of [-0.04, 1.04]) k.rod(...point(u, end, 22), ...point(u, next, 22), 0.046, graphite, 5)
  }
  for (const v of [0, 1]) {
    const a = v ? 1 : 0,
      b = 1 - a
    sheet(k, point(a, v, height), point(b, v, height), point(b, v, hem), point(a, v, hem), cloth)
    for (const y of [7.15, hem]) k.rod(...point(0, v, y), ...point(1, v, y), 0.055, graphite, 5)
    for (const u of [-0.04, 1.04])
      k.rod(...point(u, v, 22), ...point(u, v ? 1.14 : -0.14, height), 0.054, graphite, 5)
  }
}

const detail: BuildingDetail = {
  id: 'w164348238',
  name: 'Schlumberger Gould Research Centre',
  view: [-2504, -890, -2468, -890, 9.6],
  eaves: height,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 12) return false
    envelope(k, site, height, 'metal:#b2bab9', (face, i) => {
      const { w } = face
      const count = Math.round(w / 3)
      band(k, 0, 2.13, w - 0.28, 2.91, count * 2, graphite, glass)
      for (let j = 0; j <= count; j++)
        k.box((w - 0.07) * (j / count - 0.5), 2.19, 0.143, 0.105, 3.97, 0.18, silver)
      if (i === 1 || i === 7) lobby(k, site, face, 0)
      k.box(0, 3.84, 0.18, w, 0.19, 0.49, silver)
    })
    tent(k, site)
    return true
  },
}
export default detail
