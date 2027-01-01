import type { Feature, Vec2 } from '../../geo'
import { at, mix, opening as hole } from '../blocks/botolphMasonry'
import { sashWindow } from '../blocks/sashWindow'
import type { Elevation } from '../blocks/types'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { panel } from '../wallPanel'
import { deck, opening } from './accordiaParts'
import { downpipe, pierced, soldiers, type Opening } from './ironworksParts'
import { flat } from './maltingHouse'
import { arched, archLine } from './maltingLaneParts'
import { quad } from './millPanels'
import { banquette } from './millRoadTables'
import { planter } from './millTenisonDisplays'
import { frontRoom } from './millTownRooms'
import { pave, sheet, stack, threshold, walls } from './placeParts'
import { apron } from './romseyShopParts'
import { hip, sash } from './shaftesburyVillas'

// Newnham Road. Two brick ranges flank Nos. 45–49. The ground floors
// are separate from the private carriage entrances on the same plots.
// https://www.geograph.org.uk/photo/4124267 (28 May 2014)
// https://www.geograph.org.uk/photo/5396669 (17 February 2017)
const plum = 'mixedStock:#d9b8a0:#967d71:0.64'
const red = 'brick:#fcb585'
const trim = '#eee4d6'
const iron = 'metal:#433f41'
const slate = 'slate:#585966'
const blue = '#234771'
const brass = 'metal:#b8945d'
const sides = [-1, 1]

// The operator shows the tiled waiting room, blue seat, planting
// and an arched bookcase. Reconstruct the reception only, with a
// solid lining between the street windows and the clinical rooms.
// https://cambridge.dental/
function reception(k: Kit) {
  const w = 6.42,
    d = 3.42
  k.at(0, 0, -0.26, 0, () =>
    frontRoom(k, 0, w, d, '#daccaf', '#ebe5d7', () => {
      // Alternate tiles on the light floor, about 38 cm square.
      for (let i = 0; i < 17; i++)
        for (let j = i % 2; j < 9; j += 2) {
          const x = ((i - 8.5) * w) / 17,
            z = (-j * d) / 9
          quad(
            k,
            [x, 0.003, z],
            [x + w / 17, 0.003, z],
            [x + w / 17, 0.003, z - d / 9],
            [x, 0.003, z - d / 9],
            '#423f45'
          )
        }
      k.at(1.91, 0, -3.091, 0, () => banquette(k, 1.766, '#285572'))
      for (const s of sides) k.box(1.91 + s * 0.857, 0.584, -3.072, 0.148, 0.471, 0.541, '#285572')
      k.box(1.907, 0.328, -2.153, 1.041, 0.066, 0.427, 'stone:#dfded1')
      for (const s of sides) k.box(1.907 + 0.408 * s, 0.165, -2.153, 0.038, 0.331, 0.398, brass)
      planter(k, 0.68, 0, -3.079, 0.173, 1, 1.22)
      k.at(-1.934, 0, -3.363, 0, () => {
        const walnut = '#655448'
        panel(k, 0, 1.001, 0, 1.491, 2.002, walnut)
        for (let i = 0; i < 12; i++) {
          const a = (i * Math.PI) / 12,
            b = a + Math.PI / 12
          k.tri(
            [0, 2, 0],
            [0.746 * Math.cos(a), 2 + 0.706 * Math.sin(a), 0],
            [0.746 * Math.cos(b), 2 + 0.706 * Math.sin(b), 0],
            walnut
          )
        }
        for (const x of [-0.746, 0, 0.746]) k.box(x, 1, 0.114, 0.049, 2, 0.244, trim)
        for (let i = 0; i < 4; i++) {
          const y = 0.557 + i * 0.477
          k.box(0, y, 0.114, 1.54, 0.044, 0.246, trim)
          for (let j = 0; j < 7; j++) {
            const c = [trim, '#cfb68d', '#a68369'][(j + i) % 3],
              h = 0.213 + 0.052 * ((i + j) % 4)
            k.box(-0.598 + (i % 2) * 0.72 + j * 0.073, y + 0.024 + h / 2, 0.153, 0.066, h, 0.157, c)
          }
        }
        k.box(0, 0.257, 0.138, 1.548, 0.517, 0.289, '#323947')
      })
      k.box(-1.91, 0.488, -1.543, 1.856, 0.976, 0.558, 'matte:#a59783')
      k.box(-1.91, 1.003, -1.543, 1.923, 0.054, 0.613, 'stone:#d8cebb')
      planter(k, -2.549, 1.03, -1.562, 0.104, 1)
    })
  )
}

