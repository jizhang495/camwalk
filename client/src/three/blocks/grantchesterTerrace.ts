import type { Feature } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { glazed, sheet, type P3 } from '../regional/placeParts'
import { opening, panel } from './botolphMasonry'
import { entrance, run } from './grantchesterCottages'
import { face, lights, pipe } from './grantchesterSchool'

// Nos 21–27 share one shallow hip. Distinct openings and paired stacks
// are visible on https://www.geograph.org.uk/photo/4063217 and /3882168.
// One level across the party lines ties the four mapped plots together.
const wall = 'stock:#cbbc9f',
  roof = 'slate:#889199',
  gutter = 'enamel:#293c32'
const eaves = 5.046,
  high = 6.855,
  ridge = -3.686,
  edge = 0.291
const corners = [0, 5.099, 10.298, 15.494, 20.592]
export const finish = { wall, roof, eaves, roofRise: high - eaves }

function slope(k: Kit, i: number) {
  const a = corners[i] - (i === 0 ? edge : 0),
    b = corners[i + 1] + (i === 3 ? edge : 0)
  const foot = eaves - (edge * (high - eaves)) / -ridge
  const left: P3 = [i === 0 ? 3.257 : a, high, ridge]
  const right: P3 = [i === 3 ? 17.334 : b, high, ridge]
  for (const s of [-1, 1]) {
    const z = ridge + s * (edge - ridge)
    const start: P3 = [a, foot, z],
      end: P3 = [b, foot, z]
    sheet(k, s > 0 ? [start, end, right, left] : [end, start, left, right], roof)
    k.box((a + b) / 2, foot - 0.075, z - 0.137 * s, b - a, 0.144, 0.356, '#39362e')
    k.box((a + b) / 2, foot - 0.053, z + 0.064 * s, b - a, 0.098, 0.122, gutter)
  }
  k.rod(...left, ...right, 0.068, '#656768', 7)
  if (i !== 0 && i !== 3) return
  const s = i === 0 ? -1 : 1,
    x = i === 0 ? a : b,
    peak = i === 0 ? left : right
  const fore: P3 = [x, foot, edge],
    back: P3 = [x, foot, ridge * 2 - edge]
  sheet(k, s < 0 ? [back, fore, peak] : [fore, back, peak], roof)
  for (const p of [fore, back]) k.rod(...p, ...peak, 0.067, '#686966', 7)
  k.box(x - 0.139 * s, foot - 0.072, ridge, 0.353, 0.145, -ridge * 2, '#3f3a34')
  k.box(x + 0.052 * s, foot - 0.031, ridge, 0.137, 0.115, -ridge * 2 + edge * 2, gutter)
}

function stack(k: Kit, x: number, h: number) {
  const shaft = 'stock:#ac9f89'
  k.box(x, h - 1.221, ridge, 0.871, 2.442, 1.249, shaft)
  k.box(x, high - 0.161, ridge, 1.017, 0.363, 1.443, 'metal:#484844')
  k.box(x, h - 0.18, ridge, 1.034, 0.163, 1.394, 'stock:#887e6b')
  k.box(x, h - 0.046, ridge, 0.948, 0.11, 1.318, shaft)
  for (const s of [-1, 1])
    for (const d of [-1, 1]) {
      const u = x + s * 0.188,
        z = ridge + d * 0.281
      k.cyl(u, h + 0.241, z, 0.123, 0.149, 0.496, '#a9684d', 8)
      k.cyl(u, h + 0.472, z, 0.15, 0.15, 0.068, '#824937', 8)
      k.cyl(u, h + 0.513, z, 0.102, 0.102, 0.023, '#403231', 8)
    }
}

