import type { Kit } from './kit'
import { masonry, opening, panel, sheet, stroke, type Opening, type Point } from './blocks/botolphMasonry'
import { roofBand } from './blocks/botolphBrickwork'
import { sashWindow } from './blocks/sashWindow'
import { paradeBalcony } from './ParadeShops'
import { ellipse } from './regional/millPanels'

// Nos. 4–5 King's Parade. Whn64, 30 September 2023 and The wub,
// 14 March 2024. The pale attic and the darker courses below it turn
// the corner together. No. 6's two dormers start beyond the hopper.
const dark = 'mixedStock:#c2bdb8:#cbbb9e:0.93',
  buff = 'mixedStock:#fff6df:#e0ceb1:0.88',
  paint = '#fffaf1',
  iron = 'enamel:#161719',
  lead = 'metal:#70737b',
  face = 0.149,
  cornice = 10.46,
  top = 12.5

// Splayed, gauged heads. Some of the lower headers are almost black.
// The weathering stops at the white soffit and the projecting sill.
function headBricks(k: Kit, o: Opening, bay: number) {
  const attic = o.sill > 10
  const tint = attic
    ? ['#ddc6a5', '#cbaf91', '#b6a18c', '#d9c3a8', '#cbb08a']
    : ['#c3a97d', '#a48963', '#bfa984', '#a48a68', '#8e7b60']
  const n = 17
  const at = (i: number, t: number): Point => [
    o.x + ((2 * i) / n - 1) * (o.w / 2 + 0.207 * t),
    o.head + 0.298 * t,
    0.008,
  ]
  for (let i = 0; i < n; i++) {
    const a = at(i, 0),
      d = at(i, 1)
    // A short closer alternates between the top and bottom of the fan.
    const joint = (i + bay) % 2 ? 0.29 : 0.71
    const seed = i * 7 + bay * 3 + Math.floor(o.head * 2) + Math.floor(i / 4)
    const lower = !attic && seed % 11 === 0 ? '#635342' : tint[seed % tint.length]
    sheet(k, a, at(i + 1, 0), at(i + 1, joint), at(i, joint), lower, 1, 0.83)
    sheet(k, at(i, joint), at(i + 1, joint), at(i + 1, 1), d, tint[(seed + 3) % tint.length], 0.92, 0.73)
    if (i) stroke(k, a[0], a[1], d[0], d[1], 0.013, 0.009, '#93816a')
  }
}

// Patches of pale pointing between the two southern sills and the
// heads below. Pick out short runs of the stock's 26 beds per 2 m.
function paleJoints(k: Kit, x: number, bay: number) {
  const courses = bay === 2 ? [7, 5, 7, 6, 4, 6, 3, 5, 3, 4] : [4, 4, 2, 5, 3, 2, 0, 2, 1, 3]
  courses.forEach((length, i) => {
    if (!length) return
    const level = (86 + i) / 13
    const u = Math.round(x * 6) + (i % 3) - 1 - Math.floor(length / 2)
    const colour = (i + bay) % 3 ? '#e1d6be' : '#d1caba'
    panel(k, (u + length / 2) / 6, level, 0.006, length / 6, 0.015, colour)
    // Whole pairs shift half a bay on alternate courses.
    const joint = u + 1 + (Math.abs(u + i) % 2)
    if (length > 2) panel(k, joint / 6, level + 0.039, 0.007, 0.014, 0.075, colour)
  })
}

