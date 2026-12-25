import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { length, yawOf } from '../../streetPlan'
import { broadTree } from '../castleEndTrees'
import { coat, face, flat, panel, shaded, sheet, type Coat, type Point } from '../homeFinish'
import { homePlans, toWorld, type HomePlan } from '../homePlan'
import { kerbside, walk, type Kerbside } from '../kerbside'
import { parkedCar, streetParking } from '../parking'
import { lampColumn } from '../placeParts'
import type { Place } from '../placePainters'
import { roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import {
  apron,
  bays,
  bed,
  bins,
  bollards,
  cars,
  east,
  fences,
  forecourt,
  gates,
  kerbAt,
  lamps,
  lines,
  on,
  onto,
  pole,
  sign,
  tree,
  west,
  type Edge,
} from './plans/catharineStreet'

// The surface of Catharine Street north of St Philip's Road, what stands on it, and
// the old shop fronts of 66 and 68. Photographs:
// - tarmac pavements, cars half on them inside white marks, telegraph pole with a fan
//   of wires, grey lamps against the west fronts, bins and dishes:
//   https://www.geograph.org.uk/photo/7347544 (22 November 2022)
// - lead roof over the ground floor of 66 and 68, oriels and bay in the end wall, name
//   plate, bed with roses and a tree, black bollards with a red band, blue sign:
//   https://capturingcambridge.org/romsey/catharine-street/66-catharine-street/
//   (online by September 2021)
// - kerb round such a bed: https://www.geograph.org.uk/photo/7638895 (28 October 2023)
// Estimated: the ends of bays and yellow lines, the places of pole and lamps within a
// few metres, and the gates that close the gaps between the homes.
const way = 'w23794291'
const yellow = 'marking:#cbb057',
  pale = 'marking:#d3d1c8',
  black = 'enamel:#1e2122',
  steel = 'metal:#8d9292',
  white = '#efeee9'
const side = (edge: Edge, open: Vec2[]): Kerbside => ({
  line: edge.map(([s, kerb, back]) => [s, kerb, kerb, back]),
  open,
  drives: [],
})
// St Philip's Road leaves no kerb.
const left = side(west, [[0, 7]]),
  right = side(east, [[0, 7.35]])

/** Strips along one side, `inset` metres into the road from the kerb, in whatever pieces its line has. */
function along(
  k: Kit,
  which: -1 | 1,
  from: number,
  to: number,
  inset: number,
  wide: number,
  finish: string,
  y = -0.003
) {
  const edge = which > 0 ? east : west
  const f = region.roads.find((road) => road.id === way)!
  let start = 0
  for (let i = 0; i < f.points.length - 1; i++) {
    const section = roadSection(f, i),
      end = start + section.d,
      [a, b] = [Math.max(from, start), Math.min(to, end)]
    const cuts = [a, ...edge.map((p) => p[0]).filter((s) => s > a && s < b), b]
    if (b > a)
      cuts.slice(1).forEach((q, j) => {
        const p = cuts[j],
          t = (p - start) / section.d,
          u = (q - start) / section.d
        const at = (out: number): Vec2 => [which * (kerbAt(edge, p) - out), which * (kerbAt(edge, q) - out)]
        strip(k, section, at(inset - wide / 2), at(inset + wide / 2), finish, y, t, u)
      })
    start = end
  }
}
/** Height of the pavement over the ground, as in kerbside.ts. */
const pavement = (r: number) => (r < 2.95 ? 0.018 : 0.03 + (0.036 * (r - 2.95)) / 1.48)

/** Work on the front of a home: X from its left end, Z out over the pavement. */
function front(k: Kit, id: string, paint: (plan: HomePlan) => void, index = 0) {
  const plan = homePlans.get(id)![index]
  const { frame, datum } = plan
  rigid(k, datum, () => k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => paint(plan)))
}

const lead = coat('zinc:#777d84'),
  cream = coat('render:#ebe1b6'),
  timber = flat(white),
  glass = 'glass:#2b3640'
const metres = (points: Point[]) => points.map(([x, y, z]): Vec2 => [x + z, y])

