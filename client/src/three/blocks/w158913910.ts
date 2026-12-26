import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { iron, russet, sides, worn } from './johnsOldCourts'
import type { BuildingDetail } from './types'

// Five separate upstands in folded brown copper occupy the west end.
// The bright plant and original tiled kitchen remain at the other end.
// https://architecturetoday.co.uk/old-meets-new-mcw-st-johns-college-cambridge/
// https://mcwarchitects.com/work/st-johns-college/
// https://www.iqglassuk.com/news/large-venting-rooflights-installed-at-cambridge-university/bp739/
const copper = 'metal:#765448',
  dark = 'metal:#4a3936',
  wallTop = 3.405
type Point = [number, number, number]

function rooflight(k: Kit, x: number, w: number, wide: boolean) {
  const y = wide ? 4.832 : 5.163,
    z = wide ? 5.478 : 4.954
  // The glass is tapered in plan. A shallower sweep at the foot of
  // each slope gives the characteristic change of pitch at the seams.
  function ring(cx: number, cz: number, height: number, r: number, d: number, taper: number): Point[] {
    return [
      [cx - r + taper, height, cz - d],
      [cx + r - taper, height, cz - d],
      [cx + r, height, cz + d],
      [cx - r, height, cz + d],
    ]
  }
  const foot = ring(x, 5.133, 3.518, w / 2 - 0.042, 4.309, 0)
  const knee = ring(x, 5.217, 3.849, w / 2 - 0.752, 3.418, 0.075)
  const top = ring(x, z, y, wide ? 1.834 : 1.347, wide ? 1.465 : 1.216, 0.226)
  const glass = ring(x, z, y + 0.093, wide ? 1.578 : 1.092, wide ? 1.246 : 0.977, 0.226)
  function strip(a: Point, b: Point, c: Point, d: Point, finish: string) {
    const uv = (p: Point): [number, number] => [p[0], p[2]]
    k.tri(a, b, c, finish, [uv(a), uv(b), uv(c)])
    k.tri(a, c, d, finish, [uv(a), uv(c), uv(d)])
  }
  function seam(a: Point, b: Point, t: number): Point {
    return [a[0] + t * (b[0] - a[0]), a[1] + 0.023, a[2] + t * (b[2] - a[2])]
  }
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    strip(top[i], top[j], glass[j], glass[i], dark)
    for (const [a, b] of [
      [foot, knee],
      [knee, top],
    ]) {
      strip(a[i], a[j], b[j], b[i], copper)
      for (let n = 1; n <= 6; n++) {
        const t = n / 7
        strip(
          seam(a[i], a[j], t),
          seam(a[i], a[j], t + 0.008),
          seam(b[i], b[j], t + 0.012),
          seam(b[i], b[j], t),
          dark
        )
      }
    }
  }
  strip(glass[0], glass[1], glass[2], glass[3], 'glass:#818e98')
}

function plant(k: Kit) {
  for (const [x, z, w, d, h] of [
    [40.718, 2.813, 7.347, 2.858, 1.687],
    [42.202, 7.019, 5.557, 2.394, 1.335],
  ]) {
    k.box(x, wallTop + h / 2, z, w, h, d, 'metal:#999a93')
    k.box(x, wallTop + h, z, w + 0.103, 0.123, d + 0.103, 'metal:#c2c4c0')
    for (let j = 0; j < 6; j++) k.box(x, wallTop + 0.287 + j * 0.139, z + d / 2, w - 0.48, 0.066, 0.069, iron)
    for (const s of sides) k.cyl(x + s * w * 0.246, wallTop + h + 0.094, z, 0.867, 0.867, 0.109, iron, 10)
  }
  for (const z of [0.78, 9.332]) {
    k.box(40.97, 4.032, z, 10.136, 1.297, 0.153, iron)
    for (const y of [3.824, 4.351, 4.701]) k.box(40.97, y, z, 10.196, 0.085, 0.196, 'metal:#777a79')
  }
}

function kitchen(k: Kit) {
  const tile = 'slate:#a98c6e'
  k.box(55.725, 3.761, 4.914, 19.201, 0.805, 8.618, russet)
  for (const s of sides) {
    k.box(55.725, 6.172, 4.914 + s * 2.155, 19.408, 0.133, 5.976, tile, s * 0.746)
    const x = 55.725 + s * 9.6
    k.tri([x, 4.106, 0.605], [x, 4.106, 9.223], [x, 8.186, 4.914], russet, [
      [0, 0],
      [8.618, 0],
      [4.309, 4.08],
    ])
    k.box(x, 5.375, 4.914, 0.156, 1.637, 1.185, iron)
    for (let j = 0; j < 5; j++) k.box(x, 4.74 + j * 0.295, 4.914, 0.182, 0.098, 1.169, 'metal:#827664')
  }
  k.box(55.725, 8.206, 4.914, 19.495, 0.163, 0.226, worn)
  for (const x of [54.31, 60.036]) {
    k.box(x, 6.479, 7.198, 0.729, 0.992, 1.011, iron)
    k.box(x, 6.985, 7.198, 0.876, 0.074, 1.197, 'metal:#ada8a0', 0.073)
  }
  // Lower link and the old flue by the turn in Kitchen Lane.
  k.box(68.111, 4.031, 4.215, 5.718, 1.367, 7.389, russet)
  k.box(68.111, 4.726, 4.215, 5.826, 0.09, 7.489, iron)
  k.box(67.116, 6.548, 6.914, 1.529, 4.393, 1.512, russet)
  k.box(67.116, 8.853, 6.914, 1.718, 0.246, 1.69, worn)
  k.box(81.798, 3.654, 6.361, 20.97, 0.553, 3.525, russet)
  k.box(81.798, 3.989, 6.361, 21.022, 0.137, 3.597, iron)
}

