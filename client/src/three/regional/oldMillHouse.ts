import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'
import { leafCard } from '../plants'
import { arch } from './adamsRoadParts'
import { downpipe, pierced, type Opening } from './ironworksParts'
import { pitched, stack } from './placeParts'

// The Old Mill House. The slate hips and the arcaded side face a private
// court north of the junction. See the Savills exterior views (pp. 1 and 5)
// and the street corner in Andrew Roberts' photograph, 15 October 2011.
// https://assets.savills.com/properties/GBCARSCAS200364/CAS200364_CAS21000517.PDF
// https://trumpingtonlocalhistorygroup.org/streets/streets_longroad_west/
// Heights estimated from EA 1 m roof returns. The steps in the roof,
// back range and concealed openings are less certain. Conservatory omitted.
const brick = 'paintedStock:#f8f6ea',
  sash = '#d6ddcc',
  sage = 'matte:#b1b993',
  trim = 'metal:#526056',
  slate = 'slate:#706d69'
function light(x: number, y: number, w = 1.1, h = 1.68): Opening {
  return {
    x,
    y,
    w,
    h,
    deep: 0.138,
    plain: true,
    fill(k, w, h, d) {
      windowGlass(k, 0, h / 2, 0, w, h, Math.round(x * 13))
      for (let i = 0; i <= 3; i++)
        panel(k, (i / 3 - 0.5) * (w - 0.059), h / 2, 0.026, i % 3 ? 0.027 : 0.061, h, sash)
      for (let i = 0; i <= 4; i++)
        panel(k, 0, 0.034 + (i * (h - 0.068)) / 4, 0.034, w, i % 2 ? 0.027 : 0.066, sash)
      k.box(0, -0.037, d / 2, w + 0.127, 0.074, d + 0.132, sash)
    },
  }
}

function chimney(k: Kit, x: number, z: number, foot: number, top: number) {
  stack(k, x, z, foot, top, brick)
  for (const h of [foot + (top - foot) * 0.46, top - 0.32]) k.box(x, h, z, 0.996, 0.091, 0.695, brick)
}

// Climbing roses fan out across the shoulders of the arches.
function rose(k: Kit, x: number) {
  for (const side of [-1, 1]) {
    const extent = 0.33 + 0.22 * Math.cos(x * 6 + side),
      height = 3.25 + 0.32 * Math.cos(x * 9 + side)
    const u = x + side * extent
    k.rod(x, 0.22, 0.092, x + 0.045 * side, 2.06, 0.104, 0.012, '#67513e', 4)
    k.rod(x + 0.045 * side, 2.06, 0.104, u, height, 0.128, 0.009, '#604d39', 4)
    for (let i = 0; i < 21; i++) {
      const t = i / 20,
        reach = t * extent + Math.sin((x + side * 3.4) * i) * 0.185
      const a = x + reach * side,
        b = 2.04 + t * (height - 1.99)
      leafCard(
        k,
        (dx, dy) => [a + dx * 0.09 + dy * Math.sin(i * 2.45) * 0.18, b + dy * 0.183, 0.123 + 0.14 * dy],
        i % 3 ? '#92ab69' : '#7b9247'
      )
      if (i > 5 && i % 4 === 0)
        k.cyl(a, b + 0.085, 0.231, 0.047, 0.054, 0.065, i % 3 ? '#bc2536' : '#db3344', 5, Math.PI / 2)
    }
  }
}

