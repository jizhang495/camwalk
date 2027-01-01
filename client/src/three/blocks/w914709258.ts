import type { Vec2 } from '../../geo'
import { foundationLevel, wallFooting } from '../foundations'
import { terrain, type Kit } from '../kit'
import { flatRoof } from '../regional/bandedWall'
import { hotelDatum as datum, hotelHeight, hotelPlan } from '../regional/eddingtonHotelPlan'
import { pane, panel, quad, reveal, shelf, slats, wall, type Point } from '../regional/eddingtonElevations'
import { walls } from '../regional/placeParts'
import { length, yawOf } from '../streetPlan'
import { forecourt } from './regionalDetails'
import type { BuildingDetail } from './types'

// dRMM. Council sections 2.11–2.15 and 8.31 distinguish the elongated
// Lignacite blocks, the rusticated north end and the chromatic glass court.
// The 2022–25 photographs show rotating chamfers, a rounded south-east
// turn and a pleated soffit above the terrace balustrade.
// https://democracy.cambridge.gov.uk/documents/s45818/190156finalreport.pdf#page=6
// https://democracy.cambridge.gov.uk/documents/s45807/190156FUL%20-%20Appendix%20-%20Quality%20Panel%20Report.pdf#page=6
// https://www.cambridge2000.com/cambridge2000/html/2022/P3260193o.html
// https://drmmstudio.com/project/turing-locke-hotel/
// https://architecturetoday.co.uk/eddington-hotel-drmm-cambridge/
// https://eddington-cambridge.co.uk/wp-content/uploads/NWC.07_Design-and-Access-Statement_September-2025_P00_part_2.pdf#page=2
// https://www.google.com/maps/@52.2191798,0.0881356,24a,75y,230.1h,104.02t/data=!3m7!1e1!3m5!1sxKl1wXnUrzuH-sQj2P89Sw!2e0
// https://www.hyatt.com/hyatt-centric/en-US/stnct-hyatt-centric-cambridge/hotel-info
// https://democracy.cambridge.gov.uk/documents/s45818/190156finalreport.pdf#page=27
const rose = 'stock:#ddcad3'
const split = 'stock:#bc9893'
const bronze = 'metal:#554941'
const steel = 'metal:#a8a8a4'
const dark = 'metal:#333739'
const concrete = 'portland:#e6ded1'
const south = 2.84,
  east = 1.52
const floors = [4.59, 7.561, 10.532]
const rise = 2.971

// The outer fascia zigzags. The underside has four shallow folded diamonds
// on the street side, each picking up the light at a different angle.
function canopy(k: Kit, edge: number, h: number) {
  const x = edge - 28.94,
    span = 30.807,
    step = span / 4
  function corner(i: number, j: number): Point {
    return [x + i * step, h + 2.485 + ((i + j) % 2 ? 0 : 0.815), 4.615 - 7.075 * j]
  }
  const underside = ([x, y, z]: Point): Point => [x, y - 0.123, z]
  function facet(a: Point, b: Point, c: Point) {
    k.tri(a, b, c, 'metal:#b7bfbe')
    const trim = a[0] === b[0] ? '#e4dfd4' : '#fffdf3'
    // Narrow aluminium soffit boards run to the diagonal valley.
    slats(k, underside(a), underside(c), underside(b), null, 19, trim, 0.244)
    // One hairline joint per shared seam.
    if (a[0] > c[0]) return
    const p = underside(a),
      q = underside(c)
    quad(k, p, q, [q[0] + 0.039, q[1] - 0.019, q[2]], [p[0] + 0.039, p[1] - 0.019, p[2]], '#aba69c')
  }
  function fascia(a: Point, b: Point) {
    quad(k, a, underside(a), underside(b), b, 'metal:#e2e2dc')
  }
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 2; j++) {
      const a = corner(i, j),
        b = corner(i + 1, j),
        c = corner(i + 1, j + 1),
        d = corner(i, j + 1)
      if ((i + j) % 2) {
        facet(b, c, d)
        facet(d, a, b)
      } else {
        facet(a, b, c)
        facet(c, d, a)
      }
      if (!j) fascia(a, b)
      else fascia(c, d)
      if (!i) fascia(d, a)
      if (i === 3) fascia(b, c)
    }
  for (let i = 0; i < 4; i++) {
    const [u, y, z] = corner(i, 1)
    const a = y - h - 0.105
    k.box(u, h + a / 2, z, 0.145, a, 0.181, steel)
    for (const s of [-1, 1]) {
      if (i === 0 && s === -1) continue
      const dx = 1.801 * s,
        base = h + 0.973
      const dy = y - 0.114 + ((corner(i + s, 1)[1] - y) * Math.abs(dx)) / step - base
      k.box(u + dx / 2, base + dy / 2, z, Math.hypot(dx, dy), 0.083, 0.112, steel, 0, 0, Math.atan2(dy, dx))
    }
  }
  const last = edge - 1.539
  const support = corner(4, 1)[1] - h - 0.113 + (0.815 * (x + span - last)) / step
  k.box(last, h + support / 2, corner(4, 1)[2], 0.145, support + 0.028, 0.181, steel)
  // The east rail returns behind the round corner. The south balustrade
  // follows the four drops in the brick parapet below.
  wall(k, edge - 0.487, 1.946, edge - 0.487, -9.479, h + 0.324, h + 0.384, dark)
  for (let i = 0; i < 47; i++) {
    const z = 1.907 - i * 0.243
    wall(k, edge - 0.487, z, edge - 0.487, z - 0.028, h - 0.018, h + 0.324, bronze)
  }
}

