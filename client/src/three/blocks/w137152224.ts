import { Mesh, MeshStandardMaterial, PlaneGeometry } from 'three'
import type { Feature, Vec2 } from '../../geo'
import { paintedSheet, type Kit } from '../kit'
import { length, yawOf } from '../roadPlan'
import { at, elevation, masonry, mix, opening, panel, sheet } from './botolphMasonry'
import type { BuildingDetail } from './types'

// Gerard Goalen & Partner's 1976 hall, converted to the chapel in 2011.
// https://www.cambridge2000.com/cambridge2000/html/2010/P10118196.html
// https://www.geograph.org.uk/photo/6095017 (23 March 2019)
// Fisher Square face, Secretlondon, 17 April 2026. See the site record.
// The octagon sits above a blind brick base. The roof of the lower,
// separately gabled wing runs back to the old hall on Guildhall Place.
const brick = 'brick:#81b4ea:#6b665f:0.79',
  slate = 'slate:#a2a7ac',
  lead = 'metal:#6a6b6c',
  oak = '#593c31',
  dark = '#422d29',
  glass = 'glass:#41494e',
  sill = 4.92,
  eaves = 5.94,
  gable = 7.82,
  ledge = 3.25

// Slate courses follow the lower edge of each face, including the hips.
function slope(k: Kit, a: Vec2, b: Vec2, c: Vec2, d: Vec2, low: number, high: number) {
  const w = length(a, b),
    x = (b[0] - a[0]) / w,
    z = (b[1] - a[1]) / w
  function uv([u, v]: Vec2): Vec2 {
    return [(u - a[0]) * x + (v - a[1]) * z, Math.hypot(high - low, (u - a[0]) * z - (v - a[1]) * x)]
  }
  k.tri(at(a, low), at(b, low), at(c, high), slate, [[0, 0], [w, 0], uv(c)])
  k.tri(at(a, low), at(c, high), at(d, high), slate, [[0, 0], uv(c), uv(d)])
}

// Clear lights alternate with the occasional dark louvred ventilator.
function lights(k: Kit, w: number, bottom: number, top: number, layout: number | string[], vent = -1) {
  const panes = typeof layout === 'number' ? layout : layout.length,
    h = top - bottom,
    y = bottom + h / 2,
    step = w / panes
  if (typeof layout === 'number') panel(k, 0, y, 0, w, h, glass, 1, 0.59)
  for (let i = 0; i <= panes; i++) {
    const x = -w / 2 + step * i
    k.box(x, y, 0.032, i === 0 || i === panes ? 0.118 : 0.065, h, 0.118, oak)
    if (i === panes) break
    const fill = typeof layout === 'number' ? undefined : layout[i]
    if (i === vent || fill === 'vent') {
      panel(k, x + step / 2, y, 0.016, step, h, '#211e1c')
      for (let v = bottom + 0.095; v < top; v += 0.084)
        sheet(
          k,
          [x + 0.029, v - 0.016, 0.064],
          [x + step - 0.029, v - 0.016, 0.064],
          [x + step - 0.029, v + 0.016, 0.032],
          [x + 0.029, v + 0.016, 0.032],
          '#453b35'
        )
    } else if (fill) panel(k, x + step / 2, y, 0, step, h, 'glass:' + fill, 1, 0.24)
  }
  for (const v of [bottom, top]) k.box(0, v, 0.028, w + 0.08, 0.075, 0.14, oak)
}