function arcade(k: Kit) {
  const piers = [0.18, 2.17, 4.16, 6.15]
  for (const x of piers) k.box(x, 1.312, -0.175, 0.36, 3.4, 0.35, brick)
  for (const x of piers.slice(1)) arch(k, x - 1.81, x - 0.18, 1.893, 3.012, -0.175, 0.35, brick)
  for (const x of piers) rose(k, x)
  k.box(3.16, 2.958, -0.84, 6.3, 0.15, 1.649, brick)
  k.box(3.17, 0.039, -0.82, 6.28, 0.1, 1.69, 'stone:#c8ba9e')
  k.at(0, 0, -1.64, 0, () =>
    pierced(k, [0, 6.32], [-0.3, 2.98], brick, [light(1.1, 0.73, 1.26, 1.56), light(3.11, 0.37, 1.14, 1.95)])
  )
  panel(k, 3.16, 4.78, 0, 6.32, 3.54, brick)
  k.box(3.16, 3.097, 0.035, 6.32, 0.145, 0.16, sash)
  // Projecting upper bay and the shallow hip below the eaves.
  k.box(3.18, 3.367, 0.226, 2.16, 0.533, 0.452, brick)
  k.box(3.18, 3.673, 0.252, 2.27, 0.128, 0.62, sage)
  k.box(3.18, 4.884, 0.211, 2.12, 2.358, 0.412, 'glass:#798885')
  for (const u of [2.13, 2.83, 3.53, 4.23]) k.box(u, 4.885, 0.473, 0.093, 2.39, 0.118, sage)
  for (const y of [3.76, 5.36, 5.988, 6.12]) k.box(3.18, y, 0.468, 2.24, 0.107, 0.129, sage)
  k.at(3.18, 0, 0.233, 0, () =>
    pitched(k, {
      w: 1.08,
      d: 0.279,
      eaves: 6.15,
      ridge: 6.384,
      hips: [0.38, 0.38],
      finish: slate,
      wall: brick,
      trim: sage,
      over: 0.082,
    })
  )
}

function north(k: Kit) {
  k.at(6.32, 0, 0, Math.PI, () => arcade(k))
  k.at(9.49, 0, 1.31, Math.PI, () => {
    pierced(k, [0, 3.17], [-0.4, 5.756], brick, [light(1.6, 3.41, 1.53, 1.644)])
    k.box(1.42, 1.22, 0.043, 1.2, 2.493, 0.149, sage)
    k.box(1.42, 2.474, 0.13, 1.41, 0.103, 0.235, sash)
    for (const x of [1.219, 1.621]) {
      panel(k, x, 1.65, 0.123, 0.332, 1.18, 'glass:#334240')
      for (const y of [1.34, 1.71, 2.08]) panel(k, x, y, 0.134, 0.34, 0.027, sash)
    }
    k.box(1.858, 1.083, 0.164, 0.065, 0.129, 0.056, 'metal:#aa9568')
    k.box(1.586, 2.787, 0.631, 3.53, 0.103, 1.62, 'metal:#817f73', 0.144)
    for (const x of [0.178, 1.866, 3.08]) k.box(x, 1.21, 1.281, 0.081, 2.907, 0.08, sash)
    k.box(1.584, 0.037, 0.63, 3.28, 0.12, 1.29, 'stone:#b8b3a2')
  })
  k.at(15.23, 0, 2.416, Math.PI, () => {
    pierced(k, [0, 5.74], [-0.46, 6.487], brick, [light(1.08, 0.732), light(1.08, 3.85), light(4.64, 3.85)])
    k.box(2.87, 3.296, 0.066, 5.74, 0.091, 0.145, brick)
    downpipe(k, 5.61, -0.12, 6.42, trim)
  })
  // Returns to the recessed front door.
  k.at(6.32, 0, 1.65, Math.PI / 2, () => panel(k, 0.825, 3.247, 0, 1.65, 6.594, brick))
  k.at(9.49, 0, 2.416, Math.PI / 2, () => panel(k, 0.56, 2.704, 0, 1.12, 6.08, brick))
}

function west(k: Kit) {
  k.at(0, 0, 0, -Math.PI / 2, () => {
    const holes = [2.774, 4.82, 7.16].flatMap((x) => [light(x, 0.67, 0.992), light(x, 3.826, 0.978, 1.79)])
    pierced(k, [1.637, 10.277], [-0.49, 6.549], brick, holes)
    for (const o of holes)
      for (const s of [-1, 1]) {
        const x = o.x + s * 0.711
        k.box(x, o.y + 0.846, 0.034, 0.365, 1.748, 0.071, sage)
        for (let i = 0; i < 7; i++) panel(k, x, o.y + 0.149 + i * 0.224, 0.074, 0.286, 0.038, trim)
      }
    k.box(1.649, 1.29, -0.151, 0.286, 3.44, 0.302, brick)
    arch(k, 0.328, 1.519, 1.95, 3.019, -0.147, 0.286, brick)
    panel(k, 0.828, 4.778, 0, 1.662, 3.55, brick)
    downpipe(k, 0.35, -0.19, 6.484, trim)
    pierced(k, [10.277, 20.306], [-0.39, 5.29], brick, [
      light(11.48, 0.72),
      light(11.48, 3.37),
      light(17.99, 3.34),
      light(17.99, 0.76),
    ])
    downpipe(k, 17.096, -0.12, 5.22, trim)
  })
}