// The 327 room windows share the same glass instance batch. Preserve the
// stepped reflections by holding the drawn curtain just in front of the
// darker inner pane and behind the metal transom.
function sash(k: Kit, x: number, y: number, z: number, w: number, t: number, index: number) {
  const b = y - t / 2
  const glass = ['glass:#6d787c', 'glass:#626b6c', 'glass:#7d847f', 'glass:#556169', 'glass:#949697']
  pane(k, x, y - 0.027, z, w - 0.117, t - 0.206, glass[index % 5])
  const s = index % 2 ? 1 : -1
  const cloth = (w - 0.152) * [0.24, 0.71, 0.38, 0.13, 0.47, 0.21, 0.86][index % 7]
  const edge = x + s * (w / 2 - 0.074)
  const tint = ['glass:#a29e94', 'glass:#b2b1ad', 'glass:#888b89', 'glass:#8a8d88'][index % 4]
  if (cloth > 0.366) {
    pane(k, edge - (s * cloth) / 2, y - 0.026, z + 0.018, cloth, t - 0.231, tint)
    if (cloth > 0.74) pane(k, edge - s * cloth * 0.68, y - 0.026, z + 0.028, 0.021, t - 0.24, 'glass:#7e7f80')
  }
  panel(k, x, b + t * 0.392, z + 0.041, w, 0.069, bronze)
}

