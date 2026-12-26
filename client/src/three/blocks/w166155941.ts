import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import {
  along,
  buttress,
  eaves,
  hallRoof,
  hallWindow,
  ketton,
  middle,
  pale,
  parapet,
  worn,
} from './trinityGreatHall'

// Looking east, the Tribune faces the Wren. Looking west from Great
// Court the same run of lights has pinnacles and the lower wall is plain.
// https://www.cambridge2000.com/cambridge2000/html/0006/P6151299.html
// https://www.cambridge2000.com/cambridge2000/html/0004/P4060465.html
// Trinity College Annual Record 2009, pages 53–55, including the three
// hexagonal stages of the lantern and the six Tuscan columns.
// https://www.trin.cam.ac.uk/download/trinity-college-annual-record-2009/?wpdmdl=29302#page=55
type Point = [number, number, number]
const lead = 'metal:#6d767b'

function lantern(k: Kit) {
  const tier = (y: number, h: number, radius: number, paired: boolean) => {
    const face = radius * Math.cos(Math.PI / 6)
    k.cyl(0, y + h / 2, 0, radius, radius, h, 'leaded:#676f75', 6, 0, Math.PI / 6)
    for (let i = 0; i < 6; ++i)
      k.at(0, y, 0, (i * Math.PI) / 3, () => {
        k.box(radius / 2, h / 2, face, 0.145, h, 0.177, lead)
        if (paired) {
          k.box(0, h / 2, face + 0.047, 0.067, h, 0.092, lead)
          k.box(0, 1.981, face + 0.065, radius, 0.117, 0.112, lead)
        }
        // Pointed heads in the dark cladding of each stage.
        const n = paired ? 2 : 1
        for (let j = 0; j < n; ++j) {
          const x = (j / n - 0.5) * radius,
            w = radius / n
          const a: Point = [x + w / 2, h, face + 0.029]
          k.tri(a, [x, h, a[2]], [x, h - w * 0.56, a[2]], lead)
          k.tri(a, [x + w, h - w * 0.56, a[2]], [x + w, h, a[2]], lead)
        }
      })
    k.cyl(0, y + h, 0, radius + 0.141, radius + 0.141, 0.187, lead, 6, 0, Math.PI / 6)
  }
  tier(17.546, 3.634, 1.467, true)
  tier(21.18, 1.847, 1.134, false)
  tier(23.027, 1.55, 0.783, false)
  k.cyl(0, 24.994, 0, 0.159, 0.908, 0.802, lead, 6, 0, Math.PI / 6)
  k.cyl(0, 26.42, 0, 0.027, 0.084, 2.181, 'metal:#9d8049', 6)
  k.cyl(0, 25.602, 0, 0.147, 0.201, 0.257, 'metal:#d6b665', 6)
  k.box(0, 27.242, 0, 1.236, 0.042, 0.049, lead)
  k.tri([-0.861, 27.24, 0], [-0.479, 27.04, 0], [-0.479, 27.446, 0], lead)
  k.box(0.519, 27.242, 0, 0.265, 0.329, 0.053, 'metal:#c8aa64')
}

function niche(k: Kit, x: number, radius: number, spring: number) {
  const back = 'stone:#c7ad85'
  const step = Math.PI / 10
  const point = (a: number, r: number, z: number): Point => [x + r * Math.cos(a), spring + r * Math.sin(a), z]
  panel(k, x, (spring + 0.46) / 2, 0.154, radius * 2, spring - 0.46, back)
  for (let i = 0; i < 10; ++i) {
    const a = point(i * step, radius, 0.154),
      b = point((i + 1) * step, radius, 0.154)
    const c = point((i + 1) * step, radius + 0.154, 0.246),
      d = point(i * step, radius + 0.154, 0.246)
    k.tri([x, spring, 0.154], a, b, back)
    k.tri(a, d, c, pale)
    k.tri(a, c, b, pale)
  }
  k.box(x, spring, 0.121, 2 * radius + 0.266, 0.126, 0.173, worn)
}

