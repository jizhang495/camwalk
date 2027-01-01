import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { masonry } from './ansteyOutbuildings'
import { pitched, sheet, type P3 } from './placeParts'
import type { Range } from './places/plans/ansteyFarm'
import { bay, lean, lobby, range, rear, stair, stores, tavern, wing } from './places/plans/soleDuck'

// The former Coach & Horses. The timber-framed range stands behind the
// brick and slate wing. Their sills, floors and cornices are independent.
// https://trumpingtonlocalhistorygroup.org/subjects/subjects_pubs_coachhorses/
export const wall = 'render:#e5e2d9'
export const tiles = 'agedClay:#623f2c'
const stock = 'paintedStock:#e6e5df',
  grey = 'paintedStock:#515b5b'
const slates = 'slate:#666861',
  brick = 'brick:#8d5942:#8b7864:0.68'
const iron = 'metal:#25272a',
  dark = 'enamel:#212225',
  joinery = 'enamel:#f0eee6'
const glass = 'glass:#576064',
  clear = 'plateGlass:#a5b0ac'
const quarter = Math.PI / 2

// The two sets of wall letters have opposite finishes. A narrow light
// sits above the north name and below the one on the roughcast.
function letters(k: Kit, north: boolean) {
  const colour = north ? '#efe8d8' : '#25252b'
  const w = north ? 3.591 : 2.331
  const line = { font: 'Georgia,serif', weight: 400, height: 0.98, border: false, raised: true }
  k.sign(0, 0, 0.037, w, w * 0.222, 'sole & duck', 'transparent', colour, 0, line)
  k.sign(0, -w * 0.199, 0.037, w, w * 0.106, 'THE COACH & HORSES', 'transparent', colour, 0, {
    ...line,
    weight: 600,
  })
  const y = north ? 0.633 : -0.898,
    a = north ? 2.039 : 0.889
  for (const s of [-1, 1]) k.box(s * a * 0.85, y, 0.12, 0.038, 0.034, 0.215, iron)
  k.rod(-a, y, 0.225, a, y, 0.225, 0.023, iron, 6)
}

// The same hanging boards appear in both October 2021 approaches.
export function nameBoard(k: Kit) {
  const w = 0.937,
    h = 1.114
  k.box(0, 0, 0, w, h, 0.046, 'enamel:#e0dabf')
  for (const s of [-1, 1]) {
    k.box(s * (w / 2 + 0.041), 0, 0, 0.034, h + 0.16, 0.051, iron)
    k.box(0, s * (h / 2 + 0.07), 0, w + 0.116, 0.035, 0.051, iron)
    k.at(0, 0, 0, s > 0 ? 0 : Math.PI, () => {
      const line = { font: 'Georgia,serif', weight: 400, height: 0.94, border: false }
      k.sign(-0.095, 0.178, 0.027, 0.681, 0.238, 'sole &', 'transparent', '#344840', 0, line)
      k.sign(0.083, 0.007, 0.027, 0.681, 0.238, 'duck', 'transparent', '#344840', 0, line)
      k.sign(0, -0.302, 0.027, 0.81, 0.108, 'DINE · DRINK', 'transparent', '#354038', 0, line)
    })
    k.rod(s * 0.426, 0.636, 0, 0, 0.832, 0, 0.012, iron, 6)
  }
  k.cyl(0, 0.788, 0.097, 0.039, 0.136, 0.132, iron, 8)
  k.cyl(0, 0.721, 0.097, 0.105, 0.105, 0.012, 'light:#fedca2', 8)
}

