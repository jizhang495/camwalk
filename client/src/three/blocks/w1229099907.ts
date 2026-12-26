import type { Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import {
  archedDoor,
  at,
  black,
  cornice,
  flatDormer,
  footway,
  front,
  gauged,
  halfRound,
  lead,
  lining,
  planes,
  rect,
  roundRing,
  sides,
  slate,
  wall,
  white,
  type Light,
} from '../regional/bridgeLaneParts'
import { plate } from '../regional/magdaleneRiver'
import { tiled } from '../regional/hillsRoadStreet'
import { axes } from '../regional/quaysidePlan'
import { downpipe } from '../regional/quaysideParts'
import { along, strip } from '../regional/wallFrame'
import { doorSteps, zimbabweId } from '../regional/zimbabwePlan'
import type { BuildingDetail } from './types'

// Zimbabwe House, 28 Thompson's Lane, Magdalene College: a late twentieth-century house in buff brick
// that ends the old terrace, with a raised ground floor, a plain gable and a white arched door up steps.
// https://www.geograph.org.uk/photo/7188602 (1 June 2022)
// https://www.geograph.org.uk/photo/5560993 (6 October 2017)
// Cornice, ridge and the shared stack follow Wortley Lodge next door. The wing follows the 2022 height
// survey. The number of bays in the lane front and the whole back are estimates.
const buff = 'stock:#fbe9c6',
  arch = 'stock:#f3e6c6'
const eaves = 7.65,
  ridge = 10.8,
  rear = 7.4,
  wing = 7.62

const model: BuildingDetail = {
  id: zimbabweId,
  name: 'Zimbabwe House',
  view: [42.4, -693.6, 36.9, -682.5, 3.9],
  wall: buff,
  roof: slate,
  eaves,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 6) return false
    const foot = (a: Vec2, b: Vec2) =>
      k.scope === 'building' ? -0.12 : wallProfile(a, b, foundationLevel(site), -0.12).base
    // The gable goes on behind the wing to the back wall.
    const [a, b, c, d] = [p[1], p[2], p[4], p[5]]
    const [u, v, s, t] = [b[0] - a[0], b[1] - a[1], d[0] - c[0], d[1] - c[1]]
    const m = ((c[0] - a[0]) * t - (c[1] - a[1]) * s) / (u * t - v * s)
    const end: Vec2 = [a[0] + u * m, a[1] + v * m]
    paving(k, p)
    lane(k, p[0], p[1], foot(p[0], p[1]))
    gable(k, p[1], end, foot(p[1], p[2]))
    along(k, p[2], p[3], (w) => entrance(k, w, foot(p[2], p[3])))
    along(k, p[3], p[4], (w) => {
      const base = foot(p[3], p[4])
      const door = { x: 2.15, sill: 0.04, w: 1, h: 2.25 }
      front(k, w, base, wing, buff, [{ x: 2.15, sill: 4.55, w: 1.35, h: 2.15, lights: 3 }], arch, [
        rect(door.x - 0.5, 0.04, door.x + 0.5, 2.29),
      ])
      gauged(k, door, arch, 0.24)
      lining(k, rect(door.x - 0.5, 0.04, door.x + 0.5, 2.29), 0, -0.14, buff)
      k.box(door.x, 1.165, -0.12, 1, 2.25, 0.05, black)
      for (const x of sides)
        for (const [y, h] of [
          [0.5, 0.6],
          [1.5, 1.1],
        ])
          k.box(door.x + x * 0.22, y, -0.088, 0.34, h, 0.016, 'enamel:#2c302d')
      k.ball(door.x + 0.38, 1.05, -0.07, 0.03, 0.03, 0.03, 'metal:#b3935a')
      downpipe(k, 0.12, 0.05, wing - 0.1, black, 0.09)
      parapet(k, w)
    })
    along(k, p[4], end, (w) => {
      front(k, w, foot(p[4], end), wing, buff, [{ x: w / 2, sill: 4.9, w: 0.8, h: 1.4, lights: 2 }], arch)
      parapet(k, w)
    })
    // Flat roof of the wing behind its black edge.
    const ring = [p[2], p[3], p[4], end]
    planes(k, [ring.map(([x, z]): [number, number, number] => [x, wing + 0.06, z])], lead)
    wall(
      k,
      end,
      p[5],
      foot(end, p[5]),
      rear + 0.03,
      buff,
      [1.6, 4.7].flatMap((x) => [2.3, 5.1].map((sill): Light => ({ x, sill, w: 1, h: 1.55 })))
    )
    along(k, end, p[5], (w) => k.box(w / 2, rear - 0.04, 0.07, w, 0.11, 0.13, black))
    return true
  },
}
export default model

/** Worn setts between the flags and the kerb of the lane, and round the steps to Maltings Yard. */
function paving(k: Kit, p: Vec2[]) {
  if (k.scope === 'building') return
  const [f, g] = [axes(p[0], p[1]), axes(p[1], p[2])],
    setts = 'setts:#a9adb0'
  tiled(k, [f.map([0, -1.3]), f.map([0, -2.35]), f.map([f.w, -2.35]), f.map([f.w, -1.3])], -0.036, setts)
  tiled(k, [g.map([-2.35, 0]), g.map([-2.35, -3.7]), g.map([6.4, -3.7]), g.map([6.4, 0])], -0.037, setts)
}

/** Black flat edge of the wing. */
const parapet = (k: Kit, w: number) => k.box(w / 2, wing + 0.07, 0.03, w + 0.12, 0.16, 0.2, black)

