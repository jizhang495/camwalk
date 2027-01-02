import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { windowGlass } from '../../wallPanel'
import { lights, onFront, opening, pitch, ridge, sill, verge, wall, type Opening } from '../gwydirParts'
import { coat, sheet } from '../homeFinish'
import { stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { boardFence, pave, shrub } from '../placeParts'
import { thicket } from '../ruralParts'
import { at, beds, beech, side, west } from './plans/ashvaleMews'

// Two pairs at Ashvale face the path alongside Arbury Road. Each
// entrance sits to the right. The deeper pair has different windows.
// Nos. 15–17 in a July 2017 brochure, no capture date supplied.
// https://media.onthemarket.com/properties/3964296/doc_0_0.pdf#page=1
// Nos. 19 and 21 in undated photographs from the listings of 2025
// and 2008–16 respectively. Keep the clipped beech in summer foliage.
// https://www.rightmove.co.uk/house-prices/details/17c4f5cb-5d0a-4dbc-a824-9ad749b1aaa0
// https://www.rightmove.co.uk/house-prices/details/752fdb10-14e2-4ebb-ad07-104eca823e6c
// EA 1 m last returns, TL4560. A ridge around 7.35 m, eaves near 5.2 m,
// low planting with gaps facing the public path and a low wing behind
// no. 15. Rear openings, side fence and garden planting are estimates.
const brick = coat('brick:#c49369:#b79875:0.66')
const tiles = coat('concrete:#685f57')
const white = '#eceae3'
const trim = '#dedbd2'
const eaves = 5.24,
  high = 7.35
const steel = 'metal:#959289'

// A wide opening light sits between narrow fixed panes. The upper vents
// tilt under the head, leaving a strip of shadow below their bottom rails.
function casement(k: Kit, o: Opening, split: boolean, ajar: boolean, seed: number) {
  const { x, w, low, top, deep } = o
  const l = x - w / 2,
    r = x + w / 2,
    z = -deep,
    y = (top + low) / 2
  const twin = !split && low < 3
  const mid = split ? w * 0.51 : twin ? 0 : w * 0.64
  const a = split ? x - mid / 2 : l,
    b = x + mid / 2
  sheet(k, l, r, low, top, z, white)
  function pane(u: number, v: number, lo: number, hi: number, n: number) {
    windowGlass(
      k,
      (u + v) / 2,
      (lo + hi) / 2,
      z + 0.008,
      v - u - 0.067,
      hi - lo - 0.067,
      n,
      false,
      low > 3 ? 'glass:#92928c' : 'glass:#454642'
    )
  }
  if (split) pane(l + 0.021, a, low, top, seed + 1)
  const bar = top - 0.308
  if (twin) {
    pane(b, r - 0.021, low, bar, seed + 3)
    pane(b, r - 0.021, bar, top, seed + 4)
    k.box((b + r) / 2, bar, z + 0.038, r - b, 0.055, 0.088, white)
  } else pane(b, r - 0.021, low, top, seed + 3)
  pane(a, b, low, bar, seed)
  for (const p of split ? [l + 0.028, a, b, r - 0.028] : [l + 0.028, b, r - 0.028])
    k.box(p, y, z + 0.039, 0.059, top - low, 0.078, white)
  for (const h of [low + 0.029, top - 0.029]) k.box(x, h, z + 0.04, w, 0.057, 0.078, white)
  k.box((a + b) / 2, bar, z + 0.038, b - a, 0.055, 0.088, white)
  sheet(k, a + 0.026, b - 0.026, bar + 0.024, top - 0.024, z + 0.009, '#2a2926')
  const height = top - bar - 0.037,
    tilt = ajar ? 0.39 : 0
  k.at((a + b) / 2, top - 0.021, z + 0.021, 0, () => {
    const out = height * Math.sin(tilt),
      down = height * Math.cos(tilt)
    k.box(0, -down / 2, out / 2, b - a - 0.039, height, 0.044, 'glass:#585957', -tilt)
    for (const s of [-1, 1])
      k.box((s * (b - a - 0.077)) / 2, -down / 2, out / 2, 0.044, height, 0.067, white, -tilt)
    k.box(0, -down + 0.018, out, b - a - 0.04, 0.044, 0.067, white, -tilt)
  })
  sill(k, o, trim, 0.073, 0.043, 0.046)
}

function frontDoor(k: Kit, o: Opening, right: boolean) {
  const { x, w, low, top, deep } = o
  const leaf = right ? white : '#822e28'
  const u = x - (right ? 0.216 : 0.094)
  lights(k, o, { frame: white, parts: 1, glass: 'glass:#474e4c' })
  k.box(u, (top + low) / 2, 0.058 - deep, 0.957, top - low - 0.094, 0.046, leaf)
  const h = right ? 0.744 : 1.023
  k.box(u, 1.446, 0.096 - deep, 0.487, h + 0.064, 0.04, right ? trim : '#aa6751')
  k.box(u, 1.447, 0.121 - deep, 0.423, h, 0.023, 'glass:#52514a')
  k.box(u, 0.53, 0.089 - deep, 0.716, 0.604, 0.02, leaf)
  if (!right) k.box(u, 0.814, 0.123 - deep, 0.263, 0.056, 0.024, 'metal:#cfa864')
  k.box(u + 0.386, 1.03, 0.139 - deep, 0.044, 0.135, 0.078, steel)
  k.box(x, 0.052, 0.065, w, 0.119, 0.416, brick.tint)
}

// The pair at 19 and 21 has one top-hung light on the right side of
// each window. The central bedroom has a much narrower fixed pane.
function vent(k: Kit, o: Opening, fraction: number, seed: number) {
  const { x, w, low, top, deep } = o
  const left = x - w / 2,
    right = x + w / 2,
    mullion = left + w * fraction
  const bar = top - 0.304
  lights(k, o, { parts: 1, frame: white })
  const pane = (a: number, b: number, h: number, n: number) =>
    windowGlass(
      k,
      (a + b) / 2,
      (low + h) / 2,
      0.011 - deep,
      b - a - 0.067,
      h - low - 0.067,
      n,
      false,
      low > 3 ? 'glass:#858886' : 'glass:#695f56'
    )
  pane(left + 0.021, mullion, top, seed)
  pane(mullion, right - 0.021, bar, seed + 1)
  k.box(mullion, (low + top) / 2, 0.041 - deep, 0.072, top - low, 0.079, white)
  k.box((mullion + right) / 2, bar, 0.044 - deep, right - mullion, 0.065, 0.083, white)
  sill(k, o, trim, 0.073, 0.043, 0.046)
}

function screen(k: Kit, o: Opening) {
  const { x, w, low, top, deep } = o
  lights(k, o, { parts: 1, frame: white, glass: 'glass:#6b644f' })
  k.box(x + 0.117, (low + top) / 2, 0.059 - deep, 0.12, top - low, 0.109, white)
  k.box(x, 1.087, 0.062 - deep, w, 0.115, 0.108, white)
  k.box(x - w / 2 + 0.06, 1.167, 0.121 - deep, 0.068, 0.16, 0.047, steel)
  k.box(x, 0.052, 0.065, w, 0.119, 0.416, brick.tint)
}

// Small diamond trellises on either side of the living room at no. 21.
function trellis(k: Kit, x: number) {
  for (const s of [-1, 1]) {
    const z = 0.041 + s * 0.013
    for (let i = 0; i < 6; i++) {
      const y = 0.161 + 0.286 * i
      k.rod(x - s * 0.23, y, z, x + s * 0.23, y + 0.51, z, 0.017, '#8c6550', 4)
    }
  }
}

function dish(k: Kit, x: number, y: number, z: number, yaw: number, tint: string) {
  k.at(x, y, z, yaw, () => {
    k.box(0, -0.113, 0.119, 0.045, 0.047, 0.242, '#353435')
    k.ball(0, 0, 0.264, 0.219, 0.197, 0.035, tint)
    k.rod(0, -0.172, 0.269, 0, -0.103, 0.611, 0.014, steel, 5)
    k.box(0, -0.088, 0.621, 0.067, 0.069, 0.089, '#353435')
  })
}

function front(k: Kit, w: number, no: number, bays: Opening[], door: Opening) {
  const [lower, first, second] = bays
  if (no < 19) {
    casement(k, lower, no === 15, false, no === 15 ? 4 : 8)
    casement(k, first, no === 15, true, 5)
    casement(k, second, false, no === 15, 2)
    frontDoor(k, door, no === 15)
  } else {
    vent(k, lower, 0.5, no)
    vent(k, first, 0.5, no + 2)
    vent(k, second, 0.31, no + 4)
    if (no === 19) screen(k, door)
    else {
      frontDoor(k, door, true)
      trellis(k, 0.403)
      trellis(k, 3.695)
      dish(k, 0.49, 4.58, 0, 0.79, '#4f4e50')
    }
  }
  const left = no === 21 ? 0.891 : 0.426,
    width = w - left - (no === 21 ? 0.25 : 0.43)
  for (let i = 0; i < 10; i++) {
    const y = 2.193 + 0.147 * i
    k.box(left + width / 2, y + 0.075, 0.076, width, 0.152, 0.056, 'matte:' + white, -0.112)
  }
  const a = first.x + first.w / 2,
    b = second.x - second.w / 2
  k.box((a + b) / 2, 4.273, 0.026, b - a, 1.19, 0.047, white)
  for (const x of [a + 0.031, b - 0.031]) k.box(x, 4.273, 0.053, 0.036, 1.17, 0.025, trim)
  if (no === 15 || no === 19) {
    k.cyl(0.01, 2.44, 0.121, 0.054, 0.054, 4.93, white, 8)
    k.rod(0.01, 4.83, 0.121, 0.01, 4.921, 0.408, 0.052, white, 8)
    if (no === 15)
      k.sign(w - 0.263, 1.302, 0.018, 0.157, 0.093, '15', 'transparent', '#725439', 0, {
        font: 'Arial,sans-serif',
        height: 0.99,
        border: false,
      })
  } else if (no === 17) {
    k.box((a + b) / 2, 4.553, 0.102, 0.202, 0.242, 0.119, '#e2d7ac')
    k.box((a + b) / 2, 4.416, 0.109, 0.106, 0.045, 0.098, '#9c4437')
  }
}

// Centre and width of the ground-floor window and the two upper
// windows, measured from the left edge and the right edge respectively.
const bays = {
  15: [
    [1.682, 2.397],
    [1.681, 2.508],
    [1.547, 2.24],
  ],
  17: [
    [2.044, 2.279],
    [1.681, 2.508],
    [1.547, 2.24],
  ],
  19: [
    [1.758, 2.65],
    [1.758, 2.65],
    [1.547, 2.24],
  ],
  21: [
    [2.084, 2.382],
    [2.084, 2.382],
    [1.203, 1.914],
  ],
} as const
function pair(no: keyof typeof bays) {
  const [[u, aWidth], [v, bWidth], [r, cWidth]] = bays[no]
  return (k: Kit, site: Feature) => {
    const right = no === 15 || no === 19
    onFront(k, site, 3, (s) => {
      const w = s.width,
        d = no < 19 ? 6.832 : 7.432
      const a: Vec2 = [0, 0],
        b: Vec2 = [w, 0],
        c: Vec2 = [right ? w : s.ring[1][0], -d],
        e: Vec2 = [right ? s.ring[2][0] : 0, -d]
      const bands: [number, typeof brick][] = [[high + 0.1, brick]]
      const windows = [
        opening(u, aWidth, 0.901, 2.204, 0.067),
        opening(v, bWidth, 3.666, 4.871, 0.052),
        opening(w - r, cWidth, 3.666, 4.871, 0.052),
      ]
      const door = opening(w - 1.184, 1.49, 0.124, 2.211, right ? 0.204 : 0.389)
      wall(k, s, a, b, { tops: eaves, bands, ops: [...windows, door] }, () => front(k, w, no, windows, door))
      const line: Vec2[] = [
        [0, eaves],
        [d / 2, high],
        [d, eaves],
      ]
      wall(k, s, right ? b : e, right ? c : a, { tops: line, bands }, () => verge(k, line, 0.054, white))
      const back = [opening(1.41, 1.86, 3.472, 4.872), opening(w - 1.33, 1.774, 3.625, 4.87)]
      if (no === 15) back.push(opening(1.037, 1.082, 0.097, 2.21))
      else back.push(opening(1.83, 2.451, 0.105, 2.21), opening(4.857, 1.36, 0.91, 2.21))
      wall(k, s, c, e, { tops: eaves, bands, ops: back }, () => {
        for (const o of back) lights(k, o, { frame: white, parts: 2 })
      })
      const roof = { eaves, run: d / 2, rise: high - eaves, paint: tiles, out: 0.354, trim: white }
      pitch(k, s, a, b, { ...roof, ends: right ? [0.054, 0.145] : [0.145, 0.054] })
      pitch(k, s, c, e, { ...roof, ends: right ? [0.145, 0.092] : [0.092, 0.145] })
      ridge(k, [0, high, -d / 2], [w, high, -d / 2], '#62574f')
      if (no === 19) dish(k, w, 7.27, -3.659, Math.PI / 2, '#d3cfc0')
      if (no === 15) {
        dish(k, w, 4.48, -0.46, Math.PI / 2, '#484642')
        // Single-storey rear extension described in the particulars.
        k.box(2.616, 1.316, -8.49, 3.104, 2.75, 3.342, brick.tint)
        k.box(2.616, 2.732, -8.49, 3.212, 0.12, 3.458, 'matte:#545250')
        k.at(2.616, 0, -10.161, Math.PI, () =>
          lights(k, opening(0, 1.84, 0.84, 2.21, 0), { frame: white, parts: 3 })
        )
      }
    })
  }
}

export default {
  homes: { w146483046: pair(15), w430051591: pair(17), w146483045: pair(19), w430051636: pair(21) },
  *paint(k) {
    for (const x of [-1.17, 4.79]) {
      pave(
        k,
        [at(x - 0.548, -0.1), at(x + 0.548, -0.1), at(x + 0.548, 4.55), at(x - 0.548, 4.55)],
        -0.008,
        'pavement:#b9afa1'
      )
    }
    boardFence(k, side, 1.68, '#574035')
    yield
    thicket(k, beds[0], 0.84, 0.94, { sprays: 3, rough: 0.13 })
    thicket(k, beds[1], 0.82, 0.76, { sprays: 3, rough: 0.13 })
    yield
    for (const [x, z, size] of [
      [-5.46, 0.91, 0.96],
      [-3.27, 1.12, 1.06],
      [-2.53, 1.94, 0.641],
      [1.13, 0.83, 0.48],
      [1.97, 0.77, 0.661],
      [5.801, 1.406, 0.839],
    ]) {
      shrub(k, ...at(x, z), size, '#687c39')
    }
    for (let i = 0; i < 9; i++) {
      const x = 0.43 + 0.397 * i,
        z = 0.47 + 0.146 * (i % 3)
      shrub(k, ...at(x, z), 0.34 + 0.063 * (i % 4), '#748339')
      if (i % 4 !== 3)
        stand(k, at(x, z), 0, () => {
          k.ball(0, 0.31 + 0.062 * (i % 4), 0, 0.069, 0.057, 0.067, '#d9ac3a')
        })
    }
    yield

    // The lawns are open to the public walk here, with the beech set
    // back to leave a path to the door of no. 19. The screen between
    // the gardens already includes a mapped bush in arburyWest.
    pave(
      k,
      [west(4.31, -0.1), west(5.25, -0.1), west(5.25, 5.81), west(4.31, 5.81)],
      -0.008,
      'pavement:#aea58d'
    )
    // The path from no. 21 bends between the conifer and the larger
    // shrub in the adjacent planting strip.
    pave(
      k,
      [
        west(-1.655, -0.1),
        west(-0.825, -0.1),
        west(-0.825, 2.307),
        west(-1.625, 3.217),
        west(-1.625, 5.81),
        west(-2.455, 5.81),
        west(-2.455, 2.903),
        west(-1.655, 1.993),
      ],
      -0.008,
      'pavement:#aea58d'
    )
    thicket(k, beech, 1.09, 2.37, {
      rough: 0.085,
      sprays: 6,
      core: ['#647437', '#727838'],
      tints: ['#819346', '#79843c', '#847235'],
    })
    for (const [x, z, size] of [
      [0.94, 1.12, 0.789],
      [2.28, 1.09, 0.95],
      [3.75, 2.02, 0.68],
      [5.87, 1.93, 1.21],
      [-5.21, 0.72, 0.74],
      [-4.42, 0.56, 0.91],
      [-3.61, 0.73, 0.996],
      [-3.13, 1.42, 0.57],
    ])
      shrub(k, ...west(x, z), size, '#6a7c42')
    yield
    stand(k, west(-2.19, 1.94), 0, () => {
      k.cyl(0, 0.45, 0, 0.08, 0.117, 1.01, '#614937', 6)
      leafyShrub(k, [0, 0.512, 0], 1.954, 2.217, foliage('#8d9f35'), {
        seed: 11,
        sides: 8,
        size: 0.33,
        cards: 103,
      })
    })
  },
} satisfies Place
