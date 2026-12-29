import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import type { Elevation } from '../../blocks/types'
import { foundationLevel } from '../../foundations'
import type { Kit } from '../../kit'
import { frame, wall } from '../magdaleneRiver'
import { marqueFront, marqueTerrace } from '../marqueHills'
import {
  estateFront,
  foldDepth,
  foldedScreen,
  ground,
  hillsScreen,
  openDeck,
  pale,
  recess,
  rise,
  setback,
  silver,
  terrace,
  towerReturn,
} from '../marqueScreen'
import type { Place } from '../placePainters'
import { pave, sheet, threshold, walls, type P3 } from '../placeParts'
import { along, front, pits } from './plans/marqueCorner'

// The Marque, Hills Road and Cherry Hinton Road. Barry Shaw's independent
// review (2015) for Cambridge City Council, paras 38, 67-71, 75-79. Use the
// 2012 elevations and 2014 photograph for the two different treatments of
// the flanking blocks and the heavy screen at the corner.
// https://democracy.cambridge.gov.uk/documents/s28175/Barry%20Shaw%20Report.pdf
// 10 storeys and 31 m at the corner per the Living Screens proposal,
// five-storey brick wings in the completed scheme. The EA 2022 composite range of
// 14.4 / 19.6 m is across the joint. Estimate the shared slab levels, roof
// housings, colours, window divisions, shopfronts, guardrails and backs.
// See marqueHills for the March 2026 shopfronts and setback on the west
// wing. Leave the two mapped outside stairways unobstructed.
//
// The two rings in OSM (774e0cc2a) overlap. Split the lower street walls
// where the screen begins. Both painters measure from the same floor.

const junction = ground + 4 * rise
const crown = ground + 9 * rise
const metal = 'metal:#444549'
const glass = 'glass:#455560'
const cream = '#d7d4c9'
const reveal = '#383737'
const slab = '#a79e93'
const sideBrick = 'stock:#c7b9a2'

function panel(k: Kit, x: number, bottom: number, top: number, wide: number, z: number, finish: string) {
  const a = x - wide / 2,
    b = x + wide / 2
  sheet(
    k,
    [
      [a, bottom, z],
      [b, bottom, z],
      [b, top, z],
      [a, top, z],
    ],
    finish
  )
}

function roof(k: Kit, ring: Vec2[], top: number) {
  const points = ring.map(([x, z]) => new Vector2(x, z))
  const vertex = (i: number): P3 => [ring[i][0], top, ring[i][1]]
  for (const [a, b, c] of ShapeUtils.triangulateShape(points, [])) {
    const up =
      (points[b].x - points[a].x) * (points[c].y - points[a].y) <
      (points[c].x - points[a].x) * (points[b].y - points[a].y)
    k.tri(vertex(a), vertex(up ? b : c), vertex(up ? c : b), '#716e69')
  }
}

// A fixed light with a narrower opening light in the apartments.
// A central mullion instead for the screens at street level.
function light(k: Kit, x: number, bottom: number, top: number, wide: number, opening: number) {
  panel(k, x, bottom, top, wide, 0.032, reveal)
  panel(k, x, bottom + 0.09, top - 0.09, wide - 0.17, 0.054, glass)
  panel(k, x + opening * wide, bottom + 0.05, top - 0.05, 0.063, 0.072, metal)
  panel(k, x, bottom - 0.04, bottom + 0.035, wide + 0.065, 0.084, 'metal:#837e73')
}

// The shorter openings in the brick wings have a folded metal lining.
// Give the nearer jambs real depth for views along either pavement.
function lining(k: Kit, x: number, y: number, wide: number) {
  k.box(x, y + 0.42, 0.12, wide + 0.18, 0.084, 0.26, 'metal:#98897c')
  for (const side of [-1, 1]) {
    const edge = x + (side * wide) / 2
    k.box(edge, y + 1.51, 0.092, 0.074, 2.1, 0.208, 'metal:#635950')
  }
}

