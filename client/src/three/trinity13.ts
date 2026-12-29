import { opening, panel, sheet, stroke, type Opening } from './blocks/botolphMasonry'
import { foldedPane } from './blocks/collegeGlazing'
import type { Kit } from './kit'
import { head, sash, wall } from './regional/trumpingtonRowParts'

// 13 Trinity Street, looking from the west. The wub, 7 September 2013.
// The shop below and the Green Street return belong to blocks/w1288648583.
const brick = 'mixedStock:#f7b6a1:#a9907f:0.58'
const face = 0.139
const iron = 'enamel:#211e22'
const white = '#f3efe9'

// The first-floor heads are a brighter, tightly gauged red. The fine
// joints fan outwards, while the bond beside the head stays horizontal.
function rubbedHead(k: Kit, o: Opening, row: number) {
  const h = [0.314, 0.243, 0.222][row]
  const spread = 0.52 * h
  const tint = ['#bc6649', '#864f3e', '#774435'][row]
  const joint = ['#904b37', '#b58671', '#b59a84'][row]
  head(k, o, h, tint, { splay: spread })
  const n = Math.round(o.w / 0.067)
  for (let i = 0; i <= n; i++) {
    const u = i / n - 0.5
    stroke(k, o.x + u * o.w, o.head, o.x + u * (o.w + 2 * spread), o.head + h, 0.016, 0.008, joint)
  }
  k.box(o.x, o.head - 0.016, -0.026, o.w, 0.032, 0.066, '#503935')
}

// The projecting guards have pointed loops between the tall uprights.
// Keep the bars fine at zoom. Only rails and posts need full sections.
function guard(k: Kit, { x, w, sill }: Opening) {
  const width = w + 0.247
  const y = sill + 0.009
  const out = 0.298
  const height = 0.908
  const n = 9
  const step = width / n
  // The pale two-piece sill carries one guard, with a dark narrow edge.
  const half = (w + 0.119) / 2
  for (const side of [-1, 1])
    k.box(x + (side * (half + 0.009)) / 2, sill - 0.057, 0.067, half, 0.114, 0.388, 'honedStone:#ded8cf')
  k.box(x, y - 0.013, out, width + 0.024, 0.052, 0.074, iron)
  for (const h of [0.141, 0.76, 0.815, height]) k.box(x, y + h, out, width + 0.019, 0.018, 0.025, iron)
  for (const side of [-1, 1]) {
    const u = x + (side * width) / 2
    k.box(u, y - 0.013, out / 2, 0.023, 0.042, out, iron)
    for (const z of [0.017, out / 2, out]) k.box(u, y + height / 2, z, 0.022, height, 0.022, iron)
    for (const h of [0.141, 0.76, height]) k.box(u, y + h, out / 2, 0.021, 0.017, out, iron)
  }
  for (let i = 0; i < n; i++) {
    const a = x - width / 2 + i * step
    const mid = a + step / 2
    if (i) panel(k, a, y + 0.402, out, 0.016, 0.804, iron)
    for (const side of [-1, 1]) {
      const u = mid + side * (step / 2 - 0.006)
      const bend = mid + side * 0.056
      stroke(k, u, y + 0.554, bend, y + 0.665, out, 0.014, iron)
      stroke(k, bend, y + 0.665, mid, y + 0.743, out, 0.014, iron)
    }
    const v = i % 2 ? y + 0.861 : y + 0.075
    const dy = i % 2 ? 0.046 : 0.065
    for (const s of [-1, 1]) {
      stroke(k, mid, v - dy, mid + s * 0.035, v, out, 0.012, iron)
      stroke(k, mid + s * 0.035, v, mid, v + dy, out, 0.012, iron)
    }
  }
}

const sky = [
  ['#95a9c4', '#b7b3ac', '#b6c1c4', '#838889'],
  ['#879bb2', '#8e9bac', '#8793a9', '#5e6e85'],
  ['#7894b4', '#6f88a2', '#7188ab', '#677e99'],
]