// Frosted doors and sidelights sit under clear transoms. Both entrances
// follow the paving at their own thresholds.
function screen(k: Kit, x: number, w: number, base: number, grade: number, head: number) {
  const rail = head - 0.45,
    jamb = w * 0.5,
    stile = 0.53
  // An opaque threshold takes up the fall in the paving across the screen.
  if (grade > base) k.box(x, (grade + base) / 2, -0.132, w, grade - base, 0.18, lead)
  panel(k, x, (grade + rail) / 2, -0.22, w, rail - grade, 'glass:#929d99', 0.82, 0.62)
  panel(k, x, head - 0.225, -0.22, w, 0.45, glass, 0.91, 0.45)
  for (const s of [-1, 1]) {
    for (const d of [stile, (stile + jamb) / 2, jamb])
      k.box(x + s * d, (head + base) / 2, -0.17, d === stile ? 0.117 : 0.079, head - base, 0.114, oak)
    k.box(x + (s * (jamb + stile)) / 2, grade + 0.072, -0.17, jamb - stile, 0.144, 0.112, oak)
  }
  k.box(x, grade + 0.115, -0.165, 1.02, 0.21, 0.125, oak)
  k.box(x, rail - 0.075, -0.17, 1.04, 0.15, 0.13, oak)
  k.box(x + 0.445, grade + 1.02, -0.091, 0.042, 0.29, 0.056, 'metal:#b1b1ae')
  for (const y of [rail, head]) k.box(x, y, -0.166, w + 0.035, 0.094, 0.125, dark)
}

function lane(k: Kit, site: Feature, a: Vec2, b: Vec2) {
  elevation(k, site, a, b, (w, base, grade) => {
    const span = w - 0.97,
      door = 4.24,
      x = (door - span) / 2,
      infill = span - door
    masonry(k, w, base, sill, brick, [opening(0, span, base, 2.78, 0.22)], '#7d6452')
    screen(k, x, door, base, grade(x), 2.78)
    k.at(door / 2, 0, -0.22, 0, () => {
      panel(k, 0, (base + 2.33) / 2, 0, infill, 2.33 - base, brick, 0.62, 0.83)
      lights(k, infill, 2.33, 2.78, 8)
    })
    k.box(0, 2.83, 0.017, span + 0.29, 0.161, 0.235, lead)
    lights(k, w, sill, 5.64, 16)
    k.box(0, 5.79, -0.018, w + 0.08, 0.3, 0.23, dark)
    k.box(0, 5.94, 0.101, w + 0.11, 0.089, 0.141, lead)
  })
}

// The facing Lion Yard range (w40937938, points 8–10) runs obliquely
// across the glass. U is measured along the pane from the reflected turn
// at point 9. V estimates the normal distance at each end from Fisher Square.
function orielGlass(k: Kit, w: number) {
  const r = w / 2,
    l: Vec2 = [-15.32, 10.82],
    h: Vec2 = [w - 15.32, 7.31],
    pane = 'streetWindow:#a18f72'
  // Slight rake under the head. Both the rake and reflected bays are estimates.
  k.tri([-r, 2.77, 0.012], [r, 2.77, 0.012], [r, 3.59, -0.018], pane, [l, h, h], [0.78, 1.17, 0.54])
  k.tri([-r, 2.77, 0.012], [r, 3.59, -0.018], [-r, 3.59, -0.018], pane, [l, h, l], [0.78, 0.54, 0.22])
}

// The short, dark return meets a broad pane angled back to the brickwork.
// Close both faces with a shallow triangular cap and a folded metal apron.
function oriel(k: Kit) {
  const left: Vec2 = [-1.33, 0],
    corner: Vec2 = [-0.81, 0.52],
    right: Vec2 = [1.52, 0],
    cap = 'metal:#565b60'
  k.tri(at(left, 3.64), at(corner, 3.64), at(right, 3.64), cap)
  k.tri(at(right, 2.62), at(corner, 2.62), at(left, 2.62), lead)
  for (const [a, b] of [
    [left, corner],
    [corner, right],
  ]) {
    const [x, z] = mix(a, b, 0.5),
      w = length(a, b),
      short = a === left
    k.at(x, 0, z, yawOf(a, b), () => {
      if (short) {
        panel(k, 0, 3.18, 0, w, 0.826, 'glass:#273039', 1, 0.55)
        panel(k, 0, 3.18, 0.014, 0.023, 0.798, dark)
      } else orielGlass(k, w)
      for (const s of [-1, 1]) {
        k.box(s * (w / 2 - 0.024), 3.18, 0.011, 0.073, 0.84, 0.069, dark)
        k.box(0, 3.18 + s * 0.384, 0.018, w + 0.015, 0.07, 0.085, dark)
      }
      k.box(0, 3.615, 0.02, w + 0.053, 0.055, 0.12, cap)
      k.box(0, 2.694, 0.016, w + 0.044, 0.149, 0.097, cap)
      k.box(0, 2.626, 0.039, w + 0.044, 0.025, 0.072, lead)
      for (let u = 0.1; u < w; u += 0.36) panel(k, u - w / 2, 2.7, 0.071, 0.018, 0.018, '#393638')
    })
  }
}