function balcony(k: Kit, x: number, y: number, wide: number, deep: number) {
  k.box(x, y - 0.04, deep / 2, wide, 0.16, deep, slab)
  panel(k, x, y + 0.06, y + 1.06, wide - 0.1, deep - 0.04, 'glass:#63757b')
  for (const side of [-1, 1]) {
    const a = x + side * (wide / 2 - 0.05)
    const edge: P3[] = [
      [a, y + 0.06, 0.08],
      [a, y + 1.06, 0.08],
      [a, y + 1.06, deep - 0.04],
      [a, y + 0.06, deep - 0.04],
    ]
    sheet(k, side === 1 ? edge : edge.reverse(), 'glass:#556468')
  }
  for (const m of [-0.48, 0, 0.48]) panel(k, x + wide * m, y + 0.04, y + 1.09, 0.043, deep - 0.016, metal)
  k.box(x, y + 1.08, deep - 0.04, wide, 0.048, 0.067, 'metal:#a7a6a0')
}

// The wall of glass and metal has an outer layer of pale panels. Keep
// the supports visible from below. The panel joints break on alternate
// floors. The corner blades are narrower than the ones across the face.
function screen(k: Kit, wide: number, first: number, end: number, windows: string) {
  const bay = wide / windows.length
  const start = ground + (first - 1) * rise,
    stop = ground + (end - 1) * rise
  panel(k, 0, start, stop, wide, 0.012, 'metal:#444648')
  for (let i = 0; i < windows.length; i++) {
    const x = (i + 0.5) * bay - wide / 2
    const terrace = windows[i] === 'B'
    for (let floor = first; floor < end; floor++) {
      const y = ground + (floor - 1) * rise
      light(k, x, y + 0.12, y + 2.64, bay - 0.34, i % 2 ? 0.21 : -0.21)
      if (terrace) balcony(k, x, y, bay - 0.16, 1.16)
      else panel(k, x, y + 0.17, y + 0.83, bay - 0.51, 0.101, 'metal:#595e5e')
      if (bay > 3.2) panel(k, x, y + 0.26, y + 2.57, 0.052, 0.109, metal)
    }
  }
  for (let i = 0; i <= windows.length; i++) {
    const u = i * bay - wide / 2
    const x = u + (i === 0 ? 0.13 : i === windows.length ? -0.13 : 0)
    k.box(x, (start + stop) / 2, 0.72, 0.105, stop - start, 1.31, metal)
    const blade = i === 0 || i === windows.length ? 0.26 : i % 3 === 1 ? 0.52 : 0.31
    k.box(x, (start + stop) / 2, 1.365, blade, stop - start, 0.165, cream)
  }
  for (let floor = first; floor < end; floor++) {
    const y = ground + (floor - 1) * rise
    k.box(0, y - 0.04, 0.72, wide, 0.14, 1.42, 'metal:#777977')
    k.box(0, y + 0.015, 1.427, wide, 0.28, 0.138, cream)
    // A second, heavier panel over selected bays, on the lattice
    // outside the balconies. The glass stays visible through it.
    for (let i = floor % 2; i < windows.length; i += 2) {
      const x = (i + 0.5) * bay - wide / 2
      const width = bay * (windows[i] === 'B' ? 0.58 : 0.84)
      k.box(x, y + 0.35, 1.425, width, 0.38, 0.13, '#cac9bc')
      panel(k, x, y + 0.32, y + 0.346, width, 1.5, '#8b8b83')
    }
  }
  if (end === 10) k.box(0, stop + 0.05, 0.76, wide, 0.31, 1.56, cream)
}

// F is a flush window pair, n is a narrow opening, B is a full balcony,
// g a glazed stair and J a taller opening with a flush guard.
function rooms(k: Kit, w: number, bays: string, first: number, end: number) {
  const step = w / bays.length
  for (let i = 0; i < bays.length; i++) {
    const kind = bays[i],
      x = (i + 0.5) * step - w / 2
    if (kind === '.') continue
    const wide = kind === 'n' ? 1.07 : kind === 'g' || kind === 'B' ? step - 0.39 : Math.min(2.27, step - 0.74)
    const tall = kind === 'B' || kind === 'J' || kind === 'g'
    if (tall) panel(k, x, ground + (first - 1) * rise, ground + (end - 1) * rise, wide + 0.17, 0.014, '#655a52')
    for (let floor = first; floor < end; floor++) {
      const y = ground + (floor - 1) * rise
      light(k, x, y + (tall ? 0.09 : 0.47), y + 2.53, wide, i % 2 ? 0.22 : -0.22)
      if (!tall) lining(k, x, y, wide)
      if (kind === 'B') balcony(k, x, y, step - 0.14, 1.18)
      if (kind === 'J') {
        panel(k, x, y + 0.09, y + 1.06, wide + 0.08, 0.17, 'glass:#607177')
        k.box(x, y + 1.08, 0.168, wide + 0.12, 0.044, 0.065, metal)
      }
    }
  }
}

