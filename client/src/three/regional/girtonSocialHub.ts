import type { Feature, Vec2 } from '../../geo'
import { bistro, counter, lining, shelves } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { bamboo } from './churchillGlass'
import { shedLight } from './girtonDormers'
import { diaper, dormer, oxblood, pointed, russet, sash, terra, tiles } from './girtonJoinery'
import { chair } from './girtonReading'
import { ranges } from './girtonWaterhouse'
import { pitched, sheet } from './placeParts'
import { glass, hole, level, pierced, quad, type Hole } from './wychfieldParts'

// The west side of Cloister Court has two eaves levels. The lower range
// looks onto the terrace. The upper gable rises between tall chimneys.
// https://www.cambridge2000.com/cambridge2000/html/0006/P6041096.html
// https://www.girton.cam.ac.uk/news/cloister-court-plaque
const low = 7.26,
  high = 9.48,
  roof = 13.38
const oak = '#ba895e',
  eggshell = '#f2e9d7',
  cream = 'render:#fff0db',
  metal = 'metal:#49413a'

// The college's current dining masthead looks along the pale floor from
// two tables to a counter. Only the part visible through the windows.
// https://www.girton.cam.ac.uk/dining-and-socialising
function cafe(k: Kit, w: number) {
  lining(k, w, 3.093, 6.82, cream, '#d7aa76')
  for (let i = 0; i < 30; i++) {
    const z = -0.106 - i * 0.223
    sheet(
      k,
      [
        [-w / 2, 0.008, z - 0.1115],
        [-w / 2, 0.008, z + 0.1115],
        [w / 2, 0.008, z + 0.1115],
        [w / 2, 0.008, z - 0.1115],
      ],
      i % 3 ? 'matte:#debb8b' : 'matte:#e6c594'
    )
  }
  for (const [x, z, tilt, seat] of [
    [0.469, -1.944, 0.154, '#848182'],
    [0.496, -4.22, -0.118, '#a83a3d'],
  ] as const)
    k.at(x, 0, z, tilt, () => {
      k.cyl(0, 0.025, 0, 0.317, 0.339, 0.047, metal, 10)
      k.cyl(0, 0.387, 0, 0.046, 0.041, 0.694, metal, 8)
      k.cyl(0, 0.744, 0, 0.529, 0.529, 0.052, eggshell, 20)
      for (let i = 0; i < 3; i++) {
        const angle = (i * Math.PI * 2) / 3 - 0.431
        k.at(-0.746 * Math.sin(angle), 0, -0.746 * Math.cos(angle), angle, () =>
          chair(k, i === 1 ? '#817570' : seat, '#d1b591')
        )
      }
      k.cyl(0.17, 0.786, 0.144, 0.078, 0.072, 0.024, eggshell, 8)
      k.cyl(0.17, 0.834, 0.144, 0.048, 0.037, 0.082, eggshell, 8)
    })
  for (const [x, z, tilt, seat] of [
    [-2.731, -2.363, 0.29, '#7b7575'],
    [4.27, -1.38, -0.16, '#9d333a'],
    [4.08, -5.42, 0.56, '#696b70'],
  ] as const)
    k.at(x, 0, z, tilt, () => bistro(k, eggshell, seat))
  for (const x of [-3.73, -1.06, 2.22, 5.23]) {
    k.cyl(x, 0.226, -0.708, 0.224, 0.155, 0.452, '#413d34', 8)
    bamboo(k, [x, 0.45, -0.708], 1.145, x * 12, 4)
  }
  for (const z of [-0.911, -3.42, -6.43]) {
    k.box(-1.51, 1.544, z, 0.293, 3.11, 0.293, cream)
    k.box(-1.51, 0.39, z, 0.319, 0.787, 0.319, 'honedStone:#bfa68c')
  }
  k.at(-w / 2 + 0.043, 0, -2.617, Math.PI / 2, () => {
    for (const side of [-1, 1]) {
      const x = side * 0.86
      k.box(x, 1.541, 0.012, 1.09, 0.819, 0.071, oak)
      quad(k, x - 0.501, x + 0.501, 1.179, 1.911, 0.051, '#bdad6b')
      quad(k, x - 0.459, x + 0.401, 1.264, 1.54, 0.053, side === 1 ? '#779260' : '#998058')
      quad(k, x - 0.294, x - 0.165, 1.321, 1.793, 0.055, '#666240')
    }
  })
  k.at(-3.38, 0, -5.045, 0, () => {
    counter(k, 3.72, oak, '#4d4137')
    for (let i = -18; i <= 18; i++) k.box(i * 0.096, 0.493, 0.306, 0.04, 0.724, 0.032, '#e3bd98')
    k.at(-0.65, 0, -1.508, 0, () => shelves(k, 1.78, '#765741', ['#9d3536', '#434c43', '#dec998'], 4))
    k.box(1.11, 1.915, -1.613, 0.941, 0.738, 0.089, '#242521')
    for (let j = 0; j < 5; j++)
      quad(k, 0.772, 1.39 - 0.036 * (j % 3), 1.761 + j * 0.084, 1.779 + j * 0.084, -1.564, '#d9cdb9')
    for (const x of [-1.28, -0.144, 1.027]) {
      k.cyl(x, 2.682, -0.246, 0.01, 0.01, 0.866, metal, 5)
      k.cyl(x, 2.156, -0.246, 0.068, 0.203, 0.216, '#503e33', 10)
      k.cyl(x, 2.038, -0.246, 0.193, 0.19, 0.029, 'light:#ffe2a1', 10)
    }
  })
}

