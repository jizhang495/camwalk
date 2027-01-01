import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  archRing,
  door,
  flags,
  lights,
  opening,
  pipe,
  sill,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, panel, sheet } from '../regional/homeFinish'
import { ruskinAxis, ruskinDepth, ruskinSpan } from '../regional/places/plans/aruCampus'
import { facultyBlock } from './aruCampus'
import { clearPane } from './norfolkJoinery'
import type { BuildingDetail } from './types'

const stock = coat('brick:#ae5f3d')
const red = coat('brick:#914834')
const bands: Bands = [
  [0.413, red],
  [12, stock],
]
const cream = '#e6e5d8'
const iron = 'metal:#4b443f'

// The drive looks at the low two-storey entrance in front of the
// studio roof. Cambridge 2000, 16 May 2000. The ironwork and timber
// treatment follow that view. The doors remain shut.
// https://www.cambridge2000.com/cambridge2000/html/0005/P5160924.html
function rail(k: Kit, x: number, y: number, z: number, w: number, h: number, n: number) {
  k.box(x, y + h, z, w, 0.051, 0.052, iron)
  k.box(x, y + 0.079, z, w, 0.026, 0.038, iron)
  for (let j = 0; j <= n; j++) {
    const wide = j % 6 === 0 ? 0.044 : 0.022
    k.box(x + w * (j / n - 0.5), y + h / 2, z, wide, h + 0.048, wide, iron)
  }
}

function entry(k: Kit, o: Opening) {
  const { x, low, deep } = o
  for (let i = 0; i < 3; i++) {
    const r = 1.286 - i * 0.137
    k.at(0, 0, -0.128 * i, 0, () =>
      archRing(
        k,
        opening(x, r * 2, low, 1.543 + r, 0.15),
        ['#964b31', '#81432f', '#773a28'][i],
        0.14,
        1.227,
        0.052
      )
    )
  }
  sheet(k, x - 1.324, x + 1.324, low, 2.845, -deep, '#3a281f')
  for (const s of [-1, 1]) {
    const u = x + s * 0.444
    panel(k, u - 0.307, u + 0.307, low + 0.182, 1.649, -deep + 0.032, coat('board:#523624'))
    sheet(k, u - 0.421, u + 0.421, low, low + 0.153, -deep + 0.044, 'metal:#847e74')
    for (const dx of [-0.171, 0.171])
      sheet(k, u + dx - 0.132, u + dx + 0.132, 1.772, 2.486, -deep + 0.037, 'glass:#253339')
    k.box(x + s * 0.081, 1.292, -deep + 0.068, 0.039, 0.279, 0.072, '#7d6a45')
    k.box(x + s * 1.511, 1.481, 0.072, 0.454, 0.134, 0.211, red.tint)
    k.box(x + s * 1.43, 1.372, 0.068, 0.293, 0.079, 0.171, red.tint)
  }
  k.box(x, 2.041, -deep + 0.059, 0.062, 1.245, 0.064, '#442b1b')
  k.box(x, 3.122, 0.185, 1.452, 0.086, 0.643, '#ac9f7a')
  rail(k, x, 3.164, 0.473, 1.266, 0.895, 10)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.641, 4.056, 0.232, 0.034, 0.046, 0.458, iron)
    k.box(x + s * 0.641, 3.587, 0.064, 0.039, 0.923, 0.044, iron)
  }
  k.box(x, 5.771, 0.081, 0.178, 0.113, 0.183, iron)
  k.box(x, 5.721, 0.194, 0.151, 0.097, 0.171, 'light:#f7edce')
  k.box(x + 2.237, 2.112, 0.039, 0.738, 0.513, 0.071, cream)
  for (const [i, word] of ['Ruskin', 'Building'].entries())
    k.sign(x + 2.237, 2.153 - i * 0.114, 0.083, 0.461, 0.111, word, 'transparent', '#4e6370', 0, {
      border: false,
    })
}

// A short furnished strip behind the lower studio window. Room use
// beyond it and the layout of the rest of the block are uncertain.
function workbench(k: Kit, x: number) {
  k.box(x, 1.734, -3.163, 3.524, 3.112, 0.132, '#847970')
  for (const y of [0.326, 3.216]) k.box(x, y, -1.611, 3.481, 0.091, 3.178, '#9a9485')
  for (const d of [-1, 1]) {
    k.box(x + 1.707 * d, 1.756, -1.612, 0.084, 3.06, 3.202, '#8b847b')
    k.box(x + 0.941 * d, 0.798, -0.925, 0.059, 0.897, 0.554, iron)
    k.box(x + 0.541 * d, 1.341, -0.937, 0.719, 0.049, 0.462, '#dad0b8')
  }
  k.box(x, 1.268, -0.941, 2.146, 0.095, 0.688, '#9f8062')
  k.box(x, 2.197, -3.061, 2.349, 1.124, 0.063, '#483d36')
  for (let i = -2; i <= 2; i++)
    k.box(x + i * 0.426, 2.176 + i * 0.037, -3.013, 0.348, 0.526, 0.05, i === 1 ? '#947953' : '#b9ad97')
  k.box(x, 3.052, -1.868, 1.253, 0.067, 0.192, 'light:#ecead7')
}

