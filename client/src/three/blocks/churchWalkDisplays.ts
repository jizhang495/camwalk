import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { bistro, counter, lining, shelves } from './displayJoinery'
import { marketRoom, pendant } from './marketHillRooms'
import { framedPrint, glazedEntrance } from './shopDisplays'
import { timpsonWorkshop } from './w1211951044'

const cream = '#fff6e6'
const graphite = '#24272c'
const oak = '#ad7849'
const brass = 'metal:#d5ae64'
const yellow = '#f8d926'
const claret = '#95233e'
const sides = [-1, 1]

// B. Tap Baron. The Tab's 2020 view shows three high menus, jars at
// the marble counter and a drinks fridge. The 2023 review describes the
// tables along the window. Distance back to the counter is estimated.
// https://thetab.com/2020/03/10/cambridge-bubble-waffles-review-b-tap-baron-cambridge-133674
// https://cambridgefoodies.me.uk/2023/11/23/b-tap-baron-waffles-milkshakes-%F0%9F%A7%87/
function waffleCafe(k: Kit, w: number) {
  const plum = '#683944'
  lining(k, w, 2.611, 6.37, '#f2dbc2', '#9f856d')
  for (const s of sides) {
    const x = s * 1.644
    for (const z of [-0.76, -2.46]) {
      k.at(x, 0, z, 0, () => bistro(k, oak, plum))
      k.cyl(x - 0.126, 0.848, z - 0.02, 0.065, 0.045, 0.194, s > 0 ? '#d8b081' : '#da9eab', 8)
      k.cyl(x - 0.126, 0.774, z - 0.02, 0.051, 0.047, 0.039, '#442e27', 8)
      k.cyl(x - 0.126, 0.949, z - 0.02, 0.069, 0.069, 0.015, cream, 8)
      k.rod(x - 0.126, 0.949, z, x - 0.15, 1.09, z, 0.009, graphite, 5)
    }
    pendant(k, x, -0.76, 2.611, brass)
  }
  k.at(-0.342, 0, -4.14, 0, () => counter(k, 3.49, '#d7cfc4', cream))
  for (let i = 0; i < 7; i++) {
    const x = -1.777 + i * 0.256
    k.cyl(x, 1.063, -4.017, 0.094, 0.094, 0.246, 'plateGlass:#bdc7bf', 8)
    const fill = 0.178 - (i % 3) * 0.041
    k.cyl(x, 0.94 + fill / 2, -4.017, 0.09, 0.09, fill, ['#bd7940', '#533122', '#f1c875'][i % 3], 8)
    k.cyl(x, 1.202, -4.017, 0.099, 0.099, 0.034, brass, 8)
  }
  for (const [i, label] of ['WAFFLES', 'CREPES', 'BUBBLE TEA'].entries()) {
    const x = (i - 1) * 1.058 - 0.41
    k.box(x, 2.146, -5.914, 1.012, 0.699, 0.133, graphite)
    k.box(x, 2.146, -5.84, 0.952, 0.647, 0.016, 'light:#ffedce')
    k.sign(x, 2.346, -5.82, 0.892, 0.196, label, plum, cream, 0, { border: false })
    for (let j = 0; j < 4; j++) {
      const y = 2.155 - j * 0.083
      panel(k, x - 0.12, y, -5.82, 0.572 - (j % 2) * 0.125, 0.026, graphite)
      panel(k, x + 0.325, y, -5.82, 0.115, 0.027, plum)
    }
  }
  k.at(1.909, 0, -5.24, 0, () => shelves(k, 0.927, graphite, [plum, '#c67724', '#668472', cream], 5))
  k.box(1.909, 1.078, -5.053, 0.882, 1.954, 0.012, 'plateGlass:#a5bbba')
  k.box(-0.437, 0.486, -5.886, 3.615, 0.972, 0.65, oak)
  for (const x of [-1.51, -0.857]) {
    k.box(x, 1.053, -5.839, 0.429, 0.161, 0.463, 'metal:#adada8')
    k.cyl(x, 1.171, -5.836, 0.194, 0.194, 0.079, graphite, 10)
    k.rod(x, 1.178, -5.84, x, 1.178, -5.466, 0.028, graphite, 6)
  }
}