// The side room and the street dining room are seen through actual
// openings. Only the glazing, tables and finishes are open to view.
function table(k: Kit, x: number, y: number, z: number, colour: string, other: string, flowers: boolean) {
  k.at(x, y, z, 0, () => {
    k.box(0, 0.746, 0, 0.917, 0.061, 0.783, 'weatheredOak:#c49a69')
    k.box(0, 0.357, 0, 0.109, 0.716, 0.113, iron)
    for (const s of [-1, 1]) {
      const u = 0.607 * s,
        seat = s < 0 ? colour : other
      k.box(u, 0.444, 0, 0.423, 0.108, 0.487, seat)
      k.box(u + s * 0.182, 0.67, 0, 0.097, 0.593, 0.478, seat, 0, 0, -s * 0.111)
      for (const v of [-0.157, 0.157]) k.box(u, 0.198, v, 0.263, 0.403, 0.035, '#473a32')
      const a = u * 0.531 - 0.11,
        b = a + 0.22
      sheet(
        k,
        [
          [a, 0.781, 0.095],
          [b, 0.781, 0.095],
          [b, 0.781, -0.095],
          [a, 0.781, -0.095],
        ],
        '#e9e4da'
      )
    }
    if (!flowers) return
    k.cyl(0, 0.883, 0, 0.052, 0.09, 0.221, '#dcd3b8', 8)
    for (const i of [-1, 0, 1]) {
      const t = i * 0.126,
        h = 1.277 + 0.054 * Math.sin(2 * i + 1)
      // The flowers sit well behind the glass. Cross the small sprays
      // so they also read from the side window.
      k.at(0, 0, 0, 0.494 * i, () => {
        sheet(
          k,
          [
            [-0.007, 0.962, 0],
            [0.007, 0.962, 0],
            [t + 0.007, h, 0],
            [t - 0.007, h, 0],
          ],
          '#7a7e48'
        )
        for (const yaw of [0, quarter])
          k.at(t, h, 0, yaw, () => {
            const petals = i ? '#baa071' : '#ddc4bd'
            k.tri([0, -0.078, 0], [0.067, 0.037, 0], [-0.067, 0.044, 0], petals)
            k.tri([0, 0.08, 0], [-0.066, -0.023, 0], [0.059, -0.039, 0], petals)
          })
      })
    }
  })
}

function lounge(k: Kit) {
  const paint = '#435055',
    rail = 'enamel:#39464b'
  const base = 0.162,
    w = 11.61,
    h = 2.113,
    back = -1.168
  k.box(4.406, base - 0.037, 0.612, w, 0.071, 3.567, 'weatheredOak:#957960')
  k.box(4.406, h, 0.612, w, 0.07, 3.567, '#dcd8ca')
  k.box(4.406, 1.11, back, w, 2, 0.105, paint)
  for (let x = -1.24; x < 10.08; x += 0.639) panel(k, x, 1.122, back + 0.073, 0.051, 1.911, rail)
  for (const y of [0.414, 0.948, 1.482, 1.992]) panel(k, 4.406, y, back + 0.075, w, 0.052, rail)
  for (const x of [2.069, 7.157]) {
    k.box(x, 1.102, 0.213, 0.196, 1.973, 2.714, paint)
    k.box(x, h - 0.089, 0.481, 0.259, 0.142, 3.201, rail)
  }
  for (const x of [0, 4.468, 9.081]) {
    table(k, x, base, 1.632, '#79716a', '#615e5c', true)
    k.box(x, h - 0.064, 0.274, 2.042, 0.071, 0.068, iron)
    for (const s of [-1, 1]) k.box(x + s * 0.618, h - 0.154, 0.274, 0.121, 0.118, 0.123, 'light:#ebcc91')
  }
}

function georgianRoom(k: Kit) {
  const paint = '#293d40'
  const [l, r, b, f] = wing
  const floor = 0.304
  masonry(k, [l + 0.142, r - 0.131, b + 0.112, f - 0.119], floor, 'weatheredOak:#94795b', 0.256)
  k.box((l + r) / 2, 1.736, b + 0.149, r - l - 0.22, 2.938, 0.034, paint)
  k.box(l + 0.154, 1.736, (b + f) / 2, 0.047, 2.931, f - b - 0.151, paint)
  for (let j = 0; j < 3; j++) {
    const x = 13.911 + j * 0.763
    panel(k, x, 2.109, b + 0.229, 0.494, 0.655, '#73533c')
    panel(k, x, 2.109, b + 0.232, 0.388, 0.543, '#a89d89')
  }
  for (const s of [-1, 1])
    for (let i = 0; i < 3; i++) {
      k.box(
        14.776 + s * (0.942 + i * 0.093),
        1.714,
        f - 0.276 + 0.071 * (i % 2),
        0.141,
        2.624,
        0.139,
        '#403f45'
      )
      k.box(r - 0.261 + 0.071 * (i % 2), 1.714, 4.783 + s * (0.847 + i * 0.099), 0.136, 2.624, 0.147, '#403f45')
    }
  const gold = '#b4843a',
    blue = '#245777'
  table(k, 14.792, floor, 6.366, blue, gold, true)
  table(k, 16.616, floor, 4.689, gold, blue, false)
  table(k, 13.594, floor, 3.787, gold, blue, false)
}

