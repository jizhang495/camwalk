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
  cloth = '#e9e7db',
  glass = 'glass:#648290'
function tent(k: Kit, { points: p }: Feature) {
  // Interpolate between the exposed edges across the winter garden and
  // service yard. A pair of outer masts holds each transverse catenary.
  const mix = (a: Vec2, b: Vec2, t: number) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t] as Vec2
  const point = (u: number, v: number, y: number): P3 => {
    const [x, z] = mix(mix(p[1], p[2], u), mix(p[8], p[7], u), v)
    return [x, y, z]
  }
  const roof = (u: number, v: number) => {
    const arch = Math.pow(4 * u * (1 - u), 0.62)
    const saddle = 1 - Math.abs(v * 3 - Math.round(v * 3)) * 2
    return point(u, v, height + arch * (6.3 + 5.4 * saddle * saddle))
  }
  for (let j = 0; j < 24; j++) {
    const v = j / 24,
      w = (j + 1) / 24
    for (let i = 0; i < 12; i++) {
      const u = i / 12,
        t = (i + 1) / 12
      sheet(k, roof(u, v), roof(t, v), roof(t, w), roof(u, w), cloth)
    }
  }
  for (const v of [0, 1]) {
    for (let i = 0; i < 12; i++) {
      const u = i / 12,
        t = (i + 1) / 12
      const a = point(u, v, height),
        b = point(t, v, height)
      if (i === 0) k.tri(a, b, roof(t, v), glass)
      else if (i === 11) k.tri(a, b, roof(u, v), glass)
      else sheet(k, a, b, roof(t, v), roof(u, v), glass)
      k.rod(...a, ...roof(u, v), 0.071, graphite, 5)
    }
  }
  for (let i = 0; i <= 3; i++) {
    const v = i / 3
    for (const s of [-1, 1]) {
      const u = 0.5 + s * 0.54
      const tip = point(u, v, 22)
      k.rod(...point(u, v, height), ...tip, 0.186, silver)
      k.rod(...point(u + s * 0.37, v, height), ...tip, 0.049, graphite, 5)
      for (const dir of [-1, 1]) k.rod(...point(u, v + dir * 0.11, height), ...tip, 0.067, silver, 5)
    }
    const cable = (t: number) => point(t * 1.08 - 0.04, v, 22 - 4.4 * 4 * t * (1 - t))
    for (let j = 0; j < 12; j++) {
      const t = j / 12
      k.rod(...cable(t), ...cable((j + 1) / 12), 0.084, silver, 6)
      if (j % 2) k.rod(...cable(t), ...roof(t, v), 0.04, graphite, 5)
    }
    k.rod(...point(-0.04, v, 16.45), ...point(1.04, v, 16.45), 0.16, silver)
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
