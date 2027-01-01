import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { flatRoof } from '../regional/lasdunRange'
import { sheet, threshold, walls, type P3 } from '../regional/placeParts'
import { panel, reveal } from '../regional/westCambridgeLabs'
import type { BuildingDetail, Elevation } from './types'
import { vetReception } from './vetReception'
import {
  clinicalDoor,
  coping,
  cream,
  hospitalBrick,
  lights,
  pipe,
  point,
  rain,
  slate,
  wall,
} from './vetSchoolRanges'

// Ian Forbes's hospital, immediately south of the teaching block. See the
// 2009 photograph and the 2022 EA surface profiles in the building record.
// Only the crescent is this low. There is a higher rear range, a two-storey
// west wing and a tall square-ended block against w28103209.
const eaves = 3.32,
  west = 6.23,
  south = 4.68,
  back = 4.81,
  north = 14.09,
  drum = 5.12,
  clear = 'plateGlass:#9bb5ba',
  deck = 'metal:#656b69'

function entrance(k: Kit, site: Feature, face: Elevation) {
  // Push-pad door and fixed extension leaf under the fanlight. Keep the
  // centre of the opening at the head of w164348380.
  const w = face.w
  k.at(0, threshold(k, site, face, 0), 0, 0, () => {
    const l = -w / 2 + 0.065
    k.box(0, 0.165, 0.035, w, 0.33, 0.093, cream)
    for (const x of [l, l + 0.83, -l]) k.box(x, 1.525, 0.063, 0.079, 3.05, 0.095, cream)
    for (const [x, width] of [
      [l + 0.395, 0.79],
      [0.49, w - 0.995],
    ]) {
      panel(k, x, 1.264, 0.094, width, 1.884, clear)
      panel(k, x, 1.264, 0.113, 0.032, 1.884, cream)
      for (const y of [0.79, 1.26, 1.73]) panel(k, x, y, 0.121, width, 0.033, cream)
    }
    k.box(l + 0.747, 1.09, 0.156, 0.032, 0.36, 0.085, 'metal:#aeb7b9')
    k.box(l - 0.008, 0.92, 0.143, 0.105, 0.18, 0.072, 'metal:#737c80')
    k.box(0, 0.028, 0.057, w + 0.095, 0.082, 0.268, 'stone:#bbb4a9')
    panel(k, 0, 2.71, 0.098, w - 0.11, 0.68, clear)
    k.box(0, 2.31, 0.122, w + 0.07, 0.16, 0.147, cream)
    k.box(0, 2.46, 0.162, 1.18, 0.24, 0.086, 'enamel:#244765')
    k.sign(0, 2.46, 0.213, 0.99, 0.181, 'Hospital', 'transparent', '#f7f2e4')
  })
}

// A continuous run of small panes beside the entrance. The waiting
// room is visible between the bars. The upper storey remains screened.
function waitingRoomLight(k: Kit, w: number) {
  const half = w / 2 - 0.086,
    n = w > 1.6 ? 4 : 2
  panel(k, 0, 1.65, 0.024, 2 * half, 2.81, clear)
  for (let j = 0; j <= n; j++) {
    const x = half * ((2 * j) / n - 1)
    if (j % 2) panel(k, x, 1.65, 0.052, 0.035, 2.81, cream)
    else k.box(x, 1.65, 0.055, 0.059, 2.81, 0.094, cream)
  }
  for (let i = 0; i <= 5; i++) panel(k, 0, 0.249 + i * 0.554, 0.076, 2 * half, i % 4 ? 0.036 : 0.065, cream)
  k.box(0, 0.208, 0.064, w - 0.038, 0.092, 0.201, coping)
}

function fanlight(k: Kit, w: number) {
  // The alternating white diagonal bars run only across the top lights.
  const d = (w - 0.15) / 4
  for (let j = 0; j < 4; j++)
    k.box(
      (j - 1.5) * d,
      2.758,
      0.135,
      0.038,
      Math.hypot(d, 0.473),
      0.037,
      cream,
      0,
      0,
      (j % 2 ? 1 : -1) * Math.atan2(d, 0.473)
    )
}

