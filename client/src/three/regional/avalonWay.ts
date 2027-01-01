import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'
import { streetParking } from './parking'
import type { Place } from './placePainters'
import { roadFinish } from './roadFinish'
import { strip } from './ruralParts'
import { stand } from './yardParts'
import { glazed, pitched, sheet } from './placeParts'
import { type Fronts, type House, garageCentre, wing } from './places/plans/avalonWay'

const aluminium = 'enamel:#757877'
const edge = 'enamel:#53534e'
const iron = 'enamel:#353332'
const oak = 'wood:#a46133'
const warm = 'stock:#fff8e3:#c6b393:0.49'
const red = 'brick:#b27156:#9c7f6b:0.67'
const slate = 'slate:#696867'
const clay = 'plainClay:#a36345'

// The grey frames have a dark return. On the tall bedroom lights the
// brown board to one side sits between the brick reveal and the sash.
export function light(k: Kit, x: number, bottom: number, w: number, h: number, seed: number, tall = false) {
  const y = bottom + h / 2
  windowGlass(k, x, y, 0.028, w, h, seed, bottom < 1, seed % 3 ? 'glass:#77858c' : 'glass:#5e6a71')
  for (const side of [-1, 1]) {
    k.box(x + (side * (w - 0.065)) / 2, y, 0.043, 0.065, h, 0.072, aluminium)
    k.box(x, y + (side * (h - 0.066)) / 2, 0.043, w, 0.066, 0.076, aluminium)
  }
  if (w > 1.04) k.box(x, y, 0.058, 0.063, h, 0.075, aluminium)
  if (tall) k.box(x, bottom + h * 0.34, 0.062, w, 0.053, 0.073, aluminium)
  k.box(x, bottom - 0.018, 0.077, w + 0.074, 0.046, 0.145, edge)
}

function squareBay(k: Kit, x: number, seed: number, tall: boolean) {
  const base = tall ? 0.411 : 0.545
  const height = 2.227 - base
  const y = base + height / 2
  k.box(x, y, 0.221, 1.537, height, 0.48, aluminium)
  k.box(x, 2.207, 0.244, 1.596, 0.131, 0.537, edge)
  k.at(0, 0, 0.467, 0, () => light(k, x, base + 0.112, 1.357, height - 0.261, seed))
  for (const side of [-1, 1])
    k.at(x + side * 0.773, y - 0.025, 0.232, (side * Math.PI) / 2, () => {
      panel(k, 0, 0, 0.004, 0.286, height - 0.363, 'glass:#556165')
      panel(k, 0, 0, 0.009, 0.027, height - 0.367, '#969895')
    })
}

// Low oak cheeks screen the recessed entrance from the next garden.
// Leave the house and sectional garage doors shut.
function porch(k: Kit, h: House, finish: string) {
  const { door, side: sign, outer, reach } = h
  k.at(door, 0, 0, 0, () => {
    k.box(0, 1.073, 0.031, 1.123, 2.203, 0.098, '#4b3830')
    k.box(0, 1.073, 0.09, 0.968, 2.111, 0.061, finish)
    for (let j = 1; j < 7; j++) panel(k, 0, 0.084 + j * 0.284, 0.124, 0.961, 0.012, '#63412e')
    k.box(0, 0.314, 0.133, 0.307, 0.067, 0.018, 'metal:#abac9c')
    k.box(sign * 0.382, 1.051, 0.175, 0.025, 0.692, 0.046, 'metal:#cdc4ac')
    k.box(0, 0.014, 0.247, 1.315, 0.19, 0.519, 'castConcrete:#b9b1a4')
    panel(k, 0, 1.691, 0.131, 0.583, 0.182, 'glass:#3c3935')
    if (h.kind === 'gable' && h.seed === 10) {
      k.sign(0, 1.949, 0.133, 0.137, 0.089, '10', '#89502e', '#d6cda7', 0, { border: false })
      // The angular hanging basket under No 10's broad canopy.
      for (const dx of [-0.135, 0.135]) k.rod(dx + 0.068, 1.722, 0.58, 0.068, 2.193, 0.58, 0.005, '#504842', 4)
      k.cyl(0.068, 1.719, 0.58, 0.164, 0.104, 0.149, '#78513a', 9)
      for (let i = 0; i < 5; i++)
        k.rod(
          0.068,
          1.765,
          0.58,
          0.051 + 0.18 * Math.sin(i * 8),
          1.811 + i * 0.038,
          0.58 + 0.105 * Math.cos(i * 8),
          0.027,
          i % 2 ? '#737136' : '#61743c',
          5
        )
    }
    if (h.kind === 'gable' && h.width > 6.25) {
      k.box(-sign * 0.961, 1.105, 0.108, 0.541, 2.067, 0.187, finish)
      panel(k, -sign * 0.961, 1.897, 0.205, 0.277, 0.072, '#623824')
    }
    const cover = reach + 0.157
    k.box(-sign * 0.121, 2.255, cover / 2 - 0.038, outer * 2, 0.201, cover, aluminium)
    k.box(-sign * 0.121, 2.148, cover / 2 - 0.038, outer * 2, 0.026, cover, '#4f4b44')
    k.box(-sign * (outer - 0.025), 1.022, reach / 2, 0.116, 2.249, reach, finish)
    k.box(sign * (outer - 0.239), 1.021, reach - 0.066, 0.119, 2.252, 0.119, oak)
    for (let j = 0; j < 5; j++)
      k.box(-sign * (outer - 0.098), 1.035, reach * (0.14 + 0.18 * j), 0.032, 2.206, 0.021, '#784324')
  })
}

