import { terrainHeight } from '@camwalk/shared'
import { absolute, rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { alongParts, hedge, pave, sheet, type P3 } from '../placeParts'
import type { Floor } from '../placeFloors'
import { floodlight } from './orchardParkSports'
import {
  approach,
  at,
  basin,
  coping,
  drain,
  lamps,
  outline,
  paintedBank,
  rim,
  side,
  skate,
  skateFloors,
  stairLeft,
  stairRight,
  thicket,
  timber,
  treads,
  yaw,
} from './plans/orchardSkate'

// Orchard Park Community Council, skate-park photographs uploaded
// September 2026. Keep the concrete curves and the walking planes
// on the same diagonal as the regional collision mesh.
const stone = 'castConcrete:#a89472',
  metal = 'metal:#848985'
function surface(k: Kit, floor: Floor) {
  const [a, b, c, d] = floor.corners
  if (!treads.has(floor)) {
    const tint = a[1] === rim && b[1] === rim ? 'castConcrete:#ad9d81' : stone
    k.tri(a, b, c, tint)
    k.tri(a, c, d, tint)
    return
  }
  // Five equal treads, centred on the straight walking slope.
  const delta = (b[1] - a[1]) / 5
  const between = (p: P3, q: P3, i: number, y: number): P3 => [
    p[0] + ((q[0] - p[0]) * i) / 5,
    y,
    p[2] + ((q[2] - p[2]) * i) / 5,
  ]
  for (let i = 0; i < 5; i++) {
    const h = a[1] + delta * (i + 0.5),
      y = i ? h - delta : a[1]
    const l = between(a, b, i, h),
      r = between(d, c, i, h)
    sheet(k, [l, between(a, b, i + 1, h), between(d, c, i + 1, h), r], stone)
    sheet(k, [l, r, between(d, c, i, y), between(a, b, i, y)], 'castConcrete:#a59786')
    k.rod(...l, ...r, 0.012, metal, 5)
  }
  sheet(k, [b, c, between(d, c, 5, b[1] - delta / 2), between(a, b, 5, b[1] - delta / 2)], stone)
}

// Broken red paint with a pale outline. Follow the same triangles as
// the curved bowl, including its change of slope near the drain.
function paintBank(k: Kit) {
  for (let i = 1; i < paintedBank.length; i++) {
    const near = paintedBank[i - 1],
      far = paintedBank[i]
    for (let j = 1; j < near.length; j++) {
      const a = near[j - 1],
        b = far[j - 1],
        c = far[j],
        d = near[j]
      function point(u: number, v: number, h: number): P3 {
        const lerp = (q: number) =>
          a[q] + (c[q] - a[q]) * Math.min(u, v) + (u >= v ? (u - v) * (b[q] - a[q]) : (v - u) * (d[q] - a[q]))
        return [lerp(0), lerp(1) + h, lerp(2)]
      }
      for (const inset of [0, 0.097]) {
        const low = j === 1 ? 0.706 + 0.113 * Math.sin(i) + inset : 0
        const high = j === 3 ? 0.244 + 0.117 * Math.cos(i * 2) - inset : 1
        const width = (v: number) => 0.47 - inset - (j === 2 ? 0 : 0.21 * (j === 1 ? 1 - v : v))
        const h = inset ? 0.009 : 0.005
        const p = (v: number, side: number) => point(0.5 + side * width(v), v, h)
        sheet(
          k,
          [p(low, -1), p(low, 1), p(high, 1), p(high, -1)],
          inset ? 'marking:#a33837' : 'marking:#ded5c3'
        )
      }
    }
  }
}

function copingAndRail(k: Kit) {
  paintBank(k)
  for (let i = 0; i < coping.length; i++) {
    const a = coping[i],
      b = coping[(i + 1) % coping.length]
    if (Math.min(a[1], b[1]) > rim - 0.154) k.rod(...a, ...b, 0.025, metal, 6)
  }
  k.cyl(drain[0], basin + 0.001, drain[2], 0.423, 0.428, 0.008, '#8f7658', 16)
  k.box(drain[0], basin + 0.007, drain[2], 0.228, 0.007, 0.228, '#525453')
  for (let j = -2; j <= 2; j++) k.box(drain[0] + 0.041 * j, basin + 0.012, drain[2], 0.018, 0.006, 0.216, metal)
  for (let i = 1; i < approach.length; i++) {
    const [z, y] = approach[i - 1],
      [v, h] = approach[i]
    if (i === approach.length - 1) break
    k.rod(...at(stairLeft, z, y + 0.714), ...at(stairLeft, v, h + 0.714), 0.031, metal, 6)
  }
  for (const [z, y] of approach.slice(0, -1))
    k.rod(...at(stairLeft, z, y - 0.079), ...at(stairLeft, z, y + 0.714), 0.028, metal, 6)
  // The lettering and colours are legible on the wall by the stair.
  // Let the painted area grow towards the foot of the flights.
  const [x, z] = skate(stairRight, 9.53)
  k.at(x, 0, z, yaw - Math.PI / 2, () => {
    k.box(0, 8.443, 0, 4.837, 1.842, 0.17, 'castConcrete:#e2dece')
    k.box(0, 9.356, 0, 4.907, 0.068, 0.219, metal)
    for (const s of [-1, 1])
      k.at(0, 0, s * 0.088, s < 0 ? Math.PI : 0, () => {
        const words = ['DROP', 'IN', 'CHILL', 'OUT'],
          fills = ['#ffb321', '#ff77a0', '#9ee440', '#bb3541'],
          bases = ['#269db4', '#55bed3', '#b083d6', '#cdd632']
        for (let j = 0; j < 4; j++) {
          const u = [-1.635, -0.65, 0.395, 1.725][j],
            width = [1.3, 0.67, 1.42, 1.24][j],
            h = 0.889 + s * u * 0.295
          k.sign(u, 9.302 - h / 2, 0.008, width, h, words[j], bases[j], fills[j], 0, {
            font: 'Arial,sans-serif',
            weight: 900,
            height: 1.076,
            raised: true,
          })
        }
      })
  })
}

function edges(k: Kit) {
  // A low retaining ledge follows the outside of the raised rim.
  for (const [i, b] of side.slice(1).entries()) {
    const a = side[i]
    const [x, z] = skate(...a),
      [u, v] = skate(...b)
    sheet(
      k,
      [
        [x, terrainHeight(x, z) - 0.09, z],
        [u, terrainHeight(u, v) - 0.09, v],
        [u, rim, v],
        [x, rim, z],
      ],
      'castConcrete:#b5a995'
    )
    k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(z - v, u - x), () => {
      const w = Math.hypot(u - x, v - z)
      k.box(0, rim + 0.162, 0, w + 0.044, 0.453, 0.278, stone)
      k.box(0, rim + 0.388, 0, w + 0.052, 0.042, 0.315, '#b5aa94')
    })
  }
  // The stairs return to the ground on one side and face a solid
  // concrete edge on the other.
  for (let i = 1; i < approach.length; i++) {
    const [z, y] = approach[i - 1],
      [v, h] = approach[i]
    sheet(k, [at(0.08, z, y), at(0.08, v, h), at(0.08, v, 7.27), at(0.08, z, 7.27)], stone)
    k.rod(...at(0.08, z, y + 0.537), ...at(0.08, v, h + 0.537), 0.071, metal, 6)
    for (const f of [0, 0.5, 1])
      k.rod(
        ...at(0.08, z + f * (v - z), y + f * (h - y) - 0.09),
        ...at(0.08, z + f * (v - z), y + f * (h - y) + 0.54),
        0.041,
        metal,
        6
      )
  }
}

