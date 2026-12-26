import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { planes } from '../regional/bridgeLaneParts'
import {
  churchId,
  door,
  ends,
  long,
  nave,
  north as northButtresses,
  south as southButtresses,
  tower,
  wide,
} from '../regional/clementPlan'
import {
  ashlar,
  battlement,
  boards,
  brick,
  buttress,
  corbelTable,
  hoodMould,
  iron,
  lead,
  leaded,
  lining,
  oak,
  opening,
  pale,
  pinnacle,
  plate,
  quoins,
  red,
  render,
  rough,
  rubble,
  skin,
  tile,
  tracery,
  type Arch,
} from '../regional/clementStone'
import type { Point } from '../regional/magdaleneRiver'
import { downpipe } from '../regional/quaysideParts'
import { hood, shaft } from '../regional/stGilesMasonry'
import { along, strip } from '../regional/wallFrame'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// St Clement's Church, Bridge Street. Grade II*, list entry 1126262: arcades and
// south door of the thirteenth century, aisles and clerestory of the early
// sixteenth, a brick chancel of 1726 and the cement-faced tower of 1821 by
// Charles Humphrey. The spire came down in 1928.
// West and south: https://commons.wikimedia.org/wiki/File:St_Clement%27s_Church,_Cambridge_2024-03-14_(1).jpg
// West front square on: https://www.geograph.org.uk/photo/6453687 (28 October 2018)
// North side: https://www.geograph.org.uk/photo/7797464 (28 April 2024)
// South door: https://www.geograph.org.uk/photo/7795879 (27 April 2024)
// East end: https://www.geograph.org.uk/photo/6964085 (5 October 2020)
// Tower, roofs and parapets stand where the 2022 lidar surface has them. The
// heights of the pinnacles, the windows of the chancel and the blocked east
// windows of the aisles are estimates. The vestry of 1866 north of the chancel
// is not on the map and is left out.
const end = 31.1,
  /** The nave stops where the chancel begins. */
  nEnd = long + 0.02
/** Nave walls, chancel walls and the lines of their tops. */
const [n0, n1] = [5.6, 12.2],
  [c0, c1] = [5, 12.1],
  naveTop = 9.95,
  ridge = 10.5,
  mid = (n0 + n1) / 2
/** Coping of the aisles at the outer walls and beside the nave. */
const north = { low: 6.4, high: 7.75, roof: [5.75, 7.1] },
  south = { low: 6.15, high: 7.7, roof: [5.5, 7.5] }

const at = (s: number, h: number, d: number): Point => {
  const [x, z] = nave(s, d)
  return [x, h, z]
}
/** Paint a wall from outside between two places in the plan of the church. */
const wall = (k: Kit, a: Vec2, b: Vec2, paint: (w: number) => void) => along(k, nave(...a), nave(...b), paint)

const pointed = (x: number, sill: number, w: number, apex: number, rise: number): Arch => ({
  x,
  sill,
  w,
  spring: apex - rise,
  rise,
})

/** Wall of an aisle with a course and a coping along its parapet. */
function aisle(k: Kit, w: number, base: number, top: number, windows: Arch[], rings: Vec2[][] = []) {
  rough(
    k,
    [
      [0, base],
      [w, base],
      [w, top],
      [0, top],
    ],
    [...windows.map((o) => opening(o)), ...rings]
  )
  for (const o of windows) tracery(k, o, 4)
  k.box(w / 2, top - 0.72, 0.05, w, 0.13, 0.12, ashlar)
  k.box(w / 2, top + 0.05, -0.13, w + 0.06, 0.13, 0.46, ashlar)
  k.box(w / 2, base / 2 + 0.24, 0.04, w, 0.48 - base, 0.1, rubble)
  k.box(w / 2, 0.52, 0.045, w, 0.09, 0.14, ashlar)
}

/** A square hopper at the head of a lead pipe. */
function hopper(k: Kit, x: number, low: number, y: number) {
  downpipe(k, x, low, y, lead, 0.1)
  k.box(x, y + 0.12, 0.13, 0.3, 0.26, 0.24, lead)
  k.box(x, y + 0.26, 0.13, 0.36, 0.05, 0.3, 'metal:#5f676c')
}