// On each floor the bay extends from the back of one sloped reveal
// through a flush pier to the next. The upper and lower storeys share a
// handing. The middle swaps both the wide jamb and the projecting pier.
function bays(k: Kit, start: number, end: number, h: number, n: number, z: number) {
  const pitch = (end - start) / n,
    window = pitch * 0.393
  function brick(x: number, X: number, b: number, t: number, depth = z) {
    if (X - x > 0.001) wall(k, x, depth, X, depth, b, t, rose, x * 0.537, 0.537)
  }
  const low = z === south ? h - 0.325 : h
  panel(k, (start + end) / 2, (datum + low) / 2, z - 0.441, end - start, low - datum, dark)
  for (const [j, b] of floors.entries()) {
    const reversed = z === east ? j !== 1 : j === 1
    const t = b + rise
    let last = start
    for (let i = 0; i < n; i++) {
      const x = start + (i + (reversed ? 0.728 : 0.272)) * pitch
      const l = x - window / 2,
        r = x + window / 2,
        back = z - 0.372
      const L = Math.max(start + 0.028, l - (reversed ? 0.031 : 0.653))
      const R = Math.min(end - 0.028, r + (reversed ? 0.653 : 0.031))
      brick(last, L, b, t)
      wall(k, L, z, l, back, b, t, rose, L * 0.537, 0.537)
      wall(k, r, back, R, z, b, t, rose, (R - Math.hypot(R - r, z - back)) * 0.537, 0.537)
      sash(k, x, b + rise / 2, back + 0.013, window, rise, i + 9 * j)
      const width = R - L,
        u = (R + L) / 2
      k.box(u, b + 0.016, (back + z + 0.044) / 2, width + 0.025, 0.046, z - back + 0.07, bronze)
      shelf(k, u, t - 0.021, width, back - 0.013, z + 0.013, 'metal:#625550')
      panel(k, u, t - 0.03, z + 0.018, width + 0.025, 0.047, dark)
      last = R
    }
    brick(last, end, b, t)
  }
  // Project the lower and upper collar over alternate sections of the
  // brick face. The return edges carry the long bond round the fold.
  for (const [b, t] of [
    [datum, floors[0]],
    [floors[2] + rise, h],
  ]) {
    const back = z - 0.126,
      paired = b !== datum && z === south
    // dRMM's south photograph shows one projecting crest over each
    // pair of rooms. The four gaps under the folded roof admit a rail.
    if (paired) {
      const terrace = end - 8 * pitch
      brick(start, terrace, b, t, back)
      brick(terrace, end, b, low, back)
      shelf(k, (start + terrace) / 2, t + 0.012, terrace - start, 0, back, bronze)
      shelf(k, (terrace + end) / 2, low + 0.012, end - terrace, 0, back, bronze)
    } else brick(start, end, b, t, back)
    for (let i = 0; i < n; i += paired ? 2 : 1) {
      const l = start + i * pitch,
        x = l + (paired ? 0.904 : 0.452) * pitch,
        X = l + (paired ? 2 : 0.971) * pitch
      wall(k, x, back, x, z, b, t, rose, x * 0.537)
      brick(x, X, b, t)
      wall(k, X, z, X, back, b, t, rose, X * 0.537)
      shelf(k, (x + X) / 2, t, X - x, back, z, bronze)
      if (b === datum) shelf(k, (x + X) / 2, b, X - x, back, z, 'metal:#8a8178')
      if (paired) {
        panel(k, (x + X) / 2, t, z + 0.014, X - x, 0.07, bronze)
        const rail = i >= n - 8
        panel(k, (l + x) / 2, rail ? low : t, back + 0.013, x - l, 0.07, bronze)
        if (rail) {
          panel(k, (l + x) / 2, h + 0.061, back - 0.081, x - l, 0.054, dark)
          for (let j = 0; j < 28; j++)
            panel(k, l + ((j + 0.5) * (x - l)) / 28, h - 0.147, back - 0.089, 0.034, 0.406, dark)
        }
      }
    }
    if (b === datum) shelf(k, (start + end) / 2, b, end - start, 0, back, 'metal:#857d74')
    else if (!paired) shelf(k, (start + end) / 2, t + 0.012, end - start, 0, back, bronze)
  }
  if (z !== south) panel(k, (start + end) / 2, h, z + 0.014, end - start, 0.07, bronze)
}

// A rounded stack of banded brick specials centred on the end of the
// recessed ground floor. Carry the soffit all the way to the east return.
// Use a short straight extension to absorb the small change in street yaw.
function bend(k: Kit, x: number, h: number) {
  const d = south - east
  function point(i: number, offset = 0) {
    const a = (i * Math.PI) / 20
    const r = east + offset
    return i === 11 ? [x + east, -0.018] : [x + r * Math.sin(a), d + r * Math.cos(a)]
  }
  let u = x * 0.537
  for (let i = 0; i < 11; i++) {
    const [a, b] = point(i),
      [c, e] = point(i + 1)
    wall(k, a, b, c, e, datum, h, rose, u, 0.537)
    u += Math.hypot(a - c, b - e) * 0.537
    k.tri([x, datum, 0], [a, datum, b], [c, datum, e], 'metal:#857d74')
    k.tri([x, h, 0], [c, h, e], [a, h, b], bronze)
    // Each projecting course has a shaded underside that runs back to
    // the wall, tapering out where the turn meets the avenue elevation.
    const [A, B] = point(i, 0.04),
      [C, E] = point(i + 1, 0.04)
    for (let j = 0; j < 44; j++) {
      const y = 4.633 + j * 0.2
      // Use the diagonal to A so both facets still stand proud as the
      // final corner C returns to the underlying masonry.
      quad(k, [c, y, e], [C, y + 0.04, E], [A, y + 0.04, B], [a, y, b], '#dfbda6')
    }
    for (const y of [...floors, h]) wall(k, A, B, C, E, y - 0.022, y + 0.036, bronze)
  }
}

