import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import { flags, kerbside, pave } from '../castleEndGround'
import type { Place } from '../placePainters'
import { along } from '../placeParts'
import {
  bench,
  bollard,
  crate,
  gate,
  gateHigh,
  house,
  kerb,
  lamp,
  nameStone,
  parasol,
  pole,
  pots,
  pub,
  steps,
  verge,
  walls,
} from './plans/honeyHill'

// Honey Hill at the green, and the pavements round The Punter:
//   https://www.geograph.org.uk/photo/843070 (13 June 2008), stone, cobbles, kerb and lamp
//   https://www.geograph.org.uk/photo/6875168 (21 June 2021), cobbles and flags
//   https://www.geograph.org.uk/photo/4434680 (18 April 2015), telegraph pole and wall
//   https://www.geograph.org.uk/photo/6444828 (17 April 2020), tree, stone and timber boxes
//   https://www.geograph.org.uk/photo/6444823 (17 April 2020), gates and bench
//   https://www.geograph.org.uk/photo/7796817 (27 April 2024), pots, yard and parasol
// The arms on the stone are a painted shape without their small charges.
const pavers = 'herringbone:#e6ecee',
  iron = 'metal:#1f2224',
  boards = 'wood:#7d6a55',
  granite = 'stone:#c2b4ac',
  // Worn stones of 10 to 20 cm, larger and darker than those of the green
  cobble = 'flint:#a8957c'

const stand = (k: Kit, [x, z]: Vec2, yaw: number, paint: () => void) => rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, paint))

function stone(k: Kit) {
  const { at, yaw, wide, deep, high } = nameStone
  const face = 'portland:#aaa697'
  stand(k, at, yaw, () => {
    // Leans back a little and tapers towards the head
    for (let i = 0; i < 4; i++) {
      const h = (high + 0.1) / 4
      k.box(0, -0.1 + h * (i + 0.5), -i * 0.008, wide - i * 0.02, h + 0.004, deep - i * 0.006, face)
    }
    const front = deep / 2 + 0.003
    const cut = { font: 'Georgia', border: false, pixelsPerMetre: 520 }
    k.sign(-0.44, 0.53, front, 0.44, 0.12, 'HONEY', 'transparent', '#3d3b35', 0, { ...cut, height: 0.86 })
    k.sign(0.45, 0.53, front, 0.34, 0.12, 'HILL', 'transparent', '#3d3b35', 0, { ...cut, height: 0.86 })
    k.sign(0, 0.2, front, 1.22, 0.2, 'CAMBRIDGE', 'transparent', '#3d3b35', 0, { ...cut, height: 0.88 })
    // Arms: red shield, blue and gold mantling, two supporters
    const gold = '#c49a3f',
      red = '#a6332c'
    k.box(0, 0.5, front, 0.13, 0.13, 0.012, red)
    k.box(0, 0.425, front, 0.09, 0.05, 0.012, red)
    k.box(0, 0.5, front + 0.007, 0.03, 0.14, 0.006, gold)
    k.box(0, 0.5, front + 0.0065, 0.13, 0.03, 0.006, gold)
    k.box(0, 0.6, front, 0.09, 0.06, 0.012, '#3e5f8d')
    k.box(0, 0.65, front, 0.055, 0.05, 0.012, gold)
    for (const s of [-1, 1]) {
      k.box(s * 0.125, 0.5, front, 0.05, 0.17, 0.012, '#a4483b', 0, 0, s * -0.35)
      k.box(s * 0.15, 0.61, front, 0.05, 0.05, 0.012, '#3e5f8d', 0, 0, s * 0.6)
      k.box(s * 0.1, 0.4, front, 0.12, 0.025, 0.012, gold, 0, 0, s * 0.2)
    }
  })
}

/** Leaf of plain bars whose spear points rise to the middle. */
function leaf(k: Kit, w: number) {
  const n = 10,
    top = (t: number) => gateHigh - 0.14 + 0.2 * Math.sin(t * Math.PI)
  for (const x of [0.02, w - 0.02]) k.box(x, gateHigh / 2 + 0.02, 0, 0.045, gateHigh - 0.08, 0.045, iron)
  for (const y of [0.12, 1.02, gateHigh - 0.3]) k.box(w / 2, y, 0, w, 0.036, 0.03, iron)
  for (let i = 1; i < n; i++) {
    const x = (i * w) / n,
      h = top(i / n)
    k.box(x, h / 2 + 0.04, 0, 0.018, h - 0.06, 0.018, iron)
    k.cyl(x, h + 0.05, 0, 0, 0.018, 0.12, iron, 5)
  }
}

