import type { Kit } from '../kit'
import { block, bracket, disc, face, punched, rect, ring, sweep } from '../regional/judgeParts'
import {
  archDoor,
  bays,
  chimney,
  crossGable,
  dormer,
  elevation,
  merlons,
  polygon,
  prism,
  type Light,
} from '../regional/leysParts'
import { skin, stone, white } from '../regional/leysPeterhouse'
import {
  ashlar,
  ketton,
  mid,
  pale,
  panels,
  pediment,
  reveal,
  ribbon,
  sash,
  slope,
  surround,
  wall,
} from './peterhouse'
import type { BuildingDetail } from './types'

// PET011 wraps two sides of Old Court. Its opposite faces are medieval
// rubble and patched brick beside Little St Mary's, and the 1826 Gothic
// screen to Gisborne Court. RCHME (1959), pp. 164–6, gives each sequence
// of openings. Photographs PA172709/10 show the ashlar towards Old Court.
const slate = 'slate:#818891',
  timber = '#5b6370',
  rubble = 'rubble:#ddcfaf',
  red = 'brick:#b38877'
const eaves = 7.32,
  ridge = 11.4,
  parapet = 8.03

function attic(k: Kit, x: number, whiteBrick = false) {
  const y = 8.08,
    top = 9.23
  dormer(k, x, [1.16, top - y], {
    eaves,
    slope: 1,
    back: y - eaves,
    finish: slate,
    paint: timber,
    rise: 0.52,
    lights: 3,
  })
  if (!whiteBrick)
    ribbon(
      k,
      [
        [x - 0.82, top],
        [x, top + 0.53],
        [x + 0.82, top],
      ],
      [
        [x - 0.82, top + 0.085],
        [x, top + 0.615],
        [x + 0.82, top + 0.085],
      ],
      -0.69,
      '#cbd1d3'
    )
}

function passage(k: Kit, c: number) {
  const r = 0.92,
    y = 2.09
  for (const s of [-1, 1]) {
    const x = c + s * 1.087
    block(k, [x - 0.157, x + 0.157], [-0.1, 3.14], [0, 0.111], ashlar, 'flr')
    for (const h of [0.14, y - 0.08]) k.box(x, h, 0.047, 0.388, 0.155, 0.24, pale)
    bracket(k, x, 0.258, [2.73, 3.28], [0.11, 0.32], reveal)
  }
  ring(k, c, y, 0.071, r, r + 0.18, ashlar, 12, Math.PI)
  pediment(k, c, 3.34, 2.76, 0.55, ashlar, 0.33)
  // Recessed gate on the mapped route between Old Court and Gisborne.
  rect(k, c - r, c + r, 0, 3.02, -0.36, '#211e1c')
  panels(k, c, 0.06, r * 2, 2.03, -0.33, 3, '#423931', '#251f1b')
  ring(k, c, y, -0.29, r - 0.09, r, '#524839', 10, Math.PI)
  for (let i = 1; i < 8; i++) {
    const a = (Math.PI * i) / 8
    k.box(c + 0.426 * Math.cos(a), y + 0.426 * Math.sin(a), -0.284, 0.865, 0.032, 0.047, '#706957', 0, 0, a)
  }
  k.box(c, 0.022, -0.098, 1.99, 0.135, 0.59, ashlar)
}