function westGable(k: Kit, site: Feature, a: Vec2, b: Vec2) {
  elevation(k, site, a, b, (w, base) => {
    masonry(k, w, base, sill, brick)
    oriel(k)
    // Reflected warm masonry across the square alternates with darker reveals.
    lights(k, w, sill, 5.64, [
      '#525e64',
      '#71807d',
      'vent',
      '#4f5552',
      '#8f897a',
      '#5d5e56',
      '#837e70',
      '#7e766a',
      '#475861',
      'vent',
      '#536366',
      '#424f55',
    ])
    panel(k, 0, 5.555, 0.009, w, 0.105, '#241e1b')
    k.box(0, 5.79, -0.018, w + 0.09, 0.3, 0.239, dark)
    k.box(0, 5.904, 0.102, w + 0.13, 0.092, 0.097, oak)
    const half = w / 2,
      rise = gable - eaves
    k.tri([-half, eaves, 0], [half, eaves, 0], [0, gable, 0], 'slate:#c1b8bd')
    for (const s of [-1, 1])
      k.box(
        (s * half) / 2,
        eaves + rise / 2,
        0.035,
        Math.hypot(half, rise) + 0.18,
        0.177,
        0.18,
        oak,
        0,
        0,
        -s * Math.atan2(rise, half)
      )
  })
}

// One small painted face for all five lines of the Fisher House plaque.
// https://frrarchitects.co.uk/projects/fisher-house-catholic-chaplaincy/
function plaque(k: Kit) {
  k.box(0, 1.84, 0.046, 0.687, 1.58, 0.091, lead)
  const { map, onBeforeRender } = paintedSheet(192, 448, (ctx) => {
    ctx.fillStyle = '#d7ccb7'
    ctx.fillRect(0, 0, 192, 448)
    ctx.fillStyle = '#23272a'
    ctx.fillRect(93, 55, 6, 106)
    ctx.fillRect(70, 84, 52, 6)
    ctx.textAlign = 'center'
    ctx.font = '700 19px Arial,sans-serif'
    const lines = ['FISHER HOUSE', 'CAMBRIDGE', 'UNIVERSITY', 'CATHOLIC', 'CHAPLAINCY']
    lines.forEach((line, i) => ctx.fillText(line, 96, 217 + i * 31, 150))
  })
  const material = new MeshStandardMaterial({ map, roughness: 0.51 })
  material.onBeforeRender = onBeforeRender
  const sign = new Mesh(new PlaneGeometry(0.682, 1.55), material)
  sign.position.set(0, 1.856, 0.096)
  k.mountSign(sign)
}

