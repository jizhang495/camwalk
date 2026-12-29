import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { band, graphite, lobby, louvres, silver } from '../regional/babbageParts'
import { threshold, walls, type P3 } from '../regional/placeParts'
import { panel, sheet } from '../regional/westCambridgeLabs'
import { length } from '../roadPlan'
import type { BuildingDetail, Elevation } from './types'

// Arup's 2013 first phase. The long straight front looks towards Philippa
// Fawcett Drive. At the Coton Path end the wall turns through eleven facets.
// https://www.sdc.co.uk/projects/university-sports-centre/
// https://www.hawksclub.co.uk/wp-content/uploads/2016/09/the_hawk_0913.pdf#page=1
// https://democracy.cambridge.gov.uk/documents/g726/Public%20reports%20pack%2011th-Jan-2012%2009.30%20Planning.pdf?T=10#page=20
// East gable, recessed corner and roof edge in Hugh Venables, 26 June 2014.
// https://www.geograph.org.uk/photo/4124424
const base = 7.5,
  fascia = 1.94,
  soffit = base + 0.7 - fascia,
  zinc = 'metal:#939f9d',
  fasciaMetal = 'metal:#899594',
  pale = 'plaster:#efece5',
  cream = 'render:#fff2d1'

// u runs from west to east. t runs back from the drive. Both elevations
// use the same arch as the covering, including the steeper rise from the
// corner towards the first northlight seen over the timber screen.
function height(u: number, t: number) {
  const cross = 4 * u * (1 - u)
  // Ease the slope into the level screen over the entrance. Keep the
  // full rise at the glazed gills one quarter of the way back.
  const front = Math.max(0, 1 - 4 * t)
  return base + 0.7 + 4.65 * cross * (1 - 0.55 * cross * front) + 6.55 * 4 * t * (1 - t)
}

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
    const h = height(u, t)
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
    rim(at(i + 1, 0), at(i, 0), fasciaMetal)
    rim(at(i, 16), at(i + 1, 16), pale)
    for (let j = 0; j < 16; j++) {
      const a = at(i, j),
        b = at(i + 1, j),
        c = at(i + 1, j + 1),
        d = at(i, j + 1)
      const gill = i >= 2 && i < 9 && (j === 4 || j === 7 || j === 10 || j === 13)
      // The folds on the exposed apron run down to the open bay.
      if (i >= 9 && j < 4) {
        for (let n = 0; n < 5; n++) {
          const t = n / 5
          const fold = (p: P3, q: P3): P3 => [
            p[0] + (q[0] - p[0]) * t,
            p[1] + (q[1] - p[1]) * t + 0.016,
            p[2] + (q[2] - p[2]) * t,
          ]
          k.rod(...fold(a, b), ...fold(d, c), 0.031, 'metal:#59625e', 4)
        }
      }
      if (!gill) sheet(k, a, d, c, b, zinc)
      else {
        const l = at(i, j, 1.06),
          r = at(i + 1, j, 1.06)
        sheet(k, l, d, c, r, zinc)
        sheet(k, a, l, r, b, 'glass:#8ca2ad')
        k.rod(...l, ...r, 0.071, silver, 5)
        k.rod(...a, ...l, 0.048, graphite, 5)
        if (j === 4) {
          const panes = Math.round(Math.hypot(b[0] - a[0], b[2] - a[2]) / 1.55)
          for (let n = 1; n < panes; n++) {
            const t = n / panes
            const x = a[0] + (b[0] - a[0]) * t,
              y = a[1] + (b[1] - a[1]) * t,
              z = a[2] + (b[2] - a[2]) * t
            k.box(x, y + 0.53, z, 0.064, 1.06, 0.09, silver)
          }
        }
        if (i === 2) k.tri(a, l, d, zinc)
        if (i === 8) k.tri(b, c, r, zinc)
      }
    }
  }
  for (let j = 0; j < 16; j++) rim(at(0, j), at(0, j + 1), pale)
}