function court(k: Kit, w: number, base: number, side: 'west' | 'north' | 'hall', axis = w / 2) {
  const west = side === 'west',
    north = side === 'north'
  const n = west ? 11 : north ? 19 : 3,
    pitch = w / n
  const high = { y: 4.43, w: 1.07, h: 1.93 }
  const low = { y: 1.11, w: 1.07, h: 1.88 }
  const entrance = { y: 0.094, w: 1.36, h: 2.69 }
  const gate = { y: 0.01, w: 1.84, h: 3, rise: 0.92, steps: 12 }
  // Keep the three projecting bays centred on the private path through
  // the west range. Only the four bays either side absorb the offset.
  const edge = (i: number) => i * pitch + ((axis - w / 2) * Math.min(i, n - i, 4)) / 4
  for (let i = 0; i < n; i++) {
    const c = (edge(i) + edge(i + 1)) / 2
    const centre = west && i === 5,
      door = north ? [3, 10, 17].includes(i) : !west && i === 1
    const first = centre ? gate : door ? entrance : low
    const front = west && i >= 4 && i <= 6 ? 0.072 : 0
    k.at(0, 0, front, 0, () => {
      const span: [number, number] = [edge(i), edge(i + 1)]
      punched(k, span, [base, parapet], 0, c, [first, high], ketton, centre ? 0.36 : 0.17, reveal)
      surround(k, c, high, ashlar)
      sash(k, c, high, centre ? -0.36 : -0.17)
      if (centre) passage(k, c)
      else if (door) {
        for (const x of [c - 0.752, c + 0.752])
          block(k, [x - 0.071, x + 0.071], [0, 2.96], [0, 0.08], ashlar, 'flr')
        block(k, [c - 0.887, c + 0.887], [2.78, 3.04], [0, 0.128], ashlar, 'flrtu')
        panels(k, c, 0.094, 1.36, 2.45, -0.17, 3, '#463931', '#25201c')
        rect(k, c - 0.68, c + 0.68, 2.54, 2.8, -0.17, 'glass:#354153')
        k.box(c, 0.04, 0, 1.56, 0.13, 0.35, pale)
      } else {
        surround(k, c, low, ashlar)
        sash(k, c, low, -0.17)
        block(k, span, [base, 0.25], [0, 0.074], ashlar, 'ft')
        if (i % 3 === 1) rect(k, c - 0.15, c + 0.15, 0.067, 0.208, 0.084, '#4f4941')
      }
    })
  }
  sweep(
    k,
    0,
    w,
    [
      [0, 7.02],
      [0.076, 7.13],
      [0.145, 7.13],
      [0.145, 7.24],
      [0.266, 7.34],
      [0.266, 7.49],
      [0, 7.55],
    ],
    ashlar
  )
  block(k, [0, w], [parapet - 0.103, parapet], [-0.27, 0.097], pale, 'ftub')
  if (west) {
    for (const x of [edge(4), edge(7)])
      block(k, [x - 0.08, x + 0.08], [base, parapet], [0, 0.078], ashlar, 'flr')
    pediment(k, axis, parapet, 3 * pitch + 0.22, 1.51, ashlar, 0.336)
    disc(k, axis, 8.51, 0.299, 0.365, 'glass:#384049', 18)
    ring(k, axis, 8.51, 0.344, 0.322, 0.45, pale, 18)
    for (const x of bays(0, w, 9)) attic(k, x)
  } else for (const x of bays(0, w, north ? 15 : 2)) attic(k, x)
}

// The blocked lights and changes from one to two and three mullions are
// kept in order from the measured survey. Widths and centres are estimates.
function churchyard(k: Kit, w: number, base: number) {
  function row(low: number, top: number, xs: number[], lights: number[], ground: boolean) {
    xs.forEach((c, i) => {
      const a = i ? (xs[i - 1] + c) / 2 : 0,
        b = i + 1 === xs.length ? w : (c + xs[i + 1]) / 2
      const n = Math.abs(lights[i]),
        width = 0.54 * n + 0.16
      const y = (ground ? 1.31 : 4.35) + (i % 3) * 0.114,
        h = ground ? 1.38 : 1.5
      const l = c - width / 2,
        r = c + width / 2
      const finish = c < 25 ? red : rubble
      const patch = (ground && i >= 13) || (!ground && i === 13)
      const cut = (u: number, v: number, f: string) => rect(k, u, v, low, top, 0, f)
      if (a < 25 && b > 25) {
        if (c < 25) cut(25, b, rubble)
        else cut(a, 25, red)
      }
      const edge: [number, number] = [c < 25 ? a : Math.max(25, a), c < 25 ? Math.min(b, 25) : b]
      // Rectangular patches in the rubble are replacements round timber casements.
      const span: [number, number] = patch ? [l - 0.24, r + 0.24] : edge
      if (patch) {
        cut(edge[0], span[0], finish)
        cut(span[1], edge[1], finish)
      }
      punched(k, span, [low, top], 0, c, [{ y, w: width, h }], patch ? red : finish, 0.16, ashlar)
      const tint = patch ? '#604e3b' : ashlar
      const step = width / n
      for (let j = 0; j < n; j++) {
        const u = l + j * step
        const blocked = lights[i] < 0 || (ground && i === 4 && j < 2) || (ground && i === 9 && j === 0)
        rect(k, u, u + step, y, y + h, -0.16, blocked ? finish : 'leaded:#434c51')
        if (j) block(k, [u - 0.048, u + 0.048], [y, y + h], [-0.16, -0.034], tint, 'flr')
        if (!ground && !patch)
          ring(k, u + step / 2, y + h - step / 2, -0.045, step / 2 - 0.063, step / 2, tint, 6, Math.PI)
      }
      if (patch) rect(k, l, r, y + h * 0.61, y + h * 0.61 + 0.087, -0.048, tint)
      block(k, [l - 0.112, r + 0.112], [y - 0.09, y], [ground ? 0 : -0.16, 0.11], ashlar, 'flrt')
      block(k, [l - 0.17, r + 0.17], [y + h, y + h + 0.09], [0, 0.13], ashlar, 'flrtu')
      if (ground)
        for (const x of [l - 0.124, r + 0.124]) rect(k, x - 0.05, x + 0.05, y + h - 0.22, y + h, 0.062, ashlar)
    })
  }
  row(
    base,
    3.56,
    [2, 5.4, 8.3, 11.2, 14.7, 18.2, 22.25, 27.1, 30.9, 34.3, 38.7, 41.7, 44.7, 48.3, 51.9],
    [-1, -1, 2, -2, 3, 2, 2, 2, 2, 3, 2, 2, 1, 2, 2],
    true
  )
  row(
    3.56,
    eaves,
    [
      1.84, 4.91, 7.63, 10.69, 13.41, 16.28, 18.94, 21.65, 24.15, 27.4, 30.18, 33.7, 36.94, 39.79, 42.33, 44.27,
      45.68, 50.9,
    ],
    [2, 2, 1, 2, 2, 2, 1, -1, -2, 1, -1, 2, 2, 1, 2, 1, 1, 3],
    false
  )
  block(k, [0, w], [base, 0.46], [0, 0.103], reveal, 'ft')
  block(k, [0, w], [eaves - 0.09, eaves], [0, 0.115], '#606062', 'ftu')
  // The remnant of an earlier passage between the windows. The stack
  // to its east is carried above the path on a corbel.
  ring(k, 36.49, 1.86, 0.039, 0.75, 0.97, ashlar, 10, Math.PI)
  for (const c of [35.63, 37.35]) rect(k, c - 0.108, c + 0.108, 0.47, 1.86, 0.046, ashlar)
  for (const x of [6.34, 19.98, 28.91, 35.65, 46.9]) {
    const y = x === 35.65 ? 2.26 : base
    block(k, [x - 0.362, x + 0.362], [y, eaves], [0, 0.187], red, 'flr')
    if (y > 0) bracket(k, x, 0.714, [1.88, y], [0, 0.187], ashlar)
    chimney(k, x, -0.28, [7.19, 12.22 + (x % 3) * 0.213], red, 2, 0.88)
  }
  for (const x of bays(0.9, w - 0.25, 11)) attic(k, x)
}

