import { terrainHeight } from '@camwalk/shared'
import type { Feature, Vec2 } from '../../../geo'
import { foundationLevel } from '../../foundations'
import { rigid, type Kit } from '../../kit'
import { leafCard } from '../../plants'
import { windowGlass } from '../../wallPanel'
import { gardenDoors } from '../gardenDoors'
import { coat, face, flat, type Point } from '../homeFinish'
import { bar, casement, paintWall, type Hole } from '../homeFronts'
import { solar } from '../janesCourt'
import type { Place } from '../placePainters'
import { pave, sheet } from '../placeParts'
import { paintYard } from '../yardParts'
import {
  at,
  butt,
  canopy,
  chairs,
  depth,
  drive,
  origin,
  porch,
  porchPath,
  ridgeAt,
  table,
  terrace,
  width,
  yard,
  yaw,
} from './plans/silverGrove'

const ridge = 8.289,
  pitch = 0.685,
  boards = 2.211
const frontEave = ridge - pitch * ridgeAt,
  gardenEave = ridge - pitch * (depth - ridgeAt)
const stock = coat('gault:#c8b093:#977862:0.23')
const dark = flat('wood:#56473b'),
  oak = 'wood:#94643e',
  rail = 'wood:#8d765b'
const pipe = 'metal:#343234',
  sage = '#709389'
const elm = ['#b29e89', '#ab9788', '#b39e8b', '#af9a87', '#b4a18f'].map((c) => flat('wood:' + c))

function glass(x: number, w: number, low: number, top: number, lights = 2): Hole {
  return { kind: 'window', x, w, low, top, deep: 0.099, lights }
}

// The sawn-off bark edges are irregular even on the short lengths
// between the casements. Leave a thin shadow in each lap. The backing
// wall carries the actual openings, reveals and masonry below.
function weatherboards(k: Kit, w: number, tops: Vec2[], holes: Hole[]) {
  const base = tops[0][1],
    end = tops.at(-1)![1],
    peak = Math.max(...tops.map((p) => p[1]))
  const openings = holes.filter((h) => h.top > boards).sort((a, b) => a.x - b.x)
  const step = 0.204
  const wave = (u: number, i: number) =>
    i === 0 ? 0 : 0.019 * Math.sin(i * 2.1 + u * 2.17) + 0.012 * Math.cos(u * 0.93 - i)
  for (let i = 0; i * step + boards < peak - 0.066; i++) {
    const low = boards + i * step,
      top = peak - low < step + 0.066 ? peak : low + step
    const start = top > base ? ((top - base) * tops[1][0]) / (peak - base) : 0
    const until = top > end ? w - ((top - end) * (w - tops[1][0])) / (peak - end) : w
    let x = start
    function run(to: number) {
      const span = Math.min(to, until) - x
      if (span < 0.05) return
      const n = Math.ceil(span / 1.135)
      for (let j = 0; j < n; j++) {
        const a = x + (j * span) / n,
          b = x + ((j + 1) * span) / n
        const m = low + wave(a, i),
          l = low + wave(b, i),
          r = top + wave(b, i + 1) - 0.014,
          t = top + wave(a, i + 1) - 0.014
        face(
          k,
          [
            [a, m, 0.058],
            [b, l, 0.058],
            [b, r, 0.018],
            [a, t, 0.018],
          ],
          elm[(i + Math.floor(x)) % elm.length],
          [
            [a, m],
            [b, l],
            [b, r],
            [a, t],
          ],
          [0.98, 1.05, 0.81, 0.84]
        )
      }
    }
    for (const h of openings) {
      if (h.low >= top - 0.008 || h.top <= low + 0.008) continue
      run(h.x - h.w / 2)
      x = Math.max(x, h.x + h.w / 2)
    }
    run(until)
  }
}

