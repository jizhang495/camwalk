import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { graphite, silver } from '../regional/babbageParts'
import { flatRoof } from '../regional/bandedWall'
import { chair, table } from '../regional/girtonReading'
import { sheet as surface, threshold, walls, type P3 } from '../regional/placeParts'
import { shelves } from '../regional/shopProps'
import { panel, sheet } from '../regional/westCambridgeLabs'
import type { BuildingDetail, Elevation } from './types'

// The 1985 laboratory roof is a poor match for the 3.7–5.4 m range over
// the two flanking office strips. Fit four suspension frames to the central
// 24 m span. The public view stays on High Cross, west of the laboratory.
// https://www.hopkins.co.uk/projects/workplace/schlumberger-cambridge-research-centre/
// https://aloss.biz/en/14086/
// https://cambridgeshiregardenstrust.org.uk/wp-content/uploads/2019/11/cambridgeshire_gardens_trust_newsletter_2012_11-1.pdf#page=6
// The December 2019 last returns over the two side decks cluster around
// 25.15 m OD. The building datum is 20.59 m OD on the walking surface.
const height = 4.56,
  hem = 10.25,
  cloth = '#deded8',
  steel = 'metal:#1f292e',
  glazing = 'plateGlass:#a6c2c5'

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
  const skylight = 'glass:#394c53'
  sheet(k, point(0, start, hem), point(1, start, hem), top(1), top(0), skylight)
  sheet(k, top(0), top(1), point(1, end, hem), point(0, end, hem), skylight)
  k.rod(...top(0), ...top(1), 0.079, graphite, 5)
  // The exposed diagonal web is clearest in the Hopkins construction
  // photograph. Leave the original three fabric profiles undisturbed.
  // https://www.hopkins.co.uk/assets/uploads/scr-db-n6.jpg
  for (const v of [start, end]) {
    const bottom = (u: number) => point(u, v, hem + 0.047)
    const high = (u: number) => point(u, middle, hem + 1.547)
    for (let i = 0; i < 14; i++) {
      const a = i / 14,
        b = (i + 0.5) / 14,
        c = (i + 1) / 14
      sheet(k, bottom(a), bottom(a + 0.005), high(b), high(b - 0.005), steel)
      sheet(k, high(b - 0.005), high(b), bottom(c), bottom(c - 0.005), steel)
    }
  }
  for (const side of [0, 1]) {
    const a = side ? start : end,
      b = side ? end : start
    const l = point(side, a, hem),
      r = point(side, b, hem)
    sheet(k, point(side, a, height), point(side, b, height), r, l, skylight)
    k.tri(l, r, top(side), skylight)
    const s = side * 2 - 1
    const post = side + s * 0.003
    for (const [low, high] of [
      [height, 7.2],
      [7.2, hem],
    ]) {
      for (const t of [a, b])
        k.rod(...point(post, t, low), ...point(post, t === a ? b : a, high), 0.054, steel, 4)
      k.rod(...point(post, a, high), ...point(post, b, high), 0.062, graphite, 5)
    }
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
    // End stays land on the extensions of the two office roofs.
    for (const u of [-0.04, 1.04]) {
      const foot = point(u, v ? 1.25 : -0.25, height)
      for (const t of [v, v ? 1 - width : width]) k.rod(...point(u, t, 22), ...foot, 0.046, graphite, 5)
    }
  }
}

// A movable partition, the glazed corridor door and the desk seen across
// the sill. Furniture positions vary. The photograph identifies no bay.
// https://www.hopkins.co.uk/assets/uploads/scr-db-n7.jpg
const sill = 0.86,
  lintel = 3.94