function tribune(k: Kit) {
  // Capped pediment between the two narrower arches. The paired middle
  // columns stand just clear of each blind recess.
  k.box(0, 0.097, 0.068, 11.43, 0.714, 0.302, worn)
  k.box(0, 5.088, 0.085, 11.276, 0.566, 0.459, ketton)
  k.box(0, 4.782, 0.115, 11.45, 0.137, 0.525, pale)
  k.box(0, 5.441, 0.119, 11.53, 0.188, 0.551, pale)
  niche(k, 0, 1.297, 3.236)
  for (const s of [-1, 1]) {
    niche(k, s * 3.297, 0.978, 3.275)
    for (const d of [1.644, 4.807, 5.276]) {
      const x = s * d
      k.box(x, 0.504, 0.084, 0.454, 0.323, 0.347, pale)
      k.cyl(x, 2.655, 0.079, 0.157, 0.188, 4.058, ketton, 8)
      k.box(x, 4.589, 0.127, 0.486, 0.195, 0.439, pale)
    }
    k.box(s * 1.153, 5.995, 0.264, 2.696, 0.182, 0.422, pale, 0, 0, -s * 0.405)
  }
  k.tri([-2.376, 5.474, 0.318], [2.376, 5.474, 0.318], [0, 6.501, 0.318], worn)
}

function range(k: Kit, w: number, east: boolean) {
  const sign = east ? 1 : -1
  // The first bay straddles the boundary with the narrower Screens way.
  // Its window is on w681114797. The other four end at the oriel.
  const span = (w - 0.754) / 4
  k.box(0, 0.595, 0.018, w, 1.958, 0.166, 'stone:#ddd3bd')
  k.box(0, 1.562, 0.04, w + 0.017, 0.148, 0.243, worn, 0.164)
  k.box(0, 5.604, 0.061, w, 0.119, 0.281, pale)
  for (let i = 0; i < 4; ++i) {
    const post = sign * (w / 2 - (i + 1) * span - 0.124)
    buttress(k, post, east, !east && i < 2)
    hallWindow(k, post + (sign * span) / 2, 2.817, 4)
  }
  if (east) {
    k.box(-3.184, 0.785, 0.109, 0.921, 0.908, 0.061, '#39332c')
    for (let i = -2; i <= 2; i++) k.box(-3.184 + i * 0.149, 0.789, 0.158, 0.032, 0.923, 0.039, lead)
  } else k.at(2.64, 0, 0, 0, () => tribune(k))
  parapet(k, w)
}

function oriel(k: Kit, w: number) {
  k.box(0, 0.965, 0.018, w + 0.055, 2.898, 0.204, 'stone:#e3d9c5')
  k.box(0, 2.352, 0.092, w + 0.105, 0.174, 0.242, pale)
  hallWindow(k, 0, w - 0.295, w > 2.41 ? 3 : 2, true)
  k.box(0, 10.996, 0.089, w + 0.131, 0.175, 0.334, pale)
  parapet(k, w, true)
}

export default {
  id: 'w166155941',
  name: 'Trinity College · Great Court Hall and lantern',
  view: [-63, -322, -87.37, -323.93, 9.4],
  wall: ketton,
  roof: 'metal:#8d9497',
  eaves,
  // Keep a level lead deck across each projecting oriel. The gable
  // follows the long walls and ignores the mapped roof:levels=0.
  roofRise: 0,
  facade: () => true,
  extra(k, { points: p }) {
    hallRoof(k, p[2], p[4], p[17], p[12], false)
    const [x, z] = middle(middle(p[2], p[4]), middle(p[17], p[12]))
    k.at(x - 0.211, 0, z + 1.238, 1.403, () => lantern(k))
    along(k, p[12], p[10], (w) => range(k, w, true))
    along(k, p[19], p[17], (w) => range(k, w, false))
    for (const i of [10, 9, 8, 7, 6, 0, 23, 22, 21, 20])
      along(k, p[i], p[(i + p.length - 1) % p.length], (w) => oriel(k, w))
    // The narrower end lights return to the Lodge and Nevile's north range.
    for (const east of [true, false])
      along(k, east ? p[5] : p[2], east ? p[4] : p[0], (w) => {
        hallWindow(k, 0, w - 0.87, 3)
        buttress(k, (east ? 1 : -1) * (w / 2 - 0.143), east)
        parapet(k, w)
      })
  },
} satisfies BuildingDetail
