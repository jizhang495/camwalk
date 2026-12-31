import type { Feature, Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { along, gardenWall, pave, gravelUV, hedge } from '../placeParts'
import { thicket } from '../ruralParts'
import { sharedGable, twinGables } from '../trumpingtonGables'
import { mansards } from '../trumpingtonMansard'
import { datedCottage, thatchedCottage, studio as studioHouse } from '../trumpingtonThatch'
import {
  two,
  six,
  ten,
  eighteen,
  twenty,
  clipped,
  edge10,
  walls10,
  returns10,
  studio,
  pickets,
  laneGate,
  type Frontage,
} from './plans/trumpingtonCottages'

const wood = 'weatheredOak:#a79172'
const stock = 'stock:#ccad80:#978a6c:0.69'
const coping = 'honedStone:#bbab94'

// Light open pickets with two rails, incl. the wicket by No. 18.
function fence(k: Kit, line: Vec2[], h: number, finish: string) {
  along(k, line, 1.816, (w, _, last) => {
    const n = Math.round(w / 0.157)
    for (const y of [0.302, h - 0.236]) k.box(0, y, -0.046, w, 0.089, 0.044, finish)
    for (let i = 0; i < n; i++)
      k.box(w * ((i + 0.5) / n - 0.5), (h + 0.058) / 2, 0, 0.088, h - 0.058, 0.035, finish)
    for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, h / 2, -0.013, 0.091, h + 0.134, 0.097, finish)
  })
}

function pairs(k: Kit) {
  fence(k, pickets, 1.038, wood)
  along(k, pickets.slice(3), 8, (w) => {
    const x = w / 2 - 0.878
    k.box(x, 0.77, 0.053, 1.246, 0.343, 0.041, 'enamel:#dfddd2')
    for (const [i, label] of ['GRANTCHESTER', 'ROAD'].entries())
      k.sign(x, 0.842 - 0.148 * i, 0.076, i ? 0.464 : 1.154, 0.132, label, 'transparent', '#232224', 0, {
        border: false,
        height: 0.83,
        weight: 600,
      })
  })
  const m = two.at,
    g = six.at
  for (const x of [1.057, 11.893])
    pave(
      k,
      [
        m(x - 0.549, -0.042),
        m(x + 0.549, -0.042),
        m(x + 0.549, 2.146 + 0.118 * x),
        m(x - 0.549, 2.006 + 0.118 * x),
      ],
      -0.03,
      'flags:#a99e8f'
    )
  thicket(k, [m(3.551, 2.173), m(6.496, 2.358), m(10.605, 2.739)], 0.741, 0.912, { sprays: 6, size: 0.369 })
  thicket(k, [g(1.208, 0.632), g(3.642, 0.749)], 0.745, 1.228, { sprays: 9, size: 0.381 })
  thicket(k, [g(5.616, 1.031), g(9.876, 1.217)], 0.693, 0.676, { sprays: 6, size: 0.326 })
}

function court(k: Kit) {
  const a = ten.at
  for (const [l, r] of walls10) gardenWall(k, [edge10(l), edge10(r)], 0.957, stock, coping, 0.245)
  for (const x of returns10.slice(0, 3)) gardenWall(k, [a(x, 0), edge10(x)], 1.054, stock, coping, 0.238)
  fence(k, [a(16.033, 0), edge10(16.033)], 1.478, 'weatheredOak:#292b2a')
  for (const [x, w] of [
    [1.293, 1.239],
    [4.677, 1.128],
    [9.496, 2.553],
    [11.348, 1.119],
  ]) {
    const l = x - w / 2,
      r = x + w / 2
    pave(
      k,
      [a(l, -0.139), a(r, -0.139), a(r, 1.087 + r * 0.08), a(l, 1.087 + l * 0.08)],
      -0.028,
      'flags:#9d9587'
    )
  }
  thicket(k, [a(2.511, 0.546), a(3.737, 0.697)], 0.663, 1.017, { sprays: 7, size: 0.354 })
  thicket(k, [a(5.662, 0.704), a(7.83, 0.822)], 0.819, 1.105, { sprays: 7, size: 0.391 })
  thicket(k, [a(12.416, 0.838), a(15.584, 1.281)], 0.826, 1.244, { sprays: 9, size: 0.371 })
}

function datedGarden(k: Kit) {
  for (const i of [0, 2]) {
    const line = clipped.slice(i, i + 2)
    gardenWall(k, line, 0.733, stock, coping, 0.261)
    hedge(
      k,
      line.map(([x, z]): Vec2 => [x + 0.142, z - 0.408]),
      1.492,
      0.71,
      '#6b8735'
    )
  }
  fence(k, clipped.slice(1, 3), 1.194, 'weatheredOak:#685444')
  const a = eighteen.at
  pave(k, [a(-0.139, -0.163), a(14.143, -0.173), a(14.143, 0.899), a(-0.139, 0.899)], -0.024, 'flags:#b6a690')
  pave(k, [a(5.452, 0.898), a(6.481, 0.898), clipped[2], clipped[1]], -0.024, 'flags:#b6a690')
  rigid(k, k.ground(...studio), () => k.at(studio[0], 0, studio[1], eighteen.yaw, () => studioHouse(k)))
}

function farmGate(k: Kit) {
  const a = twenty.at
  pave(
    k,
    [a(-3.489, -4.373), a(0, -4.373), a(0, 0.525), a(-3.489, 0.412)],
    -0.032,
    'aggregate:#b7a692',
    gravelUV
  )
  pave(k, [a(0, -0.092), a(15.84, -0.092), a(15.84, 0.682), a(0, 0.621)], -0.027, 'asphalt:#a69c8f')
  fence(k, laneGate.slice(0, 2), 1.483, wood)
  along(k, laneGate.slice(1), 5, (w) => {
    for (const y of [0.231, 0.539, 0.83, 1.219]) k.box(0, y, 0.037, w, 0.114, 0.051, wood)
    for (const s of [-1, 1]) {
      k.box((s * (w - 0.174)) / 2, 0.717, 0, 0.161, 1.607, 0.162, wood)
      k.rod(-s * (w / 2 - 0.162), 0.211, -0.044, s * (w / 2 - 0.162), 1.238, -0.044, 0.071, wood, 4)
    }
  })
}

function home(front: Frontage, draw: (k: Kit, site: Feature) => void) {
  return (k: Kit, site: Feature) => k.at(front.x, 0, front.z, front.yaw, () => draw(k, site))
}

export default {
  homes: {
    w150902633: home(two, twinGables),
    w430553366: home(two, twinGables),
    w150902639: home(six, sharedGable),
    w430553437: home(six, sharedGable),
    w150902641: home(ten, mansards),
    w150904762: home(eighteen, datedCottage),
    w150904756: home(twenty, thatchedCottage),
  },
  *paint(k) {
    pairs(k)
    yield
    court(k)
    yield
    datedGarden(k)
    yield
    farmGate(k)
  },
} satisfies Place