function office(k: Kit, bay: number, hand: number) {
  const h = lintel - sill,
    a = bay / 2,
    white = '#b9bbb3'
  k.box(0, -0.05, -2.02, bay, 0.1, 4.04, '#727b78')
  k.box(0, h + 0.035, -2.02, bay, 0.07, 4.04, white)
  for (const x of [-1, 1]) {
    k.box(x * (a - 0.03), h / 2, -2.02, 0.06, h, 4.04, white)
    k.box(x * 0.83, h - 0.017, -1.87, 0.61, 0.033, 1.21, 'light:#fff8e3')
  }
  panel(k, 0, h / 2, -4.04, bay, h, white)
  panel(k, hand * 0.74, 1.135, -4.02, 1.19, 2.27, silver)
  panel(k, hand * 0.74, 1.135, -4, 1.04, 2.14, 'glass:#567578')
  panel(k, hand * 0.74, 2.49, -4.02, 1.14, 0.34, 'glass:#728383')
  panel(k, 0, 2.72, -4.02, bay, 0.044, silver)
  panel(k, hand * 0.74, 0.21, -3.98, 1.04, 0.17, graphite)
  k.box(hand * 0.31, 1.04, -3.96, 0.04, 0.26, 0.084, steel)
  k.at(-hand * (a - 0.19), 0, -1.61, (hand * Math.PI) / 2, () =>
    shelves(k, 1.97, graphite, ['#486176', '#7295a0', '#c9bb9a', '#934d3c'], 5)
  )
  k.at(-hand * 0.21, 0, -1.71, 0, () => {
    table(k, 1.94, 0.86, white, graphite)
    k.box(-hand * 0.45, 1.14, -0.1, 0.52, 0.34, 0.062, steel)
    k.box(-hand * 0.45, 0.86, -0.1, 0.061, 0.24, 0.059, graphite)
    k.box(hand * 0.48, 0.776, 0.07, 0.31, 0.072, 0.235, '#dedacc')
  })
  k.at(hand * 0.41, 0, -2.39, -hand * 0.37, () => chair(k, '#813f38', graphite))
  k.at(hand * 0.48, 0, -0.98, Math.PI + hand * 0.43, () => chair(k, '#592e29', graphite))
  const side = hand * (a - 0.247)
  k.box(side, 0.352, -1.16, 0.416, 0.704, 1.87, white)
  k.box(side, 0.714, -1.16, 0.439, 0.037, 1.9, graphite)
  k.box(side, 0.769, -1.62, 0.298, 0.075, 0.43, '#b1a792')
}

// Recess the aluminium escape stairs behind the line of the glass. The
// northern sill is more than a metre above the sloping paddock.
function escape(k: Kit, w: number, base: number, grade: number) {
  const rise = sill - grade,
    n = Math.max(1, Math.ceil(rise / 0.18)),
    run = 0.28 * n
  panel(k, 0, (lintel + base) / 2, -run, w, lintel - base, graphite)
  sheet(k, [-w / 2, lintel, 0], [w / 2, lintel, 0], [w / 2, lintel, -run], [-w / 2, lintel, -run], steel)
  panel(k, 0, sill + 1.13, 0.02 - run, 1.41, 2.26, 'glass:#364f54')
  k.box(0, sill + 1.05, 0.08 - run, 1.34, 0.068, 0.09, silver)
  for (const s of [-1, 1]) {
    const x = (s * (w - 0.09)) / 2
    k.box(x, (lintel + base) / 2, -run / 2, 0.09, lintel - base, run, steel)
    k.box((s * (w + 1.52)) / 4, (lintel + base) / 2, -0.023, (w - 1.52) / 2, lintel - base, 0.05, graphite)
    const post = s * 0.705
    for (const [y, z] of [
      [grade, 0],
      [sill, -run],
    ])
      k.box(post, y + 0.5, z, 0.043, 1.02, 0.043, silver)
    k.rod(post, grade + 1, 0, post, sill + 1, -run, 0.026, silver, 5)
  }
  for (let i = 0; i < n; i++)
    k.box(0, grade + rise * ((i + 1) / n) - 0.04, -0.28 * (i + 0.5), 1.52, 0.08, 0.28, silver)
}

