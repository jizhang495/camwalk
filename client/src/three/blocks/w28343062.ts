import { streetThreshold } from '../coreFrontage'
import { buildingLevel } from '../foundations'
import type { Kit } from '../kit'
import { limestone } from '../limestone'
import { coat, soldiers, type Point } from '../regional/homeFinish'
import { panel, windowGlass } from '../wallPanel'
import { masonry, opening, sheet, stroke } from './botolphMasonry'
import { haddonWest } from './sedgwickNorthRange'
import { courtBrick, courtEnd, museumDoor } from './haddonCourt'
import type { BuildingDetail, Elevation } from './types'

// T. G. Jackson's Downing Street range, Tennis Court Road corner and old court entrance.
// https://maa.cam.ac.uk/files/media/maa_photo_a_lorey_3.jpg
// https://www.artfund.org/explore/museums-and-galleries/university-museum-of-archaeology-and-anthropology
// https://whichmuseum.co.uk/museum/museum-of-archaeology-and-anthropology-cambridge-4224
// https://historicengland.org.uk/listing/the-list/list-entry/1120793
const brick = 'mixedStock:#efd4c6:#bea884:0.69',
  red = 'brick:#efa995',
  stone = 'portland:#ecd7b7',
  trim = '#ceba9b',
  shade = '#82715d'
const iron = 'metal:#3d3834',
  glass = 'glass:#52626d',
  sides = [-1, 1]

function light(k: Kit, x: number, lo: number, hi: number, w: number, n = 2) {
  const y = (lo + hi) / 2,
    h = hi - lo
  k.box(x, y, 0.045, w, h, 0.08, glass)
  for (let i = 0; i <= 2 * n; i++) {
    const u = x + w * (i / (2 * n) - 0.5)
    if (i % 2) k.box(u, y, 0.106, 0.026, h, 0.037, iron)
    else k.box(u, y, 0.113, 0.135, h + 0.14, 0.204, stone)
  }
  const rows = Math.round(h / 0.446)
  for (let i = 1; i < rows; i++) k.box(x, lo + (h * i) / rows, 0.112, w, 0.027, 0.042, iron)
  k.box(x, lo + h * 0.58, 0.129, w, 0.119, 0.206, trim)
  k.box(x, hi + 0.074, 0.107, w + 0.34, 0.169, 0.232, stone)
  k.box(x, lo - 0.072, 0.128, w + 0.31, 0.143, 0.308, trim)
}

function arch(k: Kit, x: number, y: number, r: number, fill: string) {
  for (let i = 0; i < 13; i++) {
    const a = ((i + 0.5) * Math.PI) / 13
    const point = (v: number): [number, number, number] => [x + r * Math.cos(v), y + r * Math.sin(v), 0.116]
    k.tri([x, y, 0.116], point((i * Math.PI) / 13), point(((i + 1) * Math.PI) / 13), fill)
    const key = i % 3 === 0
    k.box(
      x + (r + 0.124) * Math.cos(a),
      y + (r + 0.124) * Math.sin(a),
      0.126,
      key ? 0.374 : 0.275,
      (r + 0.13) * 0.244,
      key ? 0.366 : 0.257,
      key ? stone : red,
      0,
      0,
      a
    )
    if (i % 2 === 0 && fill.startsWith('glass:'))
      k.rod(x, y, 0.138, x + r * 0.99 * Math.cos(a), y + r * 0.99 * Math.sin(a), 0.138, 0.019, iron)
  }
}

function roundWindow(k: Kit, x: number, y: number, r: number) {
  for (const [s, z, color] of [
    [1.29, 0.123, shade],
    [1.19, 0.18, stone],
    [1, 0.241, glass],
    [0.47, 0.275, iron],
  ] as const)
    k.cyl(x, y, z, r * s, r * s, 0.087, color, 32, Math.PI / 2)
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6,
      c = Math.cos(a),
      s = Math.sin(a)
    k.rod(x, y, 0.295, x + r * c, y + r * s, 0.295, 0.024, iron)
    k.ball(x + r * 1.19 * c, y + r * 1.19 * s, 0.24, 0.094, 0.094, 0.081, trim)
  }
}

// Tennis Court Road. Chadwick's 2013 view shows the third oculus behind
// the sign in 2023. Measure south from the Downing Street corner.
const plum = 'mixedStock:#a8a8ac:#847d6d:0.69'
const worn = limestone('#a7977b', 0.28)
const band = limestone('#baac8f', 0.11)
const soffit = limestone('#846d56', 0.56)
const coping = limestone('#6f6b58', 0.47)
const archSpacing = 2.35

