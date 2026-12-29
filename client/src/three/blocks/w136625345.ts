import { wallProfile } from '../foundations'
import { terrain, type Kit } from '../kit'
import { facing } from '../regional/castleHillParts'
import { paintBlockPlan } from '../regional/homeBlockPaint'
import { blockPlans } from '../regional/homeBlockPlan'
import { coat, sheet, type Coat } from '../regional/homeFinish'
import { paintWall, spandrels, voussoirs, type Hole } from '../regional/homeFronts'
import { walkHeight } from '../walkHeight'
import { sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// 177–179 Victoria Road. Stephen Craven, 27 April 2024, geograph.org.uk/photo/7785743.
// X runs west along the 9.54 m frontage from the joint with Golden Dragon.
const join = 4.15
const white = 'enamel:#efeee6'
const ink = '#302f2f'
const colours = ['#ecaf35', '#448c75', '#b6446b', '#4273ad', '#765490']

function sash(x: number): Hole {
  return { kind: 'window', x, low: 3.62, top: 5.15, w: 0.94, lights: 2, deep: 0.153 }
}

// The same painted courses run under the sashes on both sides of the change in plinth colour.
function front(k: Kit, w: number, base: number, eaves: number, brick: Coat, holes: Hole[]) {
  for (const left of [true, false]) {
    const from = left ? 0 : join
    const wide = left ? join : w - join
    const foot = coat(left ? 'painted:#157fa6' : 'painted:#4b5053')
    k.at(from, 0, 0, 0, () =>
      paintWall(k, {
        w: wide,
        base,
        tops: [
          [0, eaves],
          [wide, eaves],
        ],
        holes: holes.filter((o) => o.x > from && o.x < from + wide).map((o) => ({ ...o, x: o.x - from })),
        phase: from,
        paint: (y) => (y < (left ? 0.56 : 0.5) ? foot : brick),
      })
    )
  }
  for (const { x, w, low, top, deep, kind } of holes) {
    if (kind !== 'window') continue
    sashWindow(k, x, (low + top) / 2, -deep, w, top - low, 2, white)
    k.box(x, low - 0.034, -0.032, w + 0.12, 0.078, 0.25, '#d1cdbf')
  }
  // Narrow conduits turn down beside the middle sash.
  for (const y of [3.43, 3.49]) k.box(w / 2, y, 0.026, w, 0.024, 0.044, ink)
  k.rod(4.188, 3.49, 0.022, 4.188, eaves - 0.13, 0.022, 0.009, ink, 4)
}

function display(k: Kit, { x, w, low, top, deep }: Hole, studio: boolean) {
  const l = x - w / 2
  const r = x + w / 2
  const y = (low + top) / 2
  sheet(k, l, r, low, top, -deep, studio ? '#333632' : '#6f7063')
  for (const edge of [l, r]) k.box(edge, y, -0.024, 0.067, top - low, 0.106, white)
  k.box(x, low, -0.011, w + 0.16, 0.082, 0.235, white)
  k.box(x, top, -0.024, w, 0.062, 0.106, white)
  if (studio) {
    // Original paper leaves hung behind the glass, picking up the colours of the board.
    for (const s of [-1, 1]) {
      const u = x + s * 0.42
      k.rod(u, top, -0.188, u, 1.73, -0.188, 0.007, '#b9afa0', 4)
      for (let i = 0; i < 5; i++) {
        const a = u + (i % 2 ? -0.14 : 0.14)
        const b = 1.79 + i * 0.156
        k.box(a, b, -0.182, 0.36, 0.122, 0.012, colours[(i + s + 1) % 5], 0, 0, i % 2 ? -0.53 : 0.53)
      }
    }
    k.sign(x, 1.29, -0.106, 1.79, 0.276, 'CAMBRIDGE', 'transparent', '#dddcc9', 0, {
      font: 'cursive',
      height: 0.99,
    })
  } else {
    // Frosted lower pane, mirror stations and two spots on the salon ceiling.
    for (const u of [x - 0.54, x + 0.54]) {
      k.box(u, 1.86, -0.44, 0.73, 1.09, 0.042, '#373c36')
      k.box(u, 1.86, -0.408, 0.632, 1, 0.024, 'glass:#8a9689')
      k.box(u, 1.442, -0.29, 0.749, 0.045, 0.3, '#c6bdae')
      k.cyl(u, top - 0.033, -0.25, 0.071, 0.071, 0.058, '#fff7d4', 8)
    }
    sheet(k, l, r, low, 1.503, -0.089, '#5b746b')
  }
  sheet(k, l, r, low, top, -0.045, 'plateGlass:#9ea8aa')
}

function studioDoor(k: Kit, { x, w, low, top, deep }: Hole) {
  const z = -deep
  k.box(x, low - 0.068, -0.02, w + 0.055, 0.136, 0.218, '#246781')
  k.box(x, low - 0.012, -0.012, w + 0.12, 0.042, 0.284, white)
  k.box(x, (low + top) / 2, z, w, top - low, 0.053, white)
  for (const [a, b] of [
    [low + 0.11, 1.102],
    [1.202, 2.17],
    [2.304, top - 0.07],
  ])
    k.box(x, (a + b) / 2, z + 0.036, w - 0.196, b - a, 0.025, 'glass:#424946')
  for (let i = 0; i < 4; i++) {
    const u = x - 0.31 + 0.207 * i
    const y = 1.789 + (i % 2) * 0.105
    sheet(k, u - 0.092, u + 0.092, y, y + 0.234, z + 0.053, colours[i])
    sheet(k, u - 0.074, u + 0.074, y + 0.14, y + 0.18, z + 0.057, '#ece4cb')
  }
  k.box(x + 0.43, 1.306, z + 0.084, 0.029, 0.187, 0.088, 'metal:#c0a16b')
  k.box(0.32, 1.35, 0.068, 0.32, 0.258, 0.139, white)
  k.box(0.32, 1.41, 0.144, 0.252, 0.023, 0.016, ink)
}

function salonDoor(k: Kit, { x, w, low, top, deep }: Hole, brick: Coat) {
  const r = w / 2
  const spring = top - r
  spandrels(k, x, spring, r, brick)
  voussoirs(k, x, spring, r, deep, brick, brick)
  const light = r - 0.063
  sheet(k, x - r, x + r, spring, top, -deep, '#ece9de')
  sheet(k, x - light, x + light, spring, spring + light, 0.009 - deep, 'glass:#394642')
  spandrels(k, x, spring, light, coat('board:#ece9de'), 0.017 - deep)
  k.box(x, (spring + low) / 2, -deep, w, spring - low, 0.073, white)
  k.box(x, spring, -deep + 0.033, w, 0.084, 0.078, white)
  for (const s of [-1, 1]) {
    const u = x + s * 0.19
    k.box(u, spring - 0.577, -deep + 0.046, 0.286, 1.01, 0.031, 'glass:#34403f')
    k.box(u, low + 0.384, -deep + 0.044, 0.276, 0.571, 0.029, '#d4d2c7')
    k.box(x + s * (r + 0.119), 0.591, 0.092, 0.306, 0.406, 0.201, '#d8d3c3')
  }
  k.box(x, low + 0.764, -deep + 0.065, 0.302, 0.051, 0.035, 'metal:#968666')
  k.box(x, low - 0.112, -0.088, w, 0.226, 0.373, '#655f51')
}

function boards(k: Kit, w: number) {
  k.box(2.284, 3.2, 0.092, 3.682, 0.505, 0.229, white)
  for (const edge of [1.813, 3.786]) {
    for (let i = 0; i < 5; i++) {
      const x = edge + (i - 2) * 0.106
      const y = 3.2 + (i % 2 ? 0.05 : -0.055)
      k.box(x, y, 0.213 + i * 0.004, 0.154, 0.333, 0.009, colours[i], 0, 0, (i - 2) * 0.145)
    }
  }
  k.sign(2.809, 3.21, 0.221, 1.041, 0.352, 'art-K', 'transparent', ink, 0, {
    font: 'cursive',
    height: 0.94,
    weight: 500,
  })
  k.box((w + 4.125) / 2, 3.043, 0.081, w - 4.125, 0.532, 0.192, 'enamel:#616566')
  const type = { font: 'Arial, sans-serif', height: 0.916, tracking: 0.063, weight: 500 }
  k.sign(6.889, 3.046, 0.19, 0.658, 0.386, 'NH', 'transparent', '#eeeae0', 0, type)
  k.sign(7.824, 3.119, 0.19, 1.192, 0.193, 'NUTTERS', 'transparent', '#eeeae0', 0, type)
  k.sign(7.824, 2.962, 0.19, 1.191, 0.116, 'HAIRDRESSING', 'transparent', '#eeeae0', 0, type)
}

export default {
  id: 'w136625345',
  name: 'Nutters',
  view: [-225.87, -1292.69, -228.12, -1288.34, 2.57],
  mass(k, site) {
    const plan = blockPlans.get(site.id)!
    const [volume] = plan.volumes
    const [a, b] = site.points.slice(2)
    const eaves = volume.options.eaves!
    const brick = coat(volume.options.wall!)
    // The two doors and the three sashes cut through one elevation. Retain
    // the common roof profile, gutters, gables and back of the street plan.
    const walls = volume.walls.map((wall) => (wall.source.includes(2) ? { ...wall, foot: eaves } : wall))
    paintBlockPlan(k, { ...plan, volumes: [{ ...volume, walls }] })
    const district = k.scope === 'district'
    const base = district ? wallProfile(a, b, plan.datum, -0.12).base : 0
    const level = (x: number, z: number) => (district ? walkHeight(x, z) - plan.datum : 0)
    const studio: Hole = {
      kind: 'door',
      x: 1.127,
      w: 1.084,
      low: level(-224.45, -1288.98) + 0.22,
      top: 2.94,
      deep: 0.117,
      lights: 1,
    }
    const salon: Hole = {
      kind: 'round',
      x: 5.076,
      w: 1.018,
      low: level(-228.39, -1288.62) + 0.18,
      top: 2.759,
      deep: 0.25,
      lights: 1,
    }
    const art: Hole = { kind: 'shop', x: 2.891, w: 2.166, low: 0.824, top: 2.965, deep: 0.504, lights: 1 }
    const hair: Hole = { kind: 'shop', x: 7.472, w: 2.636, low: 0.757, top: 2.774, deep: 0.504, lights: 1 }
    facing(k, a, b, (w) =>
      k.at(-w / 2, 0, 0, 0, () => {
        front(k, w, base, eaves, brick, [studio, art, salon, hair, sash(2.06), sash(4.79), sash(7.62)])
        studioDoor(k, studio)
        salonDoor(k, salon, brick)
        display(k, art, true)
        display(k, hair, false)
        boards(k, w)
        // The near stack is capped without pots. The top at the far end is barely exposed.
        for (const [x, z, top] of [
          [0.467, -2.676, 7.783],
          [10.348, -2.083, 6.819],
        ]) {
          k.box(x, (top + 6.13) / 2, z, 0.568, top - 6.13, 0.877, 'stock:#776f64')
          k.box(x, top, z, 0.646, 0.077, 0.95, '#574e42')
        }
        // Join the asphalt at 175 exactly and tuck it under the bend of the footway.
        if (district)
          terrain(k, () =>
            k.convexGround(
              [
                [0.0017, 3.251],
                [7.773, 3.303],
                [w, 3.234],
                [w, 0],
                [0, 0],
              ],
              0.03,
              'asphalt:#a29a8c'
            )
          )
      })
    )
    return true
  },
} satisfies BuildingDetail