/** Lead roof, fascia and brackets over a shop front from one end to the other. */
function shopRoof(k: Kit, x0: number, x1: number, brackets: number[], over = 0) {
  const [wall, lip] = [3.32, 3.04],
    out = 0.42
  const top: Point[] = [
    [x0, lip, out],
    [x1 + over, lip, out],
    [x1, wall, 0.01],
    [x0, wall, 0.01],
  ]
  face(k, top, lead, metres(top))
  const w = x1 + over - x0,
    mid = (x0 + x1 + over) / 2
  k.box(mid, lip - 0.03, out - 0.03, w, 0.1, 0.08, white)
  k.box(mid, lip - 0.09, out / 2, w, 0.03, out - 0.02, '#dedcd3')
  k.box((x0 + x1) / 2, 2.83, 0.05, x1 - x0, 0.32, 0.09, white)
  // Small teeth under the soffit.
  for (let x = x0 + 0.15; x < x1 - 0.05; x += 0.3) k.box(x, 2.95, 0.13, 0.13, 0.06, 0.07, white)
  for (const x of brackets) {
    k.box(x, 2.78, 0.13, 0.13, 0.36, 0.16, white)
    k.box(x, 2.9, 0.25, 0.12, 0.14, 0.28, white)
  }
}

/** White timber window that stands out from a wall, with slanting sides. The roof is lead. */
function oriel(
  k: Kit,
  x: number,
  w: number,
  foot: number,
  top: number,
  out: number,
  lights: number,
  roofed = true
) {
  const [l, r] = [x - w / 2, x + w / 2],
    [a, b] = [l + out * 0.62, r - out * 0.62]
  const ring: Vec2[] = [
    [l, 0],
    [a, out],
    [b, out],
    [r, 0],
  ]
  ring.slice(1).forEach(([u, v], i) => {
    const [p, q] = ring[i],
      wide = Math.hypot(u - p, v - q)
    k.at(p, 0, q, Math.atan2(q - v, u - p), () => {
      const sill = foot + 0.12,
        head = top - 0.12,
        n = i === 1 ? lights : 1,
        light = (wide - 0.06) / n,
        transom = head - (head - sill) * 0.27
      sheet(k, 0, wide, foot, top, 0, white)
      for (let j = 0; j < n; j++) {
        const [g, h] = [0.03 + j * light + 0.05, 0.03 + (j + 1) * light - 0.05]
        sheet(k, g, h, sill, transom - 0.04, 0.006, glass)
        sheet(k, g, h, transom + 0.04, head, 0.006, glass)
      }
      k.box(wide / 2, sill - 0.04, 0.03, wide + 0.04, 0.07, 0.1, white)
      k.box(wide / 2, top - 0.03, 0.03, wide + 0.05, 0.08, 0.09, white)
    })
  })
  // Its foot slopes back to the wall in the paint of the shop.
  if (foot > 1)
    ring.slice(1).forEach(([u, v], i) => {
      const [p, q] = ring[i],
        low: Point[] = [
          [p * 0.88 + x * 0.12, foot - 0.3, q * 0.25],
          [u * 0.88 + x * 0.12, foot - 0.3, v * 0.25],
          [u, foot, v],
          [p, foot, q],
        ]
      face(k, low, shaded(cream, 0.82), metres(low))
    })
  if (!roofed) return
  const rise = 0.32,
    o = 1.06
  ring.slice(1).forEach(([u, v], i) => {
    const [p, q] = ring[i],
      at = (n: number) => x + (n - x) * o
    const slope: Point[] = [
      [at(p), top, q * o],
      [at(u), top, v * o],
      [x + (u - x) * 0.62, top + rise, 0.01],
      [x + (p - x) * 0.62, top + rise, 0.01],
    ]
    face(k, i === 1 ? slope : [slope[0], slope[1], i ? slope[3] : slope[2]], lead, metres(slope))
  })
}

/** Foot of a bay below its windows. */
function plinth(k: Kit, x: number, w: number, top: number, out: number, paint: Coat) {
  const [l, r] = [x - w / 2, x + w / 2]
  const ring: Vec2[] = [
    [l, 0],
    [l + out * 0.62, out],
    [r - out * 0.62, out],
    [r, 0],
  ]
  ring.slice(1).forEach(([u, v], i) => {
    const [p, q] = ring[i],
      wide = Math.hypot(u - p, v - q)
    k.at(p, 0, q, Math.atan2(q - v, u - p), () => panel(k, 0, wide, -0.15, top, 0, paint))
  })
}