function rear(k: Kit) {
  k.at(0, 0, 20.304, 0, () => {
    pierced(
      k,
      [0, 12.106],
      [-0.42, 5.428],
      brick,
      [1.56, 4.18, 7.23, 10.56].flatMap((x) => [light(x, 0.73), light(x, 3.372, 1.06, 1.386)])
    )
    downpipe(k, 8.21, -0.2, 5.362, trim)
  })
  k.at(12.106, 0, 20.304, Math.PI / 2, () =>
    pierced(k, [0, 4.574], [-0.48, 5.419], brick, [light(2.112, 0.736), light(2.112, 3.343, 1.1, 1.44)])
  )
  k.at(12.106, 0, 15.73, Math.PI, () => panel(k, 1.932, 2.442, 0, 3.864, 5.86, brick))
  k.at(8.242, 0, 15.73, Math.PI / 2, () =>
    pierced(k, [0, 5.453], [-0.54, 5.471], brick, [light(1.926, 0.631), light(1.926, 3.426, 1.14, 1.41)])
  )
  k.at(8.242, 0, 10.277, 0, () =>
    pierced(
      k,
      [0, 6.988],
      [-0.52, 6.482],
      brick,
      [2.3, 4.55].flatMap((x) => [light(x, 0.72), light(x, 3.82)])
    )
  )
  k.at(15.23, 0, 10.277, Math.PI / 2, () =>
    pierced(
      k,
      [0, 7.861],
      [-0.42, 6.488],
      brick,
      [1.54, 4.04, 6.51].flatMap((x) => [light(x, 0.72), light(x, 3.88)])
    )
  )
}

export function oldMillHouse(k: Kit) {
  k.at(-51.4, 0, 2565.7, -0.2915, () => {
    north(k)
    west(k)
    rear(k)
    const hip = (x: number, z: number, w: number, d: number, eaves: number, ridge: number, h: number) => {
      k.at(x, 0, z, 0, () =>
        pitched(k, {
          w: w / 2,
          d: d / 2,
          eaves,
          ridge,
          finish: slate,
          wall: brick,
          hips: [h, h],
          over: 0.17,
          trim: sash,
        })
      )
    }
    hip(3.28, 5.137, 6.56, 10.28, 6.54, 8.537, 3.15)
    hip(8.059, 5.79, 3.812, 9, 5.732, 7.095, 1.749)
    hip(12.284, 6.349, 5.894, 7.864, 6.48, 7.781, 2.77)
    hip(4.115, 13.035, 8.246, 5.723, 5.312, 6.273, 2.47)
    hip(6.052, 18.041, 12.109, 4.6, 5.434, 6.338, 1.94)
    // Close each step where the lower pitches butt into the taller ranges.
    k.box(4.11, 5.89, 10.251, 8.2, 1.378, 0.12, brick)
    k.box(6.29, 6.013, 5.14, 0.12, 1.096, 10.201, brick)
    k.box(9.49, 5.98, 6.323, 0.137, 1.039, 7.87, brick)
    k.box(8.848, 6.068, 10.241, 1.471, 0.912, 0.151, brick)
    k.box(9.47, 5.904, 1.851, 0.112, 1.148, 1.167, brick)
    chimney(k, 2.4, 6.63, 7.22, 9.6)
    chimney(k, 9.03, 5.38, 6.04, 8.91)
    chimney(k, 14.1, 6.47, 6.6, 8.56)
    chimney(k, 3.98, 17.47, 5.83, 7.53)
  })
}