function entranceWing(k: Kit, s: Site) {
  const z = ruskinDepth,
    x = ruskinSpan / 2,
    left = ruskinAxis - x,
    right = ruskinAxis + x
  const a: Vec2 = [left, z],
    b: Vec2 = [right, z]
  wall(k, s, [left, 0], a, { tops: 6.657, bands })
  wall(k, s, b, [right, 0], { tops: 6.657, bands })
  k.box(ruskinAxis, 6.38, z / 2, ruskinSpan, 0.151, z, coat('felt:#575855').tint)
  const parapet: Vec2[] = [
    [0, 6.64],
    [x - 1.427, 6.64],
    [x - 1.427, 7.087],
    [x, 7.25],
    [x + 1.427, 7.087],
    [x + 1.427, 6.64],
    [2 * x, 6.64],
  ]
  const main = { ...opening(x, 2.586, 0.369, 2.836, 0.477), round: true }
  const glass = opening(x - 3.841, 2.26, 1.395, 2.415, 0.168)
  const side = opening(x + 3.322, 0.874, 0.369, 2.421, 0.138)
  const casement = opening(x - 3.845, 2.286, 3.921, 5.174)
  const windows = [
    glass,
    opening(x + 4.534, 1.533, 1.395, 2.421),
    casement,
    opening(x + 4.038, 2.311, 3.921, 5.174),
    opening(x, 1.061, 3.184, 5.221),
  ]
  wall(k, s, a, b, { tops: parapet, bands, ops: [main, side, ...windows] }, () => {
    workbench(k, glass.x)
    entry(k, main)
    door(k, side, { paint: '#483125', frame: '#553a2d', glass: 'glass:#344040', kind: 'glazed', step: false })
    for (const o of windows) {
      lights(k, o, {
        frame: cream,
        parts: Math.round(o.w / 0.316),
        bars: o === glass || o.x === x || o === casement ? 4 : 3,
        glass: o === glass ? clearPane : undefined,
      })
      sill(k, o, cream, 0.053, 0.062, 0.047)
      panel(k, o.x - o.w / 2 - 0.067, o.x + o.w / 2 + 0.067, o.top, o.top + 0.187, 0.012, red)
    }
    // A single centre light swings out of the upper left bank.
    const cx = casement.x - 0.149
    sheet(k, cx, cx + 0.297, 3.979, 5.116, -0.022, '#202623')
    k.at(cx, 0, -0.015, -1.32, () =>
      lights(k, opening(0.148, 0.297, 3.981, 5.112, 0.04), {
        frame: cream,
        parts: 1,
        bars: 3,
        glass: clearPane,
      })
    )
    panel(k, 0, ruskinSpan, 5.516, 5.656, 0.029, red)
    verge(k, parapet, 0.012, '#753929', 0.086, 0.18)
    for (const u of [0.176, ruskinSpan - 0.176]) pipe(k, u, -0.201, 6.582, 0.077, iron, 0.058)
    k.box(x, 0.126, 0.497, 11.536, 0.48, 1.237, '#9c9283')
    k.box(x, 0.368, 0.497, 11.596, 0.055, 1.274, '#c7bdac')
    rail(k, x, 0.378, 1.074, 11.477, 0.897, 48)
  })
}

function studios(k: Kit, s: Site) {
  const x = ruskinAxis
  const holes = [7.91, 11.49, 14.69, 18.712, 22.812, 25.936].map((u) =>
    opening(u, u === x ? 2.507 : 1.39, 7.344, 8.75, 0.15)
  )
  for (const h of [1.163, 4.232])
    for (const u of [5.354, 8.659]) holes.push(opening(u, 1.841, h, h + 1.754, 0.161))
  wall(
    k,
    s,
    [0, 0],
    [s.width, 0],
    {
      tops: [
        [0, 9.585],
        [3.458, 9.585],
        [3.458, 9.366],
        [s.width, 9.366],
      ],
      bands,
      ops: holes,
    },
    () => {
      for (const o of holes) {
        lights(k, o, { frame: cream, parts: o.x === x ? 6 : 4, bars: 4 })
        sill(k, o, cream)
      }
      k.box(s.width / 2, 9.331, 0.056, s.width, 0.199, 0.177, iron)
      pipe(k, 3.94, -0.163, 9.321, 0.089, iron, 0.073)
      flags(k, s.width, 6.846)
    }
  )
  // Vented lantern and the stack at the step in the main roof.
  k.box(4.41, 13.132, -6.428, 0.952, 3.828, 0.873, stock.tint)
  k.box(4.41, 14.866, -6.428, 1.079, 0.185, 1.022, red.tint)
  k.box(x, 13.369, -7.461, 1.456, 1.897, 1.271, stock.tint)
  k.box(x, 14.432, -7.461, 1.531, 0.165, 1.423, cream)
  k.cyl(x, 14.941, -7.461, 0.688, 0.688, 0.988, 'metal:#96998e', 8)
  for (let i = -2; i <= 2; i++) k.cyl(x, 14.948 + i * 0.142, -7.461, 0.757, 0.783, 0.057, cream, 8)
  k.cyl(x, 15.51, -7.461, 0.145, 0.955, 0.293, 'metal:#85968d', 8)
}

export default {
  id: 'w135077622',
  name: 'Ruskin Building, south entrance',
  view: [1190.557, 164.219, 1197.57, 151.182, 3.3681],
  mass(k, site) {
    return facultyBlock(k, site, 3, [3], (s) => {
      studios(k, s)
      entranceWing(k, s)
    })
  },
} satisfies BuildingDetail
