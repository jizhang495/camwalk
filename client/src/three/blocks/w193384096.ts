import type { Kit } from '../kit'
import { blockPlans, type Wall } from '../regional/homeBlockPlan'
import { coat, panel, sheet } from '../regional/homeFinish'
import { yawOf } from '../roadPlan'
import type { BuildingDetail } from './types'

// Abbey College seen across the guided busway, Hugh Venables, 5 June 2016.
// https://commons.wikimedia.org/wiki/File:New_Abbey_College_building_-_geograph.org.uk_-_5163570.jpg
// Each screen reads down from the head of the third floor. Dots leave
// the recessed glass in the w4196842 study clear. The cuts are estimates.
const north = [
  ['.r.b.', 'rrybo', 'oybbo', '.o.r.', 'boryy', 'ryorb', '.o.r.'],
  ['.o.r.', 'ryroo', 'ryyry', '.b.y.', 'roryr', 'yyorr', '.r.o.'],
]
const south = [
  ['.y.r.', 'bryoy', 'ororb', '.r.r.', 'rryoo', 'yyyrb', '.o.r.'],
  ['.y.r.', 'boryy', 'rroyb', '.o.r.', 'rrbyy', 'byboo', '.y.b.'],
]
const paint: Record<string, string> = {
  r: 'enamel:#c51c37',
  b: 'enamel:#891631',
  o: 'enamel:#df511c',
  y: 'enamel:#f3b934',
}

function cladToCoping(k: Kit, wall: Wall, phase: number) {
  // The two-storey and three-storey faces end partway through a floor
  // of the main wing. Continue its buff brick up to each coping.
  for (const { x0, x1, y0 } of wall.stretches) {
    const x = (x0 + x1) / 2
    const last = wall.patches.filter((p) => x >= p.x0 && x < p.x1).at(-1)
    if (last && y0 > last.y1 + 0.02) panel(k, x0, x1, last.y1, y0 - 0.02, 0.02, coat(last.finish), phase)
  }
}

function schoolEnd(k: Kit, wall: Wall, phase: number) {
  cladToCoping(k, wall, phase)
  // A dark square replaces the first window group on the two-storey end.
  const x = wall.bays[1] / 2
  const window = wall.openings.find((o) => o.floor === 1)!
  const y = (window.low + window.top) / 2
  const blue = '#192349'
  k.box(x, y, 0.086, 2.34, 2.06, 0.14, 'matte:' + blue)
  const style = { border: false, height: 0.9, pixelsPerMetre: 110 }
  k.sign(x, y + 0.43, 0.18, 2, 0.52, 'ABBEY', blue, '#faf9f4', 0, style)
  k.sign(x, y - 0.05, 0.18, 2, 0.38, 'COLLEGE', blue, '#faf9f4', 0, style)
  k.sign(x, y - 0.44, 0.18, 2, 0.25, 'CAMBRIDGE', blue, '#faf9f4', 0, style)
}

function boards(k: Kit, l: number, r: number, low: number, high: number, z: number, tint?: string) {
  if (tint) sheet(k, l, r, low, high, z, tint)
  for (let y = low + 0.2; y < high - 0.03; y += 0.22) sheet(k, l, r, y, y + 0.024, z + 0.015, '#a48361')
}

// The back of the 12.7 m bar on edge 5 faces the busway above the
// third floor. The nearer projection hides its southern end.
function northSetback(k: Kit) {
  boards(k, -2.8, 8.53, 10.02, 13.5, 12.72, 'matte:#c19f7f')
  for (const x of [-0.86, 2.92, 6.7]) {
    k.box(x, 11.49, 12.75, 2.53, 1.57, 0.09, 'matte:#6a7072')
    sheet(k, x - 1.19, x + 1.19, 10.77, 12.21, 12.81, 'glass:#536575')
    for (const offset of [-0.4, 0.4])
      sheet(k, x + offset - 0.034, x + offset + 0.034, 10.77, 12.21, 12.83, '#555e64')
  }
}

// EA 1 m composite. Both inset roofs reach about 20 m above grade.
// The photograph resolves the horizontal boards and four dark openings,
// but only the upper part of the face is visible over the white parapet.
function roofRoom(k: Kit, x: number, deck: number) {
  const z = -4.2
  k.box(x, (deck + 19.88) / 2, z - 6, 12.8, 19.88 - deck, 12, 'matte:#d2b89c')
  k.box(x, 19.91, z - 6, 12.94, 0.1, 12.14, 'metal:#575a5a')
  boards(k, x - 6.4, x + 6.4, deck, 19.87, z)
  for (const offset of [-4.35, -1.45, 1.45, 4.35]) {
    k.box(x + offset, 18.56, z + 0.042, 1.53, 1.31, 0.09, 'matte:#b4b8b4')
    sheet(k, x + offset - 0.69, x + offset + 0.69, 17.98, 19.14, z + 0.1, 'glass:#546573')
  }
}