// Small flush service leaves, each with a projecting light.
function serviceDoor(k: Kit, paint: string, edge: string) {
  panel(k, 0, 1.19, 0.027, 1.17, 2.38, edge)
  panel(k, 0, 1.16, 0.044, 1.064, 2.32, paint)
  k.box(0.426, 1.045, 0.088, 0.168, 0.037, 0.108, silver)
  k.box(0, 2.685, 0.113, 0.32, 0.133, 0.262, graphite)
  k.box(0, 2.614, 0.16, 0.274, 0.051, 0.193, '#fff9ea')
}

// The cream wall ends two roof strips short of the corner. Above it, a
// wedge of dark glazing tucks under the deeper metal fascia. Keep the
// render continuous through the former horizontal joint at 7.5 m.
function eastEnd(k: Kit, site: Feature, face: Elevation, foot: number, recess: number) {
  const step = face.w / 16,
    x = (j: number) => face.w / 2 - j * step,
    arch = (j: number) => height(1, j / 16)
  for (let j = 1; j <= 16; j++) {
    const l = x(j),
      r = x(j - 1),
      a = arch(j),
      b = arch(j - 1),
      depth = j <= 4 ? fascia : 0.18
    if (j <= 2) {
      // Follow the soffit up the return. A full-height flat wall here
      // would pierce the zinc roof above the last timber post.
      sheet(
        k,
        [l, foot, -recess],
        [r, foot, -recess],
        [r, b - depth, -recess],
        [l, a - depth, -recess],
        'render:#602f26'
      )
      sheet(
        k,
        [l, a - depth, 0],
        [r, b - depth, 0],
        [r, b - depth, -recess],
        [l, a - depth, -recess],
        'metal:#707878'
      )
    } else {
      const top = j <= 4 ? soffit : a - depth,
        end = j <= 4 ? soffit : b - depth
      sheet(k, [l, foot, 0], [r, foot, 0], [r, end, 0], [l, top, 0], cream)
      if (j <= 4) {
        sheet(k, [l, top, 0], [r, end, 0], [r, b - depth, 0], [l, a - depth, 0], 'glass:#718888')
        for (let i = 0; i < 3; i++) {
          const h = a + ((b - a) * i) / 3 - depth - top
          k.box(l + (step * i) / 3, top + h / 2, 0.025, 0.058, h, 0.09, silver)
        }
        k.box((l + r) / 2, top, 0.036, step, 0.1, 0.142, silver)
      }
    }
    if (j <= 4) {
      sheet(k, [l, a - depth, 0], [r, b - depth, 0], [r, b - 0.18, 0], [l, a - 0.18, 0], 'enamel:#d4d7d1')
      k.box(l, a - 1.03, 0.014, 0.036, 1.77, 0.046, zinc)
    }
    sheet(k, [l, a - 0.18, 0], [r, b - 0.18, 0], [r, b + 0.045, 0], [l, a + 0.045, 0], zinc)
    if (j >= 2 && j <= 12) {
      for (let i = 0; i < 3; i++) {
        const h = a + ((b - a) * i) / 3
        // Fine uprights visible against the sky along the east edge.
        k.box(l + (step * i) / 3, h + 0.348, -0.087, 0.025, 0.79, 0.025, silver)
      }
    }
  }
  for (const u of [x(2.81), x(4.95), x(12.9)]) {
    k.at(u, threshold(k, site, face, u), 0, 0, () => serviceDoor(k, '#e9dab6', '#8c836e'))
  }
  louvres(k, x(4.8), 10.14, 1.68, 1.13, 8, 'metal:#b7af94')
  louvres(k, x(5.85), 3.52, 1.49, 0.88, 6, 'metal:#b7af94')

  // The two-bay recess is within the mapped roof. End its red wall on
  // the exact plane of the gable and turn the service door to the drive.
  k.at(x(2), 0, 0, Math.PI / 2, () => {
    const floor = threshold(k, site, face, x(2)) + 0.06,
      head = arch(2) - fascia
    panel(k, recess / 2, (soffit + foot) / 2, 0, recess, soffit - foot, 'render:#904a38')
    panel(k, recess / 2, (soffit + head) / 2, 0, recess, head - soffit, 'glass:#37494a')
    k.at(3.84, floor, 0, 0, () => serviceDoor(k, '#743b30', '#4f2f29'))
    k.box(recess / 2, floor - 0.19, step, recess, 0.38, 2 * step, 'castConcrete:#817e77')
  })
}