// Three lights in each opening. The council appraisal shows the small
// panes tilted out at their lower edges, with flowers behind the glass.
const lights = [
  [-0.01, 1.634],
  [4.486, 1.542],
  [9.053, 1.386],
]
function casement(k: Kit, x: number, base: number, w: number, upper: boolean) {
  const h = upper ? 1.436 : 1.349,
    mid = base + h / 2,
    top = base + h
  const split = top - (upper ? 0.437 : 0.386),
    z = upper ? 0.045 : -0.064
  for (const s of [-1, 1]) k.box(x + s * (w / 2 + 0.034), mid, z, 0.093, h + 0.163, 0.134, dark)
  for (const y of [base - 0.046, top + 0.037]) k.box(x, y, z, w + 0.15, 0.089, 0.155, dark)
  for (let i = 0; i <= 3; i++) k.box(x + (i / 3 - 0.5) * (w - 0.053), mid, z + 0.025, 0.064, h, 0.077, joinery)
  for (const y of [base + 0.027, split, top - 0.024]) k.box(x, y, z + 0.028, w, 0.061, 0.085, joinery)
  if (upper) {
    panel(k, x, mid, z - 0.018, w, h, glass)
    return
  }
  panel(k, x, (base + split) / 2, z - 0.021, w, split - base, clear)
  k.box(x, top + 0.092, 0.026, w + 0.278, 0.075, 0.274, iron)
  for (let i = -1; i <= 1; i++) {
    const u = x + (i * (w - 0.053)) / 3
    k.box(u, (top + split) / 2, z + 0.066, w / 3 - 0.065, top - split - 0.029, 0.018, glass, -0.233)
    k.box(u, split + 0.032, z + 0.113, w / 3 - 0.056, 0.047, 0.036, joinery)
  }
}

function door(k: Kit, x: number, wide: number, glazed: boolean) {
  const leaf = wide - 0.181
  k.box(x, 1.154, 0.022, leaf, 2.002, 0.076, dark)
  for (const s of [-1, 1]) {
    k.box(x + s * (wide / 2 - 0.046), 1.128, 0.079, 0.098, 2.113, 0.182, iron)
    for (const h of [0.553, 1.145, 1.763]) {
      const clear = glazed && h > 1.5
      panel(
        k,
        x + s * leaf * 0.224,
        h,
        0.067,
        leaf * 0.374,
        h > 1.5 ? 0.431 : 0.468,
        clear ? 'glass:#626b69' : '#15171b'
      )
      panel(k, x + s * leaf * 0.224, h - 0.226, 0.071, leaf * 0.386, 0.018, '#3b3934')
    }
    const u = x + s * (wide / 2 + 0.098)
    k.box(u, 2.072, 0.165, 0.053, 0.157, 0.327, iron)
    k.cyl(u, 1.966, 0.277, 0.078, 0.059, 0.223, 'light:#e2b77a', 5)
    k.cyl(u, 2.107, 0.277, 0.031, 0.132, 0.097, iron, 5)
    k.box(u, 1.835, 0.277, 0.117, 0.061, 0.111, iron)
  }
  k.box(x, 2.217, 0.129, wide + 0.22, 0.087, 0.328, dark)
  k.box(x + leaf * 0.303, 1.09, 0.096, 0.076, 0.032, 0.053, 'metal:#c0a361')
}

