import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { footing, lights, onPlan, planOf, slab, underside } from '../regional/boathouseParts'
import { coat, flat, on, panel, roof, sheet, slope, type Point } from '../regional/defrevilleParts'
import { paintWall, type Hole } from '../regional/homeFronts'
import { downpipe } from '../regional/tenisonMasonry'
import { jesusClock } from './jesusClock'
import type { BuildingDetail } from './types'

// Jesus College Boat Club, river and west fronts. Keith Edkins,
// 20 August 2012, https://www.geograph.org.uk/photo/3095267.
// The survey resolves the upper hip, both low ridges and the clock
// separately. Placement of rear windows and the east return is inferred.
const slip = -0.26
const split = 2.77,
  eaves = 6.35,
  hip = 8.92
const brick = coat('gault:#aa875f:#c5aa85:0.92')
const tile = 'mossyClay:#68503f'
const boards = '#3b2c1f',
  shade = '#231a12'
const dark = '#211e19',
  cream = '#f1eadb'
const both = [-1, 1]

function stores(k: Kit, width: number, grade: (u: number, v: number) => number) {
  // Keep the right-hand pedestrian door separate from the three
  // narrower black-and-red roller shutters left of centre.
  const doors: Hole[] = [3.84, 9.1, 13.72, 20.52].map((x, i) => {
    const w = i === 3 ? 1.05 : 2.85
    return {
      kind: 'door',
      x,
      w,
      low: footing(grade, x, w) - 0.075,
      top: i === 3 ? 2.35 : 2.69,
      deep: 0.19,
      lights: 0,
    }
  })
  paintWall(k, {
    w: width,
    base: -0.39,
    tops: [
      [0, split],
      [width, split],
    ],
    holes: doors,
    paint: () => brick,
  })
  for (const { x, w, low, top, deep } of doors) {
    const l = x - w / 2,
      r = x + w / 2
    if (w < 2) {
      sheet(k, l, r, low, top, -deep, cream)
      for (const s of both) k.box(x + s * 0.493, 1.15, -0.139, 0.063, 2.4, 0.112, '#ded2c1')
      k.box(x, 2.309, -0.139, 0.935, 0.082, 0.112, cream)
      k.box(x - 0.37, 1.01, -0.155, 0.035, 0.165, 0.081, 'metal:#5c5046')
      k.box(x, 2.92, 0.107, 0.24, 0.17, 0.18, dark)
      k.box(x, 2.89, 0.203, 0.165, 0.082, 0.021, '#cec7ae')
      continue
    }
    const black = '#252326',
      red = '#bc2937'
    const stripe = (y: number) => (y >= 0.84 && y < 1.2) || (y >= 1.56 && y < 1.92)
    const levels = [low, 0.84, 1.2, 1.56, 1.92, top]
    for (let i = 1; i < levels.length; i++)
      sheet(k, l, r, levels[i - 1], levels[i], -deep, stripe(levels[i - 1]) ? red : black)
    for (let i = 1; i < 22; i++) {
      const y = i * 0.12
      sheet(k, l, r, y - 0.009, y, -deep + 0.009, stripe(y - 0.01) ? '#97252c' : '#16151a')
    }
    for (const s of both) k.box(x + s * (w / 2 - 0.034), (top + low) / 2, -0.149, 0.064, top - low, 0.09, dark)
    k.box(x, top - 0.065, -0.106, w, 0.13, 0.14, dark)
  }
  // Shallow pier below the right end of the gallery and the dark
  // projecting bottom edge of the boarding over the separate white door.
  k.box(16.36, 1.31, 0.025, 0.29, 2.84, 0.12, brick.tint)
  k.box(width / 2, split - 0.012, 0.054, width, 0.096, 0.143, dark)
}

// The lap lines stop at the openings, so the casements sit back in
// shadow. Each pair of narrow side lights flanks a wider fixed centre.
function upper(k: Kit, w: number, centres: number[], inGallery = false) {
  const colour = inGallery ? '#120f0c' : boards
  const wood = flat(colour)
  const holes: Hole[] = centres.map((x, i) => {
    const small = inGallery && i !== 1
    return {
      kind: 'window',
      x,
      w: small ? 0.78 : 1.93,
      low: small ? 4.46 : 4.26,
      top: small ? 5.34 : 5.79,
      deep: 0.145,
      lights: 1,
    }
  })
  paintWall(k, {
    w,
    base: split,
    tops: [
      [0, eaves],
      [w, eaves],
    ],
    holes,
    paint: () => wood,
  })
  for (let y = split + 0.19; y < eaves; y += 0.19) {
    let from = 0
    for (const hole of holes) {
      if (y < hole.low || y > hole.top) continue
      lap(k, from, hole.x - hole.w / 2, y, inGallery)
      from = hole.x + hole.w / 2
    }
    lap(k, from, w, y, inGallery)
  }
  for (const { x, low, top, w, deep } of holes) {
    const tint = inGallery ? '#645e52' : cream
    lights(k, x, low, top, w, w < 1 ? [2, 2] : [5, 4], tint, {
      z: -deep,
      glass: inGallery ? 'glass:#121819' : 'glass:#282522',
      bar: 0.027,
    })
    if (w > 1)
      for (const s of both) k.box(x + 0.577 * s, (low + top) / 2, -deep + 0.05, 0.056, top - low, 0.063, tint)
    k.box(x, low, -0.051, w + 0.058, 0.039, 0.216, inGallery ? '#564f43' : '#c8bdb0')
  }
}