function oculus(k: Kit, x: number) {
  const y = 5.36
  const point = (i: number, r: number, z: number): Point => {
    const a = (i * Math.PI) / 12
    return [x + r * Math.cos(a), y + r * Math.sin(a), z]
  }
  // Recess the dark light into the splayed limestone ring. The iron
  // cross and the inner rim are visible against the sky reflection.
  for (let i = 0; i < 24; i++) {
    const a = point(i, 0.583, 0.044)
    const b = point(i + 1, 0.583, 0.044)
    const c = point(i, 0.633, 0.143)
    const d = point(i + 1, 0.633, 0.143)
    const e = point(i, 0.765, 0.157)
    const f = point(i + 1, 0.765, 0.157)
    k.tri([x, y, 0.044], a, b, 'glass:#263133')
    sheet(k, a, c, d, b, soffit)
    sheet(k, c, e, f, d, band)
    sheet(k, e, point(i, 0.794, 0.016), point(i + 1, 0.794, 0.016), f, worn)
    for (const r of [0.309, 0.548]) {
      const [u, v] = point(i, r, 0)
      const [p, q] = point(i + 1, r, 0)
      stroke(k, u, v, p, q, 0.069, 0.042, '#282826')
    }
    if (i % 3 === 0) stroke(k, x, y, a[0], a[1], 0.076, i % 6 === 0 ? 0.044 : 0.026, '#282826')
  }

  // Paired short swags below the light. A coarse leaf profile suffices
  // here, as only the silhouette is clear in the oblique views.
  for (const s of sides) {
    for (let i = 0; i < 6; i++) {
      const t = (i + 0.5) / 6
      const u = x + s * (0.128 + t * 0.819)
      const v = y - 0.89 - 0.175 * Math.sin(t * Math.PI) + t * 0.329
      k.box(u, v, 0.125, 0.174, i % 2 ? 0.162 : 0.116, 0.201, i % 2 ? worn : band, 0, 0, s * (t - 0.3) * 1.5)
    }
    k.box(x + s * 0.91, y - 0.295, 0.099, 0.115, 0.541, 0.176, worn)
    k.cyl(x + s * 0.91, y, 0.13, 0.124, 0.088, 0.135, band, 6)
  }
  k.box(x, y - 0.91, 0.125, 0.197, 0.273, 0.207, band, 0, 0, Math.PI / 4)
  k.box(x, y + 0.809, 0.116, 0.185, 0.243, 0.228, band)
  k.box(x, y + 0.956, 0.087, 1.837, 0.091, 0.232, worn)
}

function arcadeArch(k: Kit, x: number, backing: string) {
  const spring = 2.103
  const radius = 0.861
  const point = (i: number, dr: number, z: number): Point => {
    const a = (i * Math.PI) / 12
    return [x + (radius + dr) * Math.cos(a), spring + (radius + dr) * Math.sin(a), z]
  }
  panel(k, x, spring / 2, 0.032, 2 * radius, spring, backing)
  for (let i = 0; i < 12; i++) {
    const a = point(i, 0, 0.032)
    const b = point(i + 1, 0, 0.032)
    const c = point(i, 0, 0.251)
    const d = point(i + 1, 0, 0.251)
    const e = point(i, 0.163, 0.251)
    const f = point(i + 1, 0.163, 0.251)
    k.tri([x, spring, 0.032], a, b, backing)
    sheet(k, a, c, d, b, soffit)
    sheet(k, c, e, f, d, i % 3 === 1 ? band : worn)
    sheet(k, e, point(i, 0.195, 0.016), point(i + 1, 0.195, 0.016), f, soffit)
    if (i > 0 && i % 3 === 0) {
      // The keystone rises to the string without narrowing the opening.
      const crown = i === 6
      const [u, v] = point(i, crown ? 0.128 : 0.091, 0)
      k.box(u, v, 0.246, crown ? 0.273 : 0.193, 0.136, 0.077, band, 0, 0, (i * Math.PI) / 12)
    }
  }
  for (const s of sides) k.box(x + s * 0.918, spring / 2, 0.122, 0.116, spring, 0.201, soffit)
  k.box(x, 1.91, 0.049, 1.721, 0.096, 0.048, soffit)
}

function arcade(k: Kit, h: number) {
  const middle = 16.88
  const flank = archSpacing * 1.5
  const ironwork = 'metal:#332f2d'
  for (let i = 0; i < 3; i++) {
    const x = middle + (i - 1) * archSpacing
    oculus(k, x)
    arcadeArch(k, x, ['glass:#665c4b', limestone('#c9a97a', 0.19), '#6a4c32'][i])
    if (i === 0) {
      for (let j = -3; j <= 3; j++) panel(k, x + 0.23 * j, 1.339, 0.049, 0.032, 1.111, ironwork)
      for (let j = 0; j < 4; j++) panel(k, x, 0.791 + 0.349 * j, 0.053, 1.72, 0.038, ironwork)
    }
    if (i < 2) {
      k.box(x, 0.342, 0.087, 1.72, 0.802, 0.161, plum)
      k.box(x, 0.745, 0.103, 1.721, 0.082, 0.197, worn)
    } else {
      for (const s of sides) k.box(x + 0.766 * s, 0.942, 0.08, 0.142, 1.914, 0.071, '#37261c')
      for (let j = -4; j <= 4; j++) panel(k, x + j * 0.15, 0.929, 0.045, 0.012, 1.861, '#38261d')
      k.ball(x + 0.46, 1.021, 0.109, 0.054, 0.054, 0.064, 'metal:#ad8e59')
    }
  }
  for (let i = 0; i <= 3; i++) {
    const u = middle - flank + i * archSpacing
    k.box(u, 0.921, 0.117, 0.56, 2.074, 0.264, plum)
    k.box(u, 0.309, 0.152, 0.663, 0.817, 0.352, plum)
    for (const y of [0.716, 1.994, 2.132]) k.box(u, y, 0.161, 0.708, 0.087, 0.377, worn)
    k.box(u, 2.066, 0.139, 0.621, 0.137, 0.304, band)
  }
  for (const s of sides) {
    const x = middle + s * flank
    k.cyl(x, h / 2, 0.383, 0.045, 0.045, h, ironwork, 8)
    for (const y of [0.82, 2.51, 4.26, 6.01, 7.76]) k.box(x, y, 0.278, 0.129, 0.043, 0.286, ironwork)
  }
}