// The Cambridge branch offers instant prints, framing and personalised gifts.
// https://www.snappysnaps.co.uk/cambridge/
function photoShop(k: Kit, w: number) {
  const green = '#17523a'
  lining(k, w, 2.611, 5.54, '#efe9d7', '#847c72')
  k.at(-0.31, 0, -3.925, 0, () => counter(k, 2.813, yellow, green))
  for (let j = 0; j < 5; j++) {
    const x = (j - 2) * 0.774
    framedPrint(k, x, 1.767, -5.492, 0.629, 0.846, j)
  }
  // Two self-service print terminals turned towards the centre aisle.
  for (const z of [-1.18, -2.56]) {
    k.at(1.644, 0, z, -1.02, () => {
      k.box(0, 0.46, 0, 0.675, 0.92, 0.513, yellow)
      k.box(0, 0.619, 0.265, 0.396, 0.069, 0.04, graphite)
      k.box(0, 0.944, 0.036, 0.737, 0.048, 0.64, green)
      k.box(0, 1.133, 0.031, 0.128, 0.372, 0.118, graphite)
      k.box(0, 1.335, 0.103, 0.61, 0.418, 0.067, graphite, -0.231)
      k.box(0, 1.346, 0.143, 0.556, 0.36, 0.011, 'light:#bedcdf', -0.231)
    })
  }
  k.box(-1.447, 0.281, -0.304, 1.351, 0.562, 0.507, green)
  for (const s of sides) {
    k.box(-1.447 + s * 0.638, 0.994, -0.375, 0.036, 0.931, 0.303, yellow)
    framedPrint(k, -1.447 + s * 0.296, 1.151, -0.375, 0.49, 0.61, s + 1)
  }
  for (const y of [0.586, 0.836]) k.box(-1.447, y, -0.324, 1.338, 0.038, 0.46, yellow)
  for (let i = 0; i < 5; i++) {
    const x = -1.948 + 0.244 * i
    k.cyl(x, 0.673, -0.262, 0.077, 0.072, 0.139, cream, 8)
    k.box(x + 0.088, 0.683, -0.262, 0.068, 0.075, 0.02, cream)
    panel(k, x, 0.683, -0.182, 0.084, 0.068, [green, '#b35b4e', '#497395'][i % 3])
  }
  k.at(-w / 2 + 0.218, 0, -2.55, Math.PI / 2, () => shelves(k, 2.71, green, [yellow, cream, '#592a38']))
  k.sign(1.49, 1.81, -0.027, 0.903, 0.258, 'PASSPORT PHOTOS', yellow, green, 0, { border: false })
}

// Timpson sits in a recess, one bay wider than its Petty Cury counterpart.
// Keep the key bench and shoe racks, with belt and watch cases by the door.
// https://www.timpson.co.uk/stores/cambridge-lion-yard-1
function repairShop(k: Kit, w: number) {
  timpsonWorkshop(k, w)
  for (const s of sides) {
    const x = s * 1.996
    k.box(x, 0.342, -0.364, 2.25, 0.684, 0.491, claret)
    k.box(x, 0.694, -0.351, 2.28, 0.034, 0.524, cream)
    k.box(x, 1.576, -0.319, 2.237, 0.043, 0.184, brass)
    k.sign(x, 1.852, -0.157, 2.22, 0.252, s < 0 ? 'WATCH REPAIRS' : 'LEATHER GOODS', cream, claret)
    for (let j = -2; j <= 2; j++) {
      const u = x + j * 0.412
      const leather = j % 2 ? '#703f24' : graphite
      k.box(u, 1.174, -0.316, s < 0 ? 0.093 : 0.071, 0.74, 0.064, leather)
      if (s < 0) {
        k.cyl(u, 1.169, -0.261, 0.136, 0.136, 0.056, brass, 12, Math.PI / 2)
        k.cyl(u, 1.169, -0.225, 0.113, 0.113, 0.023, cream, 12, Math.PI / 2)
        k.rod(u, 1.169, -0.207, u + 0.029, 1.24, -0.207, 0.009, graphite, 5)
        k.rod(u, 1.169, -0.207, u - 0.059, 1.21, -0.207, 0.009, graphite, 5)
      } else {
        k.box(u, 1.426, -0.279, 0.116, 0.104, 0.027, brass)
        k.box(u, 1.426, -0.257, 0.075, 0.061, 0.019, leather)
      }
    }
  }
}