function wall(k: Kit, w: number, tops: Vec2[], holes: Hole[]) {
  paintWall(k, { w, base: -0.56, tops, holes, paint: (y) => (y < boards ? stock : dark) })
  weatherboards(k, w, tops, holes)
  for (const h of holes) {
    if (h.kind === 'door') continue
    const { x, w, low, top, lights, deep } = h
    casement(k, x, low, w, top - low, -deep, lights, 'plain', sage, 29)
    if (low > boards) {
      for (const s of [-1, 1])
        bar(k, x + s * (w / 2 + 0.027), (low + top) / 2, 0.039, 0.075, top - low + 0.156, 0.093, rail)
      bar(k, x, top + 0.036, 0.036, w + 0.132, 0.076, 0.091, rail)
    }
    k.box(x, low - 0.034, 0.016, w + 0.146, 0.068, 0.228, low > boards ? rail : 'stone:#92795e')
  }
}

function entrance(k: Kit) {
  const { left, right, out } = porch,
    w = right - left,
    h = 2.409
  const centre = w / 2,
    wide = w / 2 + 0.238,
    nose = 0.874
  k.at(left, 0, out, 0, () => {
    // The glazed lights wrap round a little oak and shingle porch.
    k.box(centre, h / 2 - 0.16, -out / 2, w, h + 0.32, out, 'wood:#927458')
    k.box(centre, 0, -out / 2, w + 0.031, 0.874, out + 0.104, stock.tint)
    for (const side of [-1, 1]) {
      const x = centre + side * (centre - 0.041),
        jamb = centre + side * 0.552
      for (const u of [x, jamb]) k.box(u, 1.3, 0.056, 0.124, 2.237, 0.16, oak)
      const light = (x + jamb) / 2
      casement(k, light, 0.539, 0.519, 1.601, 0.026, 0, 'plain', oak, 34)
      bar(k, light, 1.017, 0.112, 0.511, 0.073, 0.064, oak)
      k.at(side < 0 ? 0 : w, 0, side < 0 ? -out : 0, (side * Math.PI) / 2, () => {
        casement(k, side > 0 ? 0.478 : out - 0.478, 0.553, 0.719, 1.584, 0.021, 0, 'plain', oak, 18)
        for (let i = 0; i < 6; i++)
          k.box(side < 0 ? 0.519 : out - 0.519, 0.582 + i * 0.277, 0.017, 1.035, 0.243, 0.052, rail)
      })
      const edge = centre + side * wide
      const roof: Point[] = [
        [edge, h, nose],
        [edge, h, -out],
        [centre, 3.652, -out],
        [centre, 3.652, nose],
      ]
      sheet(k, side > 0 ? roof : roof.reverse(), 'slate:#76573e')
      k.rod(edge, h - 0.061, nose, centre, 3.591, nose, 0.084, oak, 4)
      k.box(edge, h - 0.117, (nose - out) / 2, 0.079, 0.102, nose + out, pipe)
      k.rod(x, 1.87, 0.09, x, h - 0.121, 0.704, 0.068, oak, 4)
    }
    sheet(
      k,
      [
        [-0.18, h - 0.085, nose - 0.054],
        [w + 0.18, h - 0.085, nose - 0.054],
        [centre, 3.606, nose - 0.054],
      ],
      'wood:#84603f'
    )
    k.box(centre, h + 0.437, nose - 0.046, 0.112, 1.053, 0.13, oak)
    k.box(centre, h - 0.127, nose / 2, w + 0.328, 0.158, nose + 0.16, oak)
    k.box(centre, 1.22, 0.093, 0.989, 2.191, 0.149, 'wood:#935f35')
    k.box(centre, 1.09, 0.175, 0.809, 1.528, 0.045, 'wood:#a76f47')
    windowGlass(k, centre, 1.759, 0.216, 0.443, 0.429, 6)
    k.box(centre, 1.322, 0.217, 0.103, 0.188, 0.047, 'metal:#84633c')
    k.box(centre + 0.374, 1.135, 0.212, 0.074, 0.187, 0.038, 'metal:#7c6d4a')
    k.box(centre, -0.048, 0.194, 1.218, 0.337, 0.437, 'stone:#948268')
    k.rod(-0.211, -0.209, -1.638, -0.211, 2.362, -1.638, 0.05, pipe, 6)
  })
}