function windowBay(k: Kit, o: Opening, row: number, bay: number) {
  const { x, w, head: lintel, sill, depth } = o
  const attic = row === 2
  const h = lintel - sill
  const back = -depth
  const low = ['#353533', '#433c37', '#373535', '#242327'][bay]
  sash(k, o, {
    glass: sky[row][bay],
    lowerGlass: row ? ['#667999', '#596a82', '#53657e', '#414f6c'][bay] : low,
    frame: white,
    up: attic ? 1 : 2,
    sill: row ? 'honedStone:#ded8cf' : '',
  })
  // Three short rows in the attic, four in the tall lights below.
  if (attic) panel(k, x, sill + h * 0.26, back + 0.036, w - 0.127, 0.024, white)
  // The half-drawn pale curtains in the middle tier are behind the bars.
  if (row === 1 || (!row && bay === 0)) {
    const span = row ? [0.41, 0.115, 0.62, 0.073][bay] : 0.132
    foldedPane(k, x - w / 2 + 0.067, sill + h * 0.274, back + 0.017, span, h * 0.465, 'matte:#e8e2d8')
  }
  panel(k, x, sill + h / 2, back + 0.03, w - 0.125, h - 0.139, 'plateGlass:#9aabbb')
  for (const s of [-1, 1])
    k.box(x + s * (w / 2 - 0.081), sill + h / 2, back + 0.061, 0.025, h - 0.108, 0.049, '#e0ddd9')
  rubbedHead(k, o, row)
  if (row) {
    k.box(x, sill - 0.016, 0.071, w + 0.179, 0.034, 0.109, white)
    k.box(x, sill - 0.108, 0.043, w + 0.107, 0.033, 0.111, '#86695b')
  } else guard(k, o)
}

function parapet(k: Kit, w: number, top: number) {
  // A small stepped brick string separates the parapet from the upper
  // sashes. Leave the surveyed roof, including the adjoining gable, alone.
  const x = w / 2
  const y = top - 0.762
  k.box(x, y - 0.042, 0.013, w, 0.065, 0.065, '#754839')
  k.box(x, y + 0.018, 0.036, w, 0.067, 0.109, 'stock:#d59d86')
  k.box(x, y + 0.078, 0.053, w, 0.06, 0.127, '#a86247')
  k.box(x, y + 0.121, 0.052, w, 0.027, 0.146, '#c6906d')
  panel(k, x, y + 0.417, 0, w, 0.614, 'mixedStock:#f7ae94:#b08775:0.49', 0.82, 1)
  k.box(x, top - 0.043, -0.042, w, 0.068, 0.194, '#ae7b62')
  k.box(x, top - 0.008, -0.044, w, 0.026, 0.224, 'metal:#8b8179')
}

export function trinity13(k: Kit, w: number, top: number) {
  // Rectifying the oblique photograph against the two jambs and parapet
  // places the first guard south of the Space NK bracket at station 0.753.
  const axes = [0.198, 0.409, 0.621, 0.828]
  const rows = [
    [4.384, 6.42, 1.153],
    [7.543, 9.139, 1.137],
    [10.163, 11.584, 1.128],
  ].map(([sill, lintel, width]) => axes.map((t) => opening(t * w, width, sill, lintel, 0.114)))
  k.at(0, 0, face, 0, () => {
    wall(k, [0, w], [4.011, top - 0.756], brick, rows.flat(), '#835341')
    for (const [row, bays] of rows.entries()) for (const [bay, o] of bays.entries()) windowBay(k, o, row, bay)
    parapet(k, w, top)
    // Close both reveals back to the measured edge. Green Street already
    // has its own corner drain, street plate and side sashes.
    for (const [x, a, b] of [
      [0, -face, 0],
      [w, 0, -face],
    ])
      sheet(k, [x, 4.001, a], [x, 4.001, b], [x, top, b], [x, top, a], brick)
  })
  // Lead flashing meets the existing shop cornice without a second plinth.
  k.box(w / 2, 4.047, 0.369, w, 0.027, 0.496, 'metal:#817974')
}
