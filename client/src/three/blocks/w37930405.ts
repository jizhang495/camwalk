import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { block, bracket, deck, face, onSide, punched, rect, sweep } from '../regional/judgeParts'
import { bays, chimney, mix, prism } from '../regional/leysParts'
import { ashlar, greyLead, joinery, mid, pale, panels, sash, slope, wall } from './peterhouse'
import type { BuildingDetail } from './types'

// The Lodge of 1702 faces across Trumpington Street. The upper-floor sash
// pattern, basement lights, returning quoins and eaves follow P9062399.
// RCHME, pp. 166–7, distinguishes the two stone bands from the brick band
// towards the Hostel and describes the lower addition to the north.
const brick = 'brick:#b78269',
  headers = 'brick:#b16149',
  tile = 'slate:#967466',
  dressed = 'portland:#dac9aa',
  paint = '#edece7',
  iron = '#44474a'
const eaves = 12.2,
  ridge = 14,
  annex = 8.82
const windows = [
  { y: 1.92, w: 1.1, h: 2.48 },
  { y: 5.73, w: 1.1, h: 2.46 },
  { y: 9.57, w: 1.1, h: 1.78 },
]

function corner(k: Kit, x: number, dir: number, h: number, reverse: boolean) {
  const count = Math.round((h - 1.33) / 0.33)
  for (let i = 0; i < count; i++) {
    const y = 1.05 + (i * (h - 1.33)) / count
    const far = x + dir * ((i + Number(reverse)) % 2 ? 0.36 : 0.586)
    rect(k, Math.min(x, far), Math.max(x, far), y, y + 0.308, 0.052, dressed)
  }
}

function cornice(k: Kit, w: number, h: number, ends: Vec2, side: 'south' | 'street' | 'other' = 'other') {
  sweep(
    k,
    0,
    w,
    [
      [0, h - 0.48],
      [0.09, h - 0.39],
      [0.1, h - 0.21],
      [0.41, h - 0.21],
      [0.49, h - 0.12],
      [0.49, h],
      [0, h],
    ],
    '#d3d0c6',
    ends
  )
  for (const c of bays(0, w, Math.max(1, Math.round(w / 0.53))))
    bracket(k, c, 0.124, [h - 0.407, h - 0.207], [0.079, 0.391], joinery)
  if (side === 'south') {
    block(k, [0, w], [8.51, 8.7], [0, 0.062], headers, 'ftu')
    return
  }
  for (const y of side === 'street' ? [4.79, 8.74] : [1.04, 4.79, 8.74])
    block(k, [0, w], [y - 0.151, y], [0, 0.074], dressed, 'ftu')
}

function windowFrame(k: Kit, c: number, level: number) {
  const o = windows[level],
    x = c - o.w / 2,
    u = c + o.w / 2,
    y = o.y + o.h
  sash(k, c, o, -0.075, level === 2 ? 4 : 6, paint)
  if (level < 2) {
    face(
      k,
      [
        [x, y, 0.014],
        [u, y, 0.014],
        [u + 0.135, y + 0.27, 0.014],
        [x - 0.135, y + 0.27, 0.014],
      ],
      headers
    )
  }
  rect(k, x - 0.04, x, o.y, y, 0.021, paint)
  rect(k, u, u + 0.04, o.y, y, 0.021, paint)
  block(k, [x - 0.07, u + 0.07], [o.y - 0.078, o.y], [level ? -0.075 : 0, 0.103], ashlar, 'flrtu')
  if (level === 0) {
    rect(k, x + 0.075, u - 0.075, 0.435, 0.728, 0.015, '#4e3b31')
    rect(k, x, u, 0.73, 0.855, 0.016, headers)
    for (let j = -2; j <= 2; j++) rect(k, c + j * 0.18 - 0.013, c + j * 0.18 + 0.013, 0.432, 0.728, 0.035, iron)
  }
}

function doorway(k: Kit, c: number) {
  const outer = 0.834
  for (let i = 0; i < 6; i++) {
    const front = 0.19 - i * 0.218
    block(
      k,
      [c - outer, c + outer],
      [i * 0.185 - 0.016, (i + 1) * 0.185],
      [front - 0.226, front],
      dressed,
      'ft'
    )
  }
  panels(k, c, 1.1, 1.456, 2.88, -1.139, 4, '#353432', '#1d1a1a')
  rect(k, c - outer, c + outer, 1.084, 4.01, -1.18, '#4d4138')
  for (const m of [-1, 1]) {
    const x = c + m * (outer + 0.072)
    block(k, [x - 0.073, x + 0.073], [-0.08, 4.11], [-0.01, 0.095], ashlar, 'flr')
    rect(k, x - 0.026, x + 0.026, 0.13, 4.064, 0.107, pale)
  }
  block(k, [c - 1.02, c + 1.02], [4.006, 4.186], [0, 0.11], pale, 'flrtu')
  block(k, [c - 1.06, c + 1.06], [4.186, 4.25], [0, 0.224], dressed, 'flrtu')
  k.box(c, 2.55, -1.077, 0.026, 2.866, 0.056, '#1f1f1f')
}