function north(k: Kit) {
  wall(
    k,
    width,
    [
      [0, frontEave],
      [width, frontEave],
    ],
    [
      glass(4.28, 0.711, 3.435, 5.067, 0),
      glass(5.892, 0.431, 2.823, 3.435, 0),
      glass(8.188, 1.248, 3.843, 5.067),
      glass(12.537, 2.442, 3.843, 5.067, 3),
      glass(8.708, 1.757, 1.107, 2.199, 3),
      { kind: 'door', x: 12.424, w: 2.415, low: 0.071, top: 2.157, lights: 0, deep: 0.15 },
    ]
  )
  entrance(k)
  k.box(12.424, 1.089, -0.146, 2.414, 2.178, 0.056, 'wood:#5f4129')
  for (let j = 0; j < 13; j++) bar(k, 11.326 + 0.183 * j, 1.113, -0.111, 0.177, 2.061, 0.065, oak)
  k.box(12.424, 0.826, -0.017, 0.108, 0.146, 0.037, pipe)
  k.box(12.424, 0.019, 0.048, 2.485, 0.224, 0.454, 'stone:#756658')
  // Narrow trellis beside the garage.
  for (let n = 0; n < 3; n++) k.box(13.958 + n * 0.275, 1.096, 0.034, 0.038, 2.028, 0.047, rail)
  for (let n = 0; n < 10; n++) k.box(14.233, 0.147 + n * 0.211, 0.065, 0.609, 0.037, 0.026, rail)
  k.box(14.142, 4.871, 0.158, 0.231, 0.246, 0.113, '#e7e0d8')
  k.box(14.142, 4.864, 0.216, 0.131, 0.084, 0.018, '#485873')
  for (const x of [0.057, 10.403]) {
    k.cyl(x, 2.493, 0.135, 0.047, 0.047, 5.247, pipe, 7)
    k.rod(x, 4.964, 0.135, x, 5.097, 0.348, 0.05, pipe, 7)
  }
}

function loggia(k: Kit) {
  // Cantilevered balcony over the folding doors. The outer two posts
  // carry the sides of the frame, the finer wires are on the front only.
  const left = width - 10.028,
    right = width - 4.346,
    span = right - left,
    x = (left + right) / 2
  k.box(x, 2.699, 0.621, span + 0.288, 0.196, 1.38, 'wood:#765636')
  for (let j = 0; j < 5; j++) {
    const u = left + (j * span) / 4
    k.box(u, 3.311, 1.251, 0.112, 1.173, 0.112, oak)
    if (j === 0 || j === 4) k.box(u, 1.201, 1.224, 0.18, 2.929, 0.18, oak)
  }
  for (let j = 0; j < 5; j++) k.box(x, 2.932 + j * 0.177, 1.263, span, 0.019, 0.019, 'metal:#777973')
  k.box(x, 3.891, 1.247, span + 0.189, 0.073, 0.108, rail)
  for (const u of [left, right]) k.box(u, 3.891, 0.636, 0.101, 0.073, 1.26, rail)
  // A climber runs from the east post along the balcony edge.
  for (let i = 0; i < 35; i++) {
    const x = i < 16 ? right - 0.079 * Math.sin(i * 1.35) : right - 0.248 * (i - 16)
    const y = i < 16 ? 0.527 + i * 0.144 : 2.777 + 0.125 * Math.sin(i * 1.65)
    leafCard(k, (u, v) => [x + 0.408 * u, y + 0.407 * v, 1.429 + u * 0.036], i % 3 ? '#617531' : '#76943b')
    if (i > 15 && i < 28) {
      leafCard(k, (u, v) => [x + 0.089 * u, 2.781 + 0.32 * v, 1.176 + 0.36 * u], '#769134')
    }
  }
}