function yard(k: Kit, i: number, w: number) {
  const left = i % 2 === 0
  const low = left ? 0 : w - 1.704
  const back = 2 * ridge
  k.at(w, 0, back, Math.PI, () => {
    face(k, w, eaves, [], wall)
    const centre = left ? w - 2.941 : 2.831
    for (const y of [0.944, 3.318]) glazed(k, centre, y, 1.364, 1.106, { lights: 2, transom: 0.714 })
    glazed(k, left ? w - 0.887 : 0.867, 3.421, 0.664, 0.947, { transom: 0.689 })
  })
  k.box(low + 0.852, 1.133, back - 0.764, 1.704, 2.825, 1.529, wall)
  k.box(low + 0.852, 2.58, back - 0.764, 1.806, 0.137, 1.667, '#514b46')
  k.at(low + 1.704, 0, back - 1.529, Math.PI, () => glazed(k, 0.852, 0.922, 0.991, 0.971, { transom: 0.731 }))
  if (i === 0 || i === 3) {
    const end = i === 3
    k.at(end ? w : 0, 0, end ? 0 : back, end ? Math.PI / 2 : -Math.PI / 2, () => {
      face(k, -back, eaves, [], wall)
      glazed(k, end ? 2.74 : 4.319, 3.317, 0.865, 1.115, { transom: 0.723 })
      glazed(k, end ? 5.712 : 1.767, 1.104, 1.066, 0.894, { transom: 0.687 })
    })
  }
}

// Leaves following the eastern corner and the shallower door trellis.
function climber(k: Kit, x: number, h: number) {
  const a = 'foliage:#537343'
  let prev = x
  for (let j = 0; j < 10; j++) {
    const u = x + Math.sin(j * 2.11) * 0.121
    k.rod(prev, (h * j) / 10, 0.094, u, (h * (j + 1)) / 10, 0.109, 0.022, '#67513e', 5)
    k.box(u, (h * (j + 0.47)) / 10, 0.108, 0.376, h * 0.133, 0.192, a, 0, 0.151, 0.173 * Math.sin(j))
    for (const s of [-1, 1])
      k.box(
        u + s * 0.188,
        (h * (j + 0.67)) / 10,
        0.189,
        0.173,
        0.229,
        0.145,
        j % 3 ? a : 'foliage:#6e9255',
        0,
        j,
        0.56 * s
      )
    prev = u
  }
}

export function terrace(k: Kit, b: Feature, i: number) {
  run(k, [-1555.7, 2647], [-1535.5, 2643], () => {
    const ground = k.scope === 'district' ? k.ground(9, 0.19) : 0
    const base = k.scope === 'district' ? ground - foundationLevel(b) : 0
    k.at(0, base, 0, 0, () => {
      slope(k, i)
      if (i === 0 || i === 2) stack(k, corners[i + 1], i === 0 ? 7.989 : 8.331)
      k.at(corners[i], 0, 0, 0, () => {
        const w = corners[i + 1] - corners[i]
        const door = [0.789, 3.924, 0.939, 3.97][i]
        const centre = [2.511, 1.224, 2.671, 1.546][i]
        const seed = 21 + i * 2
        const entry = opening(door, 1.054, 0.043, 2.126, 0.145)
        const broad = opening(centre, 2.021, 0.917, 2.058, 0.114)
        const high = opening(centre, 1.421, 3.364, 4.459, 0.129)
        const small = opening(door, 0.751, 3.364, 4.459, 0.127)
        face(k, w, eaves, [entry, broad, high, small], wall)
        lights(k, broad, 3, 'terrace', seed + 4)
        lights(k, high, 2, 'terrace', seed)
        lights(k, small, 1, 'terrace', seed + 2)
        const paint = ['#344a40', '#354637', '#275047', '#235449'][i]
        panel(k, door, 1.082, -0.195, entry.w + 0.024, 2.143, '#2a2b24')
        k.at(door, 0.043, -0.183, 0, () => entrance(k, 0, 0, paint))
        k.box(door, 2.148, 0.017, 1.145, 0.094, 0.105, '#736851')
        if (i === 0 || i === 1 || i === 3) pipe(k, w - 0.064, eaves - 0.132)
        if (i === 1) climber(k, door + 0.778, 2.537)
        if (i === 3) climber(k, w - 0.077, 4.743)
        yard(k, i, w)
      })
    })
  })
  return true
}