function projectingPier(k: Kit, x: number, width: number, south: boolean) {
  k.box(x, 3.625, 0.143, width, 7.59, 0.333, plum)
  for (const s of sides) {
    const u = x + s * (width / 2 - 0.079)
    k.box(u, 3.734, 0.241, 0.159, 7.46, 0.154, 'brick:#cb9777')
    for (const y of [0.835, 3.39, 4.71, 6.81]) k.box(u, y, 0.254, 0.235, 0.194, 0.191, band)
  }
  k.box(x, 0.834, 0.225, width + 0.101, 0.106, 0.357, worn)
  k.box(x, 3.271, 0.225, width + 0.101, 0.11, 0.357, coping)
  // The near pier is blind. Only the broader pier has the slit and
  // small round-headed light visible beyond the rainwater pipe.
  if (!south) return
  for (const y of [4.201, 6.657, 7.482]) k.box(x, y, 0.225, width + 0.101, 0.139, 0.357, band)
  k.box(x, 3.775, 0.333, 0.611, 0.534, 0.081, band)
  panel(k, x, 3.739, 0.383, 0.355, 0.412, '#322e29')
  k.box(x, 3.959, 0.357, 0.934, 0.117, 0.172, band)
  k.box(x, 6.995, 0.326, 1.522, 0.706, 0.078, band)
  panel(k, x, 6.919, 0.383, 0.746, 0.548, 'glass:#373737')
  k.cyl(x, 7.187, 0.377, 0.371, 0.371, 0.032, 'glass:#373737', 16, Math.PI / 2)
  for (const s of sides) k.box(x + s * 0.156, 7.02, 0.399, 0.035, 0.793, 0.045, iron)
}

function southBays(k: Kit, start: number, end: number) {
  const w = end - start
  const bay = w / 3
  const centres = [-bay, 0, bay]
  const holes = centres.map((x) => opening(x, 1.947, 3.467, 6.194, 0.146))
  k.at((start + end) / 2, 0, 0.176, 0, () => {
    masonry(k, w, 3.22, 7.529, plum, holes, '#6d5c4a')
    k.box(w / 2 - 0.034, 5.384, -0.092, 0.068, 4.318, 0.177, plum)
    k.box(0, 7.522, -0.046, w, 0.124, 0.251, 'brick:#ba886b')
    for (const { x, w, sill, head, depth } of holes) {
      const y = (sill + head) / 2
      windowGlass(k, x, y, -depth, w, head - sill, 2, true, 'glass:#594e45')
      for (let i = -3; i <= 3; i++) panel(k, x + i * 0.241, y, -0.127, 0.038, head - sill, iron)
      for (let j = 1; j < 6; j++) panel(k, x, sill + ((head - sill) * j) / 6, -0.119, w, 0.038, iron)
      for (const s of sides) k.box(x + s * 1.034, y, -0.039, 0.149, 2.889, 0.221, worn)
      k.box(x, 4.987, -0.061, 1.936, 0.138, 0.197, band)
      k.box(x, 3.441, 0.019, 2.362, 0.142, 0.288, band)
      k.box(x, 6.255, 0.017, 2.363, 0.175, 0.239, worn)
      k.box(x, 6.396, 0.058, 2.565, 0.136, 0.509, band)
      k.box(x, 6.543, 0.096, 2.654, 0.081, 0.607, 'metal:#686863', 0.49)
    }
  })
  k.box((start + end) / 2, 9.126, 0.139, w, 0.166, 0.324, 'metal:#504a42')
  for (const x of centres) arcadeArch(k, (start + end) / 2 + x, '#513527')
  for (let i = 0; i < 4; i++) {
    const width = bay - 1.923
    const edge = i === 0 || i === 3
    const x = start + i * bay + (edge ? ((i ? -1 : 1) * width) / 4 : 0)
    k.box(x, 1.566, 0.089, edge ? width / 2 : width, 3.328, 0.207, plum)
    for (const y of [0.49, 1.56, 2.119, 2.907])
      k.box(x, y, 0.126, (edge ? width / 2 : width) + 0.044, 0.207, 0.251, band)
  }
}

function tennisCourt(k: Kit, w: number, h: number) {
  // Leave the north return and the upper storey in the rhythm of the
  // Downing Street frontage. The south joint belongs to West Building.
  for (let i = 0; i < 10; i++) {
    const x = (w * (i + 0.5)) / 10
    light(k, x, 10.69, 13.761, 1.865)
    if (i < 3) {
      light(k, x, 1.04, 3.985, 1.884)
      light(k, x, 5.82, 8.891, 1.865)
    }
  }
  for (const y of [9.852, h - 0.179]) k.box(w / 2, y, 0.052, w, 0.162, 0.265, trim)
  k.box(5.539, 4.43, 0.052, 11.078, 0.162, 0.265, trim)
  panel(k, 23.649, 4.894, 0.012, 25.045, 9.829, plum)
  k.box(23.649, 3.263, 0.102, 25.045, 0.092, 0.293, coping)
  arcade(k, h)
  projectingPier(k, 12.225, 2.26, false)
  projectingPier(k, 22.38, 3.95, true)
  southBays(k, 24.355, w - 0.069)

  // Keep the low coping and its short return inside the museum side
  // of the footway. Leave the opening between the two ball finials.
  k.box(10.613, 0.109, 0.88, 20.053, 0.606, 0.235, plum)
  k.box(10.613, 0.454, 0.88, 20.123, 0.099, 0.313, coping)
  k.box(15.5, 0.139, 0.39, 10.28, 0.412, 0.771, 'stone:#847967')
  for (const x of [20.65, 23.27]) {
    k.box(x, 0.276, 0.88, 0.389, 0.872, 0.408, plum)
    k.box(x, 0.719, 0.88, 0.548, 0.098, 0.533, worn)
    k.cyl(x, 0.856, 0.88, 0.123, 0.278, 0.224, worn, 4, 0, Math.PI / 4)
    k.ball(x, 1.097, 0.88, 0.149, 0.149, 0.149, worn)
  }
  const span = w - 23.54
  const centre = 23.48 + span / 2
  k.box(centre, 0.097, 0.88, span, 0.548, 0.251, plum)
  k.box(centre, 0.061, 0.389, span, 0.391, 0.769, 'stone:#847967')
  const railing = 'enamel:#4b4b3e'
  for (const y of [0.388, 1.145]) k.box(centre, y, 0.88, span, 0.044, 0.061, railing)
  for (let i = 0; i <= 44; i++) k.box(23.48 + (i * span) / 44, 0.781, 0.88, 0.024, 0.859, 0.024, railing)
}