function rotunda(k: Kit, site: Feature) {
  const p = site.points
  // Trim the outer point of the two door jambs by about 17 cm so both
  // leaves sit in one vertical plane. The remaining facets follow the map.
  const ring: Vec2[] = [
    p[21],
    p[22],
    p[23],
    [-1993.241, -779.85],
    [-1993.13, -781.38],
    p[25],
    p[26],
    p[27],
    [-1999, -787.1],
    [-2002, -786.29],
    [-2004.2, -784.1],
    [-2005, -781.1],
    [-2004.2, -778.1],
    [-2002, -775.9],
  ]
  walls(
    k,
    site,
    drum,
    (face, base, i) => {
      const { w } = face,
        publicSide = i < 7
      wall(k, w, 3.043, drum, 'brick:#9e5b49')
      k.box(0, drum - 0.028, 0.029, w + 0.117, 0.115, 0.302, rain)
      k.box(0, 3.38, 0.053, w + 0.12, 0.283, 0.294, coping)
      k.box(0, 3.546, 0.06, w + 0.133, 0.059, 0.306, rain)
      lights(k, 0, 3.723, w - 0.288, 1.139, Math.max(2, Math.round(w / 0.46)), 3, i)
      if (!publicSide) {
        panel(k, 0, 1.53, 0, w, 3.06, '#667479')
        return
      }
      for (const s of [-1, 1]) k.box(s * (w / 2 - 0.044), 1.62, -0.038, 0.112, 2.87, 0.172, 'brick:#9e5b49')
      if (i === 3) {
        entrance(k, site, face)
        k.at(0, 0.041, 0, 0, () => vetReception(k, true))
      } else {
        wall(k, w, base, 0.247, hospitalBrick)
        waitingRoomLight(k, w)
      }
      fanlight(k, w - 0.17)
    },
    ring
  )
  flatRoof(k, ring, 0.041, 'stone:#ccc9bc')
  flatRoof(k, ring, 3.081, '#8e928b')
  // The drum, rim and lantern share one centre in map coordinates.
  const centre: Vec2 = [-1999, -781.1]
  const rim = ring.map(
    ([x, z]): P3 => [centre[0] + 0.47 * (x - centre[0]), 6.76, centre[1] + 0.47 * (z - centre[1])]
  )
  ring.forEach((a, i) => {
    const j = (i + 1) % ring.length
    sheet(k, [point(a, drum), point(ring[j], drum), rim[j], rim[i]], slate)
    k.tri(rim[i], rim[j], point(centre, 6.76), deck)
  })
  // Shallow conical lantern above the truncated slate roof.
  k.cyl(centre[0], 7.01, centre[1], 0.16, 1.66, 0.52, 'glass:#61727b', 12)
  for (let n = 0; n < 12; n++) {
    const t = (n * Math.PI) / 6
    k.rod(
      centre[0],
      7.31,
      centre[1],
      centre[0] + 1.66 * Math.sin(t),
      6.779,
      centre[1] + 1.66 * Math.cos(t),
      0.037,
      'metal:#c5c8c5',
      5
    )
  }
}

// Close just the internal edges where a high roof steps down to the lower deck.
function returns(k: Kit, site: Feature, ring: Vec2[], outer: number, h: number) {
  walls(
    k,
    site,
    h,
    ({ w }, _base, i) => {
      if (i >= outer) wall(k, w, eaves - 0.103, h, hospitalBrick)
    },
    ring
  )
}

function roofs(k: Kit, site: Feature) {
  const p = site.points
  flatRoof(k, p, eaves - 0.071, deck)
  const link: Vec2[] = [p[36], p[37], p[38], p[39], [-1975.5, -802.3]]
  returns(k, site, link, 3, north)
  flatRoof(k, link, north, deck)
  const raised: Vec2[] = [
    ...p.slice(39, 52),
    [-2003.2, -789.76],
    [-1997.5, -797.02],
    [-1989.35, -802.51],
    [-1982.15, -804.38],
    [-1975.13, -804.94],
  ]
  returns(k, site, raised, 12, back)
  flatRoof(k, raised, back, deck)
  // Short hipped block overlooking the way between the two cottages.
  const end: Vec2[] = [...p.slice(9, 15), [-1988.74, -755.75]]
  returns(k, site, end, 5, south)
  const top: P3 = [-1983.89, 6.8, -749.78]
  end.forEach((a, i) => sheet(k, [point(a, south), point(end[(i + 1) % end.length], south), top], slate))
  const range: Vec2[] = [...p.slice(53), ...p.slice(0, 4), [-2009.59, -765.13], [-2008.39, -774.36]]
  returns(k, site, range, 9, west)
  const n: P3 = [-2014.5, 8.32, -790],
    s: P3 = [-2014.03, 8.21, -769.33]
  range.forEach((a, i) => {
    const b = range[(i + 1) % range.length]
    const r: P3[] = i === 4 ? [s, n] : i === 11 ? [n, s] : [i < 4 ? n : s]
    sheet(k, [point(a, west), point(b, west), ...r], slate)
  })
  k.rod(...n, ...s, 0.1, slate, 6)
  // Two low raised roofs set well behind the patient-facing parapet.
  for (const [x, z, w, d, yaw] of [
    [-2006.35, -771.38, 6.1, 6.87, 0.18],
    [-2000.8, -758.74, 4.77, 5.1, 0.78],
  ])
    k.at(x, 0, z, yaw, () => {
      k.box(0, 3.964, 0, w, 1.47, d, 'brick:#925c4b')
      k.box(0, 4.76, 0, w + 0.24, 0.131, d + 0.24, deck)
    })
}