function street(k: Kit) {
  const [l, r, b, f] = tavern
  // The deep brick sill stops inside the front wall. Both doors have
  // solid backs, while the casements look into the dining room.
  masonry(k, tavern, 0.119, dark)
  const apron: Range = [-1.378, 10.178, f - 0.211, f]
  masonry(k, apron, 0.315, dark, 0.119)
  masonry(k, apron, 0.512, stock, 0.315)
  masonry(k, tavern, 2.312, stock, 1.861)
  masonry(k, [l, r, b, -1.224], 1.861, wall, 0.119)
  masonry(k, [l, -1.378, -1.224, f], 1.861, wall, 0.119)
  masonry(k, [10.178, r, -1.224, f], 1.861, stock, 0.119)
  panel(k, (l - 1.378) / 2, 0.217, f + 0.009, -1.378 - l, 0.196, dark)
  panel(k, (r + 10.178) / 2, 0.217, f + 0.009, r - 10.178, 0.196, dark)
  let prev = -1.378
  for (const [u, w] of lights) {
    masonry(k, [prev, u - w / 2, f - 0.211, f], 1.861, stock, 0.512)
    prev = u + w / 2
  }
  masonry(k, [prev, 10.178, f - 0.211, f], 1.861, stock, 0.512)
  masonry(k, tavern, 4.88, wall, 2.312)
  lounge(k)
  k.at(0, 0, f, 0, () => {
    k.box(4.321, 2.344, 0.049, 13.033, 0.182, 0.147, dark)
    for (const [u, w] of lights) {
      casement(k, u, 0.512, w, false)
      const width = w + 0.316
      casement(k, u, 2.968, width, true)
      for (const dx of [-0.5, 0, 0.5]) k.box(u + dx * (width + 0.071), 2.686, 0.042, 0.078, 0.662, 0.072, dark)
      for (const dx of [-0.5, 0.5]) k.box(u + dx * (width + 0.071), 4.508, 0.042, 0.078, 0.278, 0.072, dark)
    }
    for (const x of [l + 0.045, 2.096, 6.84, 10.583]) k.box(x, 3.553, 0.042, 0.086, 2.31, 0.069, dark)
    door(k, 2.044, 1.225, false)
    door(k, 7.167, 1.086, true)
    // The street cornice mouldings run over long dark brackets.
    k.box(4.363, 4.679, 0.091, 13.242, 0.139, 0.221, joinery)
    for (const h of [4.597, 4.781]) k.box(4.363, h, 0.122, 13.314, 0.056, 0.281, joinery)
    for (let x = l + 0.126; x < 10.951; x += 0.177) panel(k, x, 4.671, 0.206, 0.098, 0.069, '#aca99e')
    for (const x of [l + 0.124, 2.077, 6.26, 6.813, 10.573]) {
      k.box(x, 4.537, 0.097, 0.124, 0.241, 0.19, dark)
      k.box(x, 4.614, 0.136, 0.193, 0.111, 0.349, dark)
      k.rod(x, 4.371, 0.073, x, 4.548, 0.247, 0.058, dark, 6)
    }
    k.box(-1.378, 1.636, 0.042, 0.296, 0.312, 0.073, '#a29d94')
    for (let j = 0; j < 5; j++) panel(k, -1.378 + 0.046 * (j - 2), 1.636, 0.081, 0.032, 0.222, '#5e5c58')
  })
  // Flush sign field against the pebbled south render.
  k.at(l, 0, 0, -quarter, () => {
    panel(k, 0.64, 3.514, 0.009, 2.708, 2.258, 'render:#e8ddc9')
    k.at(0.64, 3.563, 0, 0, () => letters(k, false))
    k.box(-1.123, 2.363, 0.024, 7.423, 0.083, 0.071, dark)
    k.rod(f - 0.087, 0, 0.064, f - 0.087, 4.761, 0.064, 0.041, iron, 7)
  })
}

// A narrow raised frame around the two sashes. The lower windows on
// the east and north faces open onto the same room behind the glass.
function sash(k: Kit, x: number, base: number, w: number, h: number, through = false, lights = 3) {
  const mid = base + h / 2
  panel(k, x, mid, through ? -0.065 : 0.023, w, h, through ? clear : glass)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 + 0.024), mid, 0.011, 0.058, h + 0.077, 0.121, '#393d40')
    panel(k, x + s * (w / 2 - 0.025), mid, 0.046, 0.062, h, joinery)
  }
  for (const y of [base + 0.029, base + h - 0.029]) panel(k, x, y, 0.047, w, 0.054, joinery)
  k.box(x, mid, 0.02, w, 0.054, 0.057, joinery)
  for (let j = 1; j < lights; j++) panel(k, x + w * (j / lights - 0.5), mid, 0.042, 0.019, h, joinery)
  for (const s of [-1, 1]) panel(k, x, mid + s * h * 0.25, 0.044, w, 0.021, joinery)
  k.box(x, base - 0.055, 0.034, w + 0.21, 0.09, 0.203, dark)
}