function gable(k: Kit, x: number, h: number, w: number) {
  const steps = [
    [0.5, 0],
    [0.44, 0.63],
    [0.29, 1.33],
    [0.25, 1.86],
    [0.24, 2.09],
    [0.17, 2.19],
    [0.12, 2.73],
    [0.067, 3.09],
    [0, 3.24],
  ]
  for (const s of sides)
    for (let i = 1; i < steps.length; i++) {
      const [a, b] = steps[i - 1],
        [c, d] = steps[i]
      k.tri([x, h, 0.047], [x + s * w * a, h + b, 0.047], [x + s * w * c, h + d, 0.047], brick)
      k.box(
        x + (s * w * (a + c)) / 2,
        h + (b + d) / 2,
        -0.072,
        Math.hypot(w * (a - c), d - b) + 0.085,
        0.164,
        0.516,
        trim,
        0,
        0,
        Math.atan2(d - b, s * w * (c - a))
      )
    }
  k.box(x, h + 1.3, 0.112, 0.157, 0.97, 0.138, red)
  k.ball(x, h + 3.33, 0, 0.159, 0.186, 0.159, stone)
  k.rod(x, h + 3.33, 0, x, h + 4.09, 0, 0.027, iron)
  k.box(x + 0.194, h + 3.92, 0, 0.417, 0.176, 0.046, iron)
}

function corner(k: Kit, h: number) {
  for (const s of sides) {
    for (const lo of [5.79, 10.37]) light(k, s * 5.292, lo, lo + 2.94, 0.776, 1)
    for (let i = 0; i < 17; i++)
      k.box(s * 6.12, 4.76 + i * 0.572, 0.044, i % 2 ? 0.403 : 0.574, 0.565, 0.131, stone)
    k.tri([s * 6.3, h, 0.02], [0, h, 0.02], [0, h + 4.58, 0.02], brick)
    k.box(s * 3.15, h + 2.29, 0, 7.853, 0.152, 0.362, trim, 0, 0, -s * 0.629)
  }
  for (const i of [-1, 0, 1]) {
    const x = i * 2.79
    k.box(x, 2.092, 0.061, 1.716, 2.24, 0.106, 'glass:#919599')
    arch(k, x, 3.21, 0.858, 'glass:#919599')
    for (const j of [-1, 0, 1]) k.box(x + j * 0.424, 2.094, 0.14, 0.034, 2.235, 0.055, iron)
    for (let j = 1; j <= 4; j++) k.box(x, 0.97 + j * 0.56, 0.141, 1.702, 0.038, 0.057, iron)
    k.box(x, 0.887, 0.094, 1.928, 0.186, 0.342, trim)
    for (const lo of [5.49, 10.37]) {
      light(k, x, lo, lo + 3.43, 1.958)
      for (let j = -2; j <= 2; j++) {
        const u = x + j * 0.373
        k.cyl(u, lo - 0.432, 0.216, 0.066, 0.066, 0.627, trim, 8)
        k.ball(u, lo - 0.497, 0.216, 0.114, 0.155, 0.111, stone)
      }
      k.box(x, lo - 0.779, 0.163, 2.79, 0.172, 0.435, trim)
    }
    light(k, x, 14.729, 16.42, 1.791, 3)
    arch(k, x, 16.53, 0.432, glass)
  }
  for (const j of [-1.5, -0.5, 0.5, 1.5]) {
    const x = j * 2.79
    k.box(x, 2.23, 0.142, 0.822, 4.46, 0.41, red)
    for (const y of [1.41, 2.71, 3.69]) k.box(x, y, 0.153, 0.835, 0.232, 0.421, shade)
    k.box(x, 9.47, 0.21, 0.517, 9.99, 0.577, stone)
    k.cyl(x, 16.06, 0.247, 0.205, 0.205, 2.929, stone)
    for (const y of [4.48, 9.41, 9.67, 14.26, 14.59, 17.45]) k.box(x, y, 0.251, 0.783, 0.183, 0.674, trim)
  }
  k.box(0, 17.56, 0.087, 9.246, 0.314, 0.54, stone)
  k.box(0, 16.071, -0.12, 8.81, 2.958, 0.289, brick)
  k.tri([-1.686, 19.628, 0.048], [0, 20.294, 0.048], [1.686, 19.628, 0.048], stone)
  k.box(0, 18.635, -0.077, 3.34, 2.061, 0.328, stone)
  roundWindow(k, 0, 18.67, 0.719)
  for (const s of sides) {
    k.box(s * 1.475, 18.69, 0.132, 0.32, 2.162, 0.442, stone)
    k.box(s * 0.797, 19.952, 0.074, 1.785, 0.19, 0.497, trim, 0, 0, -s * 0.346)
  }
  k.cyl(0, 20.674, 0.061, 0.034, 0.192, 1.09, stone, 8)
}