function windowSash(k: Kit, x: number, upper: boolean, hostel: boolean, clear = false) {
  const foot = upper ? (hostel ? 4.033 : 4.075) : hostel ? 0.811 : 0.804
  const w = upper ? 1.016 : 1.099,
    h = upper ? (hostel ? 2.064 : 1.62) : 1.802
  k.box(x, foot - 0.067, 0.041, w + 0.247, 0.128, 0.258, 'stone:#c2b09a')
  for (const s of sides) k.box(x + s * (w / 2 + 0.061), foot + h / 2, 0.011, 0.125, h, 0.053, red)
  k.at(x, foot + h, 0.037, 0, () => soldiers(k, -w / 2 - 0.183, w / 2 + 0.183, 0, red))
  // The thick, white window boxes sit inside the red brick jambs.
  for (const s of sides) {
    panel(k, x + s * (w / 2 - 0.042), foot + h / 2, -0.037, 0.087, h, trim)
    panel(k, x, foot + h / 2 + s * (h / 2 - 0.041), -0.038, w - 0.171, 0.083, trim)
  }
  return opening(
    x,
    foot,
    w,
    h,
    (k, w, h) => {
      sashWindow(k, 0, h / 2, 0.015, w, h, upper ? 3 : 1, trim, clear ? 'plateGlass:#b6c3c3' : undefined)
      if (!upper && !clear) panel(k, 0, h * 0.237, 0.054, w - 0.125, h * 0.407, 'glass:#776f69')
    },
    0.143,
    red
  )
}