// Ryle Yard has vertical recesses in darker rusticated blockwork.
// Keep the Juliet rail where the screen stops.
function returnBays(k: Kit, w: number, h: number, n: number, z: number, juliets = false) {
  const pitch = w / n,
    back = z - 0.218
  wall(k, -w / 2, back, w / 2, back, datum, h, split, 0, 0.536)
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5 - n / 2) * pitch,
      opening = pitch * 0.437
    panel(k, x, (floors[0] + h - 0.91) / 2, back + 0.021, opening, h - 0.91 - floors[0], dark)
    for (const s of [-1, 1]) {
      const edge = x + (s * opening) / 2
      const a = s > 0 ? edge : x - pitch / 2,
        b = s > 0 ? x + pitch / 2 : edge
      wall(k, a, z, b, z, datum, h, split, 0.531 * a, 0.531)
      wall(k, edge, z, edge, back, datum, h, 'stock:#996e64', 0, 0.54)
    }
    for (const [j, b] of floors.entries()) {
      sash(k, x, b + rise / 2, back + 0.033, opening, rise - 0.184, j * 11 + i)
      k.box(x, b + 0.046, (z + back + 0.045) / 2, opening + 0.01, 0.137, z + 0.057 - back, bronze)
      if (juliets) {
        panel(k, x, b + 1.143, z - 0.04, opening, 0.045, bronze)
        for (let m = 0; m < 11; m++)
          panel(k, x + ((m - 5) * opening) / 11, b + 0.621, z - 0.049, 0.024, 1.03, dark)
      }
    }
    panel(k, x, h - 0.452, z, opening, 0.901, split)
    shelf(k, x, h - 0.91, opening, back, z, bronze)
  }
  panel(k, 0, h, z + 0.016, w, 0.092, bronze)
  for (const y of [datum, h + 0.012]) shelf(k, 0, y, w, 0, z, bronze)
}

// Council report 8.34 and the north-west view on sheet 6 show the
// expanded aluminium screen along part of Ryle Yard. The ramp behind it
// and the continuation into Turing Locke are outside this footprint.
function yard(k: Kit, w: number, h: number, screen: boolean) {
  const n = Math.round(w / 3.57),
    pitch = w / n,
    left = -w / 2
  returnBays(k, w, h, n, 0.284, screen)
  panel(k, 0, 1.914, 0.027, w, 4.03, split)
  for (let i = 0; i < n; i++) {
    const x = left + (i + 0.5) * pitch
    if (screen && i < 6) continue
    panel(k, x, 1.964, 0.058, 1.867, 2.924, dark)
    pane(k, x, 1.948, 0.097, 1.72, 2.753, 'glass:#546260')
    reveal(k, x, 1.964, 1.86, 2.924, 0.057, 0.214, bronze)
    panel(k, x, 1.49, 0.145, 1.726, 0.041, dark)
  }
  if (!screen) return
  for (let i = 0; i < 3; i++) {
    const x = left + (2 * i + 1) * pitch,
      a = x - pitch + 0.239,
      b = x + pitch - 0.239
    panel(k, x, 1.884, 0.062, b - a, 3.72, '#383c39')
    reveal(k, x, 1.884, b - a, 3.72, 0.057, 0.218, bronze)
    for (const s of [-1, 1]) {
      const y = 1.88 - s * 1.841,
        z = 0.112 + s * 0.006
      for (let u = a - 1.95; u < b - 0.046; u += 0.171) {
        const l = Math.max(u, a),
          r = Math.min(u + 2.03, b - 0.024)
        const rise = (t: number) => y + ((t - u) * s * 3.682) / 2.03
        quad(k, [l, rise(l), z], [l + 0.024, rise(l), z], [r + 0.024, rise(r), z], [r, rise(r), z], '#777f79')
      }
    }
    for (let m = -2; m <= 2; m++) panel(k, x + (m * (b - a)) / 6, 1.884, 0.15, 0.039, 3.724, bronze)
    panel(k, x, 3.686, 0.164, b - a, 0.113, dark)
  }
}

type Gap = [number, number]
function spans(start: number, end: number, gap?: Gap): Gap[] {
  if (!gap) return [[start, end]]
  const sides: Gap[] = [
    [start, gap[0]],
    [gap[1], end],
  ]
  return sides.filter(([a, b]) => b - a > 0.01)
}