function stepGable(k: Kit, x: number, r: number) {
  for (let i = 0; i < 4; i++) {
    const h = 7.32 + i * 0.496,
      half = r * (1 - i * 0.21)
    block(k, [x - half, x + half], [h, h + 0.45], [-0.36, 0.023], white, 'flrb')
    block(k, [x - half - 0.06, x + half + 0.06], [h + 0.45, h + 0.511], [-0.39, 0.08], stone, 'flrtb')
  }
  face(
    k,
    [
      [x - 0.358, 8.65, 0.085],
      [x - 0.324, 8.205, 0.085],
      [x, 7.994, 0.085],
      [x + 0.324, 8.205, 0.085],
      [x + 0.358, 8.65, 0.085],
    ],
    stone
  )
  for (const u of [x - r + 0.22, x + r - 0.22]) {
    prism(k, polygon(u, -0.145, 0.361), [-0.25, 9.85], white)
    for (const y of [3.28, 6.84, 9.74]) prism(k, polygon(u, -0.145, 0.405), [y, y + 0.15], stone, stone)
    for (const s of [-1, 1]) k.box(u + s * 0.195, 10.03, -0.125, 0.17, 0.325, 0.52, stone)
  }
}

function gisborne(k: Kit, w: number, base: number) {
  const opening = (at: number[], level: number, single = false): Light => ({
    at,
    y: level ? 4.19 : 1.03,
    h: level ? 1.97 : 1.65,
    w: single ? 0.586 : 1.19,
    lights: single ? 1 : 2,
    rise: level ? 0.504 : 0,
    rails: [0.59],
  })
  const end = 4.54,
    middle = 2.42,
    c = w / 2
  for (const s of [-1, 1]) {
    const x = s === -1 ? end / 2 : w - end / 2
    elevation(
      k,
      [x - end / 2, x + end / 2],
      [base, eaves],
      [{ y: 4.14, h: 1.91, w: 1.765, at: [x], lights: 3, rails: [0.62] }],
      skin
    )
    archDoor(k, x, 0.05, 1.645, 2.72, '#373632', stone)
    stepGable(k, x, end / 2)
    const span: [number, number] = s === -1 ? [end, c - middle] : [c + middle, w - end]
    const v = (span[0] + span[1]) / 2,
      narrow = 0.552
    for (const u of [span[0], v + narrow]) {
      const a: [number, number] = [u, u === span[0] ? v - narrow : span[1]]
      const pair = [(a[0] + a[1]) / 2]
      elevation(k, a, [base, eaves], [opening(pair, 0), opening(pair, 1)], skin)
    }
    elevation(k, [v - narrow, v + narrow], [base, eaves], [opening([v], 0, true), opening([v], 1, true)], skin)
    merlons(k, span, eaves, { wall: white, cap: stone, pitch: 1.28, high: 0.6 })
    for (const u of [v - 1.44, v + 1.44]) attic(k, u, true)
  }
  const pair = [c - 1.19, c + 1.19]
  k.at(0, 0, 0.085, 0, () => {
    elevation(k, [c - middle, c + middle], [base, eaves], [opening(pair, 0), opening(pair, 1)], skin)
    crossGable(k, {
      x: c,
      w: middle * 2,
      y: eaves,
      apex: 9.65,
      eaves,
      slope: 1.075,
      finish: slate,
      wall: white,
      cope: stone,
    })
    bracket(k, c, 0.47, [4.3, 4.74], [0, 0.209], stone)
    rect(k, c - 0.27, c + 0.27, 4.74, 6.55, 0.04, reveal)
    ring(k, c, 6.34, 0.118, 0.27, 0.395, stone, 8, Math.PI)
    k.cyl(c, 6.984, 0.084, 0, 0.398, 0.84, stone, 6)
    for (const u of [c - middle, c + middle]) prism(k, polygon(u, -0.084, 0.19), [6.88, 8.28], stone, stone)
    k.box(c, 9.76, -0.25, 1.04, 0.78, 0.87, stone)
    for (const x of [c - 0.254, c + 0.254]) {
      prism(k, polygon(x, -0.25, 0.27), [10.08, 12.79], white)
      prism(k, polygon(x, -0.25, 0.315), [12.71, 12.96], stone, stone)
    }
  })
}