function lantern(k: Kit, corners: Vec2[], centre: Vec2) {
  const overhang = corners.map((p) => mix(centre, p, 1.077)),
    crown = corners.map((p) => mix(centre, p, 0.34))
  corners.forEach((a, i) => {
    const j = (i + 1) % 8,
      b = corners[j],
      [x, z] = mix(a, b, 0.5),
      w = length(a, b)
    const panes = Math.round(w / 0.575)
    k.at(x, 0, z, yawOf(a, b), () => {
      panel(k, 0, 6.09, 0, w, 0.34, 'stone:#e2c796')
      k.box(0, 5.977, 0.02, w + 0.045, 0.114, 0.116, dark)
      lights(k, w, 6.26, 7.71, panes, i === 1 ? 0 : i === 0 ? panes - 1 : -1)
      k.box(0, 7.84, 0.016, w + 0.089, 0.26, 0.192, dark)
      for (let n = 0; n < panes; n++)
        k.box(((n + 0.5 - panes / 2) * w) / panes, 7.884, 0.194, 0.084, 0.127, 0.387, oak)
    })
    k.tri(at(centre, 5.92), at(b, 5.92), at(a, 5.92), dark)
    k.tri(at(centre, 7.97), at(overhang[j], 7.97), at(overhang[i], 7.97), dark)
    sheet(
      k,
      at(overhang[i], 7.97),
      at(overhang[j], 7.97),
      at(overhang[j], 8.04),
      at(overhang[i], 8.04),
      '#544b43'
    )
    slope(k, overhang[i], overhang[j], crown[j], crown[i], 8.04, 9.95)
    k.tri(at(centre, 10), at(crown[i], 9.95), at(crown[j], 9.95), lead)
  })
  const [x, z] = centre
  k.cyl(x, 10.057, z, 0.073, 0.145, 0.16, lead, 8)
  k.box(x, 10.585, z, 0.058, 1.055, 0.058, lead)
  k.box(x, 10.89, z, 0.432, 0.058, 0.058, lead, 0, yawOf(corners[0], corners[1]))
}