/** White door with two tall panes, a letter box in the middle and a light over it. */
function cornerDoor(k: Kit, x: number, y: number) {
  const w = 1,
    top = 2.62 - y
  k.at(x, y, 0, 0, () => {
    k.box(0, -0.06, 0.06, w + 0.08, 0.12, 0.17, '#a9a397')
    sheet(k, -w / 2, w / 2, 0, top, 0.012, white)
    for (const s of [-1, 1]) k.box(s * (w / 2 - 0.035), top / 2, 0.03, 0.07, top, 0.06, white)
    for (const h of [2.03, top - 0.03]) k.box(0, h, 0.03, w - 0.1, 0.06, 0.06, white)
    sheet(k, -0.42, 0.42, 2.07, top - 0.06, 0.018, glass)
    k.box(0, 1, 0.018, 0.84, 1.98, 0.02, '#e6e6e2')
    for (const s of [-1, 1]) {
      sheet(k, s * 0.195 - 0.135, s * 0.195 + 0.135, 0.98, 1.88, 0.031, glass)
      sheet(k, s * 0.195 - 0.135, s * 0.195 + 0.135, 0.18, 0.72, 0.031, '#dadad5')
    }
    k.box(0, 0.85, 0.034, 0.26, 0.05, 0.01, 'metal:#a8935a')
    k.box(-0.35, 1, 0.045, 0.04, 0.12, 0.04, 'metal:#a8935a')
  })
}

/** 66 on the corner and 68 beside it, both once shops. */
function shops(k: Kit) {
  front(k, 'w133636159', ({ wide }) => shopRoof(k, 0, wide, [0.22, 2.75, wide - 0.2]), 13)
  front(
    k,
    'w133636159',
    ({ wide, depth, datum }) => {
      shopRoof(k, 0, wide, [0.2, 2.78, wide - 0.12], 0.42)
      cornerDoor(k, 3.68, k.ground(3.68, 0.2) - datum + 0.05)
      k.box(3.72, 3.52, 0.02, 1.14, 0.19, 0.03, '#f0efea')
      k.sign(3.72, 3.52, 0.037, 1.1, 0.16, 'CATHARINE STREET', '#f0efea', '#24272a', 0, {
        border: false,
        height: 0.66,
        pixelsPerMetre: 420,
      })
      // The end wall towards St Philip's Road, from the corner to the back.
      k.at(wide, 0, 0, Math.PI / 2, () => {
        shopRoof(k, 0, depth, [0.12, 1.05, 3.45])
        oriel(k, 2.3, 1.95, 3.72, 5.3, 0.5, 3)
        oriel(k, 5.15, 1.35, 3.72, 5.2, 0.42, 2)
        // Canted bay below the second one, under the same lead.
        plinth(k, 5.3, 2.3, 0.62, 0.4, cream)
        oriel(k, 5.3, 2.3, 0.62, 2.95, 0.4, 4, false)
      })
    },
    14
  )
}

/** Upright boards from one map point to another. */
function planks(k: Kit, a: Vec2, b: Vec2, high: number, tints: string[]) {
  const w = length(a, b),
    n = Math.max(2, Math.round(w / 0.15))
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    for (let i = 0; i < n; i++)
      k.box(
        ((i + 0.5) * w) / n,
        high / 2 - 0.03,
        i % 2 ? 0.012 : 0,
        w / n + 0.01,
        high - (i % 3) * 0.008,
        0.022,
        tints[(i * 5 + (i >> 2)) % tints.length]
      )
  })
}
const boards = [
  ['#6b5a49', '#63533f', '#735f4b'],
  ['#3d4a41', '#384439', '#424f45'],
  ['#5d4436', '#553d31', '#654b3b'],
]