function crescent(k: Kit, i: number, w: number) {
  k.box(0, eaves + 0.084, -0.098, w + 0.04, 0.21, 0.194, hospitalBrick)
  k.box(0, eaves + 0.197, 0.01, w + 0.06, 0.064, 0.234, rain)
  k.box(0, 3.028, 0.04, w + 0.064, 0.219, 0.246, coping)
  const centres = i === 28 ? [-1.46, 1.46] : [0]
  for (const x of centres) {
    lights(k, x, 0.835, 1.206, 1.852, 3, 5, i)
    k.box(x, 2.764, 0.014, 1.41, 0.123, 0.071, 'brick:#985543')
  }
}

export default {
  id: 'w129857426',
  name: "The Queen's Veterinary School Hospital",
  aliases: ['QVSH', 'Small Animal Hospital Reception'],
  // The public service drive east of the reception lawn. Keep clear of
  // the private path from the car park to the rotunda.
  view: [-1967.2, -777, -1993, -780.6, 3.2],
  wall: hospitalBrick,
  roof: deck,
  eaves,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 59) return false
    walls(k, site, eaves, (face, base, i) => {
      if (i >= 21 && i <= 26) return
      const { w } = face
      const h =
        i <= 2 || i >= 53
          ? west
          : i >= 9 && i <= 13
            ? south
            : i >= 36 && i <= 38
              ? north
              : i >= 39 && i <= 50
                ? back
                : eaves
      if (i === 38) {
        // w28103209 supplies the adjoining plain end up to its eaves.
        k.box(0, 7, -0.16, w, 14.19, 0.23, hospitalBrick)
        return
      }
      wall(k, w, base, h, hospitalBrick)
      if (i === 4 || i === 5 || i === 6) return
      if ((i >= 15 && i <= 20) || (i >= 28 && i <= 32)) return crescent(k, i, w)
      k.box(0, h - 0.084, 0.025, w + 0.054, 0.164, 0.245, h === back ? rain : coping)
      if (h === north) {
        k.box(0, 11.57, 0.028, w + 0.06, 0.199, 0.165, coping)
        k.box(0, 0.24, 0.019, w + 0.036, 0.32, 0.104, 'brick:#754e45')
        const count = i === 37 ? 3 : 2
        for (let j = 0; j < count; j++)
          for (let f = 0; f < 3; f++) {
            const x = w * ((j + 0.5) / count - 0.5),
              y = ((f + 0.54) * 11.8) / 3
            reveal(k, x, y, 0.012, 1.94, 2.24, 0.122, cream, (f + j) % 3 ? 'glass:#40505a' : 'glass:#536570')
            for (const side of [-1, 1]) k.box(x + (side * 1.94) / 6, y, 0.067, 0.046, 2.14, 0.068, cream)
            k.box(x, y + 0.57, 0.07, 1.885, 0.055, 0.079, cream)
            k.box(x, y - 1.17, 0.08, 2.15, 0.105, 0.213, coping)
          }
        return
      }
      if ([7, 11, 33, 40, 44, 49, 55, 57].includes(i)) pipe(k, 0.211 - w / 2, base, h - 0.085)
      if (h === south || h === west) {
        const count =
          i === 57
            ? 5
            : i === 10 || i === 11
              ? 3
              : i === 55 || i === 58
                ? 2
                : i === 1 || i === 56 || i === 54
                  ? 1
                  : 0
        for (let j = 0; j < count; j++) {
          const x = w * ((j + 0.5) / count - 0.5)
          if ((i === 55 && j === 1) || (i === 57 && j === 0)) clinicalDoor(k, site, face, x, 1.48)
          else lights(k, x, 0.71, h === south ? 1.52 : 1.84, h === south ? 1.38 : 1.77, 3, 3, j + i)
          lights(k, x, h === south ? 3 : 3.82, 1.58, h === south ? 1.18 : 1.79, 3, 3, j + i + 1)
        }
      } else if (h === back) {
        if (i === 44 || i === 49) clinicalDoor(k, site, face, 0, i === 44 ? 1.84 : 1.04)
        if (w > 3) lights(k, 0, 2.76, Math.min(2.64, w - 1.07), 1.24, 3, 2, i)
      } else if (i === 7) {
        clinicalDoor(k, site, face, 0, 1.91)
        for (const s of [-1, 1]) lights(k, s * 2.29, 1.19, 1.21, 1.21, 2, 2, i)
      } else if (i === 8) {
        for (const x of [-3.04, 0, 3.04]) lights(k, x, 0.91, 1.54, 1.65, 3, 4, i)
      }
    })
    roofs(k, site)
    rotunda(k, site)
    return true
  },
} satisfies BuildingDetail