// The short attic lights have three rows, with the meeting rail at
// the upper third. The two floors below have four rows each.
function light(k: Kit, o: Opening, bay: number) {
  const { x, w, sill, head, depth } = o
  const y = (sill + head) / 2,
    h = head - sill
  headBricks(k, o, bay)
  if (sill < 5) {
    sashWindow(k, x, y, -depth, w, h, 3, paint)
    // Narrow, gathered curtains show at the left of the taller lights.
    const draw = [0.124, 0.075, 0.179, 0.216][bay]
    for (const s of [-1, 1]) {
      const z = -depth + (s < 0 ? 0.022 : 0.044)
      const u = x - w / 2 + 0.053 + draw / 2
      const v = y + s * (h / 4 - 0.012)
      panel(k, u, v, z, draw, h / 2 - 0.077, '#c7bda9', 0.84, 0.48)
      panel(k, u + draw * 0.2, v, z + 0.003, draw * 0.21, h / 2 - 0.077, '#e6dcc5', 0.85, 0.58)
    }
    k.box(x, sill - 0.035, -0.012, w + 0.12, 0.067, 0.248, '#bbb9ae')
    k.box(x, sill - 0.06, 0.111, w + 0.13, 0.026, 0.035, lead)
    return
  }
  const attic = sill > 10
  if (!attic && bay >= 2) paleJoints(k, x, bay)
  const rows = attic ? 3 : 4
  const inner = w - 0.123,
    clear = h - 0.124,
    z = -depth
  // Put the blinds behind a single shared display pane. This keeps the
  // vertical slats legible without adding a sky reflection to each slat.
  panel(k, x, y, z, w, h, attic ? '#283141' : '#202630', 0.68, 1.26)
  const count = attic ? 0 : [2, 8, 4, 12][bay]
  const step = inner / 12
  for (let i = 0; i < count; i++) {
    const u = x - inner / 2 + step * (i + 0.5)
    const span = step * (bay === 3 ? 0.73 : 0.56)
    const edge = (s: number, level: number): Point => [u + (s * span) / 2, level, z + 0.013 + s * 0.009]
    const colour = bay === 3 ? '#c4cfd4' : '#c5b79f'
    sheet(k, edge(-1, sill), edge(1, sill), edge(1, head), edge(-1, head), colour, 0.91, 0.52)
  }
  if (attic) {
    const drop = [0.284, 0.175, 0.135, 0.258][bay]
    panel(k, x, head - drop / 2, z + 0.012, inner, drop, '#989da1', 0.86, 0.42)
  }
  panel(k, x, y, z + 0.03, inner + 0.006, clear + 0.006, 'plateGlass:#70879d')
  for (const s of [-1, 1]) {
    k.box(x + (s * (w - 0.063)) / 2, y, z + 0.042, 0.063, h, 0.087, paint)
    panel(k, x, y + (s * (h - 0.063)) / 2, z + 0.068, inner, 0.063, paint)
    panel(k, x + (s * inner) / 6, y, z + 0.044, 0.028, clear, paint)
  }
  for (let row = 1; row < rows; row++) {
    const v = y + (row / rows - 0.5) * clear
    if (row === 2) k.box(x, v, z + 0.063, inner, 0.061, 0.052, paint)
    else panel(k, x, v, z + 0.05, inner, 0.027, paint)
  }
  k.box(x, sill - 0.044, 0.04 - depth / 2, w + 0.15, 0.09, 0.213 + depth, '#ede7d9')
}

function rainwater(k: Kit, x: number, side: number) {
  // Square iron pipe. The broad collar clamps reach the wall behind it.
  const z = 0.238
  k.box(x, 7.645, z, 0.129, 7.47, 0.13, iron)
  panel(k, x - 0.061, 7.645, z + 0.068, 0.011, 7.47, '#434043')
  for (const y of [4.39, 6.08, 7.864, 9.62, 11.265]) {
    k.box(x, y, z, 0.264, 0.121, 0.192, iron)
    k.box(x, y + 0.049, z, 0.183, 0.038, 0.212, iron)
    for (const s of [-1, 1]) k.box(x + s * 0.105, y, z + 0.101, 0.031, 0.031, 0.02, lead)
  }
  // A flared hopper just under the coping, with an embossed panel and lip.
  k.box(x, 11.437, z, 0.166, 0.139, 0.177, iron)
  k.box(x, 11.538, z, 0.239, 0.079, 0.219, iron)
  k.box(x, 11.657, z, 0.341, 0.163, 0.297, iron)
  k.box(x, 11.754, z, 0.416, 0.053, 0.347, iron)
  k.box(x, 11.664, z + 0.15, 0.091, 0.09, 0.019, 'metal:#424039', 0, 0, Math.PI / 4)
  k.rod(x, 3.93, z, x + side * 0.274, 3.761, z, 0.053, iron, 8)
  k.box(x + side * 0.273, 3.722, z, 0.125, 0.142, 0.132, iron)
}

// The camera looks steeply up at the parapet. Both views show the two
// corbelled courses and pale front pots clear of the coping at the bend.
function chimney(k: Kit, x: number) {
  const z = -0.634
  k.box(x, 13.084, z, 0.931, 1.423, 0.886, dark)
  k.box(x, 13.737, z, 0.986, 0.079, 0.937, buff)
  k.box(x, 13.84, z, 1.06, 0.133, 0.998, dark)
  k.box(x, 13.934, z, 1.087, 0.058, 1.018, '#9d8a70')
  for (const [dx, dz, h, colour] of [
    [-0.233, 0.231, 0.593, '#b8a480'],
    [0.226, 0.231, 0.553, '#ac9d81'],
    [-0.235, -0.214, 0.424, '#a49275'],
    [0.234, -0.214, 0.572, '#c88556'],
  ] as const) {
    k.cyl(x + dx, 13.956 + h / 2, z + dz, 0.169, 0.169 * 0.78, h, colour, 8, Math.PI)
    k.cyl(x + dx, 13.931 + h, z + dz, 0.158, 0.158, 0.061, colour, 8)
    k.cyl(x + dx, 13.965 + h, z + dz, 0.129, 0.129, 0.014, '#37332c', 8)
  }
}