/** Kerbed bed with shrubs and white roses. */
function planter(k: Kit) {
  const [s0, s1] = bed.s,
    [r0, r1] = bed.r
  const corners = [on(s0, r0).at, on(s1, r0).at, on(s1, r1).at, on(s0, r1).at]
  terrain(k, () => {
    k.convexGround(corners, 0.13, 'soil:#6a5a49')
    corners.forEach((a, i) => {
      const b = corners[(i + 1) % 4],
        w = length(a, b)
      k.at(a[0], 0, a[1], yawOf(a, b), () => {
        const n = Math.round(w / 0.9)
        for (let j = 0; j < n; j++)
          k.box(((j + 0.5) * w) / n, 0.08, 0, w / n - 0.012, 0.2, 0.14, j % 2 ? '#a7a299' : '#9e998f')
      })
    })
  })
  const green = foliage('#6f8a3e'),
    dark = foliage('#4d6a38'),
    rose = foliage('#e6e4d6')
  let i = 0
  for (let s = s0 + 0.55; s < s1 - 0.3; s += 0.82)
    for (const r of [r0 + 0.42, r1 - 0.45]) {
      const [x, z] = on(s, r).at,
        high = 0.7 + ((i * 7) % 5) * 0.13
      rigid(k, k.ground(x, z), () => {
        leafyShrub(k, [x, 0.1, z], 0.95, high, i % 3 ? green : dark, { size: 0.3, cards: 60, seed: i * 1.3 })
        if (i % 4 === 1)
          leafyShrub(
            k,
            [x + 0.1, high - 0.1, z],
            0.5,
            0.3,
            { ...rose, core: green.core },
            {
              size: 0.13,
              cards: 14,
              seed: i,
            }
          )
      })
      i++
    }
}

function posts(k: Kit) {
  for (const [x, z] of bollards)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, 0, () => {
        k.cyl(0, 0.36, 0, 0.082, 0.1, 0.84, black, 10)
        k.cyl(0, 0.84, 0, 0.084, 0.084, 0.13, '#b8322c', 10)
        k.cyl(0, 0.94, 0, 0.1, 0.1, 0.09, black, 10)
        k.cyl(0, 1.0, 0, 0.055, 0.095, 0.05, black, 10)
      })
    )
  // Blue sign: ahead for all, and cycles both ways.
  const [x, z] = sign,
    turn = yawOf(on(8.3, 3).at, on(8.3, 4).at)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, turn, () => {
      k.cyl(0, 1.3, 0, 0.038, 0.038, 2.7, steel, 8)
      k.box(0, 2.36, 0.034, 0.555, 0.515, 0.01, '#8b9091')
      k.box(0, 2.36, 0.045, 0.56, 0.52, 0.012, '#e9ebec')
      k.box(0, 2.36, 0.053, 0.53, 0.49, 0.008, '#1f5fae')
      const ink = '#f3f4f4'
      const arrow = (u: number, y: number, h: number, up: number) => {
        k.box(u, y, 0.06, 0.028, h, 0.006, ink)
        for (const s of [-1, 1])
          k.box(u + s * 0.028, y + up * (h / 2 - 0.03), 0.06, 0.085, 0.024, 0.006, ink, 0, 0, s * up * -0.85)
      }
      arrow(-0.15, 2.36, 0.34, 1)
      arrow(0.12, 2.23, 0.15, -1)
      // A cycle above the arrow that points down.
      for (const u of [0.05, 0.2]) {
        k.cyl(u, 2.42, 0.058, 0.055, 0.055, 0.006, ink, 14, Math.PI / 2)
        k.cyl(u, 2.42, 0.06, 0.038, 0.038, 0.006, '#1f5fae', 14, Math.PI / 2)
      }
      k.box(0.125, 2.455, 0.062, 0.12, 0.014, 0.006, ink, 0, 0, 0.5)
      k.box(0.125, 2.49, 0.062, 0.1, 0.014, 0.006, ink)
    })
  )
}

/** Telegraph pole with a wire to the eaves of each home near it. */
function telegraph(k: Kit) {
  const [x, z] = pole,
    tall = 8.6,
    ring = 8.15,
    iron = '#33363a'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0, () => {
      k.cyl(0, tall / 2 - 0.1, 0, 0.1, 0.145, tall + 0.2, '#4f443a', 10)
      k.cyl(0, tall + 0.02, 0, 0.105, 0.11, 0.05, iron, 10)
      k.cyl(0, ring, 0, 0.19, 0.19, 0.05, iron, 12)
      k.box(0.02, 1.7, -0.14, 0.12, 0.09, 0.02, '#d9d7cf')
      for (let j = 0; j < 9; j++)
        k.rod(0, 3.1 + j * 0.44, 0, j % 2 ? 0.27 : -0.27, 3.1 + j * 0.44, 0, 0.011, iron, 5)
    })
  )
  const reach = 26,
    high = terrainHeight(x, z) + ring
  absolute(k, () => {
    for (const p of homePlans.near({ west: x - reach, east: x + reach, north: z - reach, south: z + reach })) {
      if (p.way.id !== way) continue
      const home = toWorld(p.frame, [p.side > 0 ? p.wide - 0.3 : 0.3, -0.06]),
        long = Math.hypot(home[0] - x, home[1] - z)
      if (long > reach || long < 2.5) continue
      const end = p.datum + p.eaves - 0.15,
        n = Math.max(2, Math.round(long / 8))
      const at = (i: number): Point => {
        const t = i / n
        return [
          x + (home[0] - x) * t,
          high + (end - high) * t - 4 * t * (1 - t) * long * 0.014,
          z + (home[1] - z) * t,
        ]
      }
      for (let i = 0; i < n; i++) k.rod(...at(i), ...at(i + 1), 0.006, '#34373a', 3)
    }
  })
}