function blueDoor(k: Kit, x: number, foot: number, hostel: boolean) {
  const head = hostel ? 3.081 : 2.636,
    w = hostel ? 1.292 : 1.133,
    spring = hostel ? head - w / 2 : 2.193
  if (hostel) {
    const o = hole(x, w, foot, head, 0.232)
    // Radius and rise agree, so the two circular arcs meet smoothly.
    arched(k, o, head - spring, plum, true, red)
    const inner = archLine(o, head - spring, true),
      outer = archLine(o, head - spring, true, 0.217)
    for (let i = 0; i < 12; i++) {
      const v = (p: Vec2[]): [number, number, number] => [p[i][0], p[i][1], 0.019]
      const a = inner[i + 1],
        b = outer[i + 1]
      quad(k, v(inner), [a[0], a[1], 0.019], [b[0], b[1], 0.019], v(outer), i % 3 ? red : 'brick:#e49b72')
    }
  } else {
    k.at(x, head, 0.038, 0, () => soldiers(k, -w / 2 - 0.178, w / 2 + 0.178, 0, red, 0.241))
    // The board sits between the lintels and string course over the
    // two central sashes. The small spotlight is above the lettering.
    const u = x + 3.392
    k.box(u, 3.248, 0.074, 3.249, 0.794, 0.069, '#29272a')
    panel(k, u, 3.248, 0.111, 3.223, 0.779, '#18293b')
    k.sign(u, 3.311, 0.117, 2.013, 0.214, 'CAMBRIDGE', '#18293b', '#e2dac2', 0, {
      border: false,
      tracking: 0.058,
    })
    k.sign(u + 0.216, 3.108, 0.117, 1.397, 0.148, 'DENTAL', '#18293b', '#ddbf8e', 0, {
      border: false,
      tracking: 0.084,
    })
    k.box(u, 3.729, 0.087, 1.903, 0.035, 0.159, iron)
    k.box(u, 3.709, 0.126, 1.868, 0.011, 0.046, 'light:#eadaba')
  }
  for (const s of sides)
    k.box(x + s * (w / 2 + 0.087), (spring + foot) / 2, 0.008, 0.173, spring - foot, 0.064, red)
  return opening(
    x,
    foot,
    w,
    head - foot,
    (k, w, h) => {
      const y = spring - foot
      k.box(0, y / 2, 0.024, w, y, 0.046, blue)
      panel(k, 0, (y + h) / 2, 0.031, w, h - y, 'glass:#484a52')
      k.box(0, y, 0.054, w, 0.089, 0.077, trim)
      for (const s of sides) {
        const u = s * w * 0.213
        if (!hostel) k.box(u, y + (h - y) / 2, 0.064, 0.037, h - y, 0.053, trim)
        k.box(s * (w / 2 - 0.042), y / 2, 0.059, 0.074, y, 0.078, trim)
        for (const [c, size] of [
          [0.227, 0.341],
          [0.714, 0.472],
        ]) {
          k.box(u, c * y, 0.061, w * 0.341, y * size, 0.039, '#183459')
          k.box(u, c * y, 0.083, w * 0.289, y * size - 0.094, 0.035, hostel && c > 0.5 ? 'glass:#535a64' : blue)
        }
      }
      k.box(-0.225, 1.044, 0.104, 0.316, 0.082, 0.069, brass)
      k.ball(0.456, 1.083, 0.13, 0.043, 0.043, 0.049, brass)
    },
    0.251,
    red
  )
}
// The visible route under the building is private at both addresses.
// Leave the original building boundaries and service access rules in
// place. Keep daylight and the real depth of each passage in the view.
function drive(k: Kit, site: Feature, hostel: boolean) {
  const ring = site.points,
    i = ring.length - 2,
    j = hostel ? 2 : 0
  const width = hostel ? 3.154 : 2.82
  const centre = hostel ? 2.013 : 1.793
  const head = hostel ? 3.114 : 3.067
  function cut(a: Vec2, b: Vec2, fromRight: boolean) {
    const w = length(a, b),
      x = (fromRight ? -1 : 1) * (centre - w / 2)
    const [left, right] = sides.map((s) => mix(a, b, 0.5 + (x + (s * width) / 2) / w))
    return {
      left,
      right,
      x,
      width,
      slot: (base: number) => opening(x, base, width, head - base, undefined, 0.032, plum),
    }
  }
  const front = cut(ring[i], ring[i + 1], !hostel)
  const rear = cut(ring[j], ring[j + 1], hostel)
  const floor = [front.left, front.right, rear.left, rear.right]
  if (k.scope !== 'building') pave(k, floor, -0.008, 'setts:#898579')
  deck(k, floor, head, 'matte:#b8b2a5', true)
  const normal: [number, number, number] = [front.right[0] - front.left[0], 0, front.right[1] - front.left[1]]
  for (const [a, b, s] of [
    [front.left, rear.right, 1],
    [front.right, rear.left, -1],
  ] as const) {
    const u = mix(a, b, 0.005),
      v = mix(a, b, 0.995)
    flat(k, [at(u, -0.48), at(v, -0.48), at(v, head), at(u, head)], 'brick:#844f3c', [
      normal[0] * s,
      0,
      normal[2] * s,
    ])
  }
  if (!hostel) {
    const a = front.left,
      b = rear.right,
      [x, z] = mix(a, b, 0.367)
    k.at(x, 0, z, yawOf(a, b), () => {
      sashWindow(k, 0, 1.619, 0.011, 1.45, 1.53, 3, trim)
      k.box(0, 0.799, 0.08, 1.612, 0.109, 0.176, trim)
    })
  }
  return { i, j, front, rear, head }
}

function street(k: Kit, b: Feature, face: Elevation, hostel: boolean) {
  const { w } = face
  apron(k, [-w / 2, w / 2], 1.19)
  const openingAt = (s: number) => s - w / 2
  const doorX = hostel ? w / 2 - 1.147 : openingAt(3.527)
  const step = threshold(k, b, face, doorX) + 0.083
  const cuts = [blueDoor(k, doorX, step, hostel)]
  k.box(doorX, step - 0.065, -0.078, hostel ? 1.306 : 1.142, 0.131, 0.362, 'stone:#bbb3a8')
  const upper = hostel
    ? [0.975, 3.405, 5.899, 8.45, 11.027, 13.581, 16.126]
    : [1.284, 3.527, 5.687, 8.179, 10.793, 13.181, 15.021]
  for (const s of upper) cuts.push(windowSash(k, openingAt(s), true, hostel))
  const lower = hostel ? [5.899, 8.45, 11.027, 13.581] : [1.284, 5.687, 8.179, 10.793]
  for (const s of lower) cuts.push(windowSash(k, openingAt(s), false, hostel, !hostel && s < 7))
  if (!hostel) k.at(doorX, 0, 0, 0, () => reception(k))
  const x = hostel ? w / 2 - 0.408 : openingAt(11.972)
  downpipe(k, x, threshold(k, b, face, x), hostel ? 6.945 : 6.511, iron)
  for (const y of [3.295, 3.546]) k.box(0, y, 0.014, w, 0.103, 0.091, red)
  const y = hostel ? 7.15 : 6.518
  k.box(0, y, 0.052, w, 0.119, 0.222, plum)
  k.box(0, y + 0.199, 0.019, w, 0.271, 0.103, plum)
  k.box(0, y + 0.362, 0.055, w + 0.017, 0.086, 0.224, 'stone:#756c61')
  return cuts
}