function clerestory(k: Kit, w: number, low: number, sill: number) {
  const windows = [2.55, 6.35, 10.1, 13.8, 17.4].map((x) => pointed(x, sill, 2, 9.05, 0.78))
  rough(
    k,
    [
      [0, low],
      [w, low],
      [w, naveTop],
      [0, naveTop],
    ],
    windows.map((o) => opening(o))
  )
  for (const o of windows) tracery(k, o, 3, { splay: 0.1, deep: 0.24, bars: 0 })
  // Pale moulded parapet with a dark course under it.
  k.box(w / 2, naveTop - 0.42, 0.05, w, 0.09, 0.12, ashlar)
  k.box(w / 2, naveTop - 0.2, 0.012, w, 0.34, 0.05, pale)
  k.box(w / 2, naveTop + 0.05, -0.12, w + 0.06, 0.15, 0.5, ashlar)
  for (const x of [4.45, 8.2, 12]) hopper(k, x, low + 0.05, naveTop - 0.86)
}

function towerFaces(k: Kit, base: number, foot: number) {
  const { l, r, front, back, cut } = tower,
    top = 14.1
  const ring: Vec2[] = [
    [l, front + cut],
    [l + cut, front],
    [r - cut, front],
    [r, front + cut],
    [r, back - cut],
    [r - cut, back],
    [l + cut, back],
    [l, back - cut],
  ]
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length]
    wall(k, a, b, (w) => {
      const corner = i % 2 === 0
      const foot0 = i > 3 && i < 7 ? 8.8 : base
      const rect: Vec2[] = [
        [0, foot0],
        [w, foot0],
        [w, top],
        [0, top],
      ]
      if (corner) {
        plate(k, rect, [], render)
        // The cut corners stand forward as flat buttresses from the first course up.
        k.box(w / 2, (4.28 + 13.5) / 2, 0.03, w - 0.12, 9.22, 0.1, render)
        k.box(w / 2, 13.62, 0.05, w - 0.02, 0.24, 0.16, render)
      } else {
        const x = w / 2,
          bell: Vec2[] = [
            [x - 0.52, 12.12],
            [x + 0.52, 12.12],
            [x + 0.52, 13.16],
            [x - 0.52, 13.16],
          ]
        const west = i === 1
        const portal: Arch = {
          x: door.s - l - cut,
          sill: foot,
          w: door.w + 0.36,
          spring: foot + 2.18,
          rise: 0.62,
        }
        const light: Arch = {
          x: portal.x,
          sill: 4.3,
          w: 1.42,
          spring: 7.25,
          rise: 1.7,
          pointed: true,
        }
        plate(k, rect, [bell, ...(west ? [opening(portal), opening(light)] : [])], render)
        lining(k, bell, 0, -0.22, ashlar)
        // Belfry light with a label over it.
        k.box(x, 12.64, -0.2, 1.04, 1.04, 0.03, leaded)
        k.box(x, 12.64, -0.12, 0.1, 1.04, 0.14, pale)
        for (const s of [-1, 1]) {
          k.box(x + s * 0.47, 12.64, -0.12, 0.1, 1.04, 0.14, pale)
          k.box(x + s * 0.58, 12.62, 0.03, 0.12, 1.14, 0.1, pale)
          k.box(x + s * 0.69, 13.1, 0.05, 0.1, 0.46, 0.14, ashlar)
          for (const t of [-1, 1])
            k.rod(x + s * 0.24 + t * 0.19, 12.92, -0.12, x + s * 0.24, 13.12, -0.12, 0.04, pale, 5)
        }
        k.box(x, 13.24, 0.05, 1.48, 0.12, 0.14, ashlar)
        k.box(x, 13.12, 0.02, 1.1, 0.1, 0.1, pale)
        k.box(x, 12.03, 0.05, w, 0.11, 0.14, ashlar)
        // Quatrefoil in a round frame.
        const eye = 10.55
        for (const [rr, z, tint] of [
          [0.37, 0.02, pale],
          [0.31, 0.035, ashlar],
        ] as const)
          k.cyl(x, eye, z, rr, rr, 0.1, tint, 20, Math.PI / 2)
        for (const [u, v] of [
          [0.11, 0.11],
          [-0.11, 0.11],
          [0.11, -0.11],
          [-0.11, -0.11],
          [0, 0],
        ])
          k.cyl(x + u, eye + v, 0.045, 0.115, 0.115, 0.1, '#23292e', 12, Math.PI / 2)
        if (west) {
          tracery(k, light, 2, { stone: pale, transom: 5.5, splay: 0.12, deep: 0.36 })
          entrance(k, portal, foot)
        }
      }
      if (i < 4 || i === 7) {
        // Weathered course over the door, the plinth and the course below the parapet.
        k.box(w / 2, 4.02, 0.06, w + 0.06, 0.13, 0.2, ashlar)
        k.box(w / 2, 4.12, 0.03, w + 0.03, 0.08, 0.12, render)
      }
      k.box(w / 2, 14.14, 0.07, w + 0.1, 0.12, 0.24, ashlar)
      if (corner) {
        corbelTable(k, w, 13.62, 14.1, 1)
        battlement(k, w, 14.2, 14.92, 15.06, [])
      } else {
        corbelTable(k, w, 13.62, 14.1, 7)
        battlement(k, w, 14.2, 14.68, 15.02, [
          [w / 2 - 1.27, w / 2 - 0.98],
          [w / 2 - 0.68, w / 2 - 0.4],
          [w / 2 + 0.4, w / 2 + 0.68],
          [w / 2 + 0.98, w / 2 + 1.27],
        ])
        // Shield on the middle merlon.
        k.box(w / 2, 14.72, 0.075, 0.22, 0.24, 0.04, ashlar)
        k.box(w / 2, 14.58, 0.075, 0.15, 0.1, 0.04, ashlar)
      }
    })
  })
  planes(k, [ring.map(([s, d]) => at(s, 14.4, d))], lead)
  const m = [(l + r) / 2, (front + back) / 2],
    q = cut / 2 + 0.1
  for (const [s, d] of [
    [l + q, front + q],
    [r - q, front + q],
    [r - q, back - q],
    [l + q, back - q],
  ]) {
    const [x, , z] = at(s, 0, d)
    k.at(
      x,
      0,
      z,
      Math.atan2(at(0, 0, 0)[2] - at(1, 0, 0)[2], at(1, 0, 0)[0] - at(0, 0, 0)[0]) + Math.PI / 4,
      () => pinnacle(k, 14.3, 15.4, 17.05)
    )
  }
  // Vane: a green angel on a thin pole.
  const [x, , z] = at(m[0] + 0.4, 0, m[1])
  k.cyl(x, 15.9, z, 0.02, 0.035, 3.1, iron, 6)
  const verdigris = 'metal:#6fa596'
  k.box(x, 17.42, z, 0.5, 0.035, 0.035, verdigris)
  k.box(x - 0.05, 17.62, z, 0.13, 0.36, 0.05, verdigris, 0, 0, 0.25)
  k.box(x - 0.18, 17.72, z, 0.3, 0.13, 0.03, verdigris, 0, 0, 0.7)
  k.ball(x + 0.0, 17.86, z, 0.06, 0.07, 0.05, verdigris)
}

