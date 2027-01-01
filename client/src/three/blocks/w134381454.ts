import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, sheet, soldiers, type Point } from '../regional/homeFinish'
import {
  along,
  board,
  door,
  eavesBoard,
  flags,
  lights,
  onFront,
  opening,
  pipe,
  ridge,
  sash,
  sill,
  slope,
  verge,
  wall,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { black, slates } from '../regional/norfolkWestParts'
import { clearPane } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// 75 Norfolk Street, at the end of Norfolk Terrace. The office has its own
// roof across the plot. The hall entrance is in the lower link on the lane.
// Capturing Cambridge, 11 Sep 2020
// https://capturingcambridge.org/petersfield/norfolk-street/75-norfolk-street/
const office = 8.124,
  lobby = 10.991
const eaves = 5.951,
  peak = 7.938
const brick = { tint: 'mixedStock:#ffefe1:#a18976:0.79', scale: 1, gain: 1.189 }
const head = coat('gault:#9d7b5b:#ae967a:1')
const bands: [number, typeof brick][] = [[10, brick]]

function upright(k: Kit, { x, w, top }: Opening) {
  const a = x - w / 2 - 0.019,
    b = x + w / 2 + 0.019
  soldiers(
    k,
    [
      [a, top, 0.012],
      [b, top, 0.012],
      [b, top + 0.215, 0.012],
      [a, top + 0.215, 0.012],
    ],
    head,
    0.215,
    a,
    b
  )
  k.box(x, top - 0.023, 0.002, w + 0.034, 0.046, 0.031, '#453b35')
}

// There are no open rooms here. Set roller shades and a short lining
// back from the silver sashes to retain the depth at oblique angles.
function officeLight(k: Kit, o: Opening) {
  const { x, w, low, top, deep } = o
  const upper = low > 2,
    y = (low + top) / 2,
    back = -deep - 0.282
  const l = x - w / 2,
    r = x + w / 2
  sheet(k, l, r, low, top, back, upper ? '#99988c' : '#647073')
  for (const side of [-1, 1]) {
    k.box(x + (side * (w - 0.019)) / 2, y, back + 0.145, 0.019, top - low, 0.29, '#857f72')
    k.box(x, y + (side * (top - low - 0.019)) / 2, back + 0.145, w, 0.019, 0.29, '#9c9283')
  }
  const at = upper ? y + 0.041 * Math.sin(x * 4) : top - 0.196
  k.box(x, (top + at) / 2, back + 0.075, w - 0.041, top - at, 0.018, upper ? '#ffebce' : '#c8c1af')
  k.box(x, at, back + 0.077, w - 0.039, 0.023, 0.031, '#787064')
  sash(k, o, { frame: '#d0ccbf', lights: w > 0.6 ? 2 : 1, glass: clearPane })
  sill(k, o, '#6d655d', 0.073, 0.074, 0.067)
  upright(k, o)
}
function pair(x: number) {
  return [opening(x, 0.929, 0.897, 2.652, 0.144), opening(x, 0.929, 3.741, 5.488, 0.144)]
}

// Thin surface-mounted wires turn the corner between the two floors.
const wire = '#413831'
function conduit(k: Kit, x: number, start: number, top: number) {
  pipe(k, x, start, top, 0.031, wire, 0.017)
  for (let y = 0.361; y < top; y += 0.879) k.box(x, y, 0.027, 0.061, 0.042, 0.056, '#605149')
}
function front(k: Kit, s: Site) {
  const [, a, b] = s.ring
  const leaf = opening(5.813, 0.998, s.grade(5.813, 0) + 0.143, 2.638, 0.167)
  const windows = [...pair(1.823), ...pair(3.345), pair(5.813)[1]]
  wall(k, s, a, b, { tops: eaves, bands, ops: [...windows, leaf] }, (w) => {
    flags(k, w, 1.384)
    for (const o of windows) officeLight(k, o)
    upright(k, leaf)
    door(k, leaf, { paint: '#785041', frame: '#604337', over: 0.304, glass: 'glass:#463f3c' })
    k.box(5.217, 1.414, 0.027, 0.113, 0.286, 0.061, '#645d4d')
    k.box(5.217, 1.481, 0.062, 0.081, 0.076, 0.016, '#3b3530')
    k.box(0.798, 3.394, 0.073, 0.178, 0.217, 0.148, '#5f5145')
    k.box(0.861, 5.632, 0.053, 0.173, 0.235, 0.113, '#d4c5ae')
    k.box(0.861, 5.661, 0.118, 0.042, 0.027, 0.021, '#8e493d')
    conduit(k, 0.794, -0.157, 3.351)
    conduit(k, 6.498, -0.157, 3.12)
    k.rod(0, 3.203, 0.03, 6.503, 3.12, 0.03, 0.015, wire, 5)
    for (const [x, y] of [
      [0.566, 2.086],
      [0.616, 2.236],
      [6.371, 3.047],
    ]) {
      k.box(x, y, 0.026, 0.127, 0.074, 0.051, '#d1bda1')
      k.box(x, y, 0.054, 0.078, 0.038, 0.013, '#83756a')
    }
  })
}

// The close view resolves the blue P and the line breaks. Leave off
// the indistinct hours and restrictions.
function permit(k: Kit, x: number) {
  k.box(x, 2.227, 0.022, 0.278, 0.37, 0.048, 'metal:#88847e')
  board(k, x, 2.227, 0.049, 0.264, 0.358, (c, w, h) => {
    c.fillStyle = '#d7d4c9'
    c.fillRect(0, 0, w, h)
    c.fillStyle = '#32466e'
    c.fillRect(w * 0.056, h * 0.053, w * 0.318, h * 0.286)
    c.font = 'bold ' + h * 0.23 + 'px Arial,sans-serif'
    c.fillStyle = '#ebe8dd'
    c.fillText('P', w * 0.216, h * 0.204)
    c.fillStyle = '#463f3a'
    for (let i = 0; i < 5; i++)
      c.fillRect(w * (i < 2 ? 0.44 : 0.188), h * (0.079 + i * 0.18), w * (i < 2 ? 0.47 : 0.69), h * 0.049)
  })
}
function terrace(k: Kit, s: Site, p: Vec2, q: Vec2, near: boolean) {
  const gable: Vec2[] = [
    [0, eaves],
    [office / 2, peak],
    [office, eaves],
  ]
  const windows = near
    ? [...pair(office - 1.428), ...pair(office - 3.911), opening(office - 7.1, 0.394, 2.881, 5.444, 0.144)]
    : []
  wall(k, s, p, q, { tops: gable, bands, ops: windows }, (w) => {
    verge(k, gable, 0.018, '#554b43', 0.068, 0.049)
    if (!near) return
    for (const o of windows) officeLight(k, o)
    const sign = w - 1.412
    k.box(sign, 3.423, 0.027, 1.374, 0.223, 0.054, '#6a635f')
    k.sign(sign, 3.423, 0.056, 1.349, 0.197, 'NORFOLK TERRACE', '#dad8ce', '#3d4342', 0, {
      height: 0.712,
      weight: 600,
      border: true,
    })
    permit(k, w - 6.42)
    conduit(k, w - 4.526, -0.096, 3.211)
    k.rod(0, 2.851, 0.025, w - 4.526, 3.165, 0.025, 0.011, wire, 5)
    k.rod(w - 4.526, 3.201, 0.028, w, 3.203, 0.028, 0.013, wire, 5)
    k.box(w - 4.515, 1.548, 0.043, 0.136, 0.242, 0.096, '#53473d')
  })
}

function hallSign(k: Kit, x: number) {
  k.box(x, 2.656, -0.273, 2.119, 0.756, 0.043, '#aba59a')
  board(k, x, 2.656, -0.249, 2.102, 0.739, (c, w, h) => {
    c.scale(w / 632, h / 222)
    c.fillStyle = '#eee6de'
    c.fillRect(0, 0, 632, 222)
    c.fillStyle = '#782e32'
    c.font = 'bold 63px Georgia,serif'
    const name = 'ALEX WOOD'
    for (let i = 0; i < name.length; i++) {
      const t = (i - 4) / 4
      c.save()
      c.translate(316 + 241 * t, 51 + 43 * t * t)
      c.rotate(0.324 * t)
      c.fillText(name[i], 0, 0)
      c.restore()
    }
    c.fillText('HALL', 316, 154)
  })
}
function entrance(k: Kit, s: Site, p: Vec2, q: Vec2) {
  const x = lobby - 9.341,
    leaf = opening(x, 2.122, s.grade(p[0], p[1]) + 0.048, 3.031, 0.468)
  wall(k, s, p, q, { tops: 3.45, bands, ops: [leaf] }, () => {
    upright(k, leaf)
    for (const d of [-1, 1])
      door(
        k,
        { ...leaf, x: x + (d * leaf.w) / 4, w: leaf.w / 2, top: 2.376 },
        { paint: '#544436', frame: '#49403c', kind: 'boards', step: false }
      )
    hallSign(k, x)
    k.box(x, 1.534, -0.499, leaf.w + 0.017, 3.042, 0.047, '#463b34')
    k.box(x - 1.162, 2.752, 0.046, 0.157, 0.229, 0.112, '#d3c8b5')
  })
}

// Only the low eaves beyond the plate are visible. Keep the hall
// private with tall, closely spaced lights and the surveyed roof height.
function hall(k: Kit, s: Site, p: Vec2, q: Vec2, east: boolean) {
  const windows = Array.from({ length: 5 }, (_, i) => opening(1.631 + i * 2.503, 1.338, 1.265, 3.562, 0.114))
  wall(k, s, p, q, { tops: 4.286, bands, ops: windows }, (w) => {
    for (const o of windows) {
      upright(k, o)
      lights(k, o, { parts: 3, transom: 2.949, frame: '#cbc3b2', glass: 'glass:#49525b' })
      sill(k, o, '#908578')
    }
    if (east) for (const x of [0.231, w - 0.238]) pipe(k, x, -0.27, 4.193, 0.096, black)
  })
}

// The two slopes meet over the measured quadrilateral, including the
// slight taper of the Norfolk Terrace party wall.
function roof(k: Kit, s: Site, [a, b, c, d]: Vec2[], low: number, high: number) {
  const run = Math.hypot(a[0] - d[0], a[1] - d[1]) / 2
  const mid = ([x, z]: Vec2, [u, v]: Vec2): Point => [(x + u) / 2, high, (z + v) / 2]
  const p = mid(a, d),
    q = mid(b, c)
  const out = 0.078,
    drop = ((high - low) * out) / run
  const edge = (u: Vec2, v: Vec2): Point => {
    const [x, z] = along(u, v, -out)
    return [x, low - drop, z]
  }
  slope(k, s, [edge(a, d), edge(b, c), q, p], slates, low)
  slope(k, s, [edge(c, b), edge(d, a), p, q], slates, low)
  for (const [u, v] of [
    [a, b],
    [c, d],
  ])
    eavesBoard(k, u, v, low, { out, drop, trim: '#413832', gutter: black })
  ridge(k, p, q, '#514b45', 0.084)
}

export default {
  id: 'w134381454',
  name: 'Alex Wood Hall',
  aliases: ['75 Norfolk Street'],
  view: [1350.332, -68.299, 1341.031, -62.494, 3.082],
  mass(k, building) {
    onFront(k, building, 1, (s) => {
      const {
        ring: [rear, a, b, end],
        width,
      } = s
      const u = along(a, rear, office),
        v = along(b, end, office)
      const p = along(a, rear, lobby),
        q = along(b, end, lobby)
      front(k, s)
      terrace(k, s, u, a, true)
      terrace(k, s, b, v, false)
      wall(k, s, v, u, { tops: eaves, bands })
      roof(k, s, [a, b, v, u], eaves, peak)
      entrance(k, s, p, u)
      wall(k, s, v, q, { tops: 3.45, bands })
      roof(k, s, [p, u, v, q], 3.45, 4.713)
      hall(k, s, rear, p, true)
      hall(k, s, q, end, false)
      const tops: Vec2[] = [
        [0, 4.286],
        [width / 2, 6.684],
        [width, 4.286],
      ]
      for (const [l, r] of [
        [p, q],
        [end, rear],
      ])
        wall(k, s, l, r, { tops, bands })
      roof(k, s, [rear, p, q, end], 4.286, 6.684)
    })
    return true
  },
} satisfies BuildingDetail