// Threshold on to the raised terrace. The eagle piers stand farther
// west along the path, beyond this building's footprint.
// https://barnesconstruction.co.uk/portfolio/the-community-hub-st-johns-college-cambridge/
function terrace(k: Kit, w: number) {
  const oak = '#b38355'
  k.box(0, 1.439, 0.031, w - 0.135, 3.495, 0.099, 'glass:#51575b')
  k.box(0, 3.186, 0.066, w, 0.243, 0.271, oak)
  k.box(0, 3.387, 0.073, w + 0.083, 0.178, 0.36, copper)
  k.box(0, -0.289, 0.061, w, 0.18, 0.325, 'stone:#c2ab8e')
  for (const x of [-2.945, -1.659, -0.318, 1.012, 2.953]) {
    k.box(x, 1.44, 0.108, 0.085, 3.449, 0.106, iron)
    k.box(x + 0.047, 1.46, 0.142, 0.054, 3.458, 0.087, oak)
  }
  for (const s of sides) k.box(-0.318 + s * 0.106, 1.083, 0.207, 0.023, 0.417, 0.056, iron)
  for (let i = 0; i < 21; i++) k.box(1.984, 0.037 + i * 0.142, 0.149, 1.831, 0.091, 0.079, oak)
}

export default {
  id: 'w158913910',
  name: 'Kitchen Lane dining room roof, St John’s College',
  view: [-79.726, -398.978, -66.888, -423.928, 3.76],
  wall: 'stock:#b99989',
  roof: dark,
  eaves: wallTop,
  roofRise: 0,
  facade(k, { x, z, w }) {
    if (x < -91 && w > 6) terrace(k, w)
    else if (x < -91 || (w > 50 && w < 60)) {
      // The south elevation is the brick boundary of Trinity's green.
      // Keep a tile coping on the stepped returns towards Kitchen Bridge.
      k.box(0, 3.108, 0.019, w, 0.513, 0.091, 'brick:#c5a08e')
      k.box(0, 3.392, 0.056, w + 0.046, 0.093, 0.189, 'slate:#97684d', 0.165)
      if (w > 50) {
        for (const u of [-24.4, -17.5, -10.6, -3.7, 3.2, 10.1, 17, 23.9]) {
          k.box(u, 1.154, 0.061, 0.376, 3.341, 0.153, 'stock:#b8927d')
          k.box(u, 2.83, 0.082, 0.43, 0.101, 0.201, worn)
        }
      }
    } else if (z < -405 && w > 20) {
      // High ventilators only along the narrow service alley.
      for (const u of [-7.662, -2.839, 2.253, 7.456]) {
        k.box(u, 2.851, 0.043, 1.567, 0.627, 0.109, iron)
        for (let i = 0; i < 4; i++)
          k.box(u, 2.645 + i * 0.142, 0.117, 1.509, 0.043, 0.074, 'metal:#8c8779', 0.184)
      }
      k.box(0, 3.378, 0.038, w, 0.126, 0.169, worn)
    }
    return true
  },
  extra(k, b) {
    k.at(-90.75, 0, -447.53, -0.478, () => {
      k.box(18.613, 3.445, 5.129, 34.662, 0.142, 8.759, dark)
      for (let i = 0; i < 5; i++) rooflight(k, 4.849 + i * 6.884, 6.884, i === 0 || i === 3)
      plant(k)
      kitchen(k)
    })
    // JOH024-B at the mapped node on the short east return.
    k.at(-28.62, 0, -412.37, 1.1, () => {
      const y = k.scope === 'district' ? k.ground(0, 0.143) - foundationLevel(b) : 0
      const top = 3.157,
        h = top - y
      k.box(0, y + h / 2, 0.048, 2.536, h + 0.108, 0.104, 'enamel:#535854')
      for (const s of sides) {
        k.box(s * 1.339, y + h / 2, 0.08, 0.153, h + 0.131, 0.184, worn)
        k.box(s * 0.106, y + 1.094, 0.168, 0.032, 0.441, 0.08, iron)
        for (const v of [0.26, h - 0.27]) k.box(s * 1.061, y + v, 0.128, 0.411, 0.069, 0.047, iron)
      }
      k.box(0, y + h / 2, 0.119, 0.061, h, 0.071, iron)
      k.box(0, top + 0.094, 0.057, 3.068, 0.192, 0.224, worn)
    })
  },
} satisfies BuildingDetail