/** Moulded doorway under a square label, with its red doors, and the plaque over it. */
function entrance(k: Kit, o: Arch, foot: number) {
  const inner: Arch = { ...o, w: door.w, rise: 0.5 }
  const [edge, back] = [opening(o), opening(inner)]
  skin(k, opening(o, 0.13), 0.02, edge, 0.02, pale)
  skin(k, edge, 0.02, back, -0.26, pale)
  lining(k, back, -0.26, -0.36, ashlar)
  hoodMould(k, { ...o, spring: o.spring + 0.02 }, 0.02, 0.06, 0.07, pale)
  boards(k, inner, -0.34, red, 'enamel:#8f1519', 12)
  k.box(o.x, foot + 0.04, -0.12, o.w, 0.12, 0.5, 'stone:#b7ad99')
  for (const y of [0.5, 1.75])
    for (const s of [-1, 1]) k.box(o.x + s * 0.4, foot + y, -0.325, 0.56, 0.06, 0.02, 'enamel:#9a171b')
  k.ball(o.x + 0.09, foot + 1.12, -0.3, 0.035, 0.035, 0.03, '#22201e')
  // Square label with tracery in its corners.
  const top = o.spring + o.rise + 0.24,
    half = o.w / 2 + 0.2
  k.box(o.x, top, 0.07, 2 * half + 0.16, 0.12, 0.18, pale)
  k.box(o.x, top - 0.12, 0.03, 2 * half, 0.1, 0.09, ashlar)
  for (const s of [-1, 1]) {
    k.box(o.x + s * (half + 0.02), top - 0.4, 0.05, 0.1, 0.74, 0.14, pale)
    k.box(o.x + s * (half + 0.02), top - 0.78, 0.06, 0.19, 0.1, 0.17, pale)
    k.cyl(o.x + s * (half - 0.22), top - 0.33, 0.02, 0.13, 0.13, 0.06, 'stone:#a8977a', 12, Math.PI / 2)
    k.cyl(o.x + s * (half - 0.22), top - 0.33, 0.035, 0.05, 0.05, 0.06, pale, 8, Math.PI / 2)
  }
  const y = 3.5,
    rhomb = (w: number, h: number): Vec2[] => [
      [o.x - w, y],
      [o.x, y - h],
      [o.x + w, y],
      [o.x, y + h],
    ]
  skin(k, rhomb(0.62, 0.29), 0, rhomb(0.6, 0.28), 0.06, pale)
  skin(k, rhomb(0.6, 0.28), 0.06, rhomb(0.47, 0.215), 0.06, pale)
  skin(k, rhomb(0.47, 0.215), 0.06, rhomb(0.44, 0.2), 0.015, ashlar)
  plate(k, rhomb(0.44, 0.2), [], 'stone:#b49a75', 0.015)
  for (const u of [-0.2, 0, 0.2]) k.cyl(o.x + u, y, 0.02, 0.07, 0.07, 0.03, pale, 8, Math.PI / 2)
}

