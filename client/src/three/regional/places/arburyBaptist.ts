import type { Vec2 } from '../../../geo'
import { opening, panel } from '../../blocks/botolphMasonry'
import { rigid, type Kit } from '../../kit'
import { parked, stand } from '../parkerFurniture'
import { along, pave, sheet, shrub } from '../placeParts'
import type { Place } from '../placePainters'
import { deck, lattice, wall } from '../regentShopParts'
import { cycleStand } from '../stEdmundsCycles'
import { cars, court, link, openingX, racks, yaw } from './plans/arburyBaptist'

// The church's current directions describe the entrance through the low
// arch and the cycle racks on the left, before reaching the main doors.
// https://arburyroadbaptist.org/worship/finding-us/
// https://camhct.uk/churches/cambridge-arbury-road-baptist-church/
const brick = 'stock:#d1c4ae',
  paint = '#473330',
  cap = 'metal:#766960'
const { l, r, a, b, z, back } = link

function linkRoom(k: Kit, left: number, right: number, windows: number[]) {
  const plan: Vec2[] = [
    [left, z],
    [right, z],
    [right, back],
    [left, back],
  ]
  const slots = windows.map((x) => opening(x - left, 0.431, 0.112, 2.696, 0.118))
  wall(k, plan[0], plan[1], [-0.238, 2.789], brick, {
    holes: slots,
    trim() {
      for (const o of slots) {
        lattice(k, o, 1, 1, paint, 'glass:#627f8c')
        for (const y of [1.231, 2.214]) k.box(o.x, y, -0.042, o.w, 0.083, 0.12, paint)
        for (let i = -2; i < 3; i++) panel(k, o.x + 0.063 * i, 1.2, -0.083, 0.041, 1.998, '#859ba0')
        k.box(o.x, 0.115, -0.054, o.w + 0.062, 0.061, 0.192, 'stone:#a3987f')
      }
    },
  })
  for (let i = 1; i < 4; i++) wall(k, plan[i], plan[(i + 1) % 4], [-0.238, 2.785], brick)
  deck(k, plan, 2.957, 'matte:#605d57')
  for (const v of [z, back]) {
    k.box((left + right) / 2, 2.829, v, right - left + 0.176, 0.274, 0.205, paint)
    k.box((left + right) / 2, 2.977, v, right - left + 0.193, 0.059, 0.233, cap)
  }
  for (const u of [left, right]) k.box(u, 2.821, (z + back) / 2, 0.113, 0.288, z - back, paint)
}

function porch(k: Kit) {
  linkRoom(k, l, a, [])
  linkRoom(k, b, r, [-3.951, -2.716, -1.481, -0.246])
  // Side connection behind the rightmost light, against the splayed nave wall.
  const infill: Vec2[] = [
    [r, z],
    [0.338, z],
    [0.868, back],
    [r, back],
  ]
  deck(k, infill, 2.954, 'matte:#605d57')
  wall(k, infill[2], infill[3], [-0.27, 2.971], brick)
  for (const s of [-1, 1]) {
    const end = openingX + s * 1.141,
      angle = s * 0.302
    for (const h of [0, 0.156])
      sheet(
        k,
        [
          [end, 2.857 + h, z + 0.306],
          [end, 2.857 + h, back - 0.208],
          [openingX, 3.218 + h, back - 0.208],
          [openingX, 3.218 + h, z + 0.306],
        ],
        h ? cap : '#827364'
      )
    for (const v of [z + 0.278, back - 0.188])
      k.box((openingX + end) / 2, 3.071, v, 1.228, 0.196, 0.138, paint, 0, 0, -angle)
  }
  k.box(openingX, 3.357, (z + back) / 2, 0.111, 0.081, z - back + 0.646, cap)
  const x = (l + a) / 2
  k.box(x, 1.563, z + 0.039, 1.311, 0.824, 0.076, '#194376')
  k.sign(x, 1.732, z + 0.088, 1.178, 0.257, 'Welcome', 'transparent', '#f5f0d9', 0, {
    height: 0.88,
    border: false,
  })
  for (const [i, label] of ['Arbury Road', 'Baptist Church'].entries())
    k.sign(x, 1.502 - 0.164 * i, z + 0.088, 1.148, 0.166, label, 'transparent', '#f4f2eb', 0, {
      height: 0.827,
      border: false,
    })
  k.box(x, 2.123, z + 0.089, 0.181, 0.082, 0.213, paint)
}

export default {
  *paint(k) {
    pave(
      k,
      [
        court(-7.842, -1.956),
        court(0.236, -1.956),
        court(-0.034, 0.005),
        court(6.675, 4.503),
        court(13.254, 0.781),
        court(15.768, 0.457),
        court(15.625, 13.184),
        court(-8.123, 11.835),
      ],
      0.006,
      'asphalt:#837973'
    )
    pave(
      k,
      [court(-7.788, -1.964), court(0.249, -1.964), court(2.529, -15.563), court(-7.698, -15.915)],
      0.009,
      'pavers:#b2a48e'
    )
    rigid(k, k.ground(...court(openingX, z)), () => k.at(1096.3, 0, -1970.9, yaw, () => porch(k)))
    yield
    for (const [i, at] of racks.entries()) stand(k, at, yaw, () => cycleStand(k, i + 17, i % 2 ? 0 : 1))
    for (let i = 0; i < 5; i++)
      shrub(k, ...court(-4.001 + 0.79 * i, -1.593), 0.475 + i * 0.028, i % 2 ? '#445531' : '#53613c')
    for (const u of [1.423, 7.427]) {
      for (const v of [5.258, 7.849, 10.441])
        along(k, [court(u, v), court(u + 4.986, v + 0.604)], 4.99, (w) =>
          k.box(0, 0.011, 0, w, 0.004, 0.062, 'marking:#d1c8ac')
        )
    }
    yield
    parked(k, cars)
  },
} satisfies Place