// A narrow single-leaf door meets the middle of w155223798. The three
// neighbouring windows each side look into the cafe, with the door shut.
// https://www.accessable.co.uk/girton-college/access-guides/social-hub
function terrace(k: Kit, w: number, base: number) {
  const door = hole(0.12, 0.962, 0.258, 2.313, 0.197)
  const windows = [-4.777, -3.449, -2.027, 1.409, 3.146, 4.88].map((x) => hole(x, 0.868, 0.792, 2.06, 0.205))
  const upper = [-4.759, -2.43, 1.44, 3.08, 4.873].map((x) => hole(x, 0.894, 4.11, 1.845, 0.174))
  pierced(k, [-w / 2, w / 2], [base, low], [door, ...windows, ...upper], russet)
  const reveals = [door, ...windows].map(({ l, r, y, Y }) => ({ l: -r, r: -l, y, Y, deep: 0.044 }))
  k.at(0, 0, -0.243, Math.PI, () => pierced(k, [0.154 - w / 2, w / 2 - 0.154], [0.258, 3.36], reveals, cream))
  k.at(0, 0.258, -0.238, 0, () => cafe(k, w - 0.31))
  for (const g of [door, ...windows]) {
    glass(k, g, -0.196, { frame: '#cfc5b7', bar: 0.064, bars: [0.74], tint: 'plateGlass:#aababf' })
    k.box((g.l + g.r) / 2, g.y - 0.052, 0.041, g.r - g.l + 0.129, 0.108, 0.223, terra)
  }
  k.box(door.r - 0.17, 1.358, -0.041, 0.039, 0.439, 0.148, metal)
  k.box(0.12, 0.054, 0.147, 1.232, 0.192, 0.297, 'honedStone:#cfb99a')
  k.box(0.12, 1.214, -0.162, 0.948, 0.074, 0.043, 'metal:#c6bba9')
  k.box(0.12, 2.689, 0.013, 1.17, 0.142, 0.269, terra)
  upper.forEach((g, i) => sash(k, g, 1, 15 + i, 0.092))
  k.box(0, 3.67, 0.048, w, 0.118, 0.195, diaper)
  k.box(-3.212, 3.521, -0.33, 5.315, 0.23, 1.044, 'metal:#787979')
  dormer(k, -3.394, low, 1.842)
  gable(k, 3.02, w / 2 - 3.02, low, 13.39, 2)
}