export function churchWalkShop(k: Kit, w: number, i: number) {
  const [name, paint, ink, door, room] =
    i === 41
      ? (['B. Tap Baron', '#433635', '#ffdb9c', 1.26, waffleCafe] as const)
      : i === 42
        ? (['Snappy Snaps', yellow, '#17523a', 1.22, photoShop] as const)
        : (['TIMPSON', claret, cream, 1.2, repairShop] as const)
  const head = 2.602
  room(k, w - 0.276)
  k.box(0, -0.083, 0.061, w, 0.166, 0.262, 'stone:#a8a194')
  k.box(0, 2.976, 0.116, w - 0.036, 0.792, 0.268, paint)
  k.box(0, 3.378, 0.117, w, 0.057, 0.398, 'metal:#6a6258')
  k.sign(0, 2.963, 0.262, Math.min(4.191, w - 0.73), 0.593, name, paint, ink, 0, {
    border: false,
    font: i === 42 ? 'Arial,sans-serif' : 'Georgia,serif',
    weight: 700,
    height: 0.89,
  })
  // The 2010 view down the lane shows a projecting yellow Snappy Snaps
  // board beside the claret repair sign, both under a dark shelter.
  if (i !== 41) {
    const post = w / 2 - 0.206
    k.box(post, 2.672, 0.578, 0.08, 0.507, 0.861, paint)
    k.box(post, 3.024, 0.571, 0.051, 0.252, 0.046, graphite)
    k.box(post, 3.151, 0.419, 0.057, 0.062, 0.712, graphite)
    for (const s of sides) {
      const words = i === 42 ? ['Snappy', 'Snaps'] : ['KEY CUTTING', 'SHOE REPAIRS']
      for (const [j, word] of words.entries())
        k.sign(post + s * 0.046, 2.775 - j * 0.204, 0.578, 0.807, 0.196, word, paint, ink, (s * Math.PI) / 2, {
          height: 0.933,
          weight: 700,
          border: false,
        })
    }
  }
  k.box(0, 3.506, 0.523, w, 0.117, 1.112, '#372c27')
  k.box(0, 3.543, 1.048, w, 0.194, 0.117, 'metal:#322c2c')
  glazedEntrance(k, door, head, paint, false, true)
  const span = (w - door) / 2
  for (const s of sides) {
    const x = (s * (w + door)) / 4
    k.box(x, 1.391, 0.091, span - 0.117, 2.415, 0.007, 'plateGlass:#bfccd1')
    k.box(x, 0.117, 0.085, span, 0.256, 0.224, paint)
    for (const u of [door / 2 + 0.035, w / 2 - 0.096]) k.box(s * u, head / 2, 0.046, 0.168, head, 0.229, paint)
    k.box(x, 2.322, 0.093, span, 0.054, 0.15, paint)
  }
}

// At the fork, edge 47 turns back towards the centre of the window.
// Inset the left return along that diagonal, short of the skew rear wall
// through vertices 45 and 49. The branch lists device kits and refills.
// https://time2vape.co.uk/pages/vape-shop-cambridge
function terraceRoom(k: Kit, w: number) {
  const half = w / 2 - 0.14
  marketRoom(
    k,
    [
      [-half, 0],
      [half, 0],
      [4.31, -3.67],
      [-2.07, -3.67],
    ],
    1,
    2.61,
    '#394045',
    '#796e66'
  )
  const steel = 'metal:#adaeab'
  const packs = ['#b04051', '#936283', '#469795', '#d49b48', '#496792', '#e6d9bc']
  for (let i = 0; i < 3; i++) {
    const x = 1.03 + (i - 1) * 1.94
    k.box(x, 2.567, -1.85, 1.626, 0.06, 0.144, steel)
    k.box(x, 2.53, -1.85, 1.567, 0.016, 0.114, 'light:#edf4ff')
    k.at(x, 0, -3.44, 0, () => shelves(k, 1.922, graphite, packs, 7))
    k.box(x, 2.24, -3.44, 1.906, 0.27, 0.342, graphite)
    k.sign(x, 2.24, -3.259, 1.64, 0.203, ['LIQUIDS', 'KITS', 'ACCESSORIES'][i], graphite, cream, 0, {
      font: 'Arial,sans-serif',
      tracking: 0.098,
      border: false,
    })
  }
  // Glass counter wings flank the till. Smaller boxes sit on two levels
  // inside each case. Leave space for a way round at the right-hand end.
  k.at(0.583, 0, -1.943, 0, () => {
    counter(k, 1.178, graphite, oak)
    for (const s of sides) {
      const x = s * 1.529
      k.box(x, 0.175, 0, 1.867, 0.35, 0.578, graphite)
      for (const t of sides) k.box(x + t * 0.908, 0.634, 0, 0.047, 0.596, 0.571, steel)
      k.box(x, 0.624, 0.286, 1.816, 0.574, 0.008, 'plateGlass:#b4c9ce')
      k.box(x, 0.924, 0, 1.888, 0.042, 0.641, 'plateGlass:#c3d9d6')
      k.box(x, 0.893, 0.272, 1.837, 0.029, 0.04, 'light:#d8edff')
      for (let j = 0; j < 2; j++) {
        const y = 0.37 + j * 0.271
        k.box(x, y, 0, 1.849, 0.04, 0.539, graphite)
        for (let n = 0; n < 9; n++) {
          const u = x + 0.192 * (n - 4)
          k.box(u, y + 0.109, 0.133, 0.151, 0.178, 0.16, packs[(n + j * 2 + 1 + s) % 6])
          panel(k, u, y + 0.158, 0.218, 0.103, 0.037, cream)
        }
      }
    }
  })
  k.box(2.823, 0.012, -0.823, 1.398, 0.019, 0.931, graphite)
  // The two low window plinths keep a clear sightline above waist level.
  for (const x of [-2.231, 0.543]) {
    k.box(x, 0.235, -0.369, 1.872, 0.47, 0.529, graphite)
    k.box(x, 0.475, -0.369, 1.883, 0.033, 0.532, steel)
    for (let i = 0; i < 5; i++) {
      const u = x + (i - 2) * 0.315
      const height = 0.213 + 0.072 * (2 - Math.abs(i - 2))
      k.box(u, 0.49 + height / 2, -0.386, 0.289, height, 0.276, graphite)
      k.box(u, 0.493 + height, -0.386, 0.297, 0.023, 0.286, 'light:#e7eff4')
      k.box(u, 0.611 + height, -0.377, 0.144, 0.215, 0.106, packs[i + 1])
      panel(k, u, 0.643 + height, -0.317, 0.098, 0.036, cream)
    }
  }
}

