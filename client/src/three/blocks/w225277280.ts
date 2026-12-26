import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { band, envelope, graphite, lobby, louvres, silver } from '../regional/babbageParts'
import type { P3 } from '../regional/placeParts'
import { panel, sheet } from '../regional/westCambridgeLabs'
import type { BuildingDetail } from './types'

// Arup's 2013 first phase. The long straight front looks towards Philippa
// Fawcett Drive. At the Coton Path end the wall turns through eleven facets.
// https://www.sdc.co.uk/projects/university-sports-centre/
// https://www.hawksclub.co.uk/wp-content/uploads/2016/09/the_hawk_0913.pdf#page=1
// https://democracy.cambridge.gov.uk/documents/g726/Public%20reports%20pack%2011th-Jan-2012%2009.30%20Planning.pdf?T=10#page=20
const base = 7.5,
  zinc = 'metal:#a3aaad',
  pale = 'plaster:#efece5'

// Approximate the doubly curved roof with strips from the straight north
// fascia to each vertex of the bow. The outermost strips close the side
// walls exactly. Each northlight has a glazed lip and a sloping zinc back.
function dome(k: Kit, site: Feature) {
  const p = site.points,
    west = p[12],
    east = p[11]
  const rear = [p[13], ...p.slice(0, 11)]
  const x = east[0] - west[0],
    z = east[1] - west[1],
    span = x * x + z * z
  const stations = rear.map(([u, v]) => ((u - west[0]) * x + (v - west[1]) * z) / span)
  const at = (i: number, j: number, raise = 0): P3 => {
    const t = j / 16,
      u = (stations[i] - stations[0]) / (stations.at(-1)! - stations[0])
    const front: Vec2 = [west[0] + x * u, west[1] + z * u]
    const h = base + 0.7 + 1.55 * 4 * u * (1 - u) + 6.55 * 4 * t * (1 - t)
    return [front[0] * (1 - t) + rear[i][0] * t, h + raise, front[1] * (1 - t) + rear[i][1] * t]
  }
  function rim(a: P3, b: P3, finish: string) {
    sheet(
      k,
      [a[0], base, a[2]],
      [b[0], base, b[2]],
      [b[0], b[1] - 0.32, b[2]],
      [a[0], a[1] - 0.32, a[2]],
      finish
    )
    sheet(
      k,
      [a[0], a[1] - 0.32, a[2]],
      [b[0], b[1] - 0.32, b[2]],
      [b[0], b[1] + 0.045, b[2]],
      [a[0], a[1] + 0.045, a[2]],
      zinc
    )
  }
  for (let i = 0; i < rear.length - 1; i++) {
    rim(at(i, 0), at(i + 1, 0), graphite)
    rim(at(i, 16), at(i + 1, 16), pale)
    for (let j = 0; j < 16; j++) {
      const a = at(i, j),
        b = at(i + 1, j),
        c = at(i + 1, j + 1),
        d = at(i, j + 1)
      const gill = i >= 2 && i < 9 && (j === 4 || j === 7 || j === 10 || j === 13)
      if (!gill) sheet(k, a, d, c, b, zinc)
      else {
        const l = at(i, j, 1.06),
          r = at(i + 1, j, 1.06)
        sheet(k, l, d, c, r, zinc)
        sheet(k, a, l, r, b, 'glass:#5b757e')
        k.rod(...l, ...r, 0.071, silver, 5)
        k.rod(...a, ...l, 0.048, graphite, 5)
        if (i === 2) k.tri(a, l, d, zinc)
        if (i === 8) k.tri(b, c, r, zinc)
      }
    }
  }
  for (const i of [0, rear.length - 1]) for (let j = 0; j < 16; j++) rim(at(i, j), at(i, j + 1), pale)
}

const detail: BuildingDetail = {
  id: 'w225277280',
  name: 'University of Cambridge Sports Centre',
  view: [-2184, -515, -2167, -495, 6.8],
  eaves: base,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 14) return false
    envelope(k, site, base, pale, (face, i) => {
      const { w } = face
      if (i === 11) {
        panel(k, 0, 3.84, 0.018, w, 7.35, 'metal:#9a4532')
        const n = 15,
          pitch = w / n
        for (let j = 0; j < n; j++) {
          const u = (j - 7) * pitch
          if (j !== 7) band(k, u, 1.87, pitch - 0.27, 3.12, 3)
          else lobby(k, site, face, 0)
          if (j < 6 || j > 8) band(k, u, 5.56, pitch - 0.29, 2.84, 3)
        }
        for (let j = 1; j <= 95; j++) {
          const u = w * (j / 96 - 0.5)
          const centre = Math.abs(u) < 6.5
          if (centre && Math.abs(u) < 2) continue
          const h = centre ? 7.03 : 3.4
          k.box(u, 7.38 - h / 2, 0.356, 0.107, h, centre ? 0.65 : 0.39, j % 3 ? '#b08361' : '#c99970')
        }
        k.box(0, 3.66, 0.37, w, 0.12, 0.94, graphite)
      } else if (i === 10 || i === 12) {
        for (let j = -5; j <= 5; j++) panel(k, (j * w) / 12, 3.91, 0.026, 0.049, 7.12, '#cdcac4')
        for (const s of [-1, 1]) louvres(k, s * w * 0.38, 5.72, 4.3, 1.38, 9)
        lobby(k, site, face, i === 10 ? w * 0.32 : -w * 0.32)
      } else {
        if (w > 5) louvres(k, 0, 5.56, w - 1.42, 1.2, 7)
        if (i === 5) lobby(k, site, face, 0)
      }
    })
    dome(k, site)
    return true
  },
}
export default detail