function lobby(k: Kit, site: Feature, face: Elevation, bays: string) {
  const bay = face.w / bays.length
  for (let i = 0; i < bays.length; i++) {
    const x = bay * (i + 0.5) - face.w / 2,
      kind = bays[i]
    const sill = threshold(k, site, face, x)
    if (kind === '.') continue
    if (kind === 'L') {
      panel(k, x, sill + 0.05, 3.05, bay - 0.24, 0.035, metal)
      for (let j = 0; j < 14; j++) panel(k, x, 0.32 + j * 0.19, 0.36 + j * 0.19, bay - 0.32, 0.066, '#66645c')
      continue
    }
    const door = kind === 'D'
    const width = bay - (kind === 'w' ? 0.87 : 0.17)
    const base = door ? sill : sill + (kind === 'w' ? 0.74 : 0.22)
    light(k, x, base, 3.21, width, 0)
    k.box(x, 2.57, 0.105, width, 0.069, 0.08, metal)
    if (door) {
      for (const dir of [-1, 1]) {
        k.box(x + dir * 0.94, (sill + 2.56) / 2, 0.128, 0.091, 2.56 - sill, 0.128, metal)
        k.box(x + dir * 0.14, sill + 1.1, 0.168, 0.045, 0.62, 0.076, 'metal:#c2baaa')
      }
      k.box(x, 3.28, 0.634, Math.min(width + 0.21, 3.76), 0.142, 1.27, 'metal:#626667')
      panel(k, x, 3.055, 3.112, 1.78, 0.143, '#ccc5b4')
    }
    if (kind !== 'w') {
      k.box(x - bay * 0.5 + 0.05, 1.75, 0.105, 0.124, 3.49, 0.21, metal)
      panel(k, x, 3.27, 3.65, bay - 0.036, 0.132, 'metal:#343638')
    }
  }
}

const streetFaces: Record<number, [string, string]> = {
  // East side of Hills Road wing, central court.
  1: ['LL.wwDww.wLw', 'BFFnnBFgFJFFB'],
  2: ['XDDX', 'BFFB'],
  3: ['wDw.wwDwwL', 'BFJnFgFBFnF'],
  4: ['wDwwL', 'JnFFJ'],
  // Cherry Hinton Road. The fold and the Hills Road screen follow the
  // April 2022 view in marqueScreen.
  5: ['XDX.XXXXDX.XXXDX', 'FFJnnFBBFgFnJFFJ'],
  6: ['XXDXXX', 'BFBFFB'],
}

function wrap(k: Kit, w: number, bottom: number, top: number) {
  k.box(-setback / 2, (bottom + top) / 2, 0.01, w - setback, top - bottom, 0.16, silver)
  panel(k, -setback / 2, bottom, top, 0.017, 0.096, pale)
}

// Both roof plates meet the recessed brick wall. Extending the lower
// one to the shop line cuts through the metal screen above the balcony.
function behindHillsScreen(a: Vec2, b: Vec2) {
  const street = frame(a, b)
  return [a, b].map((point) => street.world([street.local(point)[0], -recess]))
}

// The projecting Cherry Hinton Road balconies finish before the last
// bay. A flush end panel turns into the silver jamb on the junction.
function cherryCorner(k: Kit, w: number, first: number, end: number, bays: string) {
  const bay = w / bays.length
  k.at(-bay / 2, 0, 0, 0, () => screen(k, w - bay, first, end, bays.slice(0, -1)))
  const x = (w - bay) / 2
  for (let i = first; i < end; i++) {
    const y = ground + (i - 1) * rise
    k.box(x, y + rise / 2, 0.01, bay, rise - 0.007, 0.16, silver)
    k.at(x - 0.39, 0, 0.08, 0, () => light(k, 0, y + 0.42, y + 2.48, 1.32, 0.17))
  }
  if (end === 10) k.box(0, crown + 0.43, 0.01, w, 0.86, 0.16, silver)
}

