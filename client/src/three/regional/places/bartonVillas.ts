import type { Feature, Vec2 } from '../../../geo'
import { bistro } from '../../blocks/displayJoinery'
import { sashWindow } from '../../blocks/sashWindow'
import type { Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { deck, opening } from '../accordiaParts'
import { atFront, roof, side } from '../bartonCloseParts'
import { curtains } from '../clareHallParts'
import { coat } from '../homeFinish'
import { pierced, type Opening } from '../ironworksParts'
import { bench } from '../kiteFurniture'
import { letterBox } from '../millFixtures'
import type { Place } from '../placePainters'
import { glazed, stack, walls } from '../placeParts'
import { paintYard, stand, stripe } from '../yardParts'
import { bay, gardens, pillar, seat, seatYaw, track } from './plans/bartonVillas'

// Nos. 29 and 31 on 21 June 2025: https://www.geograph.org.uk/photo/8078141
// Older front views: https://www.geograph.org.uk/photo/3609567 and
// https://www.geograph.org.uk/photo/5214503. The white gabled window on
// Barton House and its renewed railings follow the later photograph.
const red = coat('brick:#a45638:#ba8b67:0.66').tint,
  brown = coat('brick:#945b42:#bda07f:0.68').tint,
  gault = coat('gault:#bea783:#c9bba5:0.61').tint,
  slate = 'slate:#8a888b',
  ashlar = 'castConcrete:#eadbbc',
  buff = 'castConcrete:#cebc9c',
  ivory = '#eee9dc',
  iron = 'metal:#343131',
  wood = '#956a47'

// Only the outward faces of these sashes are seen across the back gardens.
function rearSash(k: Kit, x: number, y: number, w: number, h: number) {
  panel(k, x, y, 0.039, w, h, '#d8d4ca')
  panel(k, x, y, 0.048, w - 0.094, h - 0.105, 'glass:#414c5a')
  panel(k, x, y, 0.068, w - 0.075, 0.056, '#e1ddce')
}

/** Glimpses of a study and a flat. Furnishings are illustrative. */
function room(k: Kit, w: number, h: number, study: boolean) {
  const wall = study ? '#867660' : '#84766c'
  k.box(0, 0.98, -2.77, 2.09, 3.28, 0.095, wall)
  for (const s of [-1, 1]) {
    k.box(s * 1.028, 0.98, -1.378, 0.05, 3.28, 2.77, wall)
    k.box(0, 0.98 + 1.64 * s, -1.378, 2.104, 0.053, 2.77, s === 1 ? wall : wood)
  }
  curtains(
    k,
    { l: -w / 2, r: w / 2, y: 0, Y: h },
    0.252,
    study ? ['#ae9f90', '#867968'] : ['#c2b8a5', '#998b7c']
  )
  if (study) {
    k.box(0, 0.15, -0.69, 1.63, 0.058, 0.706, wood)
    k.box(-0.26, 0.209, -0.623, 0.326, 0.06, 0.267, '#384953')
    k.box(-0.25, 0.264, -0.63, 0.294, 0.052, 0.237, '#a56a3a')
    for (const x of [-0.674, 0.674]) k.box(x, -0.235, -0.69, 0.103, 0.763, 0.634, wood)
    for (let i = 0; i < 3; i++) {
      k.box(0.08, 0.76 + i * 0.365, -2.54, 1.33, 0.036, 0.282, wood)
      for (let j = 0; j < 7; j++) {
        const height = 0.187 + ((i + 2 * j) % 4) * 0.029
        panel(
          k,
          -0.48 + j * 0.093,
          0.78 + i * 0.365 + height / 2,
          -2.425,
          0.082,
          height,
          ['#714336', '#474242', '#aa8a62', '#466363'][(i + j) % 4]
        )
      }
    }
  } else {
    k.at(0, -0.62, -1.34, 0.33, () => bistro(k, wood, '#596453'))
    k.box(0, 1.013, -2.683, 0.88, 0.69, 0.063, '#4b342f')
    panel(k, 0, 1.013, -2.641, 0.71, 0.55, '#778483')
  }
  const z = study ? -0.54 : -1.04
  k.box(0.255, 0.383, z, 0.042, 0.51, 0.042, iron)
  k.cyl(0.255, 0.693, z, 0.122, 0.183, 0.242, '#f1c785', 8)
}

function windowAt(
  k: Kit,
  x: number,
  y: number,
  w: number,
  h: number,
  lights: 1 | 2 | 3 = 1,
  view?: 'study' | 'flat'
): Opening {
  k.box(x, y - 0.054, 0, w + 0.174, 0.11, 0.307, ashlar)
  return opening(
    x,
    y,
    w,
    h,
    (k, w, h) => {
      sashWindow(k, 0, h / 2, 0, w, h, lights, ivory, view ? 'plateGlass:#acb8b7' : undefined)
      if (view) room(k, w, h, view === 'study')
    },
    0.145
  )
}

function steps(k: Kit, x: number, w: number) {
  const n = 6
  for (let i = 0; i < n; i++) {
    const h = 0.156 * (n - i)
    k.box(x, h / 2 - 0.167, 0.33 + i * 0.409, w, h + 0.334, i ? 0.418 : 0.93, 'stone:#b09c87')
    k.box(x, h, 0.521 + i * 0.409, w + 0.035, 0.044, 0.08, ashlar)
  }
  for (const s of [-1, 1]) {
    const u = x + s * (w / 2 - 0.055)
    k.box(u, 0.556, 0.26, 0.141, 1.36, 0.563, brown)
    k.box(u, 0.677, 1.496, 0.141, 0.256, 2.22, brown, 0.389)
    k.box(u, 0.812, 1.496, 0.193, 0.092, 2.243, buff, 0.389)
    k.rod(u, 1.811, 0.305, u, 1.014, 2.526, 0.033, 'metal:#b4ada4', 8)
    for (const i of [0, 2, 5])
      k.rod(u, 0.909 - 0.156 * i, 0.35 + 0.409 * i, u, 1.8 - 0.147 * i, 0.35 + 0.409 * i, 0.022, iron, 6)
  }
}

function door(k: Kit, x: number, w: number, study: boolean): Opening {
  const tint = study ? '#3d332d' : '#23303a'
  steps(k, x, study ? 1.91 : 1.734)
  return opening(
    x,
    0.958,
    w,
    2.396,
    (k, w, h) => {
      k.box(0, h / 2, 0, w, h, 0.083, tint)
      for (const s of [-1, 1])
        for (const y of [0.54, 1.466]) {
          k.box(s * w * 0.206, y, 0.055, w * 0.346, 0.719, 0.057, study ? '#55493d' : '#35414b')
          k.box(s * w * 0.206, y, 0.076, w * 0.294, 0.651, 0.052, tint)
        }
      k.box(0, 1.031, 0.097, 0.254, 0.058, 0.037, 'metal:#ba9b64')
      k.box(w * 0.386, 1.04, 0.087, 0.041, 0.079, 0.053, 'metal:#dad4c9')
      panel(k, 0, 2.141, 0.056, w - 0.179, 0.283, 'glass:#5c686c')
    },
    study ? 0.47 : 0.249
  )
}

/** Short bands return round both angled sides of each canted bay. */
function stoneBay(k: Kit, w: number, study: boolean) {
  const width = w - 0.287
  const openings = [1.57, 5.04].map((y) =>
    opening(
      0,
      y,
      width,
      study ? 1.99 : 1.95,
      (k, w, h) => {
        if (study) glazed(k, 0, 0, w, h, { lights: w > 1.32 ? 2 : 1, frame: ivory, transom: 0.767, sill: '' })
        else sashWindow(k, 0, h / 2, 0, w, h, 1, ivory)
      },
      0.084
    )
  )
  pierced(k, [-w / 2, w / 2], [-0.39, 7.775], study ? red : brown, openings, [
    [1.425, 3.902, buff],
    [4.711, 7.54, buff],
  ])
  for (const s of [-1, 1]) k.box((s * (w - 0.154)) / 2, 4.5, 0.029, 0.149, 6.09, 0.13, ashlar)
  for (const y of [1.45, 3.761, 4.816, 7.228, 7.582]) k.box(0, y, 0.032, w + 0.088, 0.137, 0.207, ashlar)
  if (study) {
    panel(k, 0, 4.127, 0.031, width, 0.472, 'stone:#b39e82')
    k.cyl(0, 4.122, 0.061, 0.199, 0.18, 0.071, buff, 8, Math.PI / 2)
    for (const s of [-1, 1]) {
      k.rod(s * 0.098, 4.024, 0.066, s * width * 0.43, 4.27, 0.066, 0.043, ashlar, 6)
      k.rod(s * 0.098, 4.241, 0.064, s * width * 0.43, 3.99, 0.064, 0.043, buff, 6)
    }
    k.box(0, 4.579, 0.032, w + 0.061, 0.234, 0.168, buff)
  } else {
    k.box(0, 4.221, 0.038, 0.247, 0.247, 0.086, ashlar, 0, 0, Math.PI / 4)
    k.box(0, 4.221, 0.093, 0.143, 0.143, 0.039, brown, 0, 0, Math.PI / 4)
    for (const s of [-1, 1])
      k.box(s * width * 0.23, 7.39, 0.095, width * 0.526, 0.099, 0.107, buff, 0, 0, -s * 0.337)
  }
}

function quoin(k: Kit, x: number, low: number, high: number, wide: number, z = 0.041) {
  for (let y = low + 0.114; y < high; y += 0.449) panel(k, x, y, z, wide, 0.211, ashlar)
}

/** Two crow-stepped parapets with sandstone caps, keyed window surrounds
 * and a small shield above each head. */
function crowSteps(k: Kit, x: number) {
  for (let i = 0; i < 6; i++) {
    const w = 3.039 - 0.459 * i,
      y = 10.85 + 0.387 * i
    k.box(x, y + 0.174, -0.091, w, 0.388, 0.342, red)
    k.box(x, y + 0.385, -0.068, w + 0.108, 0.084, 0.445, ashlar)
  }
  for (const s of [-1, 1]) {
    k.box(x + s * 0.823, 9.656, 0.042, 0.31, 2.789, 0.124, red)
    quoin(k, x + s * 0.833, 8.384, 11.037, 0.26, 0.11)
    k.rod(x + s * 0.831, 10.241, 0.117, x, 10.634, 0.117, 0.137, ashlar, 5)
    for (let j = 0; j < 3; j++)
      k.box(x + s * (0.79 - 0.235 * j), 10.814 + 0.259 * j, 0.116, 0.29, 0.196, 0.102, ashlar)
  }
  k.box(x, 10.246, 0.052, 1.646, 0.166, 0.19, ashlar)
  k.box(x, 13.104, 0.069, 0.297, 0.286, 0.282, buff, 0, 0, Math.PI / 4)
  k.cyl(x, 11.615, 0.114, 0.208, 0.208, 0.068, ashlar, 8, Math.PI / 2)
  k.cyl(x, 11.615, 0.157, 0.158, 0.158, 0.048, 'stone:#836b55', 8, Math.PI / 2)
}

function lantern(k: Kit) {
  k.at(9.432, 0, -0.22, 0, () => {
    for (let i = 0; i < 3; i++) {
      const radius = 0.302 + i * 0.15
      k.cyl(0, 3.233 + i * 0.274, 0, radius + 0.075, radius, 0.29, brown, 8)
    }
    for (const y of [4.01, 7.75, 10.788, 11.25]) k.cyl(0, y, 0, 0.785, 0.685, 0.192, ashlar, 8)
    k.cyl(0, 7.644, 0, 0.665, 0.665, 7.14, red, 8)
    for (const y of [4.52, 7.094, 8.34, 10.309]) k.cyl(0, y, 0, 0.685, 0.685, 0.12, buff, 8)
    for (const y of [5.119, 8.605]) {
      k.at(0, 0, 0.652, 0, () => glazed(k, 0, y, 0.421, 1.539, { lights: 1, transom: 0.64, sill: ashlar }))
    }
    k.cyl(0, 12.376, 0, 0.631, 0.631, 2.102, 'glass:#677378', 8)
    for (let i = 0; i < 8; i++) {
      k.at(0, 0, 0, (i * Math.PI) / 4, () => {
        k.box(0, 12.347, 0.644, 0.078, 2.147, 0.081, ivory)
        for (const s of [-1, 1]) k.box(s * 0.128, 13.182, 0.603, 0.342, 0.062, 0.07, ivory, 0, 0, s * 0.655)
      })
    }
    for (const y of [11.4, 13.437]) k.cyl(0, y, 0, 0.756, 0.734, 0.142, ivory, 8)
    k.cyl(0, 13.65, 0, 0.55, 0.756, 0.331, 'metal:#757477', 8)
    k.cyl(0, 13.935, 0, 0.049, 0.56, 0.246, 'metal:#85827f', 8)
  })
}

/** The white scroll hood and the central bud on its cross rail. */
function redPorch(k: Kit, x: number) {
  for (const s of [-1, 1]) {
    k.box(x + s * 0.916, 3.226, 0.175, 0.144, 0.388, 0.413, ivory)
    k.box(x + s * 0.916, 3.449, 0.193, 0.269, 0.104, 0.487, ivory)
    k.rod(x + s * 0.466, 3.499, 0.418, x, 3.861, 0.418, 0.074, ivory, 6)
  }
  k.box(x, 3.483, 0.383, 1.821, 0.087, 0.119, ivory)
  k.cyl(x, 3.842, 0.431, 0.048, 0.088, 0.239, ivory, 7)
  k.cyl(x, 3.978, 0.431, 0.061, 0.043, 0.076, ivory, 7)
  const arc = (i: number): Vec2 => [
    x - 0.948 * Math.cos((i * Math.PI) / 16),
    3.508 + 0.74 * Math.sin((i * Math.PI) / 16),
  ]
  for (let i = 0; i < 16; i++) {
    const [a, b] = arc(i),
      [u, v] = arc(i + 1)
    k.box(
      (a + u) / 2,
      (b + v) / 2,
      0.198,
      Math.hypot(u - a, v - b) + 0.019,
      0.076,
      0.505,
      ivory,
      0,
      0,
      Math.atan2(v - b, u - a)
    )
  }
}

function redHouse(k: Kit, site: Feature) {
  const top = 10.88
  walls(k, site, top, ({ w }, base, i) => {
    if (i >= 3 && i <= 7) return
    panel(k, 0, (top + base) / 2, 0, w, top - base, gault)
    if (i === 2) {
      // The blind east wall and corbelled chimney in N Chadwick's 2014 view.
      for (const y of [1.26, 7.61, 10.65]) k.box(0, y, 0.021, w, 0.173, 0.086, red)
      for (const s of [-1, 1]) {
        k.box(s * w * 0.468, 5.41, 0.027, 0.38, 11.15, 0.116, red)
        quoin(k, s * w * 0.459, 1.32, 10.89, 0.275)
        k.rod(0, 12.73, 0.124, s * 2.36, 10.87, 0.124, 0.075, red, 5)
      }
      k.box(0, 9.783, 0.061, 0.948, 2.57, 0.161, gault)
    } else if (w > 3.7) {
      const n = Math.round(w / 2.69)
      for (let j = 0; j < n; j++)
        for (const y of [2.53, 6.041, 9.34]) rearSash(k, ((j + 0.5) / n - 0.5) * w, y, 1.082, 1.82)
    }
  })
  atFront(k, site, 3, () => {
    const openings = [windowAt(k, 1.267, 1.525, 1.277, 2.089, 2, 'study'), door(k, 3.67, 1.511, true)]
    for (const x of [0.83, 2.3, 3.853]) openings.push(windowAt(k, x, 4.953, 0.92, 1.928))
    pierced(k, [0, 5.124], [-0.44, 7.775], red, openings, [
      [1.024, 1.188, brown],
      [4.368, 4.52, ashlar],
      [5.827, 5.956, ashlar],
      [6.939, 7.068, ashlar],
    ])
    k.box(1.267, 3.708, 0.036, 1.521, 0.177, 0.161, ashlar)
    for (const s of [-1, 1]) k.box(1.267 + 0.36 * s, 3.903, 0.039, 0.841, 0.2, 0.183, buff, 0, 0, -s * 0.299)
    for (const x of [0.83, 2.3, 3.853])
      for (const s of [-1, 1]) k.box(x + 0.262 * s, 7.041, 0.048, 0.644, 0.159, 0.114, ashlar, 0, 0, -s * 0.313)
    redPorch(k, 3.67)
    for (const x of [0.084, 8.87]) k.cyl(x, 5.356, 0.103, 0.047, 0.047, 10.986, iron, 6)
    k.cyl(4.897, 3.862, 0.103, 0.047, 0.047, 7.821, iron, 6)
    k.rod(4.897, 7.772, 0.103, 4.525, 7.938, 0.105, 0.055, iron, 6)
    const corners: Vec2[] = [
      [5.124, 0],
      [6.118, -0.907],
      [7.929, -0.931],
      [9.144, -0.008],
    ]
    for (let i = 1; i < corners.length; i++)
      side(k, corners[i - 1], corners[i], (w) => k.at(w / 2, 0, 0, 0, () => stoneBay(k, w, true)))
    deck(
      k,
      corners.map(([x, d]) => [x, -d]),
      7.778,
      ashlar
    )
    k.sign(7.019, 4.584, 1.047, 0.437, 0.139, '1885', '#c8b596', '#54483d', 0, {
      font: 'Georgia',
      border: false,
    })
    pierced(k, [9.144, 9.85], [-0.44, 7.775], red)
    const head = [2.083, 6.991]
    pierced(
      k,
      [0, 9.85],
      [7.775, top],
      red,
      head.map((x) => windowAt(k, x, 8.303, 1.246, 1.891))
    )
    k.box(4.925, 7.921, 0.049, 9.89, 0.214, 0.173, brown)
    k.box(4.925, 8.062, 0.053, 9.89, 0.085, 0.192, buff)
    k.box(4.925, 10.782, 0.043, 9.89, 0.114, 0.15, brown)
    for (const x of head) crowSteps(k, x)
    k.box(4.525, 9.39, 0.105, 0.105, 2.917, 0.182, iron)
    lantern(k)
    for (const [x, r, deep] of [
      [0.024, 4.568, 10.55],
      [4.568, 9.65, 12.53],
    ])
      roof(
        k,
        [x, r, 0.102, deep],
        {
          eaves: 10.862,
          ridge: 12.791,
          finish: slate,
          wall: red,
          over: 0.08,
          verge: 0.07,
          trim: iron,
          hips: [1.86, 0],
        },
        true
      )
    roof(k, [0, 2.296, 2.891, 7.639], {
      eaves: 10.882,
      ridge: 12.791,
      finish: slate,
      wall: gault,
      over: 0.08,
      verge: 0.095,
      trim: iron,
    })
    k.at(0.165, 0, -5.17, Math.PI / 2, () => stack(k, 0, 0, 10.632, 13.481, red, 4))
    k.at(9.25, 0, -5.03, Math.PI / 2, () => stack(k, 0, 0, 10.39, 13.87, brown, 5))
  })
  // The canted bay stops a storey below the roof.
  deck(k, [...site.points.slice(0, 4), ...site.points.slice(8)], top - 0.01, slate)
}

/** The extra upper bay is visible in 2025. In 2016 the broad window was
 * flush and the parapet below was still visible from across the road. */
function oriel(k: Kit) {
  k.at(6.565, 0, 0, 0, () => {
    k.box(0, 7.841, 0.678, 2.763, 0.212, 1.506, buff)
    k.box(0, 9.286, 0.648, 2.485, 2.729, 1.433, ivory)
    k.at(0, 0, 1.377, 0, () => {
      for (const s of [-1, 1]) {
        k.at(s * 0.539, 8.066, 0, 0, () => sashWindow(k, 0, 1.132, 0, 0.953, 2.263, 2, ivory))
        for (const a of [-1, 1])
          k.box(s * 0.539 + a * 0.233, 10.373, 0.055, 0.523, 0.105, 0.132, ivory, 0, 0, -a * 0.241)
      }
      k.box(0, 10.605, 0.052, 2.706, 0.153, 0.263, ivory)
    })
    for (const s of [-1, 1])
      k.at(s * 1.249, 8.077, 0.691, (s * Math.PI) / 2, () => sashWindow(k, 0, 1.106, 0, 0.921, 2.214, 2, ivory))
    roof(
      k,
      [-1.254, 1.254, -1.455, 3.09],
      {
        eaves: 10.698,
        ridge: 12.773,
        finish: 'slate:#848893',
        wall: ivory,
        trim: ivory,
        over: 0.09,
        verge: 0.11,
      },
      true
    )
  })
}

// Seven pale flues above the patterned brickwork of each chimney.
function bartonStack(k: Kit) {
  k.box(0, 12.216, 0, 2.309, 3.167, 0.612, brown)
  for (const y of [13.104, 13.64, 13.8]) k.box(0, y, 0, 2.416, 0.107, 0.722, ashlar)
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.307
    k.box(x, 13.368, 0, 0.209, 0.453, 0.657, gault)
    k.cyl(x, 14.002, 0, 0.111, 0.124, 0.318, ashlar, 8)
    k.cyl(x, 14.193, 0, 0.134, 0.122, 0.073, buff, 8)
  }
}