// Lobby and dining room glimpses behind the plate glass, between the
// public openings. The upper rooms continue across the full elevation.
function arcade(k: Kit, w: number, depth: number, n: number, gap: Gap) {
  const market = depth === south
  const start = -w / 2 - (market ? 0 : 0.246),
    end = w / 2 - (market ? east - 0.244 : 0)
  const pitch = (end - start) / (n * 2)
  for (const [l, r] of spans(start, end, gap)) {
    const mid = (l + r) / 2
    panel(k, mid, 1.935, 0.026, r - l, 4.026, dark)
    k.box(mid, 2.071, 0.236, r - l - 0.035, 3.748, 0.022, 'plateGlass:#9ebdca')
    k.box(mid, 0.106, 0.146, r - l, 0.298, 0.297, bronze)
    panel(k, mid, 0.269, 0.303, r - l, 0.054, steel)
    k.box(mid, 3.864, 0.199, r - l - 0.063, 0.138, 0.257, dark)
    k.box(r, 2.087, 0.155, 0.058, 3.746, 0.224, dark)
  }
  for (let i = 0; i < n * 2; i++) {
    const x = start + (i + 0.5) * pitch
    if (x > gap[0] && x < gap[1]) continue
    const recessed = market ? Math.abs(x + 3.23) < 11.1 : Math.abs(x - 7) < 5.6
    const tint = recessed
      ? 'glass:#223636'
      : ['glass:#53574f', 'glass:#455151', 'glass:#727571', 'glass:#5b625a'][i % 4]
    pane(k, x, 2.047, 0.059, pitch - 0.037, 3.707, tint)
    if (!recessed) {
      if (i % 6 < 3) {
        const edge = x - pitch / 2 + 0.198
        for (let j = 0; j < 5; j++)
          panel(k, edge + j * 0.099, 2.084, 0.094, 0.073, 3.498, j % 2 ? '#68675a' : '#868675')
      } else {
        panel(k, x, 0.647, 0.093, pitch - 0.066, 0.793, '#594b3f')
        panel(k, x, 1.053, 0.127, pitch - 0.062, 0.057, '#a48c6d')
        if (i % 3 === 0) pendant(k, x, 2.647)
      }
      if ((market && i >= 26) || (!market && i <= 4)) {
        // Dining room glazing wraps the corner. Pendant groups and the
        // back of the banquette sit behind the low silver sill.
        for (const s of [-1, 1]) pendant(k, x + s * 0.499, 2.515 + ((i + s) % 3) * 0.121)
        panel(k, x, 0.737, 0.148, pitch - 0.031, 0.274, '#493f36')
        panel(k, x, 0.861, 0.163, pitch - 0.032, 0.035, '#9e8057')
        panel(k, x, 0.541, 0.183, pitch - 0.031, 0.135, '#917257')
        shelf(k, x, 0.605, pitch - 0.031, 0.109, 0.185, '#ac8552')
      }
    } else {
      // Deep shade at the arcade and the reflected column line.
      panel(k, x, 2.837, 0.081, pitch - 0.041, 1.885, '#2a3131')
      if (i % 3 === 1) panel(k, x, 2.041, 0.106, 0.172, 3.575, '#797666')
    }
    const edge = x - pitch / 2
    k.box(edge, 2.087, 0.155, 0.058, 3.746, 0.224, dark)
  }
  // Standing joints between the soffit boards.
  const y = datum - 0.022
  slats(
    k,
    [start, y, -0.012],
    [end, y, -0.012],
    [end, y, depth - 0.12],
    [start, y, depth - 0.12],
    n * 10,
    '#8e877b'
  )
  // Fold a continuous silver edge under the staggered brickwork. Leave
  // the circular stack and the adjoining return to close the corner.
  const stop = market ? w / 2 - east : w / 2
  const first = -w / 2
  shelf(k, (first + stop) / 2, y - 0.006, stop - first, depth - 0.13, depth, steel)
  panel(k, (first + stop) / 2, datum + 0.009, depth + 0.007, stop - first, 0.058, steel)
  if (k.scope !== 'building') terrain(k, () => forecourt(k, -w / 2, w / 2, depth))
}

function pendant(k: Kit, x: number, y: number) {
  panel(k, x, (y + 3.819) / 2, 0.113, 0.018, 3.819 - y, '#544940')
  panel(k, x, y + 0.11, 0.128, 0.063, 0.078, bronze)
  const rim = (i: number): Point => [
    x + 0.112 * Math.cos((i * Math.PI) / 4),
    y + 0.114 * Math.sin((i * Math.PI) / 4),
    0.142,
  ]
  for (let i = 0; i < 8; i++) k.tri([x, y, 0.142], rim(i), rim(i + 1), i < 4 ? '!#d7a368' : '!#f6ddad')
}