function wings(k: Kit, site: Feature) {
  const corner = region.buildings.find((f) => f.id === 'w384977572')!
  const ring = [...site.points.slice(0, 6), corner.points[5], ...site.points.slice(6), corner.points[0]]
  walls(
    k,
    site,
    junction,
    (face, base, i) => {
      if (i === 0 || i === 10) {
        marqueFront(k, site, face, base, ground, rise, i === 10)
        if (i === 10)
          for (let f = 0; f < 4; f++) balcony(k, face.w * (2.5 / 19 - 0.5), ground + f * rise, 3.15, 1.18)
        return
      }
      if (i >= 7 && i <= 9) {
        estateFront(k, site, face, base, i)
        if (i === 7) foldedScreen(k, face.w, 3, 5)
        else if (i === 8) wrap(k, face.w, ground + 2 * rise, junction)
        else hillsScreen(k, face.w, 2, 5)
        return
      }
      const [street, upper] = streetFaces[i]
      const tower = i === 2 || i === 6
      const brick = i === 5 ? 'brick:#926d58' : sideBrick
      panel(k, 0, base, ground, face.w, 0, tower ? '#555558' : 'brick:#806557')
      lobby(k, site, face, street)
      if (i === 6) {
        // Stop at the same two-bay line as the tower. Sky is visible
        // through the double-height gallery above the corner fascia.
        k.at(-face.w / 3, 0, 0, 0, () => screen(k, face.w / 3, 1, 3, upper.slice(0, 2)))
        panel(k, face.w / 6, ground, terrace, (2 * face.w) / 3, 0, metal)
        cherryCorner(k, face.w, 3, 5, upper)
        return
      }
      panel(k, 0, ground, junction, face.w, 0, tower ? '#444342' : brick)
      if (tower) screen(k, face.w, 1, 5, upper)
      else {
        rooms(k, face.w, upper, 1, 5)
        k.box(0, ground - 0.084, 0.085, face.w, 0.18, 0.21, slab)
        k.box(0, junction + 0.149, -0.058, face.w, 0.32, 0.23, brick)
        k.box(0, junction + 0.33, -0.058, face.w, 0.066, 0.34, 'metal:#77766f')
      }
    },
    ring
  )
  openDeck(k, corner.points)
  // Return to the original corner before continuing along the shop wing.
  const cap = [...ring.slice(0, 9), ...behindHillsScreen(ring[9], ring[10]), ring[10]]
  const step = marqueTerrace(k, cap, junction - rise, junction)
  roof(k, step.roof, junction)
  roof(k, step.terrace, junction - rise)
  // Recessed lift housings on the roof behind the brick parapet.
  for (const [x, z, yaw, wide] of [
    [1306.4, 1708.1, -1.217, 8.31],
    [1334.6, 1665.4, -0.218, 7.32],
  ]) {
    k.at(x, junction, z, yaw, () => {
      k.box(0, 1.49, 0, wide, 2.98, 5.62, 'metal:#6d6967')
      k.box(0, 3.05, 0, wide + 0.23, 0.16, 5.85, 'metal:#898783')
      for (const u of [-1.28, 1.28]) {
        panel(k, u, 0.52, 2.39, 1.8, 2.83, metal)
        for (let j = 0; j < 8; j++) panel(k, u, 0.66 + 0.21 * j, 0.71 + 0.21 * j, 1.76, 2.87, '#878683')
      }
    })
  }
}