// Keep the bevel shallow. A steep lip catches sky light as a row
// of broken white lines when seen diagonally across the river.
function lap(k: Kit, left: number, right: number, y: number, inside: boolean) {
  sheet(k, left, right, y - 0.033, y, 0.013, inside ? '#0b0a09' : shade)
  if (inside) return
  const a: Point = [left, y, 0.013],
    b: Point = [right, y, 0.013],
    c: Point = [right, y + 0.05, 0],
    d: Point = [left, y + 0.05, 0]
  k.tri(a, b, c, boards)
  k.tri(a, c, d, boards)
}

// Recessed gallery behind a solid boarded parapet. Estimate the
// shield's markings at this distance from the opposite bank.
function shield(k: Kit) {
  function field(scale: number, z: number, tint: string) {
    const p = (x: number, y: number): Point => [x * scale, y * scale, z]
    const a = p(-0.39, 0.395),
      b = p(0.39, 0.395)
    const c = p(0.3, -0.27),
      d = p(0, -0.47),
      e = p(-0.3, -0.27)
    k.tri(a, e, c, tint)
    k.tri(e, d, c, tint)
    k.tri(a, c, b, tint)
  }
  field(1, 0, '#c9a27a')
  field(0.94, 0.006, '#a52d31')
  field(0.73, 0.012, cream)
  sheet(k, -0.26, 0.26, -0.054, 0.043, 0.02, dark)
  for (const [x, y] of [
    [-0.129, 0.159],
    [0.129, 0.159],
    [0, -0.16],
  ]) {
    k.tri([x - 0.058, y + 0.034, 0.02], [x + 0.044, y - 0.07, 0.02], [x + 0.048, y + 0.062, 0.02], dark)
  }
}

function river(k: Kit, width: number) {
  const l = 7.62,
    r = 16.36,
    span = r - l,
    mid = (l + r) / 2
  upper(k, l, [3.92])
  k.at(r, 0, 0, 0, () => upper(k, width - r, [20.48 - r]))
  k.at(l, 0, -1.69, 0, () => upper(k, span, [1.36, 4.6, 7.57], true))
  slab(k, [l, r], [-0.56, 1.69], 3.105, 3.105 - split, shade)
  slab(k, [l, r], [-0.18, 1.69], 6.26, 0.203, dark)
  for (const x of [l, r]) {
    const turn = x === l ? 1 : -1
    on(k, [x, x === l ? 0 : 1.69], [x, x === l ? 1.69 : 0], (w) =>
      panel(k, 0, w, 3.105, 6.057, 0, brick, 0, 0.69, 0.36)
    )
    k.box(x + turn * 0.164, 4.581, -0.153, 0.337, 2.968, 0.34, brick.tint)
    k.box(x, 3.506, 0.26, 0.147, 0.947, 0.544, boards)
    k.box(x, 3.496, 0.553, 0.133, 1.024, 0.13, '#6f5741')
  }
  k.box(mid, 3.499, 0.52, span, 0.882, 0.103, '#463526')
  for (let i = 1; i < 5; i++) k.box(mid, 3.063 + i * 0.175, 0.575, span, 0.018, 0.019, shade)
  for (const y of [3.064, 3.951]) k.box(mid, y, 0.552, span, 0.084, 0.158, '#745b43')
  for (const x of [mid - 0.58, mid + 0.58]) k.box(x, 3.495, 0.579, 0.062, 0.87, 0.068, '#70543c')
  k.at(mid, 3.515, 0.598, 0, () => shield(k))
  for (const x of [0.08, l - 0.145, width - 0.09]) {
    downpipe(k, x, 6.07, -0.08, dark)
    k.rod(x, 6, 0.085, x, 6.105, 0.383, 0.041, dark)
  }
}