export default {
  id: 'w23470484',
  name: 'Peterhouse Old Court north and west ranges',
  view: [52.989, 358.94, 43.001, 335.565, 4.75],
  wall: ketton,
  roof: slate,
  eaves: 8,
  roofRise: 3.4,
  mass(k, site) {
    const p = site.points
    if (p.length !== 25) return false
    wall(k, site, 18, 14, (w, base) => court(k, w, base, 'north'))
    const passageAxis = Math.hypot(p[22][0] - p[20][0], p[22][1] - p[20][1])
    wall(k, site, 22, 18, (w, base) => court(k, w, base, 'west', passageAxis))
    wall(k, site, 24, 22, (w, base) => court(k, w, base, 'hall'))
    wall(k, site, 11, 10, (w, base) => churchyard(k, w, base))
    wall(k, site, 10, 6, (w, base) => {
      rect(k, 0, w, base, eaves, 0, rubble)
      archDoor(k, 8.84, 0.07, 1.19, 2.34, '#4a3931', ashlar)
      for (const x of [5.2, 8.79]) attic(k, x)
    })
    wall(k, site, 6, 2, (w, base) => gisborne(k, w, base))
    wall(k, site, 2, 0, (w, base) => {
      rect(k, 0, w, base, eaves, 0, red)
      for (const x of bays(0, w, 4)) {
        rect(k, x - 0.636, x + 0.636, 4.38, 6.19, 0.034, ashlar)
        sash(k, x, { y: 4.485, w: 1.048, h: 1.57 }, 0.047)
      }
      for (const x of [4.2, 8.9, 12.74]) attic(k, x)
    })
    wall(k, site, 14, 11, (w, base) => {
      rect(k, 0, w, base, eaves, -0.026, ketton)
      face(
        k,
        [
          [0, eaves, -0.026],
          [w, eaves, -0.026],
          [w / 2, ridge, -0.026],
        ],
        red
      )
      archDoor(k, 1.27, 0.05, 1.04, 2.28, '#453832', ashlar)
    })
    wall(k, site, 0, 24, (w, base) => {
      rect(k, 0, w, base, eaves, -0.03, rubble)
      face(
        k,
        [
          [0, eaves, -0.03],
          [w, eaves, -0.03],
          [w / 2, ridge, -0.03],
        ],
        red
      )
    })

    // Three joined slate ridges. Valleys land at the two inner corners,
    // and the shorter return meets the Hall at the mapped party line.
    const nw = mid(p[10], p[18]),
      ne = mid(p[11], p[14]),
      sw = mid(p[2], p[22]),
      se = mid(p[0], p[24])
    slope(k, [p[11], p[10]], [nw, ne], eaves, ridge, slate)
    slope(k, [p[18], p[14]], [ne, nw], eaves, ridge, slate)
    slope(k, [p[10], p[2]], [sw, nw], eaves, ridge, slate)
    slope(k, [p[22], p[18]], [nw, sw], eaves, ridge, slate)
    slope(k, [p[2], p[0]], [se, sw], eaves, ridge, slate)
    slope(k, [p[24], p[22]], [sw, se], eaves, ridge, slate)
    for (const [a, b] of [
      [nw, ne],
      [nw, sw],
      [sw, se],
    ])
      k.rod(a[0], ridge, a[1], b[0], ridge, b[1], 0.069, '#c6c6bf', 6)
    return true
  },
} satisfies BuildingDetail