// The relieving arches spring above the continuous stone string. Rotate
// the shared brick courses through the fan to keep the joints radial.
function relievingArch(k: Kit, x: number, w: number) {
  const bond = coat('gault:#a77e5b:#bfa580:0.75')
  const point = (i: number, outer: number): Point => {
    const t = i / 4 - 1
    return [x + t * (w / 2 + 0.06 * outer), 4.24 + 0.19 * (1 - t * t) + 0.21 * outer, 0.013]
  }
  for (let i = 0; i < 8; i++)
    soldiers(
      k,
      [point(i, 0), point(i + 1, 0), point(i + 1, 1), point(i, 1)],
      bond,
      0.21,
      (i * w) / 8,
      ((i + 1) * w) / 8
    )
}

// Jewell, Downing Street, May 2014. The opening next to the public
// entrance has two lights. A separate small window sits beyond its drain.
function gallery(k: Kit, door: number, end: number) {
  const left = end - 1.396,
    right = door - 1.29,
    mid = (left + right) / 2,
    span = right - left
  const recess = 0.18
  const bays = [
    { x: door - 2.91, n: 2 },
    { x: door - 4.93, n: 1 },
  ]
  for (let i = 1; i <= 2; i++) for (const s of sides) bays.push({ x: door - i * 7.59 + (s - 1) * 1.944, n: 3 })
  bays.push({ x: end, n: 2 })

  const holes = bays.map(({ x, n }) =>
    opening(x - mid, 0.718 * n - 0.103, n === 1 ? 1.98 : 1.25, n === 1 ? 2.98 : 3.945, 0.163)
  )
  k.at(mid, 0, recess, 0, () => {
    masonry(k, span, 0.44, 4.17, brick, holes, '#a18e70')
    k.box(-span / 2, 2.3, -recess / 2, 0.052, 3.74, recess - 0.012, brick)
    for (const [i, { x, w, sill, head, depth }] of holes.entries()) {
      const h = head - sill,
        y = (sill + head) / 2,
        n = bays[i].n,
        rail = n === 1 ? y : sill + h * 0.575
      // Four lower panes, three upper. Pale reflections run down only
      // some lights, leaving the bars legible in the darker ones too.
      for (let j = 0; j < n; j++) {
        const u = x + (j - (n - 1) / 2) * 0.718
        const reflected = n > 1 && (i + j) % 3 === 0
        windowGlass(
          k,
          u,
          (sill + rail) / 2,
          -depth,
          0.615,
          rail - sill,
          0,
          true,
          reflected ? 'glass:#8e9898' : 'glass:#655f55'
        )
        windowGlass(
          k,
          u,
          (rail + head) / 2,
          -depth,
          0.615,
          head - rail,
          0,
          false,
          reflected ? 'glass:#909ea2' : 'glass:#495154'
        )
        k.box(u, y, -0.126, 0.031, h, 0.036, iron)
        for (const s of sides) panel(k, u + s * 0.29, y, -0.147, 0.034, h, iron)
        // Each projecting, weathered ledge stops at the stone mullion.
        if (n > 1) {
          k.box(u, rail - 0.014, -0.054, 0.603, 0.092, 0.212, stone)
          k.box(u, rail + 0.035, -0.033, 0.608, 0.045, 0.235, '#dcc496', 0.119)
        }
      }
      if (n === 1) panel(k, x, y, -0.116, w, 0.035, iron)
      else
        for (const [lo, hi, count] of [
          [sill, rail, 4],
          [rail, head, 3],
        ])
          for (let j = 1; j < count; j++) panel(k, x, lo + ((hi - lo) * j) / count, -0.116, w, 0.029, iron)
      for (let j = 0; j <= n; j++) {
        const u = x + (j - n / 2) * 0.718
        k.box(u, y, -0.08, 0.123, h, 0.18, 'portland:#e6cba7')
        k.box(u, y, 0.016, 0.079, h, 0.037, '#ddc496')
      }
      if (n > 1)
        for (const s of sides) panel(k, x + s * (w / 2 + 0.336), rail, 0.009, 0.514, 0.287, 'portland:#bfa37e')
      k.box(x, head + 0.084, -0.066, w + 0.363, 0.168, 0.195, 'portland:#bda480')
      k.box(x, sill - 0.083, -0.072, w + 0.37, 0.166, 0.21, stone)
      k.box(x, sill - 0.012, -0.038, w + 0.129, 0.05, 0.181, '#ddc496', 0.145)
    }
  })
  for (const { x, n } of bays) if (n > 1) relievingArch(k, x, n * 0.718 + 0.25)
  k.box(mid, 4.174, 0.128, span, 0.126, 0.318, stone)
  k.box(mid, 0.206, 0.114, span, 0.559, 0.259, 'mixedStock:#e8decb:#c7b38f:0.7')
  k.box(mid, 0.491, 0.128, span, 0.129, 0.335, 'portland:#bfaa87')
  for (const [i, { x, n }] of bays.entries()) {
    if (n === 1) continue
    const vent = x - 0.16
    panel(k, vent, 0.32, 0.251, 0.283, 0.145, '#ad6849')
    for (const s of sides) panel(k, vent + s * 0.06, 0.32, 0.26, 0.077, 0.1, '#312a24')
    if (n === 3) {
      // One grille just below the sill, the next above the arch.
      const low = i % 2 === 0
      const u = low ? x : x - 0.68,
        y = low ? 0.814 : 5.287,
        z = low ? recess + 0.011 : 0.011
      panel(k, u, y, z, 0.436, 0.306, '#342f28')
      for (let j = -2; j <= 2; j++) {
        panel(k, u, y + j * 0.056, z + 0.009, 0.427, 0.017, '#655342')
        panel(k, u + j * 0.081, y, z + 0.014, 0.012, 0.296, '#766550')
      }
    }
  }
}