/** The deep south door of the thirteenth century, in four orders with shafts. */
function southDoor(k: Kit, x: number, foot: number) {
  const spring = foot + 1.72,
    dark = 'stone:#a3916f'
  const orders = [
    { r: 1.44, band: 0.2, from: 0, to: 0.1, tint: ashlar },
    { r: 1.28, band: 0.16, from: -0.14, to: -0.02, tint: dark },
    { r: 1.12, band: 0.16, from: -0.28, to: -0.14, tint: ashlar },
    { r: 0.96, band: 0.16, from: -0.42, to: -0.26, tint: dark },
    { r: 0.8, band: 0.16, from: -0.58, to: -0.4, tint: ashlar },
  ]
  for (const { r, band, from, to, tint } of orders) {
    hood(k, x, spring, r, r * 1.24, band, from, to, tint, 7)
    for (const s of [-1, 1]) {
      const c = x + s * (r + band / 2)
      if (to < 0) k.box(c, (foot + spring) / 2, (from + to) / 2, band, spring - foot, to - from, tint)
      if (to < 0 && r < 1.2)
        shaft(k, x + s * (r + band * 0.55), foot + 0.05, spring - 0.05, 0.055, to + 0.02, ashlar)
    }
  }
  for (const s of [-1, 1]) {
    k.box(x + s * 1.12, spring + 0.02, -0.2, 0.66, 0.1, 0.5, ashlar)
    // Weathered heads carry the ends of the hood.
    k.ball(x + s * 1.55, spring + 0.06, 0.08, 0.12, 0.17, 0.12, ashlar)
  }
  const leaf: Arch = { x, sill: foot, w: 1.62, spring, rise: 1, pointed: true }
  boards(k, leaf, -0.5, oak, '#4b443b', 10)
  for (const y of [0.35, 1.1, 1.7])
    for (const s of [-1, 1]) k.box(x + s * 0.4, foot + y, -0.47, 0.7, 0.07, 0.03, '#3a342d')
  k.cyl(x + 0.12, foot + 1.15, -0.45, 0.07, 0.07, 0.03, iron, 10, Math.PI / 2)
  k.box(x, foot + 0.03, -0.2, 2.86, 0.12, 0.66, 'stone:#b1a78f')
}