function yard(k: Kit) {
  const [a, b] = gate,
    w = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2
  stand(k, a, yawOf(a, b), () => {
    leaf(k, w - 0.01)
    k.at(w + 0.01, 0, 0, 0, () => leaf(k, w - 0.01))
    k.box(w - 0.06, 1, 0, 0.12, 0.2, 0.07, iron)
  })
  stand(k, parasol, 0.4, () => {
    const cloth = '#c23a4d'
    k.cyl(0, 1.1, 0, 0.022, 0.022, 2.3, 'wood:#b59a78', 8)
    k.cyl(0, 2.17, 0, 0.04, 1.12, 0.34, cloth, 8)
    k.cyl(0, 1.95, 0, 1.12, 1.12, 0.14, '#b33346', 8)
    k.cyl(0, 0.72, 0, 0.4, 0.4, 0.035, 'wood:#8f7a60', 12)
    k.cyl(0, 0.04, 0, 0.22, 0.26, 0.09, '#5d5f60', 10)
    for (const t of [0.6, 2.7, 4.8])
      k.at(0.62 * Math.cos(t), 0, 0.62 * Math.sin(t), -t, () => {
        k.box(0, 0.44, 0, 0.36, 0.03, 0.36, '#b8423f')
        for (const x of [-1, 1]) for (const z of [-1, 1]) k.box(x * 0.15, 0.21, z * 0.15, 0.025, 0.44, 0.025, '#5d5f60')
        k.box(0.17, 0.68, 0, 0.025, 0.3, 0.36, '#b8423f')
      })
  })
}

/** Spiky cordyline in a pale pot and a climber on a frame in a dark one. */
function planting(k: Kit) {
  stand(k, pots[0][0], 0.3, () => {
    k.cyl(0, 0.2, 0, 0.22, 0.16, 0.42, 'stone:#cbb693', 12)
    k.cyl(0, 0.41, 0, 0.24, 0.24, 0.05, 'stone:#cbb693', 12)
    k.cyl(0, 0.435, 0, 0.2, 0.2, 0.012, '#3b3026', 12)
    for (const x of [-0.04, 0.05]) k.rod(x, 0.4, 0, x * 1.8, 0.92, 0.02, 0.02, '#6d5b46', 6)
    for (let i = 0; i < 46; i++) {
      const turn = i * 2.4,
        rise = -0.35 + ((i * 7) % 46) / 26,
        long = 0.42 + (i % 5) * 0.03,
        out = Math.cos(rise)
      const c = Math.cos(turn),
        s = Math.sin(turn)
      const base: [number, number, number] = [0.02 * c, 0.95, 0.02 * s],
        tip: [number, number, number] = [long * out * c, 0.95 + long * Math.sin(rise), Math.min(0.3, Math.abs(long * out * s)) * Math.sign(s)]
      const e = 0.016
      k.tri([base[0] - s * e, base[1], base[2] + c * e], [base[0] + s * e, base[1], base[2] - c * e], tip, i % 3 ? '#7f9a55' : '#a3a85e')
    }
  })
  stand(k, pots[1][0], 0, () => {
    k.cyl(0, 0.2, 0, 0.2, 0.2, 0.42, '#2a2b2d', 12)
    k.cyl(0, 0.415, 0, 0.18, 0.18, 0.012, '#3b3026', 12)
    for (let i = 0; i < 4; i++) k.rod((i - 1.5) * 0.06, 0.4, 0, (i - 1.5) * 0.2, 1.55 - (i % 2) * 0.2, -0.08, 0.009, '#6d5b46', 5)
    for (let i = 0; i < 64; i++) {
      const y = 0.5 + ((i * 13) % 64) / 52,
        wide = 0.16 + 0.24 * Math.sin(((y - 0.5) / 1.25) * Math.PI),
        x = wide * Math.sin(i * 2.4),
        z = -0.02 + 0.1 * Math.cos(i * 1.7),
        size = 0.085
      const tint = 'xuLeaves:' + ['#5f7f42', '#76934e', '#4d6b38'][i % 3],
        c = size * Math.cos(i),
        s = size * Math.sin(i)
      const [p, q, r, t]: [number, number, number][] = [
        [x - c, y - s, z],
        [x + s, y - c, z + 0.03],
        [x + c, y + s, z + 0.05],
        [x - s, y + c, z + 0.02],
      ]
      k.tri(p, q, r, tint, [[0, 0], [1, 0], [1, 1]])
      k.tri(p, r, t, tint, [[0, 0], [1, 1], [0, 1]])
    }
  })
  stand(k, bench.at, bench.yaw, () => {
    for (let i = 0; i < 4; i++) k.box(0, 0.43, -0.14 + i * 0.095, bench.wide, 0.025, 0.08, boards)
    for (let i = 0; i < 3; i++) k.box(0, 0.58 + i * 0.1, -0.2, bench.wide, 0.07, 0.022, boards)
    for (const s of [-1, 1]) {
      const x = s * (bench.wide / 2 - 0.05)
      k.box(x, 0.4, -0.2, 0.05, 0.86, 0.045, boards)
      k.box(x, 0.3, 0.17, 0.05, 0.66, 0.045, boards)
      k.box(x, 0.63, -0.01, 0.055, 0.03, 0.42, boards)
    }
  })
}

