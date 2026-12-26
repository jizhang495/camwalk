import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { absolute, rigid, terrain, type Kit } from '../kit'
import { yawOf } from '../streetPlan'
import {
  along,
  bands,
  banner,
  bays,
  block,
  buff,
  deck,
  foundationLevel,
  headers,
  onWall,
  pale,
  pipe,
  plant,
  plinthBrick,
  render,
  scanOf,
  steel,
  weathered,
  wedge,
} from '../regional/helmoreParts'
import {
  angle,
  away,
  bed,
  broad,
  cornerRing0,
  hoops,
  plinth,
  pale as front,
  rail,
  road,
  setBack,
  terrace,
  terraceY,
  totem,
  upperRing,
} from '../regional/helmorePlan'
import { foliage, leafyShrub } from '../plants'
import { lightBicycle } from '../regional/stEdmundsCycles'
import type { BuildingDetail } from './types'

// Helmore Building, Anglia Ruskin University, 1983: the part at the corner of
// East Road and Broad Street. Buff brick, narrow dark windows, and a ribbed
// pier on the splayed corner that runs out into a battered buttress.
// N Chadwick, 12 March 2016: https://www.geograph.org.uk/photo/4982749
// N Chadwick, 20 April 2014: https://www.geograph.org.uk/photo/3998306
// N Chadwick, 16 February 2015: https://www.geograph.org.uk/photo/4372802
// Date and name: https://www.cambridge2000.com/cambridge2000/html/0012/PC192948.html
// The columns of windows are measured in the first photograph. Heights and the
// plant room follow the Environment Agency survey of 2019. The sides to the
// yard are on no photograph and repeat the columns of the street fronts.
// The ground of the game is lower here than in the survey. The terrace makes
// up for part of it and runs down to the pavement before the south part.
const top = 12.94
const pierTop = 12.05

/** Ribbed pier and buttress, in a frame with +Z out along the bisector of the corner. */
function pier(k: Kit, foot: number) {
  const rib = 0.5,
    groove = 0.3
  // The splay behind the ribs.
  k.box(0, (foot + pierTop) / 2, -0.32, 0.36, pierTop - foot, 0.7, scanOf('gault:#8a7259'))
  for (const s of [-1, 1])
    block(k, s * (groove / 2 + rib / 2), (foot + pierTop) / 2, -0.2, rib, pierTop - foot, 0.8, buff)
  k.box(0, pierTop + 0.06, -0.18, 1.42, 0.12, 0.92, weathered)
  const slope: Vec2[] = [
      [0.1, 4.32],
      [0.34, 4.32],
      [1.62, 2.1],
      [1.78, 1.92],
      [1.78, 1.8],
      [2.2, 1.45],
      [2.3, 1.22],
      [2.3, foot],
      [0.1, foot],
    ],
    skin = (i: number) => (i === 0 || i > 5 ? buff : i === 1 ? 'stone:#8a8475' : weathered)
  for (const s of [-1, 1]) {
    const [l, r] = s < 0 ? [-0.7, -groove / 2 + 0.03] : [groove / 2 - 0.03, 0.7]
    wedge(k, l, r, slope, buff, skin)
  }
  wedge(
    k,
    -0.14,
    0.14,
    slope.map(([z, y], i): Vec2 => [i && i < 8 ? z - 0.2 : z, y - (i < 7 ? 0.1 : 0)]),
    'stone:#5f594d',
    () => 'stone:#5f594d'
  )
}

/** Low brick block with a sloping stone cap, in the frame of a wall. */
function lowBlock(k: Kit, l: number, r: number, out: number, foot: number) {
  const high = 2.86
  block(k, (l + r) / 2, (foot + high) / 2, out / 2, r - l, high - foot, out, plinthBrick)
  wedge(
    k,
    l - 0.07,
    r + 0.07,
    [
      [0, high],
      [out + 0.08, high],
      [out + 0.08, high + 0.1],
      [0, high + 0.4],
    ],
    weathered,
    () => weathered
  )
}

