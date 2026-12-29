import { city, type Vec2 } from '../../geo'
import { rng } from '../../art/pixel'
import type { Kit } from '../kit'
import { brewhouseBankX, brewhouseNorth, brewhouseSouth } from '../brewhouseBank'
import { length, roadWidth, yawOf } from '../roadPlan'
import { timberBench } from '../regional/matthewsGroundParts'
import { spray } from '../XuGarden'
import { at } from './botolphMasonry'

// East bank of the Cam, John Sutton, 30 March 2026, Geograph 8282533.
// The landing starts at the bend in w148187173. Follow the rounded end
// of the grass on w166156218. Leave the existing asphalt footway in place.
function apron(k: Kit) {
  const path = city.roads.find((road) => road.id === 'w779329627')!
  const [, a, b] = path.points
  const slope = (b[0] - a[0]) / (b[1] - a[1])
  // coreRoads.path includes a 20 mm edge allowance.
  const half = (roadWidth(path) / 2 + 0.02) * Math.hypot(1, slope)
  const edge = (z: number, side: number): Vec2 => [b[0] + slope * (z - b[1]) + side * half, z]
  const bank = (z: number): Vec2 => [brewhouseBankX(z) + 0.228, z]
  const paving = 'aggregate:#debfa7'
  function strip(a: Vec2, b: Vec2, c: Vec2, d: Vec2) {
    const y = -0.008
    k.tri(at(a, y), at(b, y), at(c, y), paving)
    k.tri(at(a, y), at(c, y), at(d, y), paving)
  }
  const west: Vec2[] = [
    [-231.43, -241.81],
    [-231.73, -240.74],
    [-232.44, -240.1],
    [-233.37, -239.63],
    bank(brewhouseNorth),
    bank(b[1]),
  ]
  for (let i = 1; i < west.length; i++) {
    const start = west[i - 1],
      end = west[i]
    strip(start, end, edge(end[1], -1), edge(start[1], -1))
  }
  // Fit the inner edge around both steps of the west range.
  strip(edge(-244.72, 1), edge(-238.15, 1), [-228.2, -238.15], [-228.1, -244.72])
  strip(edge(-238.15, 1), edge(b[1], 1), [-226.05, b[1]], [-225.82, -238.11])
  strip(bank(b[1]), bank(brewhouseSouth), [-226.03, brewhouseSouth], [-226.05, b[1]])
  // A narrow, pale edge along the working bank. The top and its worn
  // outer arris follow the terrain, including the change of grade.
  const reach = (brewhouseSouth - brewhouseNorth) / 11
  for (let i = 0; i < 11; i++) {
    const start = brewhouseNorth + i * reach,
      end = start + reach - 0.009
    const a: Vec2 = [brewhouseBankX(start) + 0.006, start],
      b: Vec2 = [brewhouseBankX(end) + 0.006, end]
    const inner = at(bank(start), -0.008),
      next = at(bank(end), -0.008)
    const stone = ['stone:#c8b999', 'stone:#b8ad93', 'stone:#bcb299'][i % 3]
    k.tri(at(a, 0.008), at(b, 0.008), next, stone)
    k.tri(at(a, 0.008), next, inner, stone)
    k.groundWall(at(a, 0.008), at(a, -0.121), at(b, -0.121), at(b, 0.008), 'stone:#928471')
  }
}

const iron = 'enamel:#30322f'
function grassRail(k: Kit, a: Vec2, b: Vec2, first: boolean) {
  const w = length(a, b)
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    for (const x of first ? [0, w] : [w]) {
      k.box(x, 0.431, 0, 0.049, 0.906, 0.053, iron)
      k.ball(x, 0.896, 0, 0.038, 0.047, 0.038, iron)
    }
    for (let j = 0; j < 5; j++) k.box(w / 2, 0.146 + j * 0.172, 0, w, 0.024, 0.025, iron)
  })
}

// Keep the orange rescue ring rigid on its post. The bank falls away
// steeply towards the boats, whose mooring positions change by the day.
function ring(k: Kit) {
  const x = -228.674,
    z = -243.862
  k.place(k.ground(x, z), () =>
    k.at(x, 0, z, -1.396, () => {
      k.box(0, 0.64, -0.097, 0.072, 1.335, 0.069, 'wood:#795138')
      k.box(0, 0.083, -0.097, 0.125, 0.166, 0.131, iron)
      k.box(0, 1.045, -0.054, 0.551, 0.053, 0.069, iron)
      const step = Math.PI / 12
      for (let i = 0; i < 24; i++) {
        const a = (i - 0.5) * step,
          b = a + step
        k.rod(
          Math.cos(a) * 0.303,
          1.045 + Math.sin(a) * 0.303,
          0,
          Math.cos(b) * 0.303,
          1.045 + Math.sin(b) * 0.303,
          0,
          0.073,
          i % 6 === 0 ? '#fff3de' : 'enamel:#ff551d',
          8
        )
      }
    })
  )
}

// The low box alongside the ring sits clear of the permissive footway.
// The planting is approximate and omits the seasonal flowers.
function planter(k: Kit) {
  const x = -228.535,
    z = -242.313
  k.place(k.ground(x, z), () =>
    k.at(x, 0, z, -1.556, () => {
      k.box(0, 0.116, 0, 2.145, 0.282, 0.421, 'enamel:#28372a')
      k.box(0, 0.241, 0, 2.184, 0.041, 0.453, 'enamel:#344638')
      k.box(0, 0.261, 0, 2.093, 0.013, 0.382, '#382c1e')
      const random = rng(8282533)
      for (let i = 0; i < 11; i++) {
        const u = (i - 5) * 0.187
        k.ball(u, 0.286, 0, 0.143, 0.067 + random(0.079), 0.157, 'foliage:#536431')
        spray(k, random, [u, 0.335, random(0.108) - 0.054], 0.204, ['#526339', '#475039', '#85934b'], 6)
      }
    })
  )
}

export function brewhouseLanding(k: Kit) {
  if (k.scope !== 'district') return
  k.place(true, () => {
    apron(k)
    grassRail(k, [-233.973, -239.764], [-232.654, -240.132], true)
    grassRail(k, [-232.654, -240.132], [-231.891, -240.914], false)
  })
  ring(k)
  planter(k)
  // Both seats face the Cam on the grass north of the rail.
  for (const z of [-242.684, -244.662]) timberBench(k, [-231.974, z], -1.544, 1.514)
}