// EA 1 m samples stay near 8.8 m across the top of the front range.
// Turn the tiled hip into that plateau, leaving only the tower above it.
function roofscape(k: Kit) {
  const rim: Point[] = [
    [-0.34, 6.12, 0.34],
    [24.27, 6.12, 0.34],
    [24.27, 6.12, -11.21],
    [-0.34, 6.12, -11.21],
  ]
  const top: Point[] = [
    [2.93, hip, -2.51],
    [20.98, hip, -2.51],
    [20.98, hip, -7.24],
    [2.93, hip, -7.24],
  ]
  const tiles = coat(tile)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    slope(k, [rim[i], rim[j], top[j], top[i]], tiles)
    k.rod(...rim[i], ...top[i], 0.069, '#946f51', 7)
    k.rod(...rim[i], ...rim[j], 0.068, dark)
    k.rod(...top[i], ...top[j], 0.038, '#885032', 6)
  }
  underside(k, rim, shade)
  slope(k, top, flat('#70685a'))
  k.at(11.79, 0, -5.11, 0, () => jesusClock(k))
}

// The low west slope has a continuous strip of glazing with pale bars.
function westLights(k: Kit) {
  const rise = 2.1 / 4.545,
    pitch = Math.atan(rise),
    c = Math.cos(pitch),
    s = Math.sin(pitch)
  k.at(2.43, 3.19 + (2.43 - 0.025) * rise, -15.22, -Math.PI / 2, () => {
    k.box(0, 0.018 * c, 0.018 * s, 3.78, 0.055, 1.17, '#3b3d40', pitch)
    k.box(0, 0.054 * c, 0.054 * s, 3.72, 0.019, 1.08, 'glass:#435362', pitch)
    const frame = '#c6c3b9'
    for (let i = -3; i <= 3; i++) k.box(i * 0.62, 0.075 * c, 0.075 * s, 0.054, 0.035, 1.064, frame, pitch)
    for (const z of [-0.554, 0.554])
      k.box(0, 0.075 * c - z * s, 0.075 * s + z * c, 3.78, 0.035, 0.044, frame, pitch)
  })
}

// Two smaller parallel ridges behind the river range. The low west
// return is dark boarded down to a low plinth, partly obscured in 2012.
function sheds(k: Kit, p: Vec2[]) {
  for (let i = 2; i <= 3; i++) on(k, p[i], p[i + 1], (w) => panel(k, 0, w, -0.39, 3.19, 0, brick, 0, 0.78, 1))
  on(k, p[4], [0.025, 10.84], (w) => {
    panel(k, 0, w, -0.39, 0.22, 0, brick, 0, 0.78, 1)
    sheet(k, 0, w, 0.22, 3.19, 0, '#473524')
    for (let y = 0.41; y < 3.1; y += 0.19) lap(k, 0, w, y, false)
  })
  for (const i of [0, 1]) {
    roof(k, {
      u: i ? [9.06, 19.51] : [0.025, 9.06],
      v: [10.72, 21.818],
      along: 'v',
      ends: ['plain', 'hip'],
      at: i ? 13.38 : 4.57,
      hip: 4.32,
      eaves: 3.19,
      ridge: i ? 5.25 : 5.29,
      over: i ? [0, 0.18] : [0.18, 0],
      cover: coat('mossyClay:#605032'),
      gutter: dark,
      board: shade,
    })
  }
  const cap: Point = [4.57, 5.29, -17.498]
  k.rod(...cap, 4.57, 5.29, -10.72, 0.055, '#68573f', 6)
  k.rod(...cap, -0.155, 3.107, -22.058, 0.055, '#68573f', 6)
  k.rod(...cap, 9.06, 3.19, -22.058, 0.055, '#68573f', 6)
  westLights(k)
}

const model: BuildingDetail = {
  id: 'w13989074',
  name: 'Jesus College Boat Club',
  aliases: ['Jesus College Boathouse'],
  view: [889.4, -753.1, 944.5, -772.2, 5.6],
  wall: brick.tint,
  roof: tile,
  eaves,
  roofRise: hip - eaves,
  mass(k, site) {
    const p = planOf(site, 5)
    onPlan(k, site, 5, slip, (grade) => {
      stores(k, p[0][0], grade)
      river(k, p[0][0])
      const west: Vec2 = [0.025, 10.84]
      for (const [a, b, openings] of [
        [west, p[5], [5.55]],
        [p[0], p[1], [5.32]],
        [p[1], west, [3.62, 11.94, 20.51]],
      ] as const) {
        on(k, a, b, (w) => {
          panel(k, 0, w, -0.39, split, 0, brick, 0, 0.8, 1)
          upper(k, w, [...openings])
        })
      }
      sheds(k, p)
      roofscape(k)
    })
    return true
  },
}
export default model