// Two blind arches flank the fanlight. Curve the reveals around each head.
function arcade(k: Kit) {
  const left = bay[2],
    right = bay[3],
    spring = 2.718
  const line = 'paintedStock:#42494d'
  let edge = left
  for (const [x, r] of [
    [3.439, 0.359],
    [4.878, 0.514],
    [6.26, 0.36],
  ]) {
    const opening = r > 0.4
    k.box((x - r + edge) / 2, 1.808, 0.074, x - r - edge, 1.82, 0.149, grey)
    k.box((x - r + edge) / 2, 2.636, 0.141, x - r - edge, 0.142, 0.104, dark)
    const face = (i: number): P3 => {
      const a = (i * Math.PI) / 12
      return [x - r * Math.cos(a), spring + r * Math.sin(a), 0.149]
    }
    for (let i = 0; i < 12; i++) {
      const [u, v] = face(i),
        [a, b] = face(i + 1)
      sheet(
        k,
        [
          [u, v, 0.149],
          [a, b, 0.149],
          [a, spring + 0.553, 0.149],
          [u, spring + 0.553, 0.149],
        ],
        grey
      )
      sheet(
        k,
        [
          [u, v, 0.012],
          [a, b, 0.012],
          [a, b, 0.149],
          [u, v, 0.149],
        ],
        line
      )
      if (opening) k.tri([x, spring, 0.019], [a, b, 0.019], [u, v, 0.019], glass)
    }
    if (opening) {
      sash(k, x, 0.996, 0.917, 1.578)
      k.box(x, spring - 0.068, 0.01, 1.046, 0.101, 0.126, dark)
      for (const s of [-1, 1]) k.rod(x, spring, 0.047, x + s * 0.293, spring + 0.391, 0.047, 0.017, joinery, 5)
      for (let i = 0; i < 6; i++) {
        const at = (j: number): P3 => [
          x - 0.17 * Math.cos((j * Math.PI) / 6),
          spring + 0.17 * Math.sin((j * Math.PI) / 6),
          0.049,
        ]
        k.rod(...at(i), ...at(i + 1), 0.016, joinery, 4)
      }
      panel(k, x, spring, 0.047, 1.016, 0.031, joinery)
    } else {
      panel(k, x, 1.993, 0.008, r * 2, 2.156, line)
      k.box(x, 0.932, 0.126, 0.882, 0.077, 0.129, dark)
    }
    panel(k, x, 3.631, 0.154, r * 2 + 0.02, 0.182, line)
    edge = x + r
  }
  k.box((edge + right) / 2, 1.808, 0.074, right - edge, 1.82, 0.149, grey)
  k.box((edge + right) / 2, 2.636, 0.141, right - edge, 0.142, 0.104, dark)
  k.box((left + right) / 2, 3.606, 0.074, right - left, 0.675, 0.149, grey)
}