function rainwaterPipe(k: Kit, x: number, upper = x) {
  const pipe = 'enamel:#824938'
  // Keep the upper pipe in the pier above the offset entrance bay.
  k.cyl(upper, 10.068, 0.311, 0.068, 0.068, 8.884, pipe, 8)
  k.rod(upper, 5.638, 0.311, x, 5.01, 0.311, 0.068, pipe)
  k.cyl(x, 2.859, 0.311, 0.068, 0.068, 4.362, pipe, 8)
  k.rod(x, 0.695, 0.311, x, 0.499, 0.422, 0.068, pipe, 8)
  k.cyl(x, 0.244, 0.422, 0.068, 0.068, 0.524, pipe, 8)
  for (const y of [0.727, 2.166, 3.631, 6.568, 9.498, 12.428]) {
    const u = y < 5 ? x : upper
    k.box(u, y, 0.173, 0.231, 0.037, 0.305, pipe)
    k.cyl(u, y, 0.311, 0.089, 0.089, 0.071, 'enamel:#915742', 8)
  }
}

// A light metal directory and a small original ceramic motif. The
// exhibition poster photographed in 2014 was temporary.
function directory(k: Kit) {
  const paper = '#f7f4ec',
    ink = '#3c3840',
    style = { border: false, weight: 600, pixelsPerMetre: 540 }
  k.box(0, 1.079, 0, 1.036, 2.158, 0.189, 'metal:#b7aca0')
  for (const y of [0.32, 0.758]) k.box(0, y, 0.096, 0.986, 0.428, 0.015, '#e0cfb3')
  k.box(0, 1.333, 0.097, 0.986, 0.694, 0.019, paper)
  k.box(0, 1.921, 0.097, 0.986, 0.446, 0.019, paper)
  // Full-width opaque strips preserve the thin strokes in lower mip levels.
  k.sign(0, 2.045, 0.114, 0.986, 0.198, 'maa', paper, ink, 0, style)
  k.sign(0, 1.884, 0.114, 0.986, 0.124, 'Museum of Archaeology', paper, ink, 0, style)
  k.sign(0, 1.76, 0.114, 0.986, 0.124, 'and Anthropology', paper, ink, 0, style)
  panel(k, -0.19, 1.333, 0.115, 0.51, 0.592, ink)
  const clay = '#bf6040'
  panel(k, -0.19, 1.509, 0.122, 0.199, 0.035, clay)
  for (const s of sides) {
    const edge: Point = [-0.19 + s * 0.17, 1.374, 0.122]
    const foot: Point = [-0.19, 1.122, 0.122]
    k.tri(s < 0 ? edge : foot, s < 0 ? foot : edge, [-0.19, 1.527, 0.122], clay)
    panel(k, 0.232, 1.333 + s * 0.06, 0.116, 0.266, 0.017, '#897e73')
  }
  panel(k, -0.19, 1.356, 0.129, 0.305, 0.028, '#efd598')
}

// The bright cabinet on the right of Eyre's view has a row of small
// objects above the labelled drawers. Keep it behind the single pane.
function displayCase(k: Kit) {
  const frame = 'metal:#b6b6a9'
  panel(k, 0.36, 1.743, 0.014, 0.624, 1.266, 'light:#b0c9c2')
  for (const x of [0.062, 0.658]) k.box(x, 1.743, 0.043, 0.028, 1.286, 0.067, frame)
  for (const y of [1.103, 1.54, 2.336]) k.box(0.36, y, 0.046, 0.621, 0.046, 0.073, frame)
  k.box(0.36, 2.289, 0.061, 0.566, 0.037, 0.021, 'light:#fff9e9')
  for (const [x, size, colour] of [
    [0.161, 0.052, '#54473f'],
    [0.313, 0.066, '#ae8065'],
    [0.508, 0.045, '#635946'],
  ] as const) {
    k.ball(x, 1.563 + size * 0.787, 0.051, size, size, 0.029, colour)
    k.cyl(x, 1.563 + size * 1.834, 0.051, 0.027, 0.022, size * 0.628, colour, 6)
  }
  for (const y of [1.211, 1.407])
    for (const x of [0.172, 0.359, 0.546]) {
      k.box(x, y, 0.043, 0.177, 0.155, 0.045, 'enamel:#758091')
      panel(k, x, y, 0.071, 0.117, 0.042, '#f5efdb')
    }
}