function furniture(k: Kit) {
  // Boxes of old boards round the bins
  const { at, yaw, wide, deep, high } = crate
  stand(k, at, yaw, () => {
    for (let i = 0; i < 6; i++) {
      const y = 0.09 + i * 0.15
      for (const s of [-1, 1]) {
        k.box(0, y, s * (deep / 2 - 0.012), wide, 0.135, 0.024, i % 2 ? boards : 'wood:#8d7a63')
        k.box(s * (wide / 2 - 0.012), y, 0, 0.024, 0.135, deep - 0.05, i % 2 ? 'wood:#8d7a63' : boards)
      }
    }
    for (const x of [-1, 0, 1]) for (const s of [-1, 1]) k.box(x * (wide / 2 - 0.04), high / 2, s * (deep / 2 - 0.03), 0.08, high + 0.04, 0.08, 'wood:#6b5a48')
    k.box(0, high - 0.08, 0, wide - 0.06, 0.04, deep - 0.06, '#3b3026')
    // Narrow leaves of bulbs and grasses
    for (let i = 0; i < 150; i++) {
      const x = (((i * 37) % 150) / 149 - 0.5) * (wide - 0.24),
        z = (((i * 11) % 23) / 22 - 0.5) * (deep - 0.24),
        turn = i * 2.4,
        tall = 0.2 + ((i * 7) % 11) * 0.022,
        [c, s] = [Math.cos(turn), Math.sin(turn)]
      k.tri([x - s * 0.014, high - 0.07, z + c * 0.014], [x + s * 0.014, high - 0.07, z - c * 0.014], [x + c * tall * 0.38, high - 0.06 + tall, z + s * tall * 0.38], ['#5d7c43', '#73904f', '#8a9a55', '#4c6a3a'][i % 4])
    }
  })
  stand(k, pole, 0, () => {
    k.cyl(0, 4, 0, 0.095, 0.13, 8.4, 'wood:#5b4c3f', 10)
    k.box(0, 7.7, 0, 0.9, 0.09, 0.07, 'wood:#5b4c3f', 0, 0.75)
    for (const t of [-0.4, -0.15, 0.15, 0.4]) k.cyl(t * Math.cos(0.75), 7.8, -t * Math.sin(0.75), 0.03, 0.04, 0.11, '#d8d6cd', 6)
    k.box(0, 1.6, 0.12, 0.12, 0.2, 0.02, '#c9c7bf')
  })
  stand(k, lamp, 0, () => {
    k.cyl(0, 0.6, 0, 0.07, 0.085, 1.3, iron, 10)
    k.cyl(0, 2.1, 0, 0.045, 0.055, 2, iron, 10)
    k.cyl(0, 3.2, 0, 0.17, 0.1, 0.26, '#cfc79a', 12)
    k.cyl(0, 3.37, 0, 0.27, 0.27, 0.05, 'metal:#69705f', 14)
    k.cyl(0, 3.42, 0, 0.12, 0.25, 0.07, 'metal:#69705f', 14)
  })
  stand(k, bollard, 0, () => {
    k.cyl(0, 0.42, 0, 0.115, 0.15, 1, 'portland:#9c978a', 12)
    k.cyl(0, 0.94, 0, 0.05, 0.115, 0.06, 'portland:#a8a395', 12)
  })
  for (const [line, high] of steps)
    along(k, line, 1.1, (size, i) => {
      const n = Math.round(high / 0.12)
      k.box(0, n * 0.06 - 0.17, 0, size + 0.01, n * 0.12 + 0.26, 0.24, 'stone:#6b6253')
      for (let j = 0; j < n; j++) {
        const tints = ['stone:#a39a86', 'stone:#8d8574', 'stone:#b3a88f', 'stone:#96897a']
        const cuts = [-0.5, -0.28, -0.02, 0.24, 0.5].map((t, m) => (m % 4 ? t + (((i * 3 + j * 5 + m * 2) % 7) / 7 - 0.5) * 0.16 : t) * size)
        for (let m = 1; m < cuts.length; m++) {
          const [l, r] = [cuts[m - 1], cuts[m]],
            deep = ((i * 5 + j * 3 + m * 4) % 7) / 7
          k.box((l + r) / 2, 0.06 + j * 0.12, 0, r - l - 0.014, 0.1 + deep * 0.012, 0.28 + deep * 0.07, tints[(i + j * 3 + m) % 4])
        }
      }
    })
}