// The Pratt girders and the 3.6 m grid continue across both office ranges.
// https://historicengland.org.uk/listing/the-list/list-entry/1438644
// https://www.geograph.org.uk/photo/600911 (Hugh Venables, September 2007)
function offices(k: Kit, site: Feature, face: Elevation, base: number, east: boolean) {
  const { w } = face,
    n = Math.round(w / 3.6),
    bay = w / n,
    mid = (sill + lintel) / 2
  panel(k, 0, (height + lintel) / 2, 0, w, height - lintel, 'glass:#26383f')
  for (const y of [lintel, height]) k.box(0, y, 0.067, w, 0.12, 0.23, steel)
  for (let j = 0; j <= n; j++) {
    const u = j * bay - w / 2
    k.box(u, (height + base) / 2, 0.092, 0.136, height - base, 0.14, steel)
    if (j === n) break
    const x = u + bay / 2
    k.at(x, 0, 0, 0, () => {
      for (const s of [-1, 1]) {
        const a = (s * bay) / 2
        sheet(
          k,
          [0, lintel, 0.069],
          [0, lintel + 0.071, 0.069],
          [a, height, 0.069],
          [a, height - 0.071, 0.069],
          graphite
        )
      }
      if ([5, 11, 17, 23].includes(j)) {
        escape(k, bay, base, threshold(k, site, face, x))
        return
      }
      panel(k, 0, (sill + base) / 2, 0, bay, sill - base, 'metal:#374044')
      const clear = east ? [4, 8, 14, 20, 26].includes(j) : [8, 20].includes(j)
      if (clear) k.at(0, sill, 0, 0, () => office(k, bay, j % 4 ? -1 : 1))
      panel(k, 0, mid, 0, bay, lintel - sill, clear ? glazing : j % 3 ? 'glass:#32484b' : 'glass:#536663')
      k.box(0, mid, 0.031, 0.042, lintel - sill, 0.055, steel)
      k.box(0, sill, 0.069, bay, 0.132, 0.213, steel)
      if (j % 6 === 2) {
        for (const s of [-1, 1])
          k.rod((-s * bay) / 2, sill, 0.113, (s * bay) / 2, lintel, 0.113, 0.013, steel, 5)
        k.cyl(0, mid, 0.119, 0.049, 0.049, 0.045, graphite, 8, Math.PI / 2)
      } else if (j % 6 === 1 || j % 6 === 3) {
        const drop = j % 6 === 1 ? 1.35 : 2.54
        panel(k, 0, lintel - drop / 2, 0.079, bay - 0.1, drop, 'metal:#445152')
        panel(k, 0, lintel - drop, 0.104, bay - 0.1, 0.057, steel)
      }
    })
  }
}