function georgian(k: Kit) {
  const [l, r, b, f] = wing
  masonry(k, wing, 0.263, dark)
  for (const part of [
    [l, r, f - 0.167, f],
    [r - 0.157, r, b + 0.136, f - 0.167],
  ] satisfies Range[]) {
    masonry(k, part, 0.306, dark, 0.263)
    masonry(k, part, 0.918, grey, 0.306)
  }
  masonry(k, wing, 6.142, grey, 2.693)
  masonry(k, [l, l + 0.16, b, f - 0.167], 2.693, grey, 0.263)
  masonry(k, [l + 0.16, r, b, b + 0.136], 2.693, grey, 0.263)
  const strip = (l: number, r: number, b: number, f: number) => masonry(k, [l, r, b, f], 2.693, grey, 0.918)
  strip(l, 13.973, f - 0.167, f)
  strip(15.507, r, f - 0.167, f)
  strip(r - 0.157, r, b + 0.136, 4.079)
  strip(r - 0.157, r, 5.451, f - 0.167)
  k.at(0, 0, f, 0, () => {
    sash(k, 14.74, 0.918, 1.534, 1.775, true, 4)
    for (const x of [13.399, 16.023]) sash(k, x, 4.064, 0.893, 1.683)
  })
  k.at(l, 0, 0, -quarter, () => sash(k, 5.943, 4.053, 0.956, 1.733))
  k.at(r, 0, 0, quarter, () => {
    sash(k, -4.765, 0.918, 1.372, 1.775, true)
    k.at(-4.776, 4.643, 0, 0, () => letters(k, true))
  })
  k.box(17.328, 5.261, f + 0.566, 0.043, 0.055, 1.153, iron)
  k.at(17.328, 4.459, f + 0.695, -quarter, () => nameBoard(k))
  const lip: Range = [bay[0] + 0.149, bay[1], bay[2], bay[3]]
  masonry(k, lip, 0.516, dark)
  masonry(k, lip, 3.944, grey, 0.516)
  masonry(k, [bay[0], lip[0], bay[2], bay[3]], 0.507, dark)
  masonry(k, [bay[0], lip[0], bay[2], bay[3]], 0.906, grey, 0.507)
  k.at(lip[0], 0, 0, -quarter, () => arcade(k))
  k.box((l + bay[0]) / 2, 3.959, 4.8, 0.895, 0.063, 4.595, iron)
  k.at((l + r) / 2, 0, (b + f) / 2, 0, () =>
    pitched(k, {
      w: (r - l) / 2,
      d: (f - b) / 2,
      eaves: 6.142,
      ridge: 7.541,
      wall: grey,
      finish: slates,
      trim: iron,
      hips: [2.797, 2.797],
      over: 0.12,
    })
  )
  georgianRoom(k)
}

function dormer(k: Kit, x: number, lead: boolean) {
  const h = 5.941,
    top = 7.036,
    f = 1.869
  k.at(x, 0, f, 0, () => {
    k.box(0, (h + top) / 2, -0.564, 1.337, top - h, 1.155, wall)
    k.box(0, top + 0.042, -0.486, 1.556, 0.114, 1.264, iron)
    panel(k, 0, 6.468, 0.017, 1.337, 1.096, dark)
    panel(k, 0, 6.466, 0.02, 1.154, 0.905, glass)
    for (const s of [-1, 1]) {
      panel(k, s * 0.569, 6.466, 0.026, 0.049, 0.955, joinery)
      panel(k, 0, 6.466 + s * 0.447, 0.026, 1.175, 0.057, joinery)
    }
    for (const u of [-0.293, 0, 0.293]) panel(k, u, 6.466, 0.029, u ? 0.018 : 0.058, 0.959, joinery)
    for (const v of [-0.152, 0.152]) panel(k, 0, 6.466 + v, 0.032, 1.132, 0.022, joinery)
    if (lead) for (const s of [-3, -1, 1, 3]) panel(k, s * 0.143, 6.466, 0.031, 0.013, 0.932, joinery)
  })
}