/** Paving, steps, hoops, the sign, the planted bed and the rail. */
function ground(k: Kit) {
  const { from, to, near, far, high, tread, risers } = terrace,
    flag = 'flags:#c9b9a6',
    edge = 'plaster:#c4bdaf'
  const at = (s: number, out: number, y: number): [number, number, number] => {
    const [x, z] = road.map([s, -out])
    return [x, y, z]
  }
  const quad = (
    a: number,
    b: number,
    n: number,
    f: number,
    y: (s: number, out: number) => number,
    tint = flag
  ) => {
    const [p, q, r, t] = [at(a, n, y(a, n)), at(a, f, y(a, f)), at(b, f, y(b, f)), at(b, n, y(b, n))]
    k.tri(p, q, r, tint)
    k.tri(p, r, t, tint)
  }
  absolute(k, () => {
    const bayS = 6
    for (let i = 0; i < bayS; i++) {
      const [a, b] = [from + ((to - from) * i) / bayS, from + ((to - from) * (i + 1)) / bayS]
      quad(a, b, near, far, terraceY)
      // Kerb along the pavement of East Road.
      const [p, q] = [at(a, far, terraceY(a, far)), at(b, far, terraceY(b, far))]
      k.tri(p, [p[0], p[1] - 0.45, p[2]], [q[0], q[1] - 0.45, q[2]], edge, [
        [a, 0.45],
        [a, 0],
        [b, 0],
      ])
      k.tri(p, [q[0], q[1] - 0.45, q[2]], q, edge, [
        [a, 0.45],
        [b, 0],
        [b, 0.45],
      ])
    }
    for (let i = 0; i < risers; i++) {
      const s = from - i * tread,
        y = high - i * 0.125
      if (i) quad(s, s + tread, near, far, () => y)
      const [p, q] = [at(s, near, y), at(s, far, y)],
        low = y - (i === risers - 1 ? 0.5 : 0.13)
      k.tri(p, [p[0], low, p[2]], [q[0], low, q[2]], edge, [
        [0, y],
        [0, low],
        [8, low],
      ])
      k.tri(p, [q[0], low, q[2]], q, edge, [
        [0, y],
        [8, low],
        [8, y],
      ])
      // Pale nosing.
      const [x, z] = road.map([s + 0.05, -(near + far) / 2])
      k.at(x, y + 0.004, z, yawOf(road.map([s, -near]), road.map([s, -far])), () =>
        k.box(0, 0, 0, far - near, 0.012, 0.07, '#d8d3c8')
      )
    }
  })
  // Hoops with bicycles, as in every photograph.
  const yaw = yawOf(road.map([0, 0]), road.map([1, 0]))
  let n = 0
  for (let s = hoops.from; s <= hoops.to; s += hoops.step, n++) {
    const [x, z] = road.map([s, -hoops.out])
    rigid(k, terraceY(s, hoops.out), () =>
      k.at(x, 0, z, yaw + Math.PI / 2, () => {
        for (const u of [-0.36, 0.36]) k.cyl(u, 0.38, 0, 0.024, 0.024, 0.76, 'metal:#9aa0a3', 6)
        k.box(0, 0.77, 0, 0.77, 0.045, 0.045, 'metal:#9aa0a3')
        if (n % 4 !== 3) k.at(0.05 * ((n % 3) - 1), 0, 0.2, 0, () => lightBicycle(k, n * 5 + 2))
      })
    )
  }
  const [tx, tz] = road.map([totem.s, -totem.out])
  rigid(k, terraceY(totem.s, totem.out), () =>
    k.at(tx, 0, tz, yawOf(road.map([0, 0]), road.map([0, -1])), () => {
      const { w, d, h } = totem
      k.box(0, 0.09, 0, w + 0.5, 0.18, d + 0.5, scanOf(buff))
      k.box(0, 0.2, 0, w + 0.56, 0.05, d + 0.56, 'metal:#3b4145')
      k.box(0, 0.36, 0, w + 0.03, 0.32, d + 0.03, 'metal:#4b5257')
      k.box(0, h / 2 + 0.15, 0, w, h - 0.3, d, 'enamel:#c9ced3')
      for (const s of [-1, 1]) {
        k.box(0, 1.02, s * (d / 2 + 0.006), w - 0.06, 0.22, 0.012, 'enamel:#27418c', 0, 0, 0.16 * s)
        k.box(0, 0.68, s * (d / 2 + 0.005), w - 0.06, 0.44, 0.01, 'enamel:#7fa9cf')
        k.sign(
          0,
          2.28,
          s * (d / 2 + 0.012),
          w - 0.2,
          0.5,
          'Anglia Ruskin\nUniversity',
          'transparent',
          '#27418c',
          s < 0 ? Math.PI : 0,
          {
            border: false,
            font: 'Arial,sans-serif',
            weight: 600,
            height: 0.34,
            pixelsPerMetre: 280,
          }
        )
      }
    })
  )
  // Bed of flowers and low shrubs behind a brown brick edge.
  terrain(k, () => {
    along(k, broad.map([0, 0]), broad.map([1, 0]), () => {
      const { from: a, to: b, near: c, far: d, high: h } = bed
      const cuts = 6
      for (let i = 0; i < cuts; i++) {
        const w = (b - a) / cuts,
          x = a + (i + 0.5) * w
        k.box(x, h / 2 - 0.1, d - 0.12, w + 0.01, h + 0.2, 0.24, 'stock:#7d6650')
        k.box(x, h / 2 - 0.1, c + 0.1, w + 0.01, h + 0.2, 0.2, 'stock:#7d6650')
        k.box(x, h / 2 - 0.12, (c + d) / 2, w + 0.01, h, d - c - 0.4, 'matte:#4b4034')
      }
      for (const x of [a + 0.1, b - 0.1])
        k.box(x, h / 2 - 0.1, (c + d) / 2, 0.2, h + 0.2, d - c, 'stock:#7d6650')
      for (let i = 0; i < 46; i++) {
        const x = a + 0.4 + ((b - a - 0.8) * i) / 45,
          z = (c + d) / 2 + (((i * 7) % 5) - 2) * 0.12
        k.ball(x, h + 0.08, z, 0.2, 0.17, 0.2, 'foliage:#5d7a3e')
        if (i % 2) k.box(x + 0.05, h + 0.27, z + 0.05, 0.06, 0.05, 0.06, i % 3 ? '#e9d24a' : '#f0ead0')
      }
    })
    rail.slice(1).forEach((q, i) =>
      along(k, rail[i], q, (w) => {
        const parts = Math.max(1, Math.round(w / 1.85))
        for (const y of [0.55, 1.05]) k.box(w / 2, y, 0, w, 0.05, 0.05, steel)
        for (let j = i ? 1 : 0; j <= parts; j++) k.box((w * j) / parts, 0.5, 0, 0.05, 1.1, 0.05, steel)
      })
    )
  })
  for (const [s, size, tint] of [
    [5, 0.7, '#4f6a3c'],
    [9.5, 0.6, '#5b7443'],
    [14.2, 0.75, '#48633a'],
    [18.4, 0.6, '#5b7443'],
  ] as const) {
    const [x, z] = broad.map([s, -(bed.near + bed.far) / 2])
    rigid(k, terrainHeight(x, z) + bed.high - 0.08, () =>
      leafyShrub(k, [x, 0, z], 1.1 * size, size, foliage(tint), { seed: s })
    )
  }
}