/** Paving with the stones of the flint scan at the size of cobbles. */
function cobbles(k: Kit, ring: Vec2[]) {
  const lay = k.tri
  k.tri = (a, b, c, tint) => lay.call(k, a, b, c, tint, [a, b, c].map(([x, , z]): Vec2 => [x * 1.75, -z * 1.75]))
  pave(k, ring, -0.034, cobble)
  k.tri = lay
}

/** Pink granite edge of the footway, in lengths that follow the slope. */
function edging(k: Kit) {
  terrain(k, () => {
    for (let i = 1; i < kerb.length; i++) {
      const [a, b] = [kerb[i - 1], kerb[i]],
        d = Math.hypot(b[0] - a[0], b[1] - a[1]),
        n = Math.ceil(d / 0.9),
        [nx, nz] = [((a[1] - b[1]) / d) * 0.13, ((b[0] - a[0]) / d) * 0.13]
      for (let j = 0; j < n; j++) {
        const at = (t: number, side: number, y: number): [number, number, number] => [a[0] + (b[0] - a[0]) * t + side * nx, y, a[1] + (b[1] - a[1]) * t + side * nz]
        const [s, e] = [(j + 0.006) / n, (j + 0.994) / n],
          top = 0.022
        const quad = (...[p, q, r, t]: [number, number, number][]) => {
          k.tri(p, q, r, granite)
          k.tri(p, r, t, granite)
        }
        quad(at(s, -1, top), at(e, -1, top), at(e, 1, top), at(s, 1, top))
        quad(at(s, 1, top), at(e, 1, top), at(e, 1, -0.1), at(s, 1, -0.1))
        quad(at(e, -1, top), at(s, -1, top), at(s, -1, -0.1), at(e, -1, -0.1))
      }
    }
  })
}

function* paint(k: Kit) {
  // Brick pavers before the pub and round its corner, up to the wall of the old school
  kerbside(k, [[-308.9, -739.7], [-306.1, -737], [-298.9, -730.3], [-297.4, -728.2], [-287.8, -719.1]], ['w3994561'], pavers, 6)
  yield
  kerbside(k, [[-287.8, -719.1], [-280.9, -725.3]], ['w3792618'], flags, 5)
  // The mouth of the lane, between the two mapped pavements
  kerbside(k, [[-280.9, -724.9], [-273.4, -732.2], [-269.3, -735.2], [-266.2, -735.9]], ['w3792618'], flags, 8)
  cobbles(k, [[-280.9, -725.3], [-282.2, -726.6], house(0, 0), house(7.21, 0), house(7.3, 2.3), house(-0.6, 2.1)])
  yield
  cobbles(k, [...walls, house(7.3, 2.3), ...kerb])
  pave(k, [...kerb, ...verge], -0.012, flags)
  yield
  edging(k)
  pave(
    k,
    [
      pub(-2.53, -0.49),
      pub(-2.51, -3.96),
      pub(-5.76, -4.33),
      pub(-6.12, -11.83),
      pub(-1.93, -12.36),
      pub(-2.05, -7.83),
      pub(0.7, -7.83),
      pub(0.46, -5.1),
      pub(0, 0),
    ],
    -0.034,
    pavers
  )
  yield
  stone(k)
  yard(k)
  yield
  planting(k)
  furniture(k)
}

const place: Place = { paint, ribbon: () => {} }
export default place