function otherWalls(k: Kit) {
  k.at(width, 0, -depth, Math.PI, () => {
    const dining: Hole = { ...glass(7.401, 5.052, 0.158, 2.217, 5), kind: 'door' }
    wall(
      k,
      width,
      [
        [0, gardenEave],
        [width, gardenEave],
      ],
      [
        glass(1.922, 1.916, 3.843, 5.067, 3),
        glass(7.281, 4.836, 2.823, 5.067, 5),
        glass(12.45, 1.724, 3.843, 5.067, 2),
        glass(1.89, 1.949, 1.094, 2.186, 3),
        dining,
        glass(12.449, 1.739, 1.056, 2.177, 3),
      ]
    )
    gardenDoors(k, dining, sage, 'wood:#87734f')
    loggia(k)
    for (const x of [3.738, 14.579]) {
      k.cyl(x, 2.542, 0.139, 0.045, 0.045, 5.582, pipe, 7)
      k.rod(x, 5.241, 0.139, x, 4.982, 1.122, 0.053, pipe, 6)
      k.box(x, 5.19, 1.113, 0.16, 0.327, 0.163, pipe)
    }
    k.rod(14.579, 1.538, 0.139, 14.217, 1.231, 0.398, 0.045, pipe, 6)
  })
  k.at(0, 0, -depth, -Math.PI / 2, () => {
    wall(
      k,
      depth,
      [
        [0, gardenEave],
        [depth - ridgeAt, ridge],
        [depth, frontEave],
      ],
      [glass(6.522, 1.565, 3.843, 5.067, 2), glass(4.177, 1.297, 0.159, 2.157, 2)]
    )
    // The trained climber follows the garden gable beside the side entrance.
    for (const x of [1.917, 3.113, 5.37]) {
      for (const dx of [-0.214, 0.214]) bar(k, x + dx, 1.164, 0.059, 0.026, 1.837, 0.037, rail)
      for (let i = 0; i < 6; i++) bar(k, x, 0.416 + i * 0.312, 0.071, 0.614, 0.033, 0.023, rail)
      for (let i = 0; i < 13; i++)
        leafCard(
          k,
          (u, v) => [
            x + 0.166 * Math.sin(1.55 * i) + u * 0.314,
            0.245 + i * 0.131 + 0.345 * v,
            0.15 + u * 0.044,
          ],
          i % 2 ? '#717936' : '#58692d'
        )
    }
  })
  k.at(width, 0, 0, Math.PI / 2, () =>
    wall(
      k,
      depth,
      [
        [0, frontEave],
        [ridgeAt, ridge],
        [depth, gardenEave],
      ],
      []
    )
  )
}