// Screen across the south end of the Winter Garden. Keep the centre clear
// between the dining tables and planting. The glazed rear partition screens
// the private Test Station. Reception moved to the second phase in 1992.
// https://www.hopkins.co.uk/assets/uploads/scr-dg-n4.jpg
function winterGarden(k: Kit, w: number, base: number) {
  const floor = 0.98
  panel(k, 0, (floor + base) / 2, 0, w, floor - base, graphite)
  panel(k, 0, (height + floor) / 2, 0, w, height - floor, glazing)
  for (let i = -7; i <= 7; i++)
    k.box((i * w) / 14, (height + floor) / 2, 0.042, 0.086, height - floor, 0.144, silver)
  k.box(0, height - 0.09, 0.061, w, 0.18, 0.19, graphite)
  k.box(0, floor, 0.051, w, 0.104, 0.134, silver)
  k.box(0, floor + 2.41, 0.071, w / 7, 0.084, 0.15, silver)
  for (const s of [-1, 1]) {
    k.box(s * 0.124, floor + 1.1, 0.136, 0.044, 0.77, 0.072, silver)
    panel(k, (s * w) / 28, floor + 0.123, 0.046, w / 14, 0.187, graphite)
  }

  k.at(0, floor, 0, 0, () => {
    const edge = w / 2 + 0.13
    surface(
      k,
      [
        [-edge, 0, 0],
        [edge, 0, 0],
        [edge, 0, -18.84],
        [-edge, 0, -18.84],
      ],
      'flags:#ece8df'
    )
    panel(k, 0, 4.66, -18.8, w + 0.3, 9.32, 'glass:#466268')
    for (let i = -7; i <= 7; i++) k.box((i * w) / 14, 4.66, -18.73, 0.117, 9.32, 0.14, graphite)
    for (const y of [2.9, 6.11]) k.box(0, y, -18.71, w, 0.135, 0.16, steel)
    for (let i = -7; i < 7; i++) {
      const x = (w * i) / 14
      k.rod(x, 6.11, -18.72, x + w / 14, 2.9, -18.72, 0.034, graphite, 4)
    }
    for (const s of [-1, 1]) {
      const u = (s * w) / 2
      sheet(k, [u, 0, 0], [u, height - floor, 0], [u, height - floor, -18.83], [u, 0, -18.83], 'glass:#2b4546')
      for (const z of [-4.24, -8.48, -13.04]) {
        k.at(s * (z === -8.48 ? 6.64 : 4.27), 0, z, 0, () => {
          table(k, 1.86, 0.87, 'glass:#73a099', graphite)
          k.box(0, 0.661, 0.385, 1.78, 0.071, 0.047, 'metal:#416762')
          for (const t of [-1, 1]) {
            k.at(t * 0.44, 0, 0.728, Math.PI, () => chair(k, '#d8d8d1', silver))
            k.at(t * 0.44, 0, -0.736, 0, () => chair(k, '#d8d8d1', silver))
          }
        })
      }
      const x = s * 3.32
      k.cyl(x, 0.23, -8.34, 0.89, 0.78, 0.46, graphite, 8)
      k.rod(x, 0.43, -8.34, x + s * 0.17, 3.56, -8.62, 0.092, '#625344', 5)
      for (const t of [-1, 1]) {
        const tx = x + t * 0.75,
          y = 2.45 + t * s * 0.29
        k.rod(x, 1.36, -8.42, tx, y + 0.44, -8.49, 0.048, '#645743', 5)
        leafyShrub(k, [tx, y - 0.61, -8.49], 1.92, 1.82, foliage('#48694c'), { cards: 48, seed: t + s + 7 })
      }
      leafyShrub(k, [x + s * 0.17, 2.99, -8.62], 2.49, 2.33, foliage('#466942'), { cards: 68, seed: s + 9 })
      leafyShrub(k, [x, 0.37, -8.34], 1.73, 0.65, foliage('#50623e'), { cards: 22 })
    }
  })
}

// Rolled metal on the short ends and returns. Leave a single door to
// each office corridor and paired loading leaves at the service road.
function endWall(k: Kit, site: Feature, face: Elevation, base: number, i: number) {
  const { w } = face,
    y = (height + base) / 2
  panel(k, 0, y, 0, w, height - base, 'metal:#5b666b')
  for (let x = 0.15 - w / 2; x < w / 2; x += 0.29) panel(k, x, y, 0.017, 0.057, height - base, 'metal:#78858a')
  k.box(0, height, 0, w, 0.12, 0.22, graphite)
  if (i === 7) {
    const ground = threshold(k, site, face, 0)
    panel(k, 0, ground + 1.92, 0.064, 4.97, 3.84, steel)
    for (const s of [-1, 1]) panel(k, s * 1.208, ground + 1.87, 0.087, 2.344, 3.74, 'metal:#747e80')
    k.box(0, ground + 3.91, 0.107, 5.3, 0.16, 0.27, silver)
  } else if ([3, 5, 9, 11].includes(i)) {
    const x = (i === 3 || i === 9 ? 1 : -1) * w * 0.079,
      ground = threshold(k, site, face, x)
    panel(k, x, ground + 1.21, 0.05, 1.76, 2.42, graphite)
    panel(k, x, ground + 1.146, 0.076, 1.57, 2.19, 'glass:#36494c')
    k.box(x + 0.617, ground + 1.05, 0.139, 0.041, 0.49, 0.094, silver)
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
    // The side decks stop at the membrane so that the double-height
    // Winter Garden sees the fabric above it.
    for (const wing of [
      [0, 1, 8, 9, 10, 11],
      [2, 3, 4, 5, 6, 7],
    ]) {
      flatRoof(
        k,
        wing.map((i) => site.points[i]),
        height,
        'metal:#898f91'
      )
    }
    walls(k, site, height, (face, base, i) => {
      if (i === 4 || i === 10) offices(k, site, face, base, i === 4)
      else if (i === 1) winterGarden(k, face.w, base)
      else endWall(k, site, face, base, i)
    })
    tent(k, site)
    return true
  },
}
export default detail