// n1958632378 in Eyre's 2018 view. Fold the four-panel outer doors
// inside the jambs. A closed glazed screen still marks the boundary.
function entrance(k: Kit, base: number) {
  const oak = 'weatheredOak:#ab7650',
    rail = 'weatheredOak:#67462f',
    bronze = 'metal:#493d32'
  const sill = base + 0.025,
    head = 3.464,
    height = head - sill,
    mid = sill + height / 2
  k.box(0, sill - 0.042, 0.226, 2.085, 0.084, 0.441, 'portland:#c9baa1')
  k.box(0, 3.772, 0.193, 2.063, 0.24, 0.418, rail)
  // Splay the soffit back to the head of the narrower glazed frame.
  k.box(0, 3.586, 0.254, 1.997, 0.082, 0.37, rail, -0.537)
  for (const s of sides) {
    k.box(s * 0.421, 3.553, 0.269, 0.735, 0.049, 0.269, 'weatheredOak:#bb9169', -0.537)
    k.at(s * 0.857, mid, 0.254, -s * 0.79, () => {
      k.box(0, 0.098, -0.03, 0.436, height + 0.196, 0.056, rail)
      for (const edge of sides) k.box(edge * 0.183, 0.098, 0.019, 0.067, height + 0.196, 0.052, oak)
      for (let j = 0; j <= 4; j++) {
        const y = (j / 4 - 0.5) * (height - 0.119)
        k.box(0, y, 0.018, 0.304, 0.119, 0.051, oak)
        if (j < 4) k.box(0, y + (height - 0.119) / 8, 0.009, 0.248, height / 4 - 0.221, 0.024, oak)
      }
    })
  }

  // Pale return, dark mat and a lit strip over the case. The back wall
  // lies within the jamb depth, so leave the letter field transparent.
  const ink = '#393943',
    style = { font: 'Georgia, serif', border: false, weight: 500, pixelsPerMetre: 650 }
  const mat = sill + 0.484
  panel(k, 0, sill + 0.242, 0.014, 1.368, 0.484, '#454043')
  sheet(
    k,
    [-0.684, mat, 0.014],
    [0.048, mat, 0.014],
    [0.048, 2.612, 0.014],
    [-0.684, 2.612, 0.014],
    '#eff0eb',
    0.68,
    1.6
  )
  sheet(
    k,
    [0.048, mat, 0.014],
    [0.684, mat, 0.014],
    [0.684, 1.11, 0.014],
    [0.048, 1.11, 0.014],
    '#c4c7ba',
    0.8,
    1.23
  )
  panel(k, 0.361, 2.49, 0.014, 0.626, 0.26, '#c4ccc9')
  panel(k, 0, 3.037, 0.014, 1.368, 0.861, '#f2f3ef')
  k.box(-0.588, (mat + 3.31) / 2, 0.044, 0.188, 3.31 - mat, 0.056, '#d6d8db')
  k.box(-0.489, 1.936, 0.041, 0.018, 2.728, 0.066, 'light:#e0e8f3')
  displayCase(k)
  k.sign(0.171, 3.205, 0.042, 0.399, 0.19, 'maa', 'transparent', ink, 0, style)
  k.sign(0.089, 3.067, 0.042, 0.822, 0.103, 'Museum of Archaeology', 'transparent', ink, 0, style)
  k.sign(0.162, 2.966, 0.042, 0.675, 0.103, 'and Anthropology', 'transparent', ink, 0, style)

  panel(k, 0, mid, 0.099, 1.354, height, 'plateGlass:#c5d4d8')
  for (const s of sides) k.box(s * 0.687, mid, 0.111, 0.076, height, 0.059, bronze)
  for (const y of [sill + 0.037, 2.648, head - 0.052])
    k.box(0, y, 0.128, 1.367, y === 2.648 ? 0.153 : 0.084, 0.081, bronze)
  for (const x of [-0.249, 0.046]) k.box(x, (sill + 2.63) / 2, 0.119, 0.026, 2.63 - sill, 0.039, bronze)
  panel(k, -0.453, 1.516, 0.108, 0.393, 0.579, '#b5bdc4')
  panel(k, -0.104, 2.138, 0.108, 0.151, 0.211, bronze)
  panel(k, -0.104, 2.138, 0.115, 0.126, 0.184, '#fbf9f4')
  k.box(-0.104, 1.912, 0.113, 0.092, 0.092, 0.012, '#c6b637', 0, 0, Math.PI / 4)
}

function street(k: Kit, face: Elevation) {
  const { w, h } = face
  const door = w / 2 - 14.2
  k.at(w / 2 - 6.355, 0, 0, 0, () => corner(k, h))
  for (let i = 0; i < 3; i++) {
    const x = door - 1.944 - 7.59 * i
    gable(k, x, h, 7.4)
    for (const s of sides) {
      const u = x + s * 1.944
      light(k, x + s * 1.001, 11.041, 14.1, 1.768)
      light(k, u, 5.845, 9.13, 1.892)
    }
    rainwaterPipe(k, i === 0 ? door - 4.125 : x - 3.651, x - 3.651)
    for (const y of [9.906, 14.492]) k.box(x, y, 0.061, 7.589, 0.124, 0.243, trim)
  }
  // Only a narrow stack of lights remains between the last drain and
  // the banded stair turret. Stop the gallery courses against its facet.
  const end = -w / 2 + 6.58
  const span = door - 1.944 - 2.5 * 7.59 - (end - 1.396)
  light(k, end, 11.041, 14.1, 1.475)
  light(k, end, 5.845, 9.13, 1.508)
  for (const y of [9.906, 14.492]) k.box(end - 1.396 + span / 2, y, 0.061, span, 0.124, 0.243, trim)
  gallery(k, door, end)
  // The end oriel continues the three bays across the party wall.
  const rise = k.scope === 'district' ? buildingLevel('w131636315') - buildingLevel('w28343062') : 0
  k.at(-w / 2, rise, 0, 0, () => haddonWest(k))
  const base = streetThreshold(k, 'w28343062', face, door, 0.305)
  k.at(door, 0, 0, 0, () => entrance(k, base))
  for (const s of sides) {
    const u = door + s * 1.245
    k.box(u, 2.034, 0.174, 0.346, 4.068, 0.459, '#f5dfb8')
    k.box(u, 0.31, 0.203, 0.409, 0.624, 0.483, '#e0cfae')
    k.box(u, 0.643, 0.339, 0.396, 0.058, 0.206, '#e3ccab', 0.183)
    k.box(u, 3.657, 0.336, 0.37, 0.069, 0.237, '#f0dcba')
    k.box(u, 3.787, 0.4, 0.344, 0.251, 0.126, '#ebdab9', 0.446)
    k.box(u, 3.915, 0.376, 0.383, 0.099, 0.293, '#f5dfb8')
    k.box(door + s * 1.074, 1.931, 0.133, 0.095, 3.862, 0.2, '#bfaa8c')
  }
  k.box(door, 4.094, 0.183, 2.868, 0.413, 0.465, '#f5dfb8')
  k.box(door, 4.377, 0.221, 3.156, 0.163, 0.578, '#d8c8ae')
  k.at(door - 2.88, 0, 2.14, 0, () => directory(k))
  k.box(door + 8.18, 0.246, 2.42, 11.896, 0.476, 0.414, brick)
  k.box(door + 8.18, 0.497, 2.42, 11.969, 0.11, 0.493, shade)
  for (const s of sides) k.box(door + 3.19, 0.237, 1.419 + s * 0.704, 0.42, 0.427, 0.099, '#d8d3c5')
  for (let i = -3; i <= 3; i++) k.box(door + 3.19 + i * 0.066, 0.48, 1.419, 0.06, 0.077, 1.681, '#814328')
  for (const s of sides) k.box(door + 11.99 + s * 0.954, 0.568, 2.79, 0.12, 1.136, 0.118, shade)
  k.sign(door + 11.99, 1.019, 2.876, 2.738, 0.326, 'TENNIS COURT ROAD', '#efe9d9', '#493939')
}