function slate(k: Kit) {
  const left = -0.234,
    right = width + 0.234,
    front = 0.273,
    back = -depth - 1.146
  const y = (z: number) => ridge - Math.abs(z + ridgeAt) * pitch
  const n: Point[] = [
    [left, y(front), front],
    [right, y(front), front],
    [right, ridge, -ridgeAt],
    [left, ridge, -ridgeAt],
  ]
  const s: Point[] = [
    [right, y(back), back],
    [left, y(back), back],
    [left, ridge, -ridgeAt],
    [right, ridge, -ridgeAt],
  ]
  sheet(k, n, 'slate:#666363')
  sheet(k, s, 'slate:#504f4d')
  // The 2018 account records integrated photovoltaics and solar
  // thermal panels. Their exact divisions are hidden by the eaves.
  solar(k, s, [0.078, 0.632, 0.154, 0.873], 7, 3)
  solar(k, s, [0.76, 0.925, 0.174, 0.734], 2, 1)
  const angle = Math.atan(pitch)
  k.box(5.212, y(-2.711) + 0.067, -2.711, 1.187, 0.073, 1.403, 'metal:#464648', angle)
  k.box(5.212, y(-2.711) + 0.119, -2.711, 1.068, 0.034, 1.273, 'glass:#859da4', angle)
  for (const [a, b] of [
    [front, -ridgeAt],
    [back, -ridgeAt],
  ]) {
    k.box(width / 2, y(a) - 0.084, a, width + 0.523, 0.162, 0.096, rail)
    k.box(width / 2, y(a) - 0.013, a + (a < 0 ? -0.079 : 0.079), width + 0.611, 0.083, 0.112, pipe)
    for (const x of [left, right]) k.rod(x, y(a) - 0.063, a, x, ridge - 0.061, b, 0.092, rail, 4)
  }
  // The metre of shade over the garden wall has a boarded underside.
  k.box(width / 2, gardenEave - 0.513, -depth - 0.558, width + 0.403, 0.088, 1.426, rail, -angle)
  k.rod(left, ridge, -ridgeAt, right, ridge, -ridgeAt, 0.066, '#635849', 6)
  k.box(3.736, ridge + 0.262, -ridgeAt, 0.562, 1.122, 0.618, stock.tint)
  k.box(3.736, ridge + 0.785, -ridgeAt, 0.701, 0.093, 0.737, 'stone:#7d735c')
  k.cyl(3.736, ridge + 0.969, -ridgeAt, 0.113, 0.121, 0.351, pipe, 8)
  k.cyl(3.736, ridge + 1.171, -ridgeAt, 0.157, 0.156, 0.073, pipe, 8)
}

function house(k: Kit, site: Feature) {
  const lift = k.scope === 'building' ? 0 : terrainHeight(...origin) + 0.051 - foundationLevel(site)
  k.at(origin[0], lift, origin[1], yaw, () => {
    north(k)
    otherWalls(k)
    // Pale corner fillets cover the changing depth of the overlapping boards.
    for (const x of [-0.013, width + 0.013]) {
      for (const [z, eave] of [
        [0.013, frontEave],
        [-depth - 0.013, gardenEave],
      ]) {
        k.box(x, (boards + eave) / 2, z, 0.103, eave - boards, 0.103, 'wood:#c7b29b')
      }
    }
    slate(k)
  })
}

function storeRoof(k: Kit) {
  // A single pitched roof shelters the open bin recess and the
  // enclosed remainder of the outbuilding.
  const { west, east, front, back, eaves, ridge } = canopy
  const [x, z] = at(east, front),
    span = west - east,
    extent = front - back,
    run = extent / 2
  const closed = west - 17.635,
    pitch = (ridge - eaves) / run,
    h = eaves - 0.072
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      k.box(span - closed / 2, eaves / 2 - 0.19, -run, closed, eaves + 0.38, extent, stock.tint)
      k.box(0.0865, eaves / 2 - 0.19, -run, 0.173, eaves + 0.38, extent, stock.tint)
      k.box(1.296, eaves / 2 - 0.19, -extent + 0.076, 2.245, eaves + 0.38, 0.152, stock.tint)
      for (const side of [0, span]) {
        const gable: Point[] = [
          [side, eaves, 0],
          [side, eaves, -extent],
          [side, ridge, -run],
        ]
        sheet(k, side === 0 ? gable.reverse() : gable, stock.tint)
      }
      for (const s of [-1, 1]) {
        const e = -run + s * (run + 0.142)
        const slope: Point[] = [
          [-0.172, h, e],
          [span + 0.172, h, e],
          [span + 0.172, ridge, -run],
          [-0.172, ridge, -run],
        ]
        sheet(k, s > 0 ? slope : slope.reverse(), 'slate:#625b54')
        k.box(span / 2, h - 0.05, e, span + 0.366, 0.12, 0.098, pipe)
      }
      const a = Math.atan(pitch)
      k.box(1.281, ridge - 0.719 * pitch + 0.038, -run + 0.719, 0.844, 0.064, 0.927, pipe, a)
      k.box(1.281, ridge - 0.719 * pitch + 0.083, -run + 0.719, 0.745, 0.036, 0.827, 'glass:#758684', a)
      k.box(span / 2, ridge, -run, span + 0.397, 0.087, 0.116, pipe)
    })
  )
}