function front(k: Kit, w: number, base: number, count: number, street: boolean) {
  const h = count === 2 ? annex : eaves
  const pitch = (w - 0.61) / count
  bays(0.305, w - 0.305, count).forEach((c, i) => {
    const centre = street && i === 3
    const span: [number, number] = [i === 0 ? 0 : c - pitch / 2, i === count - 1 ? w : c + pitch / 2]
    const first = centre ? { y: 0, w: 1.668, h: 4.01 } : windows[0]
    punched(k, span, [base, 5.18], 0, c, [first], brick, centre ? 1.18 : 0.075, centre ? dressed : brick)
    if (centre) doorway(k, c)
    else windowFrame(k, c, 0)
    const upper = windows.slice(1, h === annex ? 2 : 3)
    punched(k, span, [5.18, h], 0, c, upper, brick, 0.075)
    for (let j = 1; j <= upper.length; j++) windowFrame(k, c, j)
  })
  corner(k, 0, 1, h, false)
  corner(k, w, -1, h, false)
  // Stop the plinth at the steps.
  if (street) {
    for (const [a, b] of [
      [0, w / 2 - 0.84],
      [w / 2 + 0.84, w],
    ])
      block(k, [a, b], [0.88, 1.066], [0, 0.093], dressed, 'ftu')
  }
  cornice(k, w, h, [1, 1], street ? 'street' : 'other')
  if (!street && count === 5) block(k, [w / 2 - 0.58, w / 2 + 0.58], [8.55, 8.78], [0.074, 0.105], pale, 'ftu')
}

function flank(k: Kit, w: number, base: number, xs: number[], south: boolean, low = false) {
  const h = low ? annex : eaves
  if (!xs.length) rect(k, 0, w, base, h, 0, brick)
  xs.forEach((c, i) => {
    const a = i ? (xs[i - 1] + c) / 2 : 0,
      b = i + 1 === xs.length ? w : (c + xs[i + 1]) / 2
    const levels = low ? [0, 1] : south && i === 0 ? [2] : [0, 1, 2]
    punched(
      k,
      [a, b],
      [base, h],
      0,
      c,
      levels.map((j) => windows[j]),
      brick,
      0.075
    )
    levels.forEach((j) => windowFrame(k, c, j))
  })
  cornice(k, w, h, [1, 1], south ? 'south' : 'other')
  corner(k, 0, 1, h, true)
  corner(k, w, -1, h, true)
  const x = south ? 0.78 : w - 0.77
  k.rod(x, base, 0.087, x, h - 0.28, 0.087, 0.061, iron, 8)
}

export default {
  id: 'w37930405',
  name: 'Peterhouse Master’s Lodge street elevation',
  view: [106.069, 322.424, 119.522, 314.685, 5.49],
  wall: brick,
  roof: tile,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 18) return false
    wall(k, site, 0, 2, (w, b) => front(k, w, b, 7, true))
    wall(k, site, 2, 5, (w, b) => flank(k, w, b, [1.98], true))
    wall(k, site, 10, 11, (w, b) => flank(k, w, b, [1.53, 4.17, 6.81], true))
    wall(k, site, 11, 12, (w, b) => front(k, w, b, 5, false))
    wall(k, site, 13, 15, (w, b) => front(k, w, b, 2, false))
    wall(k, site, 15, 16, (w, b) => flank(k, w, b, [1.43, 3.33], false, true))
    wall(k, site, 16, 17, (w, b) => flank(k, w, b, [], false, true))
    wall(k, site, 17, 0, (w, b) => flank(k, w, b, [1.57, 3.46, 7.33], false))

    // Short returns of the central stair and stack. The tall outer pier
    // runs into the roof whilst the recess behind is finished in lead.
    for (const i of [5, 6, 7, 8, 9, 12])
      wall(k, site, i, i + 1, (w, base) => {
        rect(k, 0, w, base, eaves, 0, brick)
        if (i === 8)
          for (const y of [2.01, 5.72, 9.64]) sash(k, w / 2, { y, h: 1.69, w: 0.79 }, 0.027, 4, paint, 2)
      })
    const stack = [p[5], p[6], p[7], p[8]]
    prism(k, stack, [eaves, 14.47], brick, dressed)
    for (const t of [0.28, 0.51, 0.74]) {
      const [x, z] = mix(mid(p[5], p[8]), mid(p[6], p[7]), t)
      k.cyl(x, 14.69, z, 0.109, 0.13, 0.48, '#a57960', 6)
    }

    // Two hipped roofs, linked by a short valley above the stair. The
    // lower north wing returns into the offset in the garden elevation.
    const q = mix(p[17], p[5], 0.308)
    const roof = (a: Vec2, b: Vec2, c: Vec2, d: Vec2, y: number, top: number) => {
      const h = mid(a, d),
        v = mid(b, c),
        l = mix(h, v, 0.255),
        r = mix(h, v, 0.745)
      slope(k, [a, b], [r, l], y, top, tile)
      slope(k, [b, c], [r], y, top, tile)
      slope(k, [c, d], [l, r], y, top, tile)
      slope(k, [d, a], [l], y, top, tile)
    }
    roof(p[0], p[2], p[5], p[17], eaves, ridge)
    roof(p[11], p[12], q, p[10], eaves, ridge)
    deck(k, [p[12], p[13], q], eaves, greyLead)
    deck(k, [q, p[5], p[8], p[9], p[10]], eaves, greyLead)
    onSide(k, p[13], q, (w) => rect(k, 0, w, annex, eaves, 0, brick))
    onSide(k, q, p[17], (w) => rect(k, 0, w, annex, eaves, 0, brick))
    const extension = [p[13], p[15], p[16], p[17], q]
    const peak = mid(p[13], p[17])
    extension.forEach((a, i) => slope(k, [a, extension[(i + 1) % 5]], [peak], annex, 10.38, tile))
    onSide(k, p[0], p[2], () => chimney(k, 3.47, -4.34, [13.28, 14.78], brick, 3, 0.88))
    return true
  },
} satisfies BuildingDetail