function gable(k: Kit, x: number, b: number, y: number, peak: number, n: number) {
  const r = peak - y,
    a = n === 1 ? 0.57 : 0.87,
    shelf = r * (1 - a / b)
  k.at(x, y, 0.164, 0, () => {
    const panes = Array.from({ length: n }, (_, i) =>
      hole((i - (n - 1) / 2) * 0.936, n === 1 ? 0.723 : 0.613, 0.41, n === 1 ? 1.51 : 1.714, 0.167)
    )
    if (n === 2) panes.push(hole(0, 0.66, 2.895, 1.238, 0.169))
    pierced(k, [-a, a], [0, shelf], panes, russet)
    panes.forEach((g, j) => sash(k, g, 1, 15 + j, n === 1 ? 0.262 : 0))
    sheet(
      k,
      [
        [-a, shelf, 0],
        [a, shelf, 0],
        [0, r, 0],
      ],
      russet
    )
    for (const s of [-1, 1]) {
      const l = s > 0 ? a : -b,
        h = s > 0 ? b : -a
      sheet(
        k,
        [
          [l, 0, 0],
          [h, 0, 0],
          [s * a, shelf, 0],
        ],
        russet
      )
      const pitch = Math.atan2(r, b)
      k.box((s * b) / 2, r / 2, 0.088, Math.hypot(b, r) + 0.28, 0.164, 0.131, terra, 0, 0, -s * pitch)
      k.box((s * b) / 2, r / 2, -2.84, Math.hypot(b, r), 0.16, 5.72, tiles, 0, 0, -s * pitch)
    }
    k.rod(0, r, 0.071, 0, r, -5.62, 0.085, oxblood, 6)
  })
}

function stack(k: Kit, x: number, y: number) {
  k.at(x, 0, 0, 0, () => {
    k.box(0, 4.819, 0.043, 1.518, 9.812, 0.172, russet)
    k.box(0, 7.916, 0.101, 1.503, 6.071, 0.288, diaper)
    for (const s of [-1, 1]) k.box(s * 0.685, 2.47, 0.079, 0.152, 5.104, 0.175, terra)
    k.box(0, (10.495 + y) / 2, -0.046, 1.344, y - 10.495, 0.722, diaper)
    for (const side of [-1, 1])
      k.box(side * 0.734, 10.04, 0.072, 0.316, 1.88, 0.389, diaper, 0, 0, side * 0.222)
    for (const h of [10.348, 14.895, y - 0.17]) k.box(0, h, -0.044, 1.62, 0.194, 0.858, terra)
    for (let i = -1; i <= 1; i++) {
      k.box(i * 0.419, 14.676, 0.328, 0.19, 0.337, 0.22, oxblood)
      k.cyl(i * 0.439, y + 0.041, -0.081, 0.135, 0.173, 0.254, terra, 7)
    }
  })
}

function tall(k: Kit, w: number, base: number, i: number) {
  const openings: Hole[] = []
  function light(x: number, width: number, y: number, height: number, n = 1) {
    const g = hole(x, width, y, height, 0.196)
    openings.push(g)
    sash(k, g, n, i + openings.length, height > 3 ? 0.439 : 0.236)
  }
  if (i === 3) {
    light(0, 1.127, 0.712, 3.911)
    for (const s of [-1, 1]) light(s * 1.478, 0.703, 0.716, 3.906)
    light(0, 2.266, 5.853, 1.857, 3)
    pointed(k, 0, 7.91, 2.468, 0.378, terra, 0.108, 0.115, false)
    gable(k, 0, w / 2, high, 13.532, 1)
  } else if (i === 1) {
    // Tower Wing covers the left end.
    for (const x of [-0.501, 3.966]) {
      light(x, 1.094, 0.789, 3.61)
      light(x, 0.738, 5.74, 1.739)
      shedLight(k, x, high, 1.95, 3)
    }
    stack(k, 1.58, 15.377)
    k.at(4.914, 0, -4.619, 0, () =>
      pitched(k, { w: 10.614, d: 4.616, eaves: high, ridge: roof, finish: tiles, wall: russet, trim: terra })
    )
  } else {
    for (const x of [0.269, 1.774]) light(x, 0.847, 0.726, 3.786)
    light(1.092, 1.992, 5.747, 1.768, 3)
    stack(k, -1.376, 15.12)
    shedLight(k, 1.163, high, 2.19, 3)
  }
  pierced(k, [-w / 2, w / 2], [base, high], openings, russet)
  for (const h of [0.393, 5.104, 5.328, high - 0.117])
    k.box(0, h, 0.046, w, 0.122, 0.165, h === 5.104 ? oxblood : terra)
}