// Steep slate facing and flush roof lights above the hostel. The main
// ridge follows the front range. Keep the shorter wing to the court.
function slateEnd(k: Kit, [rear, step, turn, back, left, right]: Vec2[], low: number) {
  const top = 9.038,
    ridge = 9.833
  const end = mix(right, rear, 0.667)
  const l = mix(left, back, 0.106),
    r = mix(right, end, 0.106)
  const a = mix(r, l, 0.046),
    z = mix(end, back, 0.049)
  const b = mix(z, r, 0.117),
    c = mix(back, left, 0.117)
  sheet(k, [at(left, low), at(right, low), at(a, top), at(l, top)], slate)
  sheet(k, [at(right, low), at(end, low), at(b, top), at(a, top)], slate)
  sheet(k, [at(end, low), at(back, low), at(c, top), at(b, top)], slate)
  sheet(k, [at(back, low), at(left, low), at(l, top), at(c, top)], plum)
  hip(k, [l, a, b, c], top, ridge, slate, 0, 0.159, plum)
  hip(k, [turn, end, rear, step], low, 8.359, slate, 0, 0.163, plum)
  const [x, y] = mix(left, right, 0.5)
  k.at(x, 0, y, yawOf(left, right), () => {
    for (const [u, width] of [
      [-4.799, 1.078],
      [-2.631, 0.848],
      [-1.287, 0.859],
      [0.039, 0.966],
      [2.707, 1.496],
    ]) {
      k.box(u, 8.214, -0.432, width, 1.257, 0.113, iron, -0.413)
      k.box(u, 8.234, -0.36, width - 0.128, 1.112, 0.092, 'glass:#979ea3', -0.413)
    }
    stack(k, -7.118, -2.254, 9.168, 11.117, plum, 3)
  })
  const [u, v] = mix(right, end, 0.426)
  k.at(u, 0, v, yawOf(right, end), () => {
    k.box(0, 8.234, -0.408, 1.242, 1.407, 0.153, iron, -0.431)
    k.box(0, 8.259, -0.322, 1.039, 1.218, 0.11, 'glass:#918f82', -0.431)
  })
}

export function courtRange(k: Kit, b: Feature, hostel: boolean) {
  const p = b.points,
    high = hostel ? 7.199 : 6.594
  const { front, rear, head, i, j } = drive(k, b, hostel)
  walls(k, b, high, (face, base, index) => {
    const w = face.w,
      cuts: Opening[] = []
    if (index === i) {
      cuts.push(...street(k, b, face, hostel), front.slot(base))
      k.box(front.x, head + 0.086, 0.021, hostel ? 3.292 : 3.006, 0.171, 0.169, 'matte:#e1d9ce')
    } else if (index === j || (index === j + 1 && !hostel) || (hostel && index === 0)) {
      if (index === j) cuts.push(rear.slot(base))
      const count = Math.round(w / 2.505)
      for (let n = 0; n < count; n++) {
        const u = w * ((n + 0.5) / count - 0.5)
        cuts.push(sash(k, u, 4.017, 1.093, 1.536, false, 2))
        if (index !== j || Math.abs(u - rear.x) > rear.width / 2 + 0.639)
          cuts.push(sash(k, u, 0.919, 1.093, 1.536))
      }
    }
    // The plain return at No.51 is yellow stock with a thin strip
    // of red brick turning the corner. N Chadwick, April 2016.
    const end = hostel && index === p.length - 1
    if (end) k.box(0.092 - w / 2, (base + high) / 2, 0.003, 0.189, high - base, 0.024, red)
    pierced(k, [-w / 2, w / 2], [base, high], end ? 'mixedStock:#e9d5ae:#aa8e73:0.77' : plum, cuts)
  })
  if (hostel) slateEnd(k, p, high)
  else {
    hip(k, [p[3], p[4], p[0], p[2]], high, 8.204, slate, 0, 0, plum)
    deck(k, p, high - 0.012, slate)
    const [x, z] = mix(p[3], p[4], 0.68)
    k.at(x, 0, z, yawOf(p[3], p[4]), () => stack(k, 0, -3.767, 7.737, 9.411, plum, 2))
  }
}