// A short return in a wall's coordinates. Swap the depths for the other jamb.
function side(k: Kit, x: number, low: number, high: number, a: number, b: number, tint: string) {
  k.tri([x, low, a], [x, low, b], [x, high, b], tint)
  k.tri([x, low, a], [x, high, b], [x, high, a], tint)
}

// Scholar's Walk Park, Mr Ignavy, 17 April 2022, Geograph 7172044.
// EA 1 m surface minus terrain gives 10.1 m on the perimeter and 13.4 m
// behind it. The dark boards turn the corner above the lighter spandrels.
function parkSetback(k: Kit, wall: Wall) {
  const { x1: left, y1: high } = wall.stretches[0]
  const ledge = wall.stretches.at(-1)!.y1
  const right = 36.75
  const front = -2.25
  const back = -13.75
  const x = (left + right) / 2
  const z = (front + back) / 2
  const w = right - left
  const d = front - back
  const timber = 'matte:#332f2c'
  k.box(x, 11.9, z, w, 3.6, d, timber)
  k.box(x, 13.73, z, w + 0.12, 0.075, d + 0.12, 'metal:#737a7b')
  // Continue the boards round the exposed step next to the white pier.
  side(k, left, ledge, high, 0, front, timber)
  const seam = 'matte:#70645d'
  for (let y = 10.28; y < 13.67; y += 0.16) {
    sheet(k, left, right, y, y + 0.028, front + 0.014, seam)
    side(k, right + 0.014, y, y + 0.028, front, back, seam)
    if (y > ledge && y + 0.028 < high) side(k, left + 0.014, y, y + 0.028, 0, front, seam)
  }
  // The middle openings are partly obscured by a tree. Follow the
  // visible groups at either end, with a single light near the corner.
  for (const [at, width] of [
    [10.9, 1.6],
    [15.5, 3.5],
    [22.7, 3.5],
    [29.8, 3.5],
    [34.8, 1.48],
  ]) {
    const l = at - width / 2
    const r = at + width / 2
    k.box(at, 11.33, front + 0.045, width, 1.91, 0.1, 'matte:#7c8586')
    sheet(k, l + 0.08, r - 0.08, 10.46, 12.2, front + 0.108, 'glass:#778992')
    sheet(k, l, r, 11.92, 11.98, front + 0.126, '#515b60')
    if (width > 2) sheet(k, at - 0.25, at + 0.25, 10.38, 12.28, front + 0.14, 'matte:#bcc4c3')
  }
}

function parkWindows(k: Kit, wall: Wall, end: boolean) {
  // The broad bank on the short return has shorter windows and a deeper
  // timber band. Metal liners wrap the exposed edges of the brick reveals.
  const letter = end ? 'W' : 'F'
  for (const floor of [1, 2]) {
    const panes = wall.openings.filter((o) => o.letter === letter && o.floor === floor)
    for (const o of panes) {
      const l = o.x - o.w / 2
      const r = o.x + o.w / 2
      const z = -o.deep
      side(k, l + 0.012, o.low, o.top, 0.024, z, '#596165')
      side(k, r - 0.012, o.low, o.top, z, 0.024, '#596165')
      sheet(k, l, r, o.top - 0.34, o.top - 0.28, z + 0.04, '#465054')
    }
    for (let i = 0; i < panes.length; i += 2) {
      const a = panes[i]
      const b = panes[i + 1]
      sheet(k, a.x + a.w / 2, b.x - b.w / 2, a.low, a.top, 0.041, 'matte:#98b6c2')
      if (floor !== 2 || (!end && i === 0)) continue
      const below = wall.openings.find((o) => o.floor === 1 && o.x === a.x)!
      const l = a.x - a.w / 2
      const r = b.x + b.w / 2
      sheet(k, l, r, below.top, a.low - 0.06, 0.038, 'matte:#674e3e')
      for (let y = below.top + 0.07; y < a.low - 0.11; y += 0.13)
        sheet(k, l, r, y, y + 0.042, 0.056, 'matte:#caa580')
      k.box((l + r) / 2, a.low - 0.03, 0.06, r - l, 0.06, 0.055, '#454a4c')
    }
  }
}