// The street photograph shows a dark standing-seam portal with a
// warm timber reveal, opaque oak doors and separate letters along the
// folded head. Keep the existing jamb positions and clear side walk.
// https://drmmstudio.com/project/turing-locke-hotel/
function lobby(k: Kit, x: number) {
  const shell = 'enamel:#423d3a'
  const timber = ['plank:#b7804c', 'plank:#ae7643', 'plank:#bf905f']
  const front = 1.539
  const head = 3.427
  const rear = 0.341
  const lining = 4.53
  const leaf = 1.278
  panel(k, x, 1.933, rear, 5.634, 4.013, dark)
  for (const sign of [-1, 1]) {
    const centre = x + (sign * leaf) / 2
    const side = x + (sign * lining) / 2
    const outer = x + sign * 2.817
    const post = (side + outer) / 2
    k.box(post, head / 2, (front + rear) / 2, 0.552, head, front - rear, shell)
    k.box(post, 0.083, (front + rear) / 2, 0.557, 0.191, front - rear + 0.019, '#9d9280')
    // The jambs turn into board lining under a matching timber ceiling.
    for (let i = 0; i < 9; i++) {
      const z = rear + ((i + 0.5) * (front - rear)) / 9
      k.box(side - sign * 0.016, 1.745, z, 0.037, 3.351, 0.128, timber[i % 3])
      if (!(i % 2)) k.box(outer, 1.798, z, 0.045, 3.271, 0.025, bronze)
    }
    for (let i = 0; i < 3; i++) k.box(post + (i - 1) * 0.195, 1.792, front, 0.029, 3.291, 0.035, bronze)
    // The doors stay shut. The access reader sits in the right reveal.
    k.box(centre, 1.55, 0.396, leaf - 0.012, 3.1, 0.094, timber[sign + 1])
    for (let j = 1; j < 8; j++) panel(k, centre + ((j - 4) * leaf) / 8, 1.572, 0.448, 0.009, 3.011, '#835532')
    panel(k, x + sign * 0.18, 2.098, 0.45, 0.136, 0.171, '#e4ded5')
    const pull = x + sign * 0.189
    k.box(pull, 1.411, 0.481, 0.052, 1.046, 0.063, dark)
    for (const y of [0.902, 1.924]) k.box(pull, y, 0.458, 0.041, 0.042, 0.099, steel)
    const sidelight = x + sign * 1.779
    pane(k, sidelight, 1.75, 0.391, 0.887, 3.262, 'glass:#4f5b5b')
    for (const y of [1.186, 1.689])
      for (let j = -4; j <= 4; j++) panel(k, sidelight + 0.09 * j, y, 0.405, 0.024, 0.052, '#ced2c7')
    k.box(centre, 3.067, 0.491, 1.129, 0.057, 0.104, dark)
  }
  k.box(x + 2.162, 1.354, 1.111, 0.154, 0.326, 0.216, dark)
  panel(k, x, 3.242, 0.382, 2.582, 0.309, 'glass:#546365')
  k.box(x, 3.69, (rear + front) / 2, 5.634, 0.526, front - rear, shell)
  for (let i = -7; i <= 7; i++) k.box(x + i * 0.367, 3.692, front, 0.028, 0.523, 0.041, bronze)
  for (let i = 0; i < 28; i++) shelf(k, x + (i - 13.5) * 0.16, 3.419, 0.157, rear, front, timber[i % 3])
  k.box(x, 3.407, front - 0.173, 4.228, 0.027, 0.051, 'light:#ffddaa')
  // Seat the letters on the projecting lip clear of the upper brick.
  k.box(x, 3.989, front + 0.046, 4.58, 0.084, 0.191, steel)
  k.sign(x, 4.217, front + 0.133, 4.362, 0.429, 'HYATT CENTRIC', 'transparent', '#242325', 0, {
    font: 'Arial,sans-serif',
    weight: 700,
    height: 0.79,
    tracking: 0.059,
    raised: true,
    border: false,
  })
}

