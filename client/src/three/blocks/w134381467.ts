import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, flat, panel, type Point } from '../regional/homeFinish'
import {
  along,
  archRing,
  board,
  door,
  eavesBoard,
  lights,
  lintel,
  onFront,
  opening,
  pipe,
  ridge,
  sash,
  sill,
  slope,
  stack,
  verge,
  wall,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { black, crest, grimy, lead, slates, sooty, strip } from '../regional/norfolkWestParts'
import { dormer } from '../regional/burleighParts'
import { windowBox } from '../regional/mitreParts'
import { domestic, downpipe, sheers } from './norfolkDomestic'
import { clearPane } from './norfolkJoinery'
import type { BuildingDetail } from './types'

// 53–65 Norfolk Street. X runs west from Blossom Street. The party lines
// follow two elevations, measured from the opposing kerb. See the site
// record for the 2022 brochure and the later finish at No. 53.
// https://capturingcambridge.org/petersfield/norfolk-street/57-norfolk-street-norfolk-house/
// https://www.onthemarket.com/details/14257016/
// https://www.zoopla.co.uk/for-sale/details/67100658/
const corner = 4.592,
  takeaway = 9.195,
  yellow = 17.695
const tall = 23.663,
  pair = 28.387,
  end = 32.589
const east = 5.927,
  west = 5.524,
  tower = 8.055,
  peak = 8.517
const white = '#e9e6df',
  blue = '#2b55a6',
  green = '#526e49'
const dark = coat('gault:#78664e:#bcae91:0.85')
const cream = coat('painted:#e7dac0'),
  whitewash = coat('painted:#ebe8df')
const plinth = flat('#514a42')
const serif = { font: 'Georgia,serif', weight: 600, border: false }

function arch(k: Kit, o: Opening, number: string) {
  const r = o.w / 2
  archRing(k, o, white, 0.21, 0.055, 0.057)
  lintel(k, { ...o, w: 0.103, top: o.top - 0.012 }, '#ded9cf', 0.317, 0, 0.061, 0.083)
  const frosted = number === '63'
  door(k, o, {
    paint: '#2c292c',
    frame: frosted ? '#322e2d' : white,
    over: r,
    step: '#a29c91',
    glass: frosted ? '#9aa7a8' : undefined,
  })
  k.sign(
    o.x,
    o.top - r * 0.59,
    -o.deep + 0.023,
    0.296,
    0.196,
    number,
    'transparent',
    frosted ? '#302c2a' : '#eaddbf',
    0,
    serif
  )
  k.box(o.x, o.low + 0.982, -o.deep + 0.057, 0.263, 0.052, 0.02, 'metal:#b8aa84')
  k.cyl(o.x, o.low + 1.384, -o.deep + 0.071, 0.043, 0.042, 0.047, 'metal:#ab9674', 10, Math.PI / 2)
}

// The corner still has a blue shop surround. The entrance, side light
// and front plate all have privacy screens inside the glazing.
function screened(k: Kit, o: Opening, count: number, frame: string, blind: string, lower: string) {
  const { x, w, low, top, deep } = o
  lights(k, o, { parts: count, frame, glass: clearPane })
  const z = -deep - 0.216
  k.box(x, (low + top) / 2, z, w, top - low, 0.024, blind)
  for (const side of [-1, 1]) {
    k.box(x + (side * (w - 0.02)) / 2, (low + top) / 2, z + 0.105, 0.02, top - low, 0.217, white)
    k.box(x, side > 0 ? top - 0.015 : low + 0.015, z + 0.105, w - 0.025, 0.03, 0.217, white)
  }
  const split = low + (top - low) * 0.61
  k.box(x, (low + split) / 2, z + 0.166, w - 0.036, split - low, 0.013, lower)
  for (let i = 0; i < 7; i++) k.box(x, top - 0.07 - i * 0.079, z + 0.038, w - 0.04, 0.018, 0.016, '#bdb399')
}

function blueLight(k: Kit, s: Site, a: Vec2, b: Vec2, front: boolean) {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const light = opening(w / 2 + (front ? 0.134 : -0.124), w - (front ? 0.829 : 0.668), 0.882, 2.492, 0.15)
  wall(k, s, a, b, { tops: 3.245, bands: [[99, whitewash]], ops: [light] }, () => {
    screened(k, light, front ? 3 : 2, white, '#aa9269', '#8f9898')
    sill(k, light, blue, 0.056, 0.074, 0.129)
    k.box(light.x, 2.692, 0.027, light.w, 0.386, 0.074, '#d3d2cf')
    for (const x of [
      ...(front ? [0.07] : []),
      light.x - light.w / 2 - 0.068,
      light.x + light.w / 2 + 0.068,
      w - 0.07,
    ]) {
      k.box(x, 1.552, 0.063, 0.14, 2.689, 0.126, blue)
      k.box(x, 2.741, 0.091, 0.171, 0.209, 0.172, blue)
    }
  })
}

function blossom(k: Kit, s: Site) {
  const [, a, b] = s.ring
  const d = Math.hypot(...a)
  const cut = along(a, b, d - 0.914),
    turn: Vec2 = [0.895, 0]
  const upper = [opening(1.32, 0.985, 3.737, 5.432, 0.141), opening(3.571, 0.974, 3.737, 5.432, 0.141)]
  wall(k, s, b, [corner, 0], { base: 3.245, tops: east, bands: [[99, dark]], ops: upper }, () => {
    for (const [i, o] of upper.entries()) {
      domestic(k, o, white, i ? 0.173 : 0, 2)
      lintel(k, o, white, 0.238, 0.031, 0.122)
    }
    k.box(corner / 2, 3.033, 0.079, corner, 0.404, 0.158, blue)
    k.box(corner / 2, 3.262, 0.086, corner + 0.146, 0.096, 0.227, lead)
    downpipe(k, corner - 0.017, east)
  })
  const gable: Vec2[] = [
    [0, east],
    [d / 2, peak],
    [d, east],
  ]
  const upperSide = opening(1.541, 0.931, 3.708, 5.433, 0.14)
  wall(k, s, a, b, { base: 3.245, tops: gable, bands: [[99, sooty]], ops: [upperSide] }, () => {
    domestic(k, upperSide, white, 0.184)
    lintel(k, upperSide, white, 0.234, 0.04, 0.121)
    verge(k, gable, 0.01, '#464440', 0.09, 0.064)
    k.box(d - 1.562, 3.03, 0.078, 3.124, 0.421, 0.156, blue)
    k.box(d - 1.516, 3.262, 0.084, 3.246, 0.096, 0.228, lead)
    k.sign(d - 0.662, 3.593, 0.023, 1.157, 0.209, 'BLOSSOM STREET', white, '#484846', 0, serif)
  })
  const juncture = along(a, b, d - 3.124)
  const side = opening(1.541, 0.956, 0.847, 2.478, 0.14)
  wall(k, s, a, juncture, { tops: 3.245, bands: [[99, coat('gault:#baa982')]], ops: [side] }, () => {
    domestic(k, side, white, 0.393)
    lintel(k, side, white, 0.221, 0.03, 0.107)
  })
  blueLight(k, s, turn, [corner, 0], true)
  blueLight(k, s, juncture, cut, false)
  const mid = Math.hypot(turn[0] - cut[0], turn[1] - cut[1]) / 2
  const o = opening(mid, 0.907, s.grade(0.511, -0.46) + 0.112, 2.312, 0.124)
  wall(k, s, cut, turn, { tops: 3.245, bands: [[99, flat(blue)]], ops: [o] }, () => {
    const pane = { ...o, low: 1.134, top: 2.156 }
    screened(k, pane, 1, blue, '#907d61', '#917d61')
    k.box(mid, (o.low + pane.low) / 2, -0.092, o.w, pane.low - o.low, 0.075, blue)
    k.box(mid, 2.233, -0.092, o.w, 0.164, 0.075, blue)
    k.box(mid, 0.988, -0.044, 0.237, 0.072, 0.027, 'metal:#b7ae98')
    k.box(mid, o.low - 0.092, 0.049, mid * 2, 0.184, 0.383, '#9d9280')
  })
  k.tri([cut[0], 3.245, cut[1]], [turn[0], 3.245, 0], [0, 3.245, 0], '#28272c')
}

// The steel shutter and the thin orange framing either side of the
// central arch survive in the second estate photograph. The lettering
// is not legible and the present occupant is uncertain.
function shuttered(k: Kit, s: Site) {
  const shutter = opening(1.656, 2.659, s.grade(takeaway + 1.656, 0.1) + 0.038, 2.748, 0.19)
  const entry = { ...opening(3.784, 0.832, s.grade(takeaway + 3.784, 0.18) + 0.136, 2.783, 0.213), round: true }
  const shop = opening(4.997, 0.795, s.grade(takeaway + 4.997, 0.18) + 0.106, 2.61, 0.14)
  const display = opening(6.854, 2.571, 0.732, 2.598, 0.14)
  const upper = [1.57, 3.902, 5.741, 7.701].map((x) => opening(x, 0.956, 3.691, 5.476, 0.139))
  strip(
    k,
    s,
    s.ring[2],
    s.ring[3],
    [takeaway, yellow],
    { tops: east, bands: [[99, whitewash]], ops: [shutter, entry, shop, display, ...upper] },
    () => {
      for (const o of upper) {
        domestic(k, o, '#756459', 0.075)
        sheers(k, o)
      }
      const { x, w, low, top } = shutter
      k.box(x, (top + low) / 2, -0.181, w, top - low, 0.037, 'metal:#aaa7a0')
      for (let i = 0; i < 28; i++)
        k.box(x, low + ((top - low) * (i + 0.5)) / 28, -0.151, w - 0.012, 0.026, 0.023, 'metal:#c9c7be')
      for (const u of [0.386, 1.026]) k.box(u, 0.88, -0.116, 0.044, 1.677, 0.067, 'metal:#625f5b')
      k.box(0.706, 1.712, -0.116, 0.687, 0.044, 0.059, 'metal:#625f5b')
      lintel(k, shutter, '#c6c2bb', 0.226, 0.189, 0, 0.031)
      archRing(k, entry, '#d6d0c6', 0.075, 0.039, 0.019)
      door(k, entry, { paint: '#2e2828', frame: '#4a4541', over: 0.407 })
      k.cyl(3.018, 3.485, 0.058, 0.066, 0.066, 0.103, '#8b8981', 8, Math.PI / 2)
      const paint = '#ac5a31'
      screened(k, display, 3, paint, '#807d6d', '#aaa89a')
      sill(k, display, paint, 0.078, 0.079, 0.122)
      k.box(display.x, 2.227, -0.085, display.w, 0.073, 0.113, paint)
      door(k, shop, { paint, frame: paint, kind: 'glazed', over: 0.316 })
      const center = 6.374
      k.box(center, 2.822, 0.073, 3.878, 0.463, 0.15, '#c28452')
      k.box(center, 3.062, 0.081, 3.971, 0.057, 0.191, '#674f41')
      for (const u of [4.526, 5.464, 8.208]) k.box(u, 1.331, 0.043, 0.129, 2.57, 0.091, paint)
      for (const u of [4.899, 6.315, 7.789]) {
        k.rod(u, 3.138, 0.025, u, 3.165, 0.338, 0.018, black, 5)
        k.cyl(u, 3.091, 0.335, 0.04, 0.069, 0.119, black, 7, -0.418)
      }
    }
  )
}

// Paired, white-arched doorways on either side of No. 61.
function brick(k: Kit, s: Site) {
  const entrance = { ...opening(1.069, 0.907, s.grade(5.661, 0.21) + 0.156, 2.88, 0.184), round: true }
  const left = [opening(2.782, 0.996, 0.861, 2.571, 0.144), opening(2.782, 0.991, 3.768, 5.449, 0.144)]
  strip(
    k,
    s,
    s.ring[2],
    s.ring[3],
    [corner, takeaway],
    { tops: east, bands: [[99, dark]], ops: [entrance, ...left] },
    () => {
      arch(k, entrance, '63')
      for (const o of left) {
        domestic(k, o, white, 1, 2)
        lintel(k, o, white, 0.242, 0.027, 0.114)
        for (const side of [-1, 1])
          k.box(
            o.x + side * 0.331,
            (o.low + o.top) / 2,
            -o.deep - 0.019,
            0.032,
            o.top - o.low - 0.112,
            0.018,
            '#ebe9dd'
          )
      }
      k.box(4.257, 5.44, 0.052, 0.244, 0.238, 0.108, '#cf913b', 0, 0, 0.79)
      k.box(4.257, 5.44, 0.109, 0.144, 0.069, 0.015, '#407392')
      k.box(3.652, 0.478, 0.022, 0.153, 0.202, 0.044, '#527077')
      panel(k, 3.484, 4.522, 1.811, 2.369, 0.004, coat('gault:#a28c6c:#bcae91:0.85'), corner)
      k.rod(0.037, 3.146, 0.018, 3.541, 3.122, 0.018, 0.013, '#6e6251', 5)
    }
  )
  const entry = { ...opening(5.179, 1.023, s.grade(22.874, 0.207) + 0.225, 2.978, 0.192), round: true }
  const right = [
    opening(1.97, 1.117, 0.817, 2.564, 0.144),
    opening(1.99, 1.053, 3.743, 5.59, 0.144),
    opening(4.292, 1.087, 3.743, 5.59, 0.144),
  ]
  strip(
    k,
    s,
    s.ring[2],
    s.ring[3],
    [yellow, tall],
    { tops: east, bands: [[99, coat('gault:#b99864:#bba882:0.741')]], ops: [entry, ...right] },
    () => {
      arch(k, entry, '59')
      for (const o of right) {
        domestic(k, o, white, 0.058)
        lintel(k, o, white, 0.158, 0.075, 0.091)
      }
      downpipe(k, 0.038, east)
    }
  )
}

function plaque(k: Kit) {
  k.box(0.739, 3.209, 0.033, 0.681, 0.292, 0.066, '#968575')
  board(
    k,
    0.739,
    3.209,
    0.069,
    0.667,
    0.279,
    (c, w, h) => {
      c.scale(w / 320, h / 134)
      c.fillStyle = '#d3bf9f'
      c.fillRect(0, 0, 320, 134)
      c.lineWidth = 4
      c.strokeStyle = c.fillStyle = '#423d36'
      c.strokeRect(11, 11, 298, 112)
      c.font = '37px Georgia, serif'
      c.fillText('NORFOLK HOUSE', 160, 49, 275)
      for (const side of [-1, 1]) {
        c.beginPath()
        c.moveTo(160, 94)
        c.bezierCurveTo(160 + side * 14, 56, 160 + side * 61, 81, 160 + side * 53, 93)
        c.bezierCurveTo(160 + side * 44, 107, 160 + side * 13, 69, 160 + side * 6, 92)
        c.lineTo(160 + side * 13, 101)
        c.stroke()
      }
    },
    { scale: 490 }
  )
}

function norfolkHouse(k: Kit, s: Site) {
  const windows = [
    opening(2.066, 1.127, 0.694, 2.569, 0.14),
    opening(2.447, 1.064, 3.696, 5.65, 0.14),
    opening(2.447, 0.978, 6.35, 7.739, 0.14),
  ]
  const entry = opening(4.111, 0.919, s.grade(tall + 4.111, 0.215) + 0.149, 2.451, 0.176)
  strip(
    k,
    s,
    s.ring[2],
    s.ring[3],
    [tall, pair],
    {
      tops: tower,
      bands: [
        [0.049, plinth],
        [99, cream],
      ],
      ops: [entry, ...windows],
    },
    () => {
      for (const [i, o] of windows.entries()) {
        domestic(k, o, '#d6d1c0', i === 2 ? 0.169 : 0)
        if (i !== 1) sheers(k, o)
      }
      door(k, entry, { paint: '#334555', frame: '#394752' })
      pipe(k, 0.164, 0.198, tower - 0.113, 0.065, '#d4c5aa', 0.038)
      k.rod(0.164, 0.201, 0.065, 0.164, 0.142, -0.028, 0.04, '#bfae94', 7)
      for (const y of [1.757, 4.892, 7.219]) k.cyl(0.164, y, 0.065, 0.047, 0.047, 0.057, '#b7a88f', 8)
      plaque(k)
      for (const [x, y, X, Y] of [
        [0.281, 0.123, 0.319, 3.04],
        [0.319, 3.04, 1.114, 3.074],
        [1.114, 3.074, 1.138, 7.991],
        [1.114, 3.367, 4.656, 3.406],
        [4.656, 3.406, 4.656, 1.323],
      ])
        k.rod(x, y, 0.023, X, Y, 0.023, 0.012, '#998a70', 5)
      for (let i = 0; i < 3; i++) k.box(2.051, 2.893 + i * 0.032, 0.01, 0.209, 0.018, 0.024, '#898271')
    }
  )
}

function cottages(k: Kit, s: Site) {
  const entry = opening(3.392, 0.975, s.grade(31.779, 0.234) + 0.352, 2.545, 0.194)
  const low = opening(1.829, 1.081, 0.862, 2.596, 0.14)
  const up = opening(1.791, 1.024, 3.486, 5.283, 0.14)
  strip(
    k,
    s,
    s.ring[2],
    s.ring[3],
    [pair, end],
    {
      tops: west,
      bands: [
        [0.072, plinth],
        [99, cream],
      ],
      ops: [low, up, entry],
    },
    () => {
      for (const o of [low, up]) domestic(k, o, '#38342d', o === low ? 0.113 : 0.53)
      windowBox(k, up.x, up.low - 0.119, up.w + 0.069, '#47413e')
      for (let i = 0; i < 6; i++)
        k.box(low.x, low.low + 0.091 + i * 0.113, -0.202, 0.899, 0.087, 0.047, '#8a987c', -0.25)
      door(k, entry, { paint: '#383536', frame: '#4c453f' })
      k.box(entry.x, entry.low - 0.246, 0.175, 1.167, 0.201, 0.232, '#857766')
      downpipe(k, end - pair - 0.059, west)
    }
  )
  const wicket = opening(0.657, 0.848, s.grade(end + 0.657, 0.186) + 0.064, 2.588, 0.213)
  const front = opening(2.084, 0.921, s.grade(end + 2.084, 0.184) + 0.404, 2.636, 0.142)
  const sashLights = [
    opening(3.722, 1.203, 0.971, 2.613, 0.14),
    opening(3.662, 0.981, 3.563, 5.334, 0.14),
    opening(0.636, 0.908, 3.563, 5.334, 0.14),
  ]
  strip(
    k,
    s,
    s.ring[2],
    s.ring[3],
    [end, s.width],
    {
      tops: west,
      bands: [
        [0.053, plinth],
        [99, whitewash],
      ],
      ops: [front, wicket, ...sashLights],
    },
    () => {
      for (const o of sashLights) {
        domestic(k, o, green, o.low < 1 ? 0 : 0.473)
        sheers(k, o)
      }
      door(k, wicket, { paint: '#263227', frame: green, kind: 'boards', over: 0.317 })
      door(k, front, { paint: '#272825', frame: '#263628' })
      k.box(front.x, front.low - 0.279, 0.161, 1.051, 0.243, 0.273, '#897f6e')
      k.cyl(front.x, front.low + 1.414, -0.07, 0.041, 0.043, 0.044, 'metal:#b1a27d', 9, Math.PI / 2)
      k.sign(2.826, 1.931, 0.019, 0.2, 0.164, '53', '#272625', white, 0, serif)
      for (let i = 0; i < 4; i++) k.box(3.821, 0.383 + i * 0.021, 0.014, 0.202, 0.012, 0.028, '#796557')
    }
  )
}

// The survey records a 6.2 m eave and 8.5 m ridge for the outline as
// a whole. The upper floor at No. 57 rises above both neighbours.
function roofs(k: Kit, s: Site) {
  const [a, b, c, d, f] = s.ring
  const depth = 3.536
  const back = (x: number): Vec2 => [x, a[1] + ((f[1] - a[1]) * (x - a[0])) / (f[0] - a[0])]
  const line = (p: Vec2, q: Vec2, h: number, top: number): Vec2[] => {
    const len = Math.hypot(p[0] - q[0], p[1] - q[1])
    return [
      [0, h],
      [len / 2, top],
      [len, h],
    ]
  }
  const section = (p: Vec2, q: Vec2, r: Vec2, t: Vec2, h: number, top: number, count: number) => {
    const lift = ([x, z]: Vec2): Point => [x, h, z]
    const m: Point = [(p[0] + t[0]) / 2, top, (p[1] + t[1]) / 2],
      n: Point = [(q[0] + r[0]) / 2, top, (q[1] + r[1]) / 2]
    for (const [a, b, u, v] of [
      [p, q, m, n],
      [r, t, n, m],
    ] as const) {
      slope(k, s, [lift(a), lift(b), v], slates, h)
      slope(k, s, [lift(a), v, u], slates, h)
      eavesBoard(k, a, b, h, { trim: '#474039', gutter: black, out: 0.139, drop: 0.014 })
    }
    if (q[0] === tall) {
      const u: Point = [yellow, top, back(yellow)[1] / 2]
      ridge(k, m, u, '#464849', 0.065)
      crest(k, u, n, '#494039')
    } else ridge(k, m, n, '#464849', 0.065)
    const span = Math.hypot(r[0] - t[0], r[1] - t[1])
    const windows = Array.from({ length: count }, (_, i) =>
      opening(((i + 0.5) * span) / count, 0.951, 3.341, 5.019)
    )
    const entry = opening(span - 0.93, 0.924, s.grade(...along(r, t, span - 0.93)) + 0.112, 2.253)
    const ground = windows.slice(0, -1).map((o) => opening(o.x, 1.061, 0.872, 2.471))
    wall(k, s, r, t, { tops: h, bands: [[99, sooty]], ops: [...ground, ...windows, entry] }, () => {
      door(k, entry, { paint: '#394a4f', kind: 'glazed' })
      for (const o of [...ground, ...windows]) {
        sash(k, o, { frame: '#ded9ce', lights: 1 })
        sill(k, o, '#bbb2a1')
      }
    })
  }
  const start: Vec2 = [tall, 0],
    stop: Vec2 = [pair, 0]
  section(c, [a[0], 0], a, b, east, peak, 2)
  section([a[0], 0], start, back(tall), a, east, peak, 4)
  section(start, stop, back(pair), back(tall), tower, 9.239, 2)
  section(stop, d, f, back(pair), west, 7.782, 3)
  for (const [p, q, h] of [
    [back(tall), start, east],
    [stop, back(pair), west],
  ] as const)
    wall(k, s, p, q, { base: h - 0.054, tops: line(p, q, tower, 9.239), bands: [[99, grimy]] })
  const rear = line(d, f, west, 7.782)
  wall(
    k,
    s,
    d,
    f,
    {
      tops: rear,
      bands: [
        [0.156, plinth],
        [99, whitewash],
      ],
    },
    () => {
      verge(k, rear, 0.013, '#5c5d58', 0.083, 0.071)
      k.box(1.119, 1.23, 0.052, 2.138, 2.491, 0.106, '#38332f')
      for (let i = 0; i < 11; i++) k.box(0.141 + i * 0.197, 1.232, 0.114, 0.185, 2.462, 0.025, '#302a28')
    }
  )
  const loft = (x: number) =>
    dormer(k, { x, w: 1.136, d: 0.634, eaves: 7.701, apex: 8.291, base: east, slope: (peak - east) / depth })
  loft(2.664)
  loft(7.388)
  k.at(2.831, 0, -7.061, Math.PI, () => loft(0))
  for (const [x, z, long, h, pots] of [
    [9.158, -3.401, 1.394, 9.041, 3],
    [17.86, -3.729, 1.941, 8.74, 4],
    [23.825, -2.201, 1.334, 10.281, 2],
    [33.338, -3.722, 1.818, 8.013, 2],
  ]) {
    stack(k, { x, z, long, low: 6.046, top: h, pots, brick: grimy, tall: 0.428 })
  }
  for (const [x, y, z] of [
    [23.848, 10.428, -1.714],
    [33.474, 8.224, -3.448],
  ]) {
    k.rod(x, y - 0.406, z, x, y + 1.241, z, 0.015, lead, 5)
    k.rod(x - 0.151, y + 1.174, z, x + 1.026, y + 1.174, z, 0.013, lead, 4)
    for (let i = 0; i < 7; i++)
      k.rod(x + i * 0.157, y + 1.174, z - 0.127, x + i * 0.157, y + 1.174, z + 0.127, 0.009, lead, 4)
  }
}

export default {
  id: 'w134381467',
  name: '53–65 Norfolk Street',
  aliases: ['Norfolk House, 57 Norfolk Street'],
  view: [1282.418, -87.037, 1277.046, -76.262, 3.657],
  mass(k, building) {
    onFront(k, building, 2, (s) => {
      blossom(k, s)
      brick(k, s)
      shuttered(k, s)
      norfolkHouse(k, s)
      cottages(k, s)
      roofs(k, s)
    })
    return true
  },
} satisfies BuildingDetail
