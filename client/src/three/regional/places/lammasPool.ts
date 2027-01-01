import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { bench } from '../kiteFurniture'
import { bins as wheelieBins, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { pave, shrub, type P3 } from '../placeParts'
import { thicket, tuft } from '../ruralParts'
import { frameAt } from '../solidSpans'
import { at, bank, bins, hedge, menu, menuYaw, pool, seat, tables, tilt, west } from './plans/lammasPool'

const dark = '#342d28'
const edge = 'metal:#7d847e'

// Round recycled-plastic picnic sets, with separate square supports
// beneath the benches. The red canopy shades the north table.
function seating(k: Kit, shade: boolean) {
  k.cyl(0, 0.741, 0, 0.598, 0.598, 0.074, dark, 18)
  for (let i = 0; i < 4; i++)
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      k.box(0, 0.298, 0.407, 0.109, 0.112, 0.85, dark)
      k.box(0, 0.339, 0.344, 0.147, 0.795, 0.185, dark)
      k.box(0, 0.151, 0.809, 0.265, 0.509, 0.218, dark)
      k.box(0, 0.413, 0.806, 0.761, 0.109, 0.304, dark)
      for (const x of [-0.282, 0.282]) k.cyl(x, 0.469, 0.807, 0.013, 0.013, 0.005, edge, 6)
    })
  if (!shade) return
  k.cyl(0, 1.306, 0, 0.028, 0.031, 1.157, 'metal:#d7d6bd', 7)
  const rim = (i: number, y: number, r: number): P3 => [
    r * Math.cos((i * Math.PI) / 5),
    y,
    r * Math.sin((i * Math.PI) / 5),
  ]
  for (let i = 0; i < 10; i++) {
    const a = rim(i, 1.655, 0.824),
      b = rim(i + 1, 1.655, 0.824),
      c = rim(i, 1.518, 1.041),
      d = rim(i + 1, 1.518, 1.041)
    const canvas = i % 3 ? '#bf3934' : '#8baf3e'
    k.tri([0, 1.899, 0], b, a, canvas)
    k.tri(a, b, c, canvas)
    k.tri(c, b, d, canvas)
    k.tri(c, d, rim(i + 0.5, 1.414, 0.99), canvas)
  }
}

// The trade board on page 21 is temporary. Set it to the side so a
// wheelchair or pushchair can turn onto the serving apron.
function priceBoard(k: Kit) {
  for (const side of [-1, 1]) {
    k.box(0, 0.542, side * 0.147, 0.646, 0.976, 0.045, edge, -side * 0.257)
    k.box(0, 0.548, side * 0.174, 0.603, 0.932, 0.018, 'enamel:#e5e2d0', -side * 0.257)
    for (const x of [-0.316, 0.316]) k.box(x, 0.471, side * 0.162, 0.042, 1.173, 0.046, edge, -side * 0.257)
  }
  k.at(0, 0.535, 0.19, 0, () => {
    k.sign(0, 0.303, -0.071, 0.45, 0.089, 'MENU', 'transparent', '#8a4531', 0, { height: 0.824, weight: 700 })
    for (let i = 0; i < 2; i++) {
      const x = i * 0.254 - 0.127
      for (let j = 0; j < 8; j++) {
        const y = 0.197 - j * 0.053
        k.box(x - 0.028, y, -y * 0.259, 0.162, 0.012, 0.012, j % 4 ? '#797d76' : '#47788a')
        k.box(x + 0.085, y, -y * 0.259, 0.033, 0.012, 0.012, '#7c766b')
      }
      k.cyl(x, -0.302, 0.082, 0.066, 0.066, 0.013, i ? '#b8834f' : '#688d8c', 10, Math.PI / 2 - 0.257)
    }
  })
}