function court(k: Kit, w: number, h: number, gap?: Gap) {
  if (w < 2) {
    panel(k, 0, h / 2, 0.025, w, h, '#c7c8c3')
    return
  }
  panel(k, 0, (h + datum) / 2, 0.022, w, h - datum, '#dfe8e2')
  for (const [l, r] of spans(-w / 2, w / 2, gap)) {
    panel(k, (l + r) / 2, 1.952, 0.024, r - l, 4.003, dark)
    panel(k, (l + r) / 2, 0.089, 0.212, r - l, 0.251, steel)
  }
  shelf(k, 0, datum, w, 0.028, 0.29, steel)
  panel(k, 0, datum + 0.278, 0.294, w, 0.56, '#dbe5dd')
  shelf(k, 0, datum + 0.558, w, 0.021, 0.295, steel)
  const n = Math.round(w / 3.524),
    pitch = w / n
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5 - n / 2) * pitch
    panel(k, x, (h - 0.909 + datum) / 2, 0.037, 1.416, h - 0.909 - datum, dark)
    for (const s of [-1, 1]) {
      panel(k, x + s * 0.738, (h + datum) / 2, 0.056, 0.019, h - datum - 0.345, '#707579')
      wall(k, x + s * 0.71, 0.038, x + s * 0.71, 0.109, datum, h - 0.716, steel)
    }
    for (const [j, b] of floors.entries()) {
      sash(k, x, b + rise / 2 - 0.026, 0.071, 1.348, rise - 0.214, i + j * 3)
      slats(
        k,
        [x - 0.67, b, 0.118],
        [x - 0.67, b + 0.15, 0.118],
        [x + 0.67, b + 0.15, 0.118],
        [x + 0.67, b, 0.118],
        3,
        '#acaea9',
        0.14
      )
    }
    panel(k, x + pitch / 2 - 0.023, (h + datum) / 2, 0.056, 0.014, h - datum, '#828584')
  }
  // The reveals turn on the paving outline. Respace the ground panes
  // independently of the upper windows at each end of a cut.
  for (const [l, r] of spans(-w / 2, w / 2, gap)) {
    const count = Math.max(1, Math.round((r - l) / 1.76)),
      size = (r - l) / count
    for (let i = 0; i < count; i++) {
      const x = l + (i + 0.5) * size
      pane(k, x, 2.036, 0.073, size - 0.058, 3.68, i % 3 ? 'glass:#4e6263' : 'glass:#6d766f')
      panel(k, x + size * 0.28, 2.036, 0.096, 0.318, 3.643, i % 2 ? '#62645a' : '#7d8071')
      panel(k, x, 0.539, 0.118, size - 0.047, 0.645, '#484b43')
      if (i % 4 === 2) k.cyl(x, (datum - 0.5) / 2, 0.064, 0.178, 0.178, datum + 0.5, concrete, 12)
    }
  }
  for (const b of floors.slice(1)) panel(k, 0, b - 0.021, 0.047, w, 0.181, '#d6dedd')
  for (let i = 1; i < 10; i++) panel(k, 0, datum - 0.128 + i * 1.011, 0.035, w, 0.027, '#808884')
  panel(k, 0, h - 0.119, 0.057, w, 0.238, '#d3d8d6')
  k.box(0, h, 0.058, w + 0.047, 0.088, 0.224, steel)
}
// Ryle Yard. The pedestrian opening starts immediately beyond the
// parking entrance. Keep the vehicle shutter closed under the same head.
function garage(k: Kit, w: number, h: number, [l, r]: Gap) {
  returnBays(k, w, h, Math.round(w / 3.57), 0.284)
  const length = w / 2 + l,
    mid = l - length / 2
  panel(k, mid, 1.92, 0.03, length, 4, split)
  panel(k, mid, 1.54, 0.046, length - 0.54, 3.22, dark)
  reveal(k, mid, 1.54, length - 0.54, 3.22, 0.045, 0.19, bronze)
  for (let i = 0; i < 20; i++) panel(k, mid, 0.05 + i * 0.155, 0.078, length - 0.6, 0.122, 'metal:#777975')
  for (const s of [-1, 1]) panel(k, mid + s * (length / 2 - 0.16), 1.94, 0.18, 0.121, 4, bronze)
  panel(k, (w / 2 + r) / 2, 1.92, 0.03, w / 2 - r, 4, split)
}

// Side walls of the three passages, facing the walk. The north cheek
// at Ryle Yard is opaque where it screens the ramp.
function lining(k: Kit, a: Vec2, b: Vec2, level: number, screen: boolean) {
  const w = length(a, b)
  const foot = k.scope === 'building' ? -0.12 : wallFooting(a, b, level, -0.12)
  const n = Math.round(w / 1.73),
    spacing = w / n
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
    k.box(0, (foot + datum) / 2, -0.1, w + 0.025, datum - foot, 0.2, dark)
    for (let i = 0; i < n; i++) {
      const x = -w / 2 + (i + 0.5) * spacing
      if (screen) {
        panel(k, x, 1.92, 0.036, spacing - 0.037, 3.96, 'metal:#686e66')
        for (let j = 0; j < 8; j++) panel(k, x + ((j - 3.5) * spacing) / 8, 1.92, 0.061, 0.032, 3.96, steel)
      } else {
        pane(
          k,
          x,
          (datum + foot) / 2,
          0.026,
          spacing - 0.052,
          datum - foot,
          i % 3 ? 'glass:#607670' : 'glass:#77847e'
        )
        panel(k, x, datum - 0.59, 0.04, spacing - 0.052, 0.061, bronze)
        if (i % 3 === 1) panel(k, x + spacing * 0.31, (datum + foot) / 2, 0.041, 0.116, datum - foot, '#85897d')
      }
      k.box(x - spacing / 2, (datum + foot) / 2, 0.047, 0.055, datum - foot, 0.117, bronze)
    }
    k.box(w / 2, (datum + foot) / 2, 0.047, 0.055, datum - foot, 0.117, bronze)
    k.box(0, (0.23 + foot) / 2, 0.058, w, 0.23 - foot, 0.123, bronze)
    k.box(0, datum - 0.087, 0.068, w, 0.174, 0.144, steel)
  })
}