function garage(k: Kit, home: House, brick: string, finish: string) {
  const w = Math.abs(home.garage)
  if (!w) return
  const eaves = 2.797
  k.at(garageCentre(home), 0, -0.113, 0, () => {
    k.box(0, eaves / 2 - 0.18, -3.013, w, eaves + 0.36, 6.026, brick)
    k.at(0, 0, -3.013, 0, () =>
      pitched(k, {
        w: w / 2,
        d: 3.013,
        eaves,
        ridge: 4.941,
        wall: brick,
        finish,
        over: 0.127,
        verge: 0.028,
        trim: iron,
      })
    )
    const d = Math.min(w - 0.476, 2.53)
    k.box(0, 1.066, 0.027, d + 0.159, 2.347, 0.08, '#443326')
    k.box(0, 1.068, 0.071, d, 2.214, 0.04, 'wood:#945d37')
    for (let i = 1; i < 12; i++) panel(k, 0, i * 0.181, 0.096, d, 0.014, i % 3 ? '#744328' : '#65371d')
  })
}

function dormer(k: Kit, x: number, eave: number, seed: number) {
  const front = -0.178
  const back = -1.921
  const high = eave + 1.877
  for (const side of [-1, 1]) {
    const u = x + side * 0.946
    sheet(
      k,
      [
        [u, eave + 0.07, front],
        [u, high, front],
        [u, high, back],
      ],
      'metal:#989b9a'
    )
  }
  k.box(x, high, (front + back) / 2, 1.972, 0.108, front - back + 0.093, edge)
  k.box(x, eave + 1.002, front, 1.925, 1.762, 0.122, 'enamel:#a3a8a8')
  k.at(0, 0, front + 0.063, 0, () => light(k, x, eave + 0.306, 1.574, 1.358, seed))
}