function parapet(k: Kit, mid: number, w: number, north: boolean) {
  // The fine gold line below the attic is separate from the deep,
  // shadowed string and lead flashing that run under its sills.
  k.box(mid, 10.044, 0.164, w + 0.058, 0.062, 0.089, 'honedStone:#ecd09f')
  k.box(mid, 10.27, 0.172, w + 0.078, 0.113, 0.124, '#42372e')
  k.box(mid, 10.389, 0.213, w + 0.086, 0.128, 0.196, 'honedStone:#e3c89f')
  k.box(mid, 10.472, 0.214, w + 0.093, 0.047, 0.228, iron)
  k.box(mid, 10.511, 0.193, w + 0.086, 0.032, 0.197, lead)
  k.box(mid, 12.387, 0.119, w + 0.08, 0.102, 0.228, '#4c4337')
  // The sunny and overcast views both show a few pale replacement slabs.
  const breaks = north ? [0, 1] : [0, 0.347, 0.466, 0.59, 0.712, 0.815, 1]
  for (let i = 1; i < breaks.length; i++) {
    const a = breaks[i - 1],
      b = breaks[i]
    const pale = i === 2 || i === 4 || i === 5
    k.box(
      mid + ((a + b) / 2 - 0.5) * (w + 0.092),
      12.478,
      0.115,
      (b - a) * (w + 0.092),
      0.088,
      0.301,
      pale ? 'honedStone:#d4b38f' : 'honedStone:#8f7964'
    )
  }
}

function kettleBracket(k: Kit, x: number) {
  // A kettle silhouette hangs broadside to the street, below a curled brace.
  const copper = 'metal:#be7546'
  k.at(x, 4.794, face, -Math.PI / 2, () => {
    k.box(0.017, 0.065, 0, 0.042, 1.317, 0.053, iron)
    k.box(0.485, 0, 0, 0.964, 0.033, 0.036, iron)
    k.rod(0.01, -0.517, 0, 0.875, 0, 0, 0.015, iron)
    k.rod(0.021, 0.147, 0, 0.612, 0.714, 0, 0.016, iron)
    const arc = (u: number, v: number, r: number, start: number, span: number, colour: string) => {
      const a = (i: number) => start + (span * i) / 14
      for (let i = 0; i < 14; i++)
        stroke(
          k,
          u + r * Math.cos(a(i)),
          v + r * Math.sin(a(i)),
          u + r * Math.cos(a(i + 1)),
          v + r * Math.sin(a(i + 1)),
          0,
          0.029,
          colour
        )
    }
    arc(0.757, 0.566, 0.207, 2.37, -4.818, iron)
    arc(0.643, -0.353, 0.159, 0, Math.PI, copper)
    k.box(0.636, -0.104, 0, 0.021, 0.206, 0.022, iron)
    ellipse(k, 0.643, -0.451, 0, 0.183, 0.171, copper, 15)
    stroke(k, 0.762, -0.454, 0.887, -0.325, 0.006, 0.061, copper)
    k.box(0.643, -0.291, 0, 0.204, 0.022, 0.058, copper)
    k.box(0.643, -0.609, 0, 0.259, 0.034, 0.046, copper)
  })
}

export function paradeRange(k: Kit, w: number, no: 4 | 5, lift = 0) {
  const north = no === 5
  const base = (north ? 3.552 : 3.621) - lift
  k.at(0, lift, 0, 0, () => {
    // Include the short return at the bend in the same coursing.
    k.at(w / 2, 0, face, 0, () => {
      const lower: Opening[] = [],
        attic: Opening[] = []
      for (const bay of north ? [0] : [1, 2, 3]) {
        const x = w * ([0.535, 0.148, 0.414, 0.749][bay] - 0.5)
        const span = [1.257, 1.155, 1.18, 1.267][bay]
        lower.push(opening(x, span, 3.884, 6.239, 0.121), opening(x, span, 7.447, 9.045, 0.122))
        attic.push(opening(x, span - 0.048, 10.551, 11.689, 0.113))
      }
      masonry(k, w, base, cornice, dark, lower, '#e6ded2')
      masonry(k, w, cornice, top, buff, attic, '#e4ddda')
      lower.forEach((o, i) => light(k, o, north ? 0 : 1 + Math.floor(i / 2)))
      attic.forEach((o, i) => light(k, o, north ? 0 : i + 1))
    })
    // Mitre the visually exposed gap where the two offset faces meet.
    if (!north) {
      for (const [lo, hi, colour] of [
        [base, cornice, dark],
        [cornice, top, buff],
      ] as const)
        sheet(k, [-0.052, lo, 0.14], [0, lo, face], [0, hi, face], [-0.052, hi, 0.14], colour)
    }
    const mid = w / 2 + (north ? 0.029 : -0.029)
    parapet(k, mid, w, north)
    rainwater(k, north ? 0.319 : w - 0.442, north ? -1 : 1)
    if (north) {
      // Close only the narrow attic behind No. 5, above the lower
      // shared shell. The surveyed roof and No. 6's dormers remain.
      const foot = 10.393 - lift
      roofBand(k, [0, w, top - 0.039, face], [0, w, foot, -2.052], 'slate:#b9c2d1', foot, buff)
      const x = 0.535 * w
      paradeBalcony(k, x, 3.838, 1.613, 0.858)
      for (let i = -2; i <= 2; i++) {
        const u = x + i * 0.269
        for (const s of [-1, 1]) {
          stroke(k, u, 3.899, u + s * 0.134, 4.219, 0.465, 0.016, iron)
          stroke(k, u, 4.551, u + s * 0.134, 4.219, 0.465, 0.016, iron)
        }
      }
    } else {
      kettleBracket(k, 0.583 * w)
      chimney(k, 0.105 * w)
    }
  })
}