/** Satellite dish on a short arm. */
function dish(k: Kit, x: number, y: number, turn = 0.5) {
  k.at(x, y, 0, turn, () => {
    k.rod(0, -0.12, 0, 0, -0.02, 0.28, 0.018, '#4a4e50', 5)
    k.cyl(0, 0, 0.3, 0.29, 0.2, 0.05, '#565b5e', 14, Math.PI / 2 - 0.35)
    k.rod(0, -0.2, 0.32, 0, -0.08, 0.62, 0.01, '#4a4e50', 5)
  })
}

const place: Place = {
  ribbon(k, f, index, section) {
    kerbside(k, f, index, section, 1, right)
    kerbside(k, f, index, section, -1, left)
    streetParking(k, f.id, index)
  },
  *paint(k) {
    terrain(k, () => {
      for (const [which, from, to] of lines)
        for (const inset of [0.2, 0.33]) along(k, which, from, to, inset, 0.05, yellow)
      for (const [which, from, to] of bays) {
        const over = which > 0 ? onto.east : onto.west
        for (let s = from; s < to - 0.5; s += 2) {
          along(k, which, s, s + 0.95, 2.05 - over, 0.07, pale)
          // The inner edge of each bay is marked on the pavement.
          const r = kerbAt(which > 0 ? east : west, s) + over + 0.12
          along(k, which, s + 0.2, s + 0.75, -over - 0.12, 0.06, pale, pavement(r) + 0.004)
        }
      }
    })
    yield
    for (const car of cars) {
      terrain(k, () => parkedCar(k, car))
      yield
    }
    shops(k)
    // The pavement of St Philip's Road reaches the end wall of 66.
    terrain(k, () => k.convexGround(apron, 0.025, walk))
    yield
    planter(k)
    broadTree(k, {
      ...tree,
      clear: 2.5,
      limbs: 15,
      sprays: 46,
      size: 0.74,
      tints: ['#6f8a48', '#5f7a3e', '#7c9652', '#557038'],
      bark: '#75695a',
    })
    posts(k)
    yield
    telegraph(k)
    for (const at of lamps) lampColumn(k, ...at, yawOf(on(100, 0).at, on(101, 0).at), 6)
    yield
    terrain(k, () => {
      gates.forEach(([, from, to, high], i) =>
        planks(k, on(...from).at, on(...to).at, high, boards[i % boards.length])
      )
      for (const [, from, to] of fences)
        planks(k, on(...from).at, on(...to).at, 1, ['#64493c', '#5a4135', '#6d5143'])
      k.convexGround(forecourt, 0.024, 'asphalt:#cfc8b9')
    })
    bins.forEach(([x, z], i) =>
      rigid(k, k.ground(x, z), () =>
        k.at(x, 0.05, z, yawOf(on(76, 0).at, on(77, 0).at) + (i ? 0.08 : -0.05), () => {
          k.box(0, 0.5, 0, 0.5, 0.92, 0.52, '#303336')
          k.box(0, 0.99, 0.02, 0.55, 0.07, 0.6, '#292c2f')
          k.box(0, 0.12, -0.27, 0.42, 0.16, 0.05, '#1d1f21')
        })
      )
    )
    front(k, 'w430813560', () => k.at(0, 0, 0, -Math.PI / 2, () => dish(k, -1.3, 3.9, -0.6)))
    front(k, 'w133643329', () => dish(k, 2.4, 3.9))
    front(k, 'w430813324', ({ wide }) => {
      dish(k, wide - 0.9, 3.7)
      dish(k, wide - 0.25, 3.75, 0.7)
    })
  },
}
export default place