// For a gable facing the lane, the ridge runs back from the door.
// The yellow stock houses on Avalon Way and the red Hereward row
// instead present a broad roof plane and paired panels to the sun.
function house(k: Kit, home: House) {
  const { origin, yaw, width, depth, kind, seed } = home
  const dormers = kind === 'dormer' || kind === 'chimney'
  const gable = kind === 'gable'
  const rose = kind === 'red' || kind === 'russet'
  const court = kind === 'court'
  const sun = kind === 'solar' || kind === 'red' || court
  const brick = rose
    ? red
    : kind === 'dormer'
      ? 'stock:#fff9ea:#cfbe9f:0.46'
      : seed % 2
        ? warm
        : 'stock:#fff6dc:#c9b695:0.51'
  const finish = kind === 'solar' || court ? clay : kind === 'dormer' ? 'plainClay:#866950' : slate
  const eaves = dormers ? 5.65 : gable ? 5.335 : 5.232
  const ridge = dormers ? 10.127 : gable ? (seed >= 10 ? 9.122 : 8.392) : court ? 7.912 : 8.498
  const w = width / 2
  const d = depth / 2
  const { bay, side } = home
  const wood = seed % 3 ? oak : 'wood:#885132'
  k.at(origin[0], home.lift, origin[1], yaw, () => {
    k.box(0, eaves / 2 - 0.287, -d, width, eaves + 0.574, depth, brick)
    k.at(0, 0, -d, gable ? Math.PI / 2 : 0, () => {
      pitched(k, {
        w: gable ? d : w,
        d: gable ? w : d,
        eaves,
        ridge,
        finish,
        wall: brick,
        over: 0.128,
        verge: dormers ? 0.012 : 0.057,
        trim: iron,
      })
      if (sun) {
        const z = court ? 1.156 : 1.667
        const slope = (ridge - eaves) / d
        for (let i = 0; i < 4; i++)
          k.box(
            (i - 1.5) * 0.992,
            ridge - slope * z + 0.064,
            z,
            0.969,
            0.054,
            1.707,
            'glass:#2f3e50',
            Math.atan(slope)
          )
      }
    })
    if (dormers) {
      dormer(k, bay, eaves, seed + 5)
      if (kind === 'chimney') {
        k.box(side * (w - 0.421), ridge + 0.288, -d, 0.73, 2.37, 0.855, 'metal:#bcbdb8')
        k.box(side * (w - 0.421), ridge + 1.48, -d, 0.815, 0.11, 0.939, 'metal:#868886')
      }
    }

    if (court) {
      const x = w - 0.556
      k.box(x, ridge + 0.264, -d, 0.759, 2.111, 0.773, 'metal:#9d9e9c')
      k.box(x, ridge + 1.303, -d, 0.802, 0.127, 0.828, 'metal:#767973')
      const rear = -depth - wing.d
      k.box(wing.x, eaves / 2 - 0.265, rear + wing.d / 2, wing.w, eaves + 0.53, wing.d, brick)
      k.at(wing.x, 0, (rear - d) / 2, Math.PI / 2, () => {
        pitched(k, {
          w: (-rear - d) / 2,
          d: wing.w / 2,
          eaves,
          ridge,
          wall: brick,
          finish,
          over: 0.117,
          verge: 0.062,
          trim: iron,
        })
      })
    }
    squareBay(k, bay, seed, sun || gable)
    porch(k, home, wood)
    if (sun || (gable && seed >= 10) || kind === 'pair' || kind === 'stock') {
      const strip = bay + (gable ? 1 : side) * 0.627
      k.box(strip, 3.759, 0.047, 0.367, 1.954, 0.089, 'wood:#90634a')
      for (let j = 0; j < 13; j++) panel(k, strip, 2.807 + j * 0.153, 0.095, 0.356, 0.011, '#594337')
      light(k, bay - (gable ? 1 : side) * 0.165, 2.775, 1.185, 1.959, seed + 3, true)
      const landing = gable || kind === 'pair'
      light(
        k,
        -side * (kind === 'pair' ? 0.731 : 1.642),
        landing ? 2.951 : 3.434,
        kind === 'pair' ? 0.495 : 0.576,
        landing ? 1.787 : 1.282,
        seed + 8,
        gable
      )
    } else {
      light(k, bay, gable ? 2.896 : 3.023, 1.336, gable ? 1.725 : 1.44, seed + 9)
      light(
        k,
        -side * (dormers ? 0.762 : 1.446),
        gable ? 3.006 : 3.494,
        dormers || gable ? 0.427 : 0.85,
        gable ? 1.593 : 0.972,
        seed + 4
      )
    }
    k.box(side * (w - 0.113), 2.511, 0.09, 0.068, 5.43, 0.069, iron)
    if (kind === 'solar' && seed === 8) k.at(w, 0, -d, Math.PI / 2, () => light(k, 0, 2.93, 0.458, 1.81, seed))
    if (rose && seed === 15) k.at(w, 0, -d, Math.PI / 2, () => light(k, 0, 2.89, 0.483, 1.856, seed))
    garage(k, home, brick, finish)
    k.at(court ? wing.x : 0, 0, -depth - (court ? wing.d : 0), Math.PI, () => {
      for (const u of [-1, 1])
        for (const y of [0.716, 3.215])
          glazed(k, u * (court ? 1.251 : w * 0.49), y, 1.213, 1.326, { frame: aluminium, sill: edge })
    })
  })
}
export function frontages(houses: Fronts) {
  return Object.fromEntries(
    Object.entries(houses).map(([id, home]) => [
      id,
      (k: Kit) => (Array.isArray(home) ? home.forEach((h) => house(k, h)) : house(k, home)),
    ])
  )
}

// No lip beneath the wheels on these flush block-paved lanes.
// Keep the mapped centre path, with more apron on the garden side and
// narrow concrete edges which stop at the intersecting carriageways.
type Margins = Record<-1 | 1, readonly [number, number]>
export function blockLane(
  margins: Margins,
  mouths: (segment: number, side: number) => [boolean, boolean]
): NonNullable<Place['ribbon']> {
  return (k, f, i, s) => {
    const d = s.d
    const finish = roadFinish(f, false, i)
    streetParking(k, f.id, i)
    const n = Math.ceil(d / 4)
    for (let j = 0; j < n; j++) strip(k, s, -margins[-1][0], margins[1][0], finish, -0.009, j / n, (j + 1) / n)
    for (const side of [-1, 1] as const) {
      const [start, end] = mouths(i, side)
      const from = start ? 3.9 : 0
      const to = d - (end ? 3.9 : 0)
      if (from >= to) continue
      const cuts = Math.ceil((to - from) / 4)
      const [edge, back] = margins[side]
      for (let j = 0; j < cuts; j++) {
        const a = (from + ((to - from) * j) / cuts) / d
        const b = (from + ((to - from) * (j + 1)) / cuts) / d
        const kerb = side * edge
        strip(k, s, kerb - side * 0.195, kerb, 'flags:#847d73', -0.003, a, b)
        strip(k, s, kerb, kerb + side * 0.131, 'castConcrete:#bbafa1', 0.004, a, b)
        strip(k, s, kerb + side * 0.131, side * back, 'flags:#b0a79b', 0.008, a, b)
      }
    }
  }
}

export function streetPlate(k: Kit, p: Vec2, yaw: number, name: string) {
  stand(k, p, yaw, () => {
    for (const i of [-1, 1]) k.box(0.407 * i, 0.423, 0, 0.081, 1.059, 0.087, 'metal:#343739')
    k.box(0, 0.918, 0, 1.171, 0.19, 0.094, '#55565a')
    k.sign(0, 0.918, 0.053, 1.153, 0.173, name, '#e6e5dd', '#39373a', 0, {
      font: 'Arial,sans-serif',
      height: 0.581,
      border: false,
      weight: 600,
      tracking: 0.055,
    })
  })
}