const model: BuildingDetail = {
  id: 'w135077623',
  name: 'Helmore Building',
  aliases: ['Anglia Ruskin University, Helmore Building'],
  view: [1075.2, -44.6, 1085.1, -29.3, 6.4],
  wall: 'stock:#b8956c',
  roof: 'matte:#6b6d6f',
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 4) return false
    const ring = upperRing,
      full = broad.w - setBack
    // Broad Street, from its far end to the corner.
    onWall(k, site, ring[1], ring[2], (w, base) => {
      const plain = [4.9, 8.1, 10.6, 13.8, 16.2, 19.4, 21.8, 25]
      bays(k, w, base, top, { plain, ends: [2.4, w - 1.9], sunk: [2.4, ...plain] })
      bands(k, 1.75, 3.2)
      bands(k, w - 2.55, w - 0.55)
      headers(k, 3.4, w - 2.7)
      for (const x of [6.4, 23.3]) pipe(k, x, base, top - 0.75)
      banner(k, 26.15, 7.35)
      lowBlock(k, full - plinth.side - 0.2, full - 0.35, plinth.sideOut, base)
    })
    // East Road, from the corner to the taller south part.
    onWall(k, site, ring[2], ring[3], (w, base) => {
      bays(k, w, base, top, { plain: [5.9, 8.35, 10.4, 12.4], ends: [2.2] })
      bands(k, 0.55, 2.9)
      headers(k, 3.1, w - 0.4)
      pipe(k, w - 0.25, base, top - 0.75)
      const { to, out } = plinth
      lowBlock(k, 0.35, to, out, base)
      // Pale wall before the lower floor.
      const z = front.out - front.thick / 2,
        high = 2.42
      k.box((to + w) / 2, (base + high) / 2, z, w - to, high - base, front.thick, render)
      k.box(
        to + front.thick / 2,
        (base + high) / 2,
        (out + z) / 2,
        front.thick,
        high - base,
        z - out + 0.1,
        render
      )
      k.box((to + w) / 2 - 0.03, high + 0.04, z, w - to + 0.06, 0.09, 0.4, steel)
      k.box(to + front.thick / 2, high + 0.036, (out + z) / 2, 0.4, 0.085, z - out + 0.1, steel)
    })
    // The yard. Its walls are on no photograph.
    onWall(k, site, ring[0], ring[1], (w, base) => {
      const plain = [4.7, 7.3, 9.9]
      bays(k, w, base, top, { plain, ends: [2.2, w - 2.2], sunk: [2.2, ...plain, w - 2.2] })
      bands(k, 1.5, 2.9)
      bands(k, w - 2.9, w - 1.5)
      headers(k, 3.1, w - 3.1)
    })
    const party = 15.4,
      yard: [Vec2, Vec2] = [cornerRing0[3], cornerRing0[0]]
    onWall(k, site, ...yard, (w, base) => {
      const plain = [18.3, 20.7, 23.9, 26.3]
      bays(k, w, base, top, { plain, ends: [w - 2.4], sunk: [...plain, w - 2.4] }, party)
      bands(k, w - 3.1, w - 1.7)
      headers(k, party + 0.6, w - 3.3)
      pipe(k, 22.3, base, top - 0.75)
    })
    // Level roof behind a thin dark edge.
    deck(k, ring, top - 0.3, 'matte:#6b6d6f')
    ring.forEach((a, i) =>
      along(k, a, ring[(i + 1) % ring.length], (w) => {
        if (i === 3) return
        k.box(w / 2, top + 0.02, -0.12, w + 0.08, 0.12, 0.36, 'metal:#3d3f41')
        k.box(w / 2, top - 0.17, -0.28, w - 0.2, 0.3, 0.03, scanOf(buff))
      })
    )
    along(k, ...yard, (w) => {
      k.box((party + w) / 2, top + 0.02, -0.12, w - party, 0.12, 0.36, 'metal:#3d3f41')
    })
    along(k, ring[1], ring[2], () => plant(k, 13.4, -11.2, 12.6, 4.4, top - 0.3, 16))
    // The corner pier stands on the pavement.
    const foot = (k.scope === 'building' ? 0 : terrainHeight(...angle) - foundationLevel(site)) - 0.55
    k.at(angle[0], 0, angle[1], Math.atan2(away[0], away[1]), () => pier(k, foot))
    if (k.scope !== 'building') ground(k)
    return true
  },
}
export default model