export function westRange(k: Kit, site: Feature) {
  // Between the pitches, the survey shows a flat return at 10.1 m.
  // End the sheet below the ridge so it cannot cross the lower dormers.
  const p = site.points
  function along(i: number, t: number): Vec2 {
    const [x, z] = p[i],
      [u, v] = p[i + 1]
    return [x + t * (u - x), z + t * (v - z)]
  }
  level(k, [along(14, 0.699), ...p.slice(15), p[0], along(0, 0.49)], 10.1, 'metal:#786b60')
  return ranges(k, site, {
    eaves: 10.1,
    cap: low,
    ridge: 13.9,
    wall: russet,
    cover: tiles,
    // Keep the rear door and its approach on w155223782.
    bays: { 16: 3, 18: 3, 22: 'wwd' },
    roofs: [
      [16, 10, -0.03, 0, 0, 3.4],
      [22, 6, 0, 0, 0, 2.6],
    ],
    side(k, { w }, base, i) {
      if (i >= 14) return false
      if (i === 0) {
        // The short turret behind the ridge is just visible to the left
        // of the tall stack. It also appears in the college aerial.
        k.at(-3.326, 0, -2.728, 0, () => {
          k.cyl(0, 11.75, 0, 2.564, 2.564, 3.43, russet, 8)
          k.cyl(0, 13.44, 0, 2.65, 2.661, 0.282, terra, 8)
          k.cyl(0, 14.85, 0, 0.731, 2.799, 2.751, tiles, 8)
          k.cyl(0, 16.229, 0, 0.657, 0.841, 0.296, '#ddd4c6', 8)
          k.cyl(0, 17.12, 0, 0.025, 0.773, 1.54, 'metal:#565654', 8)
        })
      }
      if (i === 7) {
        terrace(k, w, base)
        const d = 4.868,
          run = (w + 14.056) / 2
        k.at(7.018, 0, -d, 0, () => {
          pitched(k, { w: run, d, eaves: low, ridge: roof, finish: tiles, wall: russet, trim: oxblood })
          for (const x of [-run + 0.287, run - 2.182]) {
            k.box(x, roof + 0.338, 0, 0.748, 2.111, 0.621, diaper)
            k.box(x, roof + 1.444, 0, 0.831, 0.174, 0.74, terra)
          }
        })
      } else if (i === 1 || i === 3 || i === 5) tall(k, w, base, i)
      else if (i === 9 || i === 11 || i === 13) {
        const n = i === 13 ? 1 : 2
        const openings: Hole[] = []
        for (let j = 0; j < n; j++) {
          const x = ((j + 0.5 - n / 2) * w) / n
          for (const y of [0.744, 4.318]) {
            const pane = hole(x, 0.987, y, 1.896, 0.192)
            openings.push(pane)
            sash(k, pane, 1, 31 + i + j, 0.164)
          }
          if (i === 11) dormer(k, x, low, 1.479)
        }
        pierced(k, [-w / 2, w / 2], [base, low], openings, russet)
        k.box(0, 3.683, 0.038, w, 0.163, 0.149, diaper)
      } else quad(k, -w / 2, w / 2, base, i <= 6 ? high : low, 0, russet)
      return true
    },
  })
}