function link(k: Kit, wall: Wall) {
  // Buff brick piers separate vertical strips of glass and timber.
  const head = wall.patches.find((p) => p.x0 === 0)!
  const lights = wall.openings.filter((o) => o.letter === 'W')
  const upper = lights.at(-1)!
  // The boarding crosses the pier at the top. Stop at the two reveals.
  const fascia = 'matte:#c8a381'
  boards(k, 0, head.x1, upper.top, head.y1, 0.04, fascia)
  boards(k, 0, head.x1, upper.level, upper.low - 0.06, 0.04, fascia)
  let from = 0
  for (const o of lights.filter((o) => o.floor === upper.floor)) {
    boards(k, from, o.x - o.w / 2, o.low - 0.06, o.top, 0.04, fascia)
    from = o.x + o.w / 2
  }
  boards(k, from, head.x1, upper.low - 0.06, upper.top, 0.04, fascia)
  for (const o of lights) {
    sheet(k, o.x - 0.24, o.x + 0.24, o.low, o.top, 0.012, 'matte:#c7caca')
    if (!o.floor) continue
    const below = lights.find((b) => b.x === o.x && b.floor === o.floor - 1)!
    const l = o.x - o.w / 2
    const r = o.x + o.w / 2
    if (o.floor < upper.floor) boards(k, l, r, below.top, o.low - 0.06, 0.038, 'matte:#bf9976')
  }
  // A single grey post in the shadow of the southern overhang.
  const glass = wall.openings.find((o) => o.letter === 'X')!
  k.box(glass.x - glass.w / 6, glass.top / 2, -0.24, 0.42, glass.top, 0.44, 'matte:#9ba2a3')
}

function screens(k: Kit, wall: Wall, pair: string[][], deck: number) {
  const { openings, patches } = wall
  const surround = patches.find((p) => p.finish.startsWith('render:'))!
  const { x0, x1, y0 } = surround
  roofRoom(k, (x0 + x1) / 2, deck)
  // A narrow projecting sill casts a shadow onto the timber at ground level.
  k.box((x0 + x1) / 2, y0 + 0.05, 0.062, x1 - x0, 0.13, 0.18, 'render:#f5f4ef')
  for (const light of openings.filter((o) => o.letter === 'n')) {
    const l = light.x - light.w / 2 + 0.05
    const r = light.x + light.w / 2 - 0.05
    // Opaque lower panel within the grey frame of each top light.
    sheet(k, l, r, light.low + 0.05, light.low + 0.7, -0.055, '#c2cacf')
    sheet(k, l, r, light.low + 0.7, light.low + 0.74, -0.055, '#474d55')
  }

  const panes = openings.filter((o) => o.letter === 'w')
  const [top, mid, low] = [3, 2, 1].map((floor) => panes.find((o) => o.floor === floor)!)
  const ys = [
    top.top,
    top.low,
    (top.low + mid.top) / 2,
    mid.top,
    mid.low,
    (mid.low + low.top) / 2,
    low.top,
    low.low,
  ]
  const first = panes.filter((o) => o.floor === 1)
  for (const [i, rows] of pair.entries()) {
    const xs = first.slice(i * 3, i * 3 + 3).flatMap(({ x, w }) => [x - w / 2, x + w / 2])
    // Each cassette is just two triangles. Keep the joints on the
    // jambs and floor lines even if the bay widths change.
    for (const [j, row] of rows.entries())
      for (let c = 0; c < row.length; c++)
        if (row[c] !== '.') sheet(k, xs[c], xs[c + 1], ys[j + 1], ys[j], 0.063, paint[row[c]])
  }
}

export default {
  id: 'w193384096',
  name: 'Abbey College Cambridge',
  // Public cycle and walking path west of both guideways.
  view: [988.75, 1951.14, 1040.4, 1936.6, 8.6],
  extra(k, site) {
    const { walls, options } = blockPlans.get(site.id)!.volumes[0]
    const start = site.points[6]
    k.at(start[0], 0, start[1], yawOf(start, site.points[5]), () => northSetback(k))
    for (const edge of [0, 1, 10, 12, 16]) {
      const wall = walls.find((w) => w.source.includes(edge))!
      const a = site.points[edge]
      const yaw = yawOf(a, site.points[edge + 1])
      k.at(a[0], 0, a[1], yaw, () => {
        const phase = a[0] * Math.cos(yaw) - a[1] * Math.sin(yaw)
        if (edge === 0 || edge === 1) {
          cladToCoping(k, wall, phase)
          if (edge === 0) parkSetback(k, wall)
          return parkWindows(k, wall, edge === 1)
        }
        if (edge === 10) return schoolEnd(k, wall, phase)
        screens(k, wall, edge === 12 ? north : south, options.eaves!)
        if (edge === 16) link(k, wall)
      })
    }
  },
} satisfies BuildingDetail