function bartonHouse(k: Kit, site: Feature) {
  const eaves = 10.982
  walls(k, site, eaves, ({ w }, base, i) => {
    if (i === 1) return
    panel(k, 0, (base + eaves) / 2, 0, w, eaves - base, gault)
    for (const y of [3.971, 7.617, 10.715]) panel(k, 0, y, 0.008, w, 0.158, brown)
    if (i === 2) {
      for (const y of [6.617, 8.491, 8.662]) panel(k, 0, y, 0.009, w, 0.092, red)
      k.box(-w / 2 + 0.065, 5.609, 0.055, 0.159, 11.495, 0.169, red)
    }
    if (i !== 2) {
      const n = i === 3 ? 4 : 2
      for (let j = 0; j < n; j++)
        for (const y of [2.522, 6.117, 9.279]) rearSash(k, ((j + 0.5) / n - 0.5) * w, y, 1.173, 1.875)
    }
  })
  atFront(k, site, 1, () => {
    const openings = [door(k, 9.765, 1.352, false)]
    for (const x of [1.068, 3.469, 9.772]) {
      for (const y of [1.56, 5.043, 8.346]) {
        if (x > 9 && y < 2) continue
        openings.push(windowAt(k, x, y, 1.089, 1.945, 2, x < 2 && y < 2 ? 'flat' : undefined))
        k.box(x, y + 2.054, 0.036, 1.304, 0.211, 0.149, ashlar)
      }
    }
    pierced(k, [0, 10.966], [-0.4, eaves], brown, openings, [
      [1.225, 1.403, ashlar],
      [3.843, 4.063, ashlar],
      [4.768, 4.924, ashlar],
      [7.54, 7.749, ashlar],
      [10.531, 10.713, ashlar],
    ])
    k.box(9.765, 3.552, 0.079, 1.877, 0.413, 0.192, ashlar)
    for (const s of [-1, 1]) {
      const x = 9.765 + s * 0.872
      k.box(x, 2.697, 0.083, 0.115, 0.449, 0.124, iron)
      k.box(x, 2.708, 0.15, 0.068, 0.309, 0.062, '#d4c5a6')
    }
    for (const x of [0.192, 10.754]) quoin(k, x, 1.319, eaves, 0.381)
    for (const x of [4.432, 8.697]) k.cyl(x, 5.384, 0.099, 0.051, 0.051, 11.193, iron, 8)
    for (const x of [1.067, 3.468]) {
      panel(k, x, 0.443, 0.014, 1.096, 0.449, 'glass:#404345')
      for (let j = -3; j <= 3; j++) k.box(x + j * 0.135, 0.445, 0.036, 0.021, 0.481, 0.029, iron)
    }
    for (let i = 1; i < bay.length; i++) {
      const [x, z] = bay[i - 1],
        [u, v] = bay[i]
      side(k, [x, -z], [u, -v], (w) => k.at(w / 2, 0, 0, 0, () => stoneBay(k, w, false)))
    }
    deck(
      k,
      bay.map(([x, z]) => [x, z]),
      7.778,
      ashlar
    )
    oriel(k)
    roof(k, [0, 10.966, 0, 12.369], {
      eaves,
      ridge: 14.679,
      hips: [4.959, 4.959],
      over: 0.162,
      trim: '#ded8cc',
      finish: slate,
      wall: brown,
    })
    k.at(0.23, 0, -4.75, Math.PI / 2, () => bartonStack(k))
    k.at(10.73, 0, -2.02, Math.PI / 2, () => bartonStack(k))
  })
}

export default {
  homes: { w263621295: redHouse, w175227167: bartonHouse },
  *paint(k) {
    yield* paintYard(k, gardens)
    // JThomas, 21 May 2016. A west-facing pillar box and the bench just east of it.
    // https://www.geograph.org.uk/photo/5216324 and /5216330
    stand(k, pillar, -1.67, () => letterBox(k))
    bench(k, seat, seatYaw)
    // Two worn lines separate the cycle track from the path and waiting area.
    stripe(k, track, [0.35, 27.5], 2.45, { wide: 2.3, finish: 'asphalt:#afa79c', y: -0.032 })
    stripe(k, track, [1.37, 27.3], -0.18, { wide: 0.067, y: 0.003 })
    stripe(k, track, [1.37, 27.3], 2.05, { wide: 0.064, y: -0.024 })
  },
} satisfies Place