// Better's summer view looks north along w23207532. The 4 m strip
// of worn flags and the concrete edge follow the surveyed walk r6410852.
// Keep the mapped water outline for collision.
// https://www.better.org.uk/leisure-centre/cambridge/cambridge-splashpads/facilities
function surround(k: Kit) {
  const path: Vec2[] = [
    [-198.21, 861.92],
    [-189.47, 914.91],
    [-166.14, 911.08],
    [-174.87, 858.09],
  ]
  const coping = path.map(([x, z], i): Vec2 => [pool[i][0] * 0.847 + x * 0.153, pool[i][1] * 0.847 + z * 0.153])
  const angle = Math.atan2(3.83, 23.33)
  const flags = frameAt(path[1], angle)
  const courses = ([x, z]: Vec2): Vec2 => {
    const u = x - path[1][0],
      v = z - path[1][1]
    return [u * Math.cos(angle) - v * Math.sin(angle), u * Math.sin(angle) + v * Math.cos(angle)]
  }
  pave(k, pool, -0.005, 'water:#4897c3')
  for (let i = 0; i < pool.length; i++) {
    const j = (i + 1) % pool.length
    pave(k, [pool[i], pool[j], coping[j], coping[i]], 0.008, 'flags:#a49e8c', courses)
    pave(k, [coping[i], coping[j], path[j], path[i]], -0.008, 'flags:#968f81', courses)
  }
  // The asphalt footway stops just short of the outer flag course.
  pave(
    k,
    [flags(10.524, -0.22), flags(12.311, -0.22), flags(12.311, 0.46), flags(10.524, 0.46)],
    -0.012,
    'flags:#968f81',
    courses
  )
  bench(k, seat, west)
  const rand = rng(23207532)
  // The operator's summer view shows short grass between these stones.
  for (const v of [0, -0.45, -1.35, -2.25]) {
    for (let i = 0; i < 16; i++) {
      const u = 3.32 + i * 0.947 + rand(0.31),
        end = u + 0.18 + rand(0.643)
      if (v === 0 && end > 10.463 && u < 12.36) continue
      pave(
        k,
        [
          flags(u, v - 0.018),
          flags(end, v - 0.027),
          flags(end - 0.097, v + 0.014),
          flags(u + 0.041, v + 0.029),
        ],
        -0.003,
        'grass:#62743b'
      )
      const [x, z] = flags((u + end) / 2, v)
      tuft(k, x, z, 0.082 + rand(0.069), i % 3 ? '#687041' : '#475b32')
    }
  }
}

function apron(k: Kit) {
  // Extend the way along the four-door side and the accessible approach
  // to the fountain. The south-east return remains grass.
  pave(
    k,
    [
      at(-3.791, -2.22),
      at(9.132, -2.22),
      at(9.132, 7.461),
      at(7.321, 7.461),
      at(7.321, 0.106),
      at(1.031, 0.106),
      at(1.031, 7.437),
      at(-3.797, 7.437),
    ],
    0.002,
    'flags:#a79c8d'
  )
  pave(
    k,
    [
      at(-12.591, 2.694),
      at(-14.556, 2.541),
      at(-16.941, 0.129),
      at(-21.62, 0.154),
      at(-22.291, 1.118),
      at(-22.612, 3.686),
      at(-26.713, 3.223),
      at(-27.93, 5.82),
      at(-23.5, 6.626),
      at(-22.6, 8.613),
      at(-18.421, 9.546),
      at(-17.595, 10.866),
      at(-12.621, 11.114),
    ],
    -0.005,
    'aggregate:#b1a794'
  )
}

export default {
  *paint(k) {
    surround(k)
    yield
    apron(k)
    wheelieBins(k, bins)
    stand(k, menu, menuYaw, () => priceBoard(k))
    for (const [i, p] of tables.entries()) stand(k, p, tilt + i * 0.111, () => seating(k, !i))
    yield
    thicket(k, hedge, 0.924, 1.342, { core: ['#486236', '#50683c'], size: 0.298, sprays: 16 })
    yield
    // Pollarded willows and shrubs at the stream. Leave the flags clear.
    const rand = rng(210068676)
    for (const { line, depth, height } of bank) {
      thicket(k, line, depth, height, { core: ['#475b39', '#536934'], size: 0.646, sprays: 2.8, rough: 0.28 })
      yield
    }
    for (let i = 0; i < 27; i++) {
      const t = -51.305 + rand(44.7)
      if (Math.abs(t + 33.207) < 1.722) continue
      shrub(k, ...at(15.806 + rand(0.788), t), 0.434 + rand(0.533), i % 3 ? '#465e37' : '#56703b')
    }
  },
} satisfies Place