function furniture(k: Kit) {
  for (const [x, z] of butt) {
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw, () => {
        k.cyl(0, 0.132, 0, 0.273, 0.287, 0.298, '#35413a', 9)
        k.cyl(0, 0.728, 0, 0.294, 0.282, 0.987, '#42635b', 10)
        for (const y of [0.287, 0.726, 1.223]) k.cyl(0, y, 0, 0.309, 0.31, 0.052, '#3a554e', 10)
        k.box(0, 0.376, 0.322, 0.067, 0.064, 0.111, 'metal:#888379')
      })
    )
  }
  const steel = 'metal:#3f4540'
  chairs.forEach(([x, z], i) => {
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw + (i ? -1 : 1) * 1.376, () => {
        k.box(0, 0.439, 0, 0.544, 0.054, 0.493, steel)
        for (const side of [-1, 1]) {
          k.rod(0.239 * side, 0, 0.234, 0.239 * side, 0.442, 0.207, 0.027, steel, 5)
          k.rod(0.239 * side, 0, -0.202, 0.239 * side, 0.932, -0.271, 0.027, steel, 5)
        }
        for (let j = 0; j < 4; j++) k.box(0, 0.592 + j * 0.107, -0.26, 0.474, 0.069, 0.022, 'wood:#938160')
      })
    )
  })
  const [x, z] = table
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      k.cyl(0, 0.086, 0, 0.167, 0.247, 0.139, steel, 8)
      k.cyl(0, 0.762, 0, 0.389, 0.398, 0.059, steel, 12)
      k.cyl(0, 1.318, 0, 0.027, 0.044, 2.633, steel, 6)
      k.cyl(0, 2.354, 0, 0.087, 1.277, 0.441, '#276751', 8)
    })
  )
}

// The low blue and white flowering borders stop at the side door.
function borders(k: Kit) {
  function bed(u: number, v: number, du: number, dv: number, count: number, flowers: string) {
    for (let i = 0; i < count; i++) {
      const [x, z] = at(u + i * du + 0.102 * Math.sin(i * 1.975), v + i * dv + 0.107 * Math.cos(i * 1.238))
      const h = 0.338 + 0.099 * Math.sin(i * 3.633)
      rigid(k, k.ground(x, z), () =>
        k.at(x, 0, z, i * 1.321, () => {
          for (const side of [-1, 1]) {
            leafCard(k, (u, v) => [0.228 * u, v * h - 0.024, side * 0.225 * u], i % 2 ? '#5b7038' : '#5b774a')
            leafCard(
              k,
              (u, v) => [0.18 * u, 0.611 * h + 0.14 * v, side * 0.151 * u],
              i % 3 ? flowers : '#739043'
            )
          }
        })
      )
    }
  }
  bed(6.127, 0.898, 0.307, 0, 14, '#e1decd')
  bed(6.957, -11.612, -0.29, 0.033, 26, '#858ba6')
  bed(-0.916, -10.912, 0.01, 0.288, 20, '#727fa8')
}

export default {
  homes: { w201629978: house },
  *paint(k) {
    yield* paintYard(k, yard)
    pave(k, drive, 0.016, 'herringbone:#e1cdb1')
    pave(k, porchPath, 0.025, 'stone:#aa906f')
    pave(k, terrace, 0.019, 'stone:#a2967c')
    yield
    storeRoof(k)
    borders(k)
    furniture(k)
  },
} satisfies Place