function front(k: Kit, site: Feature, face: Elevation, foot: number) {
  const { w } = face,
    pitch = w / 15,
    recess = 2 * pitch
  const left = -w / 2
  panel(k, recess / 2, (foot + base) / 2, 0, w - recess, base - foot, 'metal:#9a4532')
  for (let j = 2; j < 15; j++) {
    const u = (j - 7) * pitch
    if (j !== 7) band(k, u, 1.87, pitch - 0.27, 3.12, 3)
    else lobby(k, site, face, 0)
    if (j < 6 || j > 8) band(k, u, 5.56, pitch - 0.29, 2.84, 3)
  }
  for (let j = 13; j <= 95; j++) {
    const u = w * (j / 96 - 0.5)
    const centre = Math.abs(u) < 6.5
    if (centre && Math.abs(u) < 2) continue
    const h = centre ? 7.03 : 3.4
    k.box(u, 7.38 - h / 2, 0.356, 0.107, h, centre ? 0.65 : 0.39, j % 3 ? '#b08361' : '#c99970')
  }
  k.box(recess / 2, 3.66, 0.37, w - recess, 0.12, 0.94, graphite)
  k.box(recess / 2, (foot + 0.22) / 2, 0.012, w - recess, 0.22 - foot, 0.045, 'stone:#868788')

  // Six full-height larch bays and a pale corner post. The upper screen
  // follows the zinc fascia rather than stopping at a horizontal rail.
  k.box(left + pitch, (soffit + base) / 2, -0.075, recess, base - soffit, 0.15, fasciaMetal)
  for (let i = 0; i <= 6; i++) {
    const d = (recess * i) / 6,
      x = left + d,
      floor = threshold(k, site, face, x),
      head = height(d / w, 0) - 0.105
    const tint = i === 0 ? 'enamel:#e7ebe2' : i % 2 ? '#e5c59d' : '#d8b58e'
    k.box(x, (floor + head) / 2, 0.094, i ? 0.222 : 0.38, head - floor, 0.314, tint)
    k.box(x, floor + 0.055, 0.094, i ? 0.242 : 0.405, 0.283, 0.343, zinc)
  }
}

const detail: BuildingDetail = {
  id: 'w225277280',
  name: 'University of Cambridge Sports Centre',
  view: [-2184, -515, -2167, -495, 6.8],
  eaves: base,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 14) return false
    const recess = (2 * length(site.points[11], site.points[12])) / 15
    walls(k, site, base, (face, foot, i) => {
      if (i === 10) return eastEnd(k, site, face, foot, recess)
      if (i === 11) return front(k, site, face, foot)
      const { w } = face
      k.box(0, (base + foot) / 2, -0.07, w + 0.012, base - foot, 0.14, pale)
      k.box(0, base, 0, w + 0.022, 0.13, 0.22, graphite)
      k.box(0, (0.22 + foot) / 2, 0.012, w, 0.22 - foot, 0.045, 'stone:#868788')
      if (i === 12) {
        for (let j = -5; j <= 5; j++) panel(k, (j * w) / 12, 3.91, 0.026, 0.049, 7.12, '#cdcac4')
        for (const s of [-1, 1]) louvres(k, s * w * 0.38, 5.72, 4.3, 1.38, 9)
        lobby(k, site, face, -w * 0.32)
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