function lane(k: Kit, a: Vec2, b: Vec2, base: number) {
  along(k, a, b, (w) => {
    footway(k, w)
    const xs = [1.75, 4.85]
    front(
      k,
      w,
      base,
      eaves,
      buff,
      xs.flatMap((x): Light[] => [
        { x, sill: 0.36, w: 1, h: 1.02, lights: 2 },
        { x, sill: 2.3, w: 1, h: 1.75 },
        { x, sill: 5.05, w: 1, h: 1.62 },
      ]),
      arch
    )
    cornice(k, w, eaves)
    planes(
      k,
      [
        [at(0, eaves, -0.4), at(w + 0.03, eaves, -0.4), at(w + 0.03, ridge, 2.9), at(0, ridge, 2.9)],
        [at(0, ridge, 2.9), at(w + 0.03, ridge, 2.9), at(w + 0.03, rear, 6.42), at(0, rear, 6.42)],
      ],
      slate
    )
    k.box(w / 2, ridge + 0.02, -2.9, w, 0.1, 0.26, lead)
    for (const x of xs) flatDormer(k, x, 8.2, -0.45, 1.2, 1.3, 1.9, 'metal:#4b545b', 3)
  })
}

/** The plain gable, with a globe lamp, brick steps, a landing and black railings. */
function gable(k: Kit, a: Vec2, b: Vec2, base: number) {
  along(k, a, b, (w) => {
    plate(
      k,
      [
        [0, base],
        [w, base],
        [w, rear],
        [2.9, ridge],
        [0, eaves],
      ],
      [],
      buff
    )
    for (const [c, d] of [
      [at(-0.02, eaves, 0), at(2.9, ridge, 0)],
      [at(2.9, ridge, 0), at(w, rear, 0)],
    ])
      strip(k, c, d, 0.11, 0.09, 'matte:#3c3e3d', 0.04)
    // Joint between the floors, and the end of the white cornice.
    k.box(1.28, 5.38, 0.004, 2.5, 0.02, 0.012, 'stone:#8f8673')
    k.box(-0.12, eaves - 0.14, -0.06, 0.26, 0.26, 0.2, '#efede6')
    k.ball(2.02, 3.25, 0.17, 0.12, 0.12, 0.12, '#f2f0e8')
    k.box(2.02, 3.25, 0.04, 0.1, 0.1, 0.08, black)
    const { foot, landing, out, high, risers } = doorSteps,
      end = 2.6,
      tread = (landing - foot) / (risers - 1)
    const y0 = -0.2
    k.box(
      (landing + end) / 2,
      (high - 0.05 + y0) / 2,
      out / 2,
      end - landing,
      high - 0.05 - y0,
      out,
      'stock:#d9c6a0'
    )
    k.box(
      (landing + end) / 2,
      high - 0.03,
      out / 2 + 0.01,
      end - landing + 0.02,
      0.06,
      out + 0.03,
      'stone:#a9a294'
    )
    for (let i = 1; i < risers; i++) {
      const y = (high * i) / risers,
        x = foot + (i - 0.5) * tread
      k.box(x, (y - 0.05 + y0) / 2, out / 2, tread, y - 0.05 - y0, out, 'stock:#d9c6a0')
      k.box(x - 0.01, y - 0.025, out / 2, tread + 0.03, 0.05, out + 0.02, 'stone:#a9a294')
    }
    // Railings with upright bars on the open side of the steps and round the landing.
    const z = out - 0.05,
      top = 0.98
    for (const h of [0.12, top]) {
      k.rod(foot, h, z, landing, high + h, z, 0.018, black, 6)
      k.rod(landing, high + h, z, end - 0.04, high + h, z, 0.018, black, 6)
    }
    const n = 22
    for (let i = 0; i <= n; i++) {
      const x = foot + ((end - 0.04 - foot) * i) / n,
        y = Math.min(high, ((x - foot) / (landing - foot)) * high)
      const post = i === 0 || i === n || i === 12
      k.box(
        x,
        y + top / 2 + (post ? 0.02 : 0),
        z,
        post ? 0.04 : 0.016,
        top + (post ? 0.04 : -0.06),
        post ? 0.04 : 0.016,
        black
      )
    }
  })
}

/** White door and surround with a half-round head at the top of the steps. */
function entrance(k: Kit, w: number, base: number) {
  const x = 0.92,
    foot = doorSteps.high,
    spring = foot + 2.05,
    [out, inner] = [0.62, 0.46]
  front(k, w, base, wing, buff, [], arch, [roundRing(x, foot, out * 2, spring)])
  halfRound(k, x, spring, out, 0.22, arch)
  plate(k, roundRing(x, foot, out * 2, spring), [roundRing(x, foot + 0.001, inner * 2, spring)], white, -0.03)
  lining(k, roundRing(x, foot, out * 2, spring), 0, -0.03, buff)
  lining(k, roundRing(x, foot, inner * 2, spring), -0.03, -0.2, white)
  archedDoor(k, x, foot, inner * 2, spring, -0.2, '#e4e2da')
  // White panels over the dark ones of the shared door.
  const h = spring - foot
  for (const s of sides)
    for (const [y, high] of [
      [0.17, 0.2],
      [0.47, 0.28],
      [0.8, 0.24],
    ])
      k.box(x + s * inner * 0.42, foot + h * y, -0.133, inner * 0.5, h * high - 0.07, 0.016, '#d3d1c8')
  k.box(x + 0.85, foot + 1.35, 0.02, 0.12, 0.2, 0.03, 'metal:#a5a9ab')
  parapet(k, w)
}