export default {
  *paint(k) {
    pave(
      k,
      outline.map(([x, z]) => skate(x, z)),
      -0.014,
      stone
    )
    yield
    for (let j = 0; j < skateFloors.length; j += 64) {
      absolute(k, () => {
        for (const f of skateFloors.slice(j, j + 64)) surface(k, f)
      })
      yield
    }
    absolute(k, () => copingAndRail(k))
    yield
    absolute(k, () => edges(k))
    yield
    for (const p of lamps) floodlight(k, p, skate(-8.7, 1.442), 8.16)
    yield
    // Timber rails and the hedge enclose the north side, leaving
    // the western entrance and the walk above the padel courts open.
    yield* alongParts(k, timber, 2.473, (w, _, last) => {
      const wood = 'weatheredOak:#a49173'
      for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, 0.614, 0, 0.142, 1.471, 0.142, wood)
      for (let j = 0; j < 6; j++) k.box(0, 0.188 + j * 0.207, 0, w, 0.109, 0.057, wood)
    })
    hedge(k, thicket, 1.403, 1.934, '#586539')
    yield
    for (let i = 0; i < 22; i++) {
      const [x, z] =
        i < 13
          ? skate(-23.588 + 1.961 * i, -8.911 - 0.474 * Math.sin(i))
          : i < 20
            ? skate(-27.401, -6.021 + 2.146 * (i - 13))
            : skate(-25.461 + 2.471 * (i - 20), 8.596)
      const leaves = foliage(['#64794c', '#66823f', '#776b47'][i % 3])
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, 0, z], 3.739, 4.703 + 1.105 * Math.cos(i * 2.07), leaves, { seed: i, cards: 149 })
      )
      yield
    }
  },
} satisfies Place