const model: BuildingDetail = {
  id: churchId,
  name: 'St Clement’s Church',
  aliases: ['St Clement’s', 'Church of St Clement'],
  view: [7.5, -553.5, 22.6, -566.2, 7.5],
  wall: rubble,
  roof: lead,
  eaves: 6,
  mass(k, site) {
    if (site.points.length !== 8) return false
    const inStreet = k.scope !== 'building',
      base = inStreet ? -0.6 : -0.12,
      level = foundationLevel(site)
    const ground = (s: number, d: number) => (inStreet ? walkHeight(...nave(s, d)) - level : 0)

    // North aisle: four wide windows between buttresses, seen from Thompson's Lane.
    wall(k, [0, long], [0, 0], (w) => {
      aisle(
        k,
        w,
        base,
        north.low,
        [3, 7.45, 11.55, 15.55].map((x) => pointed(x, 1.35, 2.55, 4.95, 1.25))
      )
      for (const [x, size, out] of northButtresses)
        buttress(k, x, size, base, [
          { out, top: size > 0.7 ? 3 : 2.6 },
          { out: out * 0.57, top: size > 0.7 ? 5 : 4.35 },
        ])
      quoins(k, w, 1, 0.6, north.low - 0.8)
      for (const x of [5.25, 13.55]) hopper(k, x, 4.95, north.low - 1.15)
    })
    // South aisle: the old door, then three windows towards Portugal Place.
    const doorX = 3.5,
      doorFoot = ground(17.8, doorX)
    wall(k, [wide, 0], [wide, long], (w) => {
      const way: Arch = {
        x: doorX,
        sill: doorFoot,
        w: 2.88,
        spring: doorFoot + 1.72,
        rise: 1.79,
        pointed: true,
      }
      aisle(
        k,
        w,
        base,
        south.low,
        [8.1, 12.2, 16.2].map((x) => pointed(x, 1.45, 2.5, 4.8, 1.25)),
        [opening(way)]
      )
      southDoor(k, doorX, doorFoot)
      for (const [x, size, out] of southButtresses)
        buttress(k, x, size, base, [
          { out, top: size > 0.7 ? 2.9 : 2.55 },
          { out: out * 0.57, top: size > 0.7 ? 4.85 : 4.25 },
        ])
      downpipe(k, 10.7, 0.1, south.low - 1, '#23262a', 0.1)
      // Two red boards and a notice board beside the door, 27 April 2024.
      const y = doorFoot + 1.55
      for (const [dy, h, a, b] of [
        [0.33, 0.56, 'THE PARISH CHURCH OF', 'ST CLEMENT'],
        [-0.3, 0.6, 'ORTHODOX PARISH OF', 'ST EPHRAIM THE SYRIAN'],
      ] as const) {
        k.box(5.66, y + dy, 0.88, 0.78, h, 0.03, red)
        for (const [text, u] of [
          [a, 0.12],
          [b, 0.0],
        ] as const)
          k.sign(5.66, y + dy + u, 0.898, 0.7, 0.1, text, 'transparent', '#efe6cf', 0, {
            border: false,
            weight: 500,
            height: 0.75,
            pixelsPerMetre: 500,
          })
      }
      k.box(1.38, y, 0.05, 0.72, 0.68, 0.06, 'matte:#8a5a33')
      k.box(1.38, y, 0.085, 0.62, 0.58, 0.012, 'matte:#c79a5e')
      k.box(1.28, y + 0.05, 0.094, 0.28, 0.36, 0.006, '#e9e8e2')
      k.box(1.54, y + 0.08, 0.094, 0.18, 0.2, 0.006, '#dfe6ea')
    })

    // Sloping west walls of the two aisles, each with one window.
    const sloped = (low: number, high: number, flat: number, w: number, rise: 1 | -1): Vec2[] => {
      const top: Vec2[] =
        rise > 0
          ? [
              [w, high],
              [flat, low],
              [0, low],
            ]
          : [
              [w, low],
              [w - flat, low],
              [0, high],
            ]
      return [[0, base], [w, base], ...top]
    }
    const raked = (k: Kit, line: Vec2[]) => {
      // Brick parapet between a stone course and the coping.
      for (let i = 1; i < line.length; i++) {
        const [a, b] = [line[i - 1], line[i]],
          d = Math.hypot(b[0] - a[0], b[1] - a[1]),
          tilt = Math.atan2(b[1] - a[1], b[0] - a[0])
        const [x, y] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
        k.box(x, y - 0.33, 0.006, d, 0.5, 0.05, 'stock:#cfc3a6', 0, 0, tilt)
        k.box(x, y - 0.66, 0.05, d + 0.04, 0.13, 0.13, ashlar, 0, 0, tilt)
        k.box(x, y + 0.04, -0.12, d + 0.06, 0.13, 0.46, ashlar, 0, 0, tilt)
      }
    }
    const westWindow = (x: number, sill: number, w: number, apex: number): Arch => ({
      x,
      sill,
      w,
      spring: apex - 1.05,
      rise: 1.05,
    })
    const plinth = (w: number) => {
      k.box(w / 2, base / 2 + 0.24, 0.04, w, 0.48 - base, 0.1, rubble)
      k.box(w / 2, 0.52, 0.045, w, 0.09, 0.14, ashlar)
    }
    wall(k, [0, 0], [n0, 0], (w) => {
      const o = westWindow(3, 2.15, 1.65, 4.85)
      rough(k, sloped(north.low, north.high, 1.15, w, 1), [opening(o)])
      tracery(k, o, 3)
      raked(k, [
        [0, north.low],
        [1.15, north.low],
        [w, north.high],
      ])
      quoins(k, 0, -1, 0.6, north.low - 0.8)
      plinth(w)
      // Flood lamp on the wall, seen in every view since 2015.
      k.box(1.45, 4.55, 0.16, 0.5, 0.36, 0.22, '#c9ccca')
    })
    wall(k, [n1, 0], [wide, 0], (w) => {
      const o = westWindow(2.25, 2.0, 1.65, 4.7)
      rough(k, sloped(south.low, south.high, 1.15, w, -1), [opening(o)])
      tracery(k, o, 3)
      raked(k, [
        [0, south.high],
        [w - 1.15, south.low],
        [w, south.low],
      ])
      quoins(k, w, 1, 0.6, south.low - 0.8)
      plinth(w)
      k.box(w - 0.75, 0.95, 0.03, 0.42, 0.52, 0.05, '#6d6f70')
    })
    // East walls of the aisles with their blocked windows.
    wall(k, [wide, long], [c1, long], (w) => {
      rough(k, sloped(south.low, south.high, 1.15, w, 1), [])
      raked(k, [
        [0, south.low],
        [1.15, south.low],
        [w, south.high],
      ])
      const o = westWindow(2.6, 1.9, 1.9, 4.5)
      hoodMould(k, o, 0.02, 0.13, 0.1)
      skin(k, opening(o, 0.14, 0.1), 0.015, opening(o), 0.015, ashlar)
      rough(k, opening(o), [], 0.01)
      quoins(k, 0, -1, 0.6, south.low - 0.8)
      plinth(w)
    })
    wall(k, [n0, long], [0, long], (w) => {
      rough(k, sloped(north.low, north.high, 1.15, w, -1), [])
      raked(k, [
        [0, north.high],
        [w - 1.15, north.low],
        [w, north.low],
      ])
      quoins(k, w, 1, 0.6, north.low - 0.8)
      plinth(w)
    })

    // West end of the nave, faced with cement between the tower and its buttresses.
    wall(k, [n0, 0], [n1, 0], (w) => {
      const [a, b] = [tower.l - n0 + 0.05, tower.r - n0 - 0.05]
      const gable = (l: number, r: number): Vec2[] => {
        const h = (x: number) => naveTop + (ridge - naveTop + 0.12) * (1 - Math.abs(x - w / 2) / (w / 2))
        return [
          [l, base],
          [r, base],
          [r, h(r)],
          [l, h(l)],
        ]
      }
      plate(k, gable(0, a), [], render)
      plate(k, gable(b, w), [], render)
      for (const [l, r] of [
        [0, a],
        [b, w],
      ]) {
        const [p, q] = [gable(l, r)[3], gable(l, r)[2]],
          tilt = Math.atan2(q[1] - p[1], q[0] - p[0])
        k.box((l + r) / 2, (p[1] + q[1]) / 2 - 0.05, 0.02, r - l + 0.1, 0.3, 0.24, pale, 0, 0, tilt)
        k.box((l + r) / 2, (p[1] + q[1]) / 2 + 0.13, 0, r - l + 0.22, 0.12, 0.62, ashlar, 0, 0, tilt)
      }
      ends.forEach(({ s, w: size, out }, i) => {
        buttress(k, s - n0, size, base, [
          { out, top: 3.75, slope: 0.7 },
          { out: 0.56, top: 8.7, slope: 0.75 },
        ])
        k.box(i ? w - 0.25 : 0.25, 9.62, 0.03, 0.62, 0.62, 0.18, ashlar)
      })
    })
    towerFaces(k, base, ground(door.s, tower.front - 0.3) + 0.03)

    // Clerestory above the aisle roofs, and the east gable of the nave.
    wall(k, [n0, nEnd], [n0, 0], (w) => clerestory(k, w, 6.7, 7.32))
    wall(k, [n1, 0], [n1, nEnd], (w) => clerestory(k, w, 7, 7.62))
    wall(k, [n1, nEnd], [n0, nEnd], (w) => {
      const line: Vec2[] = [
        [0, naveTop],
        [w / 2, ridge + 0.12],
        [w, naveTop],
      ]
      rough(k, [[0, 5.4], [w, 5.4], ...line.slice().reverse()], [])
      for (const [a, b] of [line.slice(0, 2), line.slice(1)]) {
        const tilt = Math.atan2(b[1] - a[1], b[0] - a[0])
        k.box(
          (a[0] + b[0]) / 2,
          (a[1] + b[1]) / 2 + 0.06,
          -0.12,
          Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.04,
          0.14,
          0.5,
          ashlar,
          0,
          0,
          tilt
        )
      }
    })
    // Insides of the parapets, which are seen from the houses round about.
    const inner = (a: Vec2, b: Vec2, low: number, top: number) =>
      wall(k, a, b, (w) =>
        rough(
          k,
          [
            [0, low],
            [w, low],
            [w, top],
            [0, top],
          ],
          []
        )
      )
    inner([0.32, 0.3], [0.32, long - 0.3], 5.6, north.low)
    inner([wide - 0.32, long - 0.3], [wide - 0.32, 0.3], 5.3, south.low)
    inner([n0 + 0.32, 0.3], [n0 + 0.32, nEnd - 0.2], 9.5, naveTop)
    inner([n1 - 0.32, nEnd - 0.2], [n1 - 0.32, 0.3], 9.5, naveTop)

    // Lead roofs over the nave and the aisles.
    planes(
      k,
      [
        [
          at(0.3, north.roof[0], long - 0.1),
          at(0.3, north.roof[0], 0.1),
          at(n0 + 0.02, north.roof[1], 0.1),
          at(n0 + 0.02, north.roof[1], long - 0.1),
        ],
        [
          at(wide - 0.3, south.roof[0], 0.1),
          at(wide - 0.3, south.roof[0], long - 0.1),
          at(n1 - 0.02, south.roof[1], long - 0.1),
          at(n1 - 0.02, south.roof[1], 0.1),
        ],
        [
          at(n0 + 0.3, naveTop - 0.3, nEnd - 0.1),
          at(n0 + 0.3, naveTop - 0.3, 0.1),
          at(mid, ridge, 0.1),
          at(mid, ridge, nEnd - 0.1),
        ],
        [
          at(n1 - 0.3, naveTop - 0.3, 0.1),
          at(n1 - 0.3, naveTop - 0.3, nEnd - 0.1),
          at(mid, ridge, nEnd - 0.1),
          at(mid, ridge, 0.1),
        ],
      ],
      lead
    )
    // Rolls in the lead.
    for (let d = 1.4; d < long; d += 1.15) {
      strip(k, at(0.35, north.roof[0] + 0.02, d), at(n0, north.roof[1] + 0.02, d), 0.05, 0.05, lead)
      strip(k, at(wide - 0.35, south.roof[0] + 0.02, d), at(n1, south.roof[1] + 0.02, d), 0.05, 0.05, lead)
    }

    // Brick chancel under a steep roof of old plain tiles.
    const eaves = 6.05,
      cm = (c0 + c1) / 2,
      peak = 9.85
    const chancelWindow = (w: number, x: number) => {
      const ring: Vec2[] = [
        [x - 1.1, 2.25],
        [x + 1.1, 2.25],
        [x + 1.1, 5.2],
        [x - 1.1, 5.2],
      ]
      plate(
        k,
        [
          [0, base],
          [w, base],
          [w, eaves],
          [0, eaves],
        ],
        [ring],
        brick
      )
      lining(k, ring, 0, -0.26, pale)
      k.box(x, 3.72, -0.24, 2.2, 2.95, 0.03, leaded)
      for (const s of [-1, 0, 1]) k.box(x + s * 1.02, 3.72, -0.12, s ? 0.16 : 0.15, 2.95, 0.2, pale)
      for (const y of [2.33, 5.12]) k.box(x, y, -0.12, 2.2, 0.16, 0.2, pale)
      // Each light has a round head cut in the stone.
      for (const s of [-1, 1]) {
        const c = x + s * 0.51,
          r = 0.435,
          arch = Array.from({ length: 9 }, (_, i): Vec2 => {
            const a = (Math.PI * i) / 8
            return [c + r * Math.cos(a), 4.6 + r * Math.sin(a)]
          })
        const over = arch.map(([u]): Vec2 => [u, 5.06])
        skin(k, over, -0.05, arch, -0.05, pale, false)
        skin(k, arch, -0.05, arch, -0.22, pale, false)
      }
      for (const y of [3, 3.6, 4.2]) k.box(x, y, -0.2, 2, 0.025, 0.03, '#33393c')
      k.box(x, 2.16, 0.05, 2.5, 0.16, 0.26, pale)
      for (const s of [-1, 1]) k.box(x + s * 1.18, 3.75, 0.02, 0.16, 3.1, 0.07, pale)
      k.box(x, 5.3, 0.03, 2.52, 0.2, 0.09, pale)
      k.box(w / 2, eaves - 0.22, 0.05, w, 0.4, 0.14, pale)
      k.box(w / 2, eaves - 0.02, 0.13, w, 0.1, 0.28, pale)
      k.box(w / 2, 0.55, 0.05, w, 0.12, 0.14, pale)
      k.box(w / 2, base / 2 + 0.25, 0.03, w, 0.5 - base, 0.08, brick)
      k.box(w / 2, eaves + 0.02, 0.32, w, 0.1, 0.12, '#23262a')
      downpipe(k, w - 0.35, 0.05, eaves, '#23262a', 0.12)
    }
    wall(k, [c1, long], [c1, end], (w) => chancelWindow(w, 5.4))
    wall(k, [c0, end], [c0, long], (w) => chancelWindow(w, 6))
    wall(k, [c1, end], [c0, end], (w) => {
      const line: Vec2[] = [
        [0, eaves + 0.2],
        [w / 2, peak + 0.22],
        [w, eaves + 0.2],
      ]
      plate(k, [[0, base], [w, base], ...line.slice().reverse()], [], brick)
      k.box(w / 2, 0.55, 0.05, w, 0.12, 0.14, pale)
      k.box(w / 2, base / 2 + 0.25, 0.03, w, 0.5 - base, 0.08, brick)
      for (const [a, b] of [line.slice(0, 2), line.slice(1)]) {
        const tilt = Math.atan2(b[1] - a[1], b[0] - a[0])
        k.box(
          (a[0] + b[0]) / 2,
          (a[1] + b[1]) / 2 + 0.03,
          -0.1,
          Math.hypot(b[0] - a[0], b[1] - a[1]) + 0.04,
          0.1,
          0.42,
          '#5a4b40',
          0,
          0,
          tilt
        )
      }
      for (const x of [0.12, w - 0.12]) k.box(x, eaves - 0.08, 0.03, 0.5, 0.62, 0.3, pale)
      // Thin iron cross on the point of the gable.
      k.box(w / 2, peak + 0.7, -0.05, 0.035, 0.95, 0.035, iron)
      k.box(w / 2, peak + 0.86, -0.05, 0.52, 0.035, 0.035, iron)
    })
    const over = 0.34,
      drop = (over * (peak - eaves)) / (cm - c0)
    planes(
      k,
      [
        [
          at(c0 - over, eaves + 0.06 - drop, end - 0.05),
          at(c0 - over, eaves + 0.06 - drop, long + 0.02),
          at(cm, peak + 0.06, long + 0.02),
          at(cm, peak + 0.06, end - 0.05),
        ],
        [
          at(c1 + over, eaves + 0.06 - drop, long + 0.02),
          at(c1 + over, eaves + 0.06 - drop, end - 0.05),
          at(cm, peak + 0.06, end - 0.05),
          at(cm, peak + 0.06, long + 0.02),
        ],
      ],
      tile
    )
    strip(k, at(cm, peak + 0.1, nEnd + 0.1), at(cm, peak + 0.1, end - 0.1), 0.14, 0.24, 'slate:#a07a63')
    return true
  },
}
export default model