// EA composite, 1 m DSM minus DTM. The 31.6 m plateau only covers
// the apex. The screen along Hills Road stops near 19.6 m, and the
// east end facing Cherry Hinton Road near 22.6 m. The return into
// the court at points 2–3 is already roofed by the 16 m wing.
function tower(k: Kit, site: Feature) {
  const base = region.buildings.find((f) => f.id === 'w326545377')!
  const correction = k.scope === 'building' ? 0 : foundationLevel(base) - foundationLevel(site)
  k.at(0, correction, 0, 0, () => {
    const p = site.points
    const axis = frame(p[5], p[6])
    const width = Math.hypot(p[6][0] - p[5][0], p[6][1] - p[5][1])
    const at = (u: number, v: number) => axis.world([u - width / 2, -v])
    // Break after two of the six bays in the screen below. The back
    // corner and the short balcony return are estimates within the step.
    const cut = at(width / 3, 0)
    const south = at(width / 3, 11.8)
    // The high plateau extends farther south behind the projecting
    // balconies, to about (1289.45, 1657.3) in the 1 m EA survey.
    const bend = at(10.41, 11.43)
    const buff = 'stock:#d5b286:#a88b6b:0.77'
    const level = (storeys: number) => ground + (storeys - 1) * rise
    const edge = (a: Vec2, b: Vec2, first: number, end: number, bays: string, screened = false) =>
      wall(k, a, b, (w) => {
        const top = level(end)
        if (screened) {
          screen(k, w, first, end, bays)
          if (end !== 10) k.box(0, top, 0.72, w, 0.17, 1.42, slab)
          k.box(0, top + 0.43, -0.042, w, 0.86, 0.17, cream)
        } else {
          panel(k, 0, level(first), top + 0.86, w, 0, buff)
          rooms(k, w, bays, first, end)
        }
        k.box(0, top + 0.86, -0.04, w, 0.053, 0.3, 'metal:#807d78')
      })
    // Only expose walls above the adjoining terrace in each direction.
    wall(k, p[7], p[8], (w) => wrap(k, w, junction, level(6) + 0.97))
    wall(k, p[8], p[0], (w) => hillsScreen(k, w, 5, 6))
    edge(p[0], p[1], 5, 6, 'FnJF')
    edge(p[1], p[4], 5, 6, 'Fn')
    roof(k, [p[7], ...behindHillsScreen(p[8], p[0]), p[1], p[4], south, bend], level(6))

    edge(south, p[4], 6, 7, 'Fn')
    edge(p[4], p[5], 5, 7, 'BFFn')
    edge(p[5], cut, 5, 7, 'BF', true)
    roof(k, [p[4], p[5], cut, south], level(7))

    wall(k, cut, p[6], (w) => cherryCorner(k, w, 5, 10, 'BFFB'))
    wall(k, p[6], p[7], (w) => foldedScreen(k, w, 5, 10))
    wall(k, p[7], bend, (w) => towerReturn(k, w))
    edge(bend, south, 6, 10, 'n')
    edge(south, cut, 7, 10, 'nFJn')
    // Leave the steelwork above the last balcony open to the sky.
    const fold = frame(p[6], p[7])
    const behind = (point: Vec2) => fold.world([fold.local(point)[0], -foldDepth])
    roof(k, [cut, behind(p[6]), behind(p[7]), p[7], bend, south], crown)
    // The small group of 32–33.5 m returns lies near the eastern roof
    // step, well clear of the oblique wall above the front balconies.
    const [x, z] = at(8.85, 7.28)
    k.at(x, crown, z, axis.yaw, () => {
      k.box(0, 1.27, 0, 2.36, 2.54, 4.44, 'metal:#65615f')
      k.box(0, 2.58, 0, 2.54, 0.093, 4.62, 'metal:#8a8782')
      for (let j = 0; j < 5; j++) k.box(0, 1.47 + j * 0.158, 2.25, 1.94, 0.076, 0.1, 'metal:#515354')
    })
  })
}

export default {
  homes: { w326545377: wings, w384977572: tower },
  *paint(k) {
    // Keep the shop apron below the adjoining raised footway.
    const local = frame(front[0], front[1]).local
    pave(k, [front[0], front[1], along(67.72, 3.5), along(0, 3.5)], -0.029, 'flags:#b7aba1', local)
    yield
    // Continue the same flag courses to the junction. Follow the inside
    // edges of the footways of w49996514 and w436110099 under the kerbs.
    const p = region.buildings.find((f) => f.id === 'w384977572')!.points
    pave(
      k,
      [
        p[6],
        p[7],
        p[8],
        front[1],
        along(67.72, 3.5),
        [1272.37, 1650],
        [1266.65, 1634.34],
        [1278, 1636.86],
        [1281.45, 1637.69],
      ],
      -0.029,
      'flags:#b7aba1',
      local
    )
    yield
    for (const u of pits) {
      pave(
        k,
        [along(u - 0.54, 2.28), along(u + 0.54, 2.28), along(u + 0.54, 3.16), along(u - 0.54, 3.16)],
        -0.016,
        'grate:#6c655a',
        local
      )
    }
  },
} satisfies Place