// The original court doorway lies across the diagonal cut between the wings.
function courtDoor(k: Kit) {
  k.box(0, 1.065, 0.098, 1.456, 2.13, 0.142, '#6c452a')
  arch(k, 0, 2.13, 0.728, '#6c452a')
  for (const s of sides) {
    k.cyl(s * 0.905, 1.572, 0.236, 0.122, 0.122, 2.389, stone)
    k.box(s * 0.905, 0.215, 0.221, 0.375, 0.43, 0.423, stone)
    k.box(s * 0.905, 2.79, 0.222, 0.353, 0.19, 0.399, trim)
    for (const y of [0.546, 1.918]) k.box(s * 0.452, y, 0.183, 0.552, 0.049, 0.036, iron)
    k.ball(s * 0.093, 1.238, 0.218, 0.057, 0.057, 0.047, iron)
  }
  k.box(0, 3.339, 0.137, 2.215, 0.891, 0.436, stone)
  for (const y of [2.943, 3.355, 3.793]) k.box(0, y, 0.21, 2.318, 0.092, 0.479, trim)
  k.sign(0, 3.151, 0.37, 1.651, 0.274, 'M U S E U M', '#bea889', '#67513f')
  k.sign(0, 3.56, 0.37, 2.032, 0.312, 'ARCHAEOLOGY AND ANTHROPOLOGY', '#d9cdb6', '#67513f')
}

export default {
  id: 'w28343062',
  name: 'Museum of Archaeology and Anthropology',
  view: [208.8, 125.7, 229.6, 131.7, 10.45],
  wall: brick,
  roof: 'slate:#d7b7ad',
  facade(k, face) {
    const { w, h, x, z } = face
    if (Math.hypot(x - 261.35, z - 126.625) < 0.15) return true // Haddon court end
    if (w > 40) street(k, face)
    else if (w > 35 && x < 230) k.at(-w / 2, 0, 0, 0, () => tennisCourt(k, w, h))
    else if (x < 241 && w < 2) {
      courtDoor(k)
      for (const lo of [7.264, 11.038]) light(k, 0, lo, lo + 2.781, 1.463)
    } else if (x > 254 && z > 125) {
      if (w < 4 && z < 135) panel(k, 0, h / 2, 0.021, w, h, courtBrick)
      if (w > 5) {
        gable(k, 0, h, w)
        for (const s of sides)
          for (const lo of [1.053, 5.519, 10.765]) light(k, s * 1.132, lo, lo + 3.093, 1.437)
      } else {
        const doorway = x > 256.55 && x < 260 && z > 133 && Math.abs(face.yaw - 0.437) < 0.1
        for (const lo of doorway ? [6.358, 10.915] : [1.685, 6.358, 10.915])
          light(k, 0, lo, lo + 2.566, Math.min(w - 0.433, 1.963))
      }
      for (const y of [4.43, 9.852, h - 0.179]) k.box(0, y, 0.042, w, 0.169, 0.235, stone)
    } else if (x < 250 && z < 160 && w > 4) {
      const n = Math.floor(w / 3.56)
      for (let i = 0; i < n; i++) {
        const u = w * ((i + 0.5) / n - 0.5)
        light(k, u, 1.04, 3.985, 1.884)
        for (const lo of [5.82, 10.69]) light(k, u, lo, lo + 3.071, 1.865)
      }
      for (const y of [4.43, 9.852, h - 0.179]) k.box(0, y, 0.052, w, 0.162, 0.265, trim)
    }
    return true
  },
  extra(k, _, h) {
    courtEnd(k, -1)
    museumDoor(k)
    // Lead-clad stair turret at the inside corner of the court.
    k.cyl(240.115, h - 0.036, 138.962, 2.25, 2.25, 0.415, trim, 8)
    k.cyl(240.115, h + 1.792, 138.962, 0.052, 2.372, 3.49, 'metal:#858990', 8)
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4
      k.rod(
        240.115,
        h + 3.551,
        138.962,
        240.115 + 2.376 * Math.cos(a),
        h + 0.059,
        138.962 + 2.376 * Math.sin(a),
        0.036,
        iron
      )
    }
    k.ball(240.115, h + 3.613, 138.962, 0.114, 0.163, 0.114, iron)
  },
} satisfies BuildingDetail