export default {
  id: 'w137152224',
  name: 'St John Fisher Chapel on Fisher Square',
  view: [199.502, -51.203, 188.917, -61.632, 4.35],
  wall: brick,
  roof: slate,
  eaves: 6.4,
  roofRise: 3.6,
  mass(k, site) {
    if (site.points.length !== 7) return false
    const [north, east, west, laneEnd, party, court, garden] = site.points
    const yaw = yawOf(west, east),
      cos = Math.cos(yaw),
      sin = Math.sin(yaw)
    // Measured along the face on Fisher Square, with negative depths into the hall.
    const plan = (u: number, v: number): Vec2 => [west[0] + cos * u + sin * v, west[1] - sin * u + cos * v]
    const front = mix(west, east, 0.415),
      back = mix(party, court, 0.56)
    const plain = (a: Vec2, b: Vec2, top: number, from?: number) =>
      elevation(k, site, a, b, (w, base) => masonry(k, w, from ?? base, top, brick))

    lane(k, site, laneEnd, west)
    westGable(k, site, west, front)
    plain(court, party, eaves)
    plain(party, laneEnd, eaves)
    plain(front, back, eaves)
    const ridge = mix(west, front, 0.5),
      ridgeEnd = mix(laneEnd, back, 0.5)
    slope(k, laneEnd, west, ridge, ridgeEnd, eaves, gable)
    slope(k, front, back, ridgeEnd, ridge, eaves, gable)
    k.tri(at(back, eaves), at(laneEnd, eaves), at(ridgeEnd, gable), oak)

    // A narrow link sets the plaque back from both the bay and the hall.
    const link = mix(front, back, 0.02),
      lip = plan(9.36, -0.19),
      start = plan(9.66, 0)
    elevation(k, site, link, lip, (w, base) => {
      masonry(k, w, base, ledge, brick)
      plaque(k)
    })
    plain(lip, start, ledge)
    elevation(k, site, start, east, (w, base) => {
      const x = -0.47,
        width = 4.74
      // Lighter stretchers in the blocked opening, still set behind the original sill.
      masonry(k, w, base, ledge, brick, [opening(x, width, 1.03, 2.47, 0.036)], '#736353')
      panel(k, x, 1.75, -0.036, width, 1.44, 'brick:#c5f4ff:#897865:0.44', 0.95, 0.85)
      k.box(x, 2.524, 0.015, width + 0.09, 0.113, 0.083, 'castConcrete:#7e7368')
      k.box(x, 1.025, 0.011, width + 0.07, 0.046, 0.071, lead)
      k.box(0, ledge, 0.016, w, 0.059, 0.094, 'metal:#939492')
    })

    const left = plan(10.32, 0),
      right = plan(15.77, 0),
      cant = mix(east, north, 0.138)
    const jamb = plan(8.62, -0.19),
      inset = plan(8.62, -1.73),
      high = mix(east, north, 0.7)
    elevation(k, site, link, jamb, (w) => {
      panel(k, 0, (ledge + sill) / 2, 0, w, sill - ledge, brick)
      lights(k, w, sill, 5.49, 3)
      k.box(0, 5.715, -0.055, w + 0.081, 0.45, 0.19, '#764843')
    })
    plain(jamb, inset, eaves, ledge)
    plain(inset, left, eaves, ledge)
    elevation(k, site, left, right, (w) => {
      panel(k, 0, (ledge + eaves) / 2, 0, w, eaves - ledge, brick)
      // In April 2026 the cross straddles the left end of a buff name board.
      k.box(-0.43, 4.13, 0.037, 3.89, 0.452, 0.07, '#ddbe97')
      k.box(-1.96, 4.084, 0.084, 0.053, 0.812, 0.039, '#f2dec3')
      k.box(-1.96, 4.171, 0.084, 0.422, 0.05, 0.039, '#f2dec3')
      k.sign(-0.135, 4.13, 0.082, 3.015, 0.358, 'Chapel of St John Fisher', 'transparent', '#3b2a1c', 0, {
        font: 'Arial,sans-serif',
        weight: 600,
        pixelsPerMetre: 265,
        height: 0.78,
        border: false,
      })
    })
    plain(right, cant, eaves, ledge)
    plain(east, cant, ledge)
    plain(cant, high, eaves)
    k.tri(at(right, ledge), at(east, ledge), at(cant, ledge), lead)
    sheet(k, at(inset, ledge), at(jamb, ledge), at(lip, ledge), at(start, ledge), lead)
    k.tri(at(inset, ledge), at(start, ledge), at(left, ledge), lead)

    // The northern entrance passage is under a single lean-to.
    const low = 3.4
    for (const [a, b, riseAtLeft] of [
      [high, north, true],
      [garden, court, false],
    ] as const) {
      elevation(k, site, a, b, (w, base) => {
        masonry(k, w, base, low, brick)
        k.tri([-w / 2, low, 0], [w / 2, low, 0], [riseAtLeft ? -w / 2 : w / 2, eaves, 0], brick)
      })
    }
    elevation(k, site, north, garden, (w, base, grade) => {
      masonry(k, w, base, low, brick, [opening(1.64, 3.57, base, 2.66, 0.22)])
      screen(k, 1.64, 3.57, base, grade(1.64), 2.66)
      k.box(0, low, 0.028, w + 0.11, 0.133, 0.207, lead)
    })
    slope(k, north, garden, court, high, low, eaves)
    const centre = plan(13.1, -4.95)
    sheet(k, at(back, eaves), at(link, eaves), at(jamb, eaves), at(inset, eaves), lead)
    const cap = [inset, left, right, cant, high, court, back, inset]
    for (let i = 1; i < cap.length; i++)
      k.tri(at(centre, eaves), at(cap[i - 1], eaves), at(cap[i], eaves), lead)
    lantern(
      k,
      [
        plan(10.12, 0.29),
        plan(15.89, 0.29),
        plan(17.6, -1.93),
        plan(18.09, -7.31),
        plan(16.04, -10.15),
        plan(10.74, -10.71),
        plan(8.27, -8.65),
        plan(7.87, -2.16),
      ],
      centre
    )
    return true
  },
} satisfies BuildingDetail