// The white fascia and projecting slate gable overlook the fork with
// Church Walk. The earlier tenant had a recessed door against the right
// post. Ridge height and the overhang beyond that post are estimates.
// https://www.geograph.org.uk/photo/4243224
// https://www.geograph.org.uk/photo/7807516
// https://www.geograph.org.uk/photo/7712261
function shopGable(k: Kit, half: number) {
  type Point = [number, number, number]
  const slate = 'slate:#6b6b6d'
  const boards = '#382221'
  const tip: Point = [0.32, 6.093, 0.664]
  const ridge: Point = [0.32, 6.093, -4.412]
  const left: Point = [-half, 3.454, 0.664]
  const right: Point = [half + 1.235, 3.454, 0.664]
  k.tri(left, right, tip, slate)
  for (const [front, back] of [
    [left, [-2.106, 4.316, -4.019]],
    [right, [6.911, 4.747, -4.974]],
  ] as [Point, Point][]) {
    k.tri(front, tip, ridge, slate)
    k.tri(front, ridge, back, slate)
    const width = front[0] - tip[0],
      rise = front[1] - tip[1]
    k.box(
      (front[0] + tip[0]) / 2,
      (front[1] + tip[1]) / 2,
      0.646,
      Math.hypot(width, rise) + 0.142,
      0.202,
      0.252,
      boards,
      0,
      0,
      Math.atan2(rise, width)
    )
  }
  k.box(0.623, 3.402, 0.274, 2 * half + 1.245, 0.122, 0.954, boards)
  k.box(0, 3.366, 0.374, half * 2, 0.084, 0.966, 'slate:#868686', 0.205)
  k.box(0, 3.248, 0.826, half * 2, 0.096, 0.096, 'metal:#433a35')
}

export function terraceShop(k: Kit, w: number) {
  terraceRoom(k, w)
  const pale = '#efede5'
  const half = w / 2
  const end = half - 1.96
  const x = (end - half) / 2,
    span = half + end
  // The exposed lip of the original stone sill follows the crossfall.
  k.box(0, -0.079, 0.061, w, 0.158, 0.622, 'stone:#aaa096')
  k.box(x, 0.214, 0.027, span, 0.428, 0.237, 'stock:#b09b7e')
  k.box(x, 0.435, 0.043, span, 0.054, 0.303, 'stone:#98897b')
  k.box(x, 1.508, 0.088, span, 2.145, 0.009, 'plateGlass:#bdd1d2')
  for (let i = 1; i < 3; i++) k.box(end - (span * i) / 3, 1.508, 0.087, 0.046, 2.13, 0.084, graphite)
  for (const u of [end, half - 0.12, -half + 0.12]) k.box(u, 1.289, 0.028, 0.236, 2.581, 0.357, pale)
  const opening = 1.595,
    door = end + 0.918
  k.at(door, 0, -0.419, 0, () => glazedEntrance(k, opening, 2.59, graphite, false, true))
  for (const s of sides) k.box(door + s * 0.828, 1.291, -0.219, 0.074, 2.582, 0.437, graphite)
  k.box(door, 2.593, -0.144, 1.698, 0.067, 0.61, cream)
  k.box(0, 2.914, 0.064, w, 0.729, 0.321, pale)
  k.sign(0, 2.924, 0.238, 4.278, 0.502, 'TIME2VAPE', pale, graphite, 0, {
    font: 'Arial,sans-serif',
    height: 0.908,
    tracking: 0.033,
    weight: 800,
    border: false,
  })
  shopGable(k, half)
}