function mainRoof(k: Kit) {
  const l = -2.322,
    r = 11.672,
    b = -3.818,
    f = 2.785,
    e = 4.874
  const sw: P3 = [l, e, b],
    se: P3 = [l, e, f],
    ne: P3 = [r, e, f],
    nw: P3 = [r, e, b]
  const low: P3 = [0.645, 8.395, -0.275],
    high: P3 = [8.927, 8.395, -0.275]
  sheet(k, [se, ne, high, low], tiles)
  sheet(k, [nw, sw, low, high], tiles)
  sheet(k, [sw, se, low], tiles)
  sheet(k, [ne, nw, high], tiles)
  for (const end of [se, sw]) k.rod(...end, ...low, 0.087, 'metal:#89817a', 6)
  for (const end of [ne, nw]) k.rod(...end, ...high, 0.071, tiles, 6)
  k.rod(...low, ...high, 0.077, tiles, 6)
  k.box(l, e - 0.034, (b + f) / 2, 0.172, 0.087, f - b, iron)
  k.box((l + r) / 2, e - 0.037, b, r - l, 0.078, 0.082, iron)
  // The rear lean-to drops below the old south cornice.
  masonry(k, lean, 3.948, wall)
  for (const x of [lean[0], lean[1]]) {
    const cheek: P3[] = [
      [x, 3.938, lean[2]],
      [x, 3.938, lean[3]],
      [x, 5.069, lean[3]],
      [x, 4.081, lean[2]],
    ]
    sheet(k, x === lean[0] ? cheek : cheek.reverse(), wall)
  }
  sheet(
    k,
    [
      [lean[1], 3.99, lean[2] - 0.155],
      [l, 3.99, lean[2] - 0.155],
      [l, 5.177, -3.443],
      [lean[1], 5.177, -3.443],
    ],
    tiles
  )
  k.box(0.164, 3.931, lean[2] - 0.136, 4.95, 0.081, 0.078, iron)
  k.rod(l + 0.177, -0.036, lean[2] - 0.024, l + 0.177, 3.916, lean[2] - 0.024, 0.044, iron, 7)
  dormer(k, 1.618, false)
  dormer(k, 7.766, true)
  // A weathered square stack is visible high above the west return,
  // capped by the two ventilated clay pots in the south photographs.
  k.box(-1.436, 6.926, -2.948, 0.918, 4.486, 0.792, brick)
  k.box(-1.436, 7.673, -2.948, 1.023, 0.097, 0.859, brick)
  k.box(-1.436, 9.011, -2.948, 1.048, 0.224, 0.911, 'brick:#95745c')
  for (const z of [-3.157, -2.739]) {
    k.cyl(-1.489, 9.476, z, 0.124, 0.139, 0.714, '#a95431', 10)
    for (const h of [9.485, 9.603, 9.72]) k.cyl(-1.489, h, z, 0.139, 0.139, 0.056, '#7c3925', 8)
  }
  k.box(9.127, 7.776, -2.379, 1.489, 2.064, 0.789, brick)
  k.box(9.127, 8.786, -2.379, 1.595, 0.167, 0.867, brick)
  k.rod(9.637, 8.826, -2.314, 9.637, 9.776, -2.314, 0.016, iron, 5)
  k.rod(9.115, 9.724, -2.314, 9.936, 9.724, -2.314, 0.014, iron, 5)
}

function gable(k: Kit, part: Range, rise: number) {
  const [a, b, c, d] = part
  masonry(k, part, 5.313, wall)
  k.at((a + b) / 2, 0, (c + d) / 2, quarter, () =>
    pitched(k, {
      w: (d - c) / 2,
      d: (b - a) / 2,
      eaves: 5.313,
      ridge: rise,
      wall,
      finish: tiles,
      over: 0.109,
      trim: iron,
    })
  )
}

function entrance(k: Kit) {
  const [l, r, b, f] = lobby
  masonry(k, lobby, 2.583, wall)
  masonry(k, stores, 3.091, stock)
  masonry(k, rear, 3.021, wall)
  k.at((l + r) / 2, 0, (b + f) / 2, quarter, () =>
    pitched(k, {
      w: (f - b) / 2,
      d: (r - l) / 2,
      eaves: 2.583,
      ridge: 4.069,
      wall,
      finish: slates,
      over: 0.169,
      trim: iron,
      hips: [2.724, 2.724],
    })
  )
  k.at(r, 0, 0, quarter, () => {
    k.box(1.306, 1.456, 0.091, 1.091, 2.198, 0.187, dark)
    panel(k, 1.306, 1.623, 0.19, 0.864, 1.806, 'glass:#47463e')
    k.box(1.306, 1.624, 0.201, 0.045, 1.821, 0.044, dark)
    for (const y of [1.139, 1.626, 2.113]) k.box(1.306, y, 0.205, 0.912, 0.044, 0.04, dark)
    for (const u of [0.588, 2.013]) {
      k.box(u, 2.32, 0.118, 0.134, 0.241, 0.244, iron)
      panel(k, u, 2.331, 0.245, 0.104, 0.157, 'light:#f4d99c')
    }
    k.box(1.991, 1.651, 0.032, 0.31, 0.503, 0.079, dark)
    panel(k, 1.991, 1.651, 0.076, 0.242, 0.41, '#ebe5d8')
    sash(k, -0.721, 0.434, 0.467, 1.975, false, 2)
    sash(k, 5.287, 0.412, 0.99, 2.018)
    k.rod(7.689, 0, 0.049, 7.689, 2.583, 0.049, 0.039, iron, 6)
    k.cyl(0.001, 3.851, -1.106, 0.077, 0.102, 1.979, 'metal:#a7a49f', 8)
  })
  gable(k, stair, 7.617)
  gable(k, range, 7.902)
}

export function restaurant(k: Kit) {
  street(k)
  mainRoof(k)
  georgian(k)
  entrance(k)
}