const roof = 'metal:#8f8d87'
const model: BuildingDetail = {
  id: 'w914709258',
  name: 'Hyatt Centric Cambridge',
  aliases: ['37 Eddington Avenue', 'Hyatt Centric'],
  // Aim over the east jamb of the south passage from the same square.
  view: [-2037, -1622, -2044.34, -1655.38, 7],
  wall: rose,
  roof,
  eaves: hotelHeight,
  roofRise: 0,
  mass(k, site) {
    if (!hotelPlan) return false
    const { p, mouths, columns, reveals, covers } = hotelPlan
    const level = foundationLevel(site)
    flatRoof(k, p, hotelHeight, roof)
    walls(
      k,
      site,
      hotelHeight,
      ({ a, w, h }, base, i) => {
        const ends = mouths.get(i)
        const gap: Gap | undefined = ends && [length(a, ends[0]) - w / 2, length(a, ends[1]) - w / 2]
        // A continuous upper wall above the openings. Only the glazing
        // and its backing stop where the wall turns into each passage.
        k.box(0, (h + datum) / 2, -0.1, w + 0.04, h - datum, 0.2, rose)
        for (const [l, r] of spans(-w / 2, w / 2, gap))
          k.box(
            (l + r) / 2,
            (datum + base) / 2,
            -0.1,
            r - l + 0.023,
            datum - base,
            0.2,
            i === 4 || i === 5 ? bronze : rose
          )
        if (i === 4 && gap) {
          k.at(0.76, 0, 0, 0, () => {
            const span = w + 1.52,
              turn = span / 2 - east
            bays(k, -span / 2, turn, h, 16, south)
            wall(k, -span / 2, 0, -span / 2, south, datum, h, rose, 0, 0.537)
            bend(k, turn, h)
            arcade(k, span, south, 16, [gap[0] - 0.76, gap[1] - 0.76])
            canopy(k, span / 2, h)
          })
        } else if (i === 5 && gap) {
          // The dRMM east view carries the chamfers right up to the
          // red north bar, including the six rooms over the passage.
          bays(k, -w / 2, w / 2, h, 23, east)
          wall(k, w / 2, east, w / 2, 0, datum, h, split)
          arcade(k, w, east, 23, gap)
          lobby(k, -w / 4)
          if (k.scope !== 'building')
            terrain(k, () => k.at(0, 0, 1.52, 0, () => forecourt(k, -w / 2, w / 2, 5.479)))
        } else if (i >= 7 && i <= 10) court(k, w, h, gap)
        else if (i === 1 && gap) garage(k, w, h, gap)
        // Leave the two party walls against w1064072659 unfenestrated.
        else if (i === 0 || i === 12) yard(k, w, h, i === 12)
      },
      p
    )

    for (const [i, [a, b]] of reveals.entries()) lining(k, a, b, level, i === 0)
    for (const [x, z] of columns) {
      const foot = k.scope === 'building' ? -0.12 : k.ground(x, z) - level - 0.12
      k.cyl(x, (datum + foot) / 2, z, 0.199, 0.199, datum - foot, concrete, 12)
    }
    // Fine aluminium standing seams run from the street into the court.
    for (const cover of covers.slice(0, 3)) {
      const [a, b, c, d] = cover.map(([x, z]): Point => [x, datum - 0.014, z])
      quad(k, a, b, c, d, 'metal:#8c9090')
      const at = ([x, z]: Vec2): Point => [x, datum - 0.028, z]
      slats(
        k,
        at(cover[0]),
        at(cover[1]),
        at(cover[2]),
        at(cover[3]),
        Math.round(length(cover[0], cover[1]) / 0.33),
        '#c2c2b9'
      )
    }
    return true
  },
}
export default model
