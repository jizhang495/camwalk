import { buildingLevel } from '../foundations'
import type { Kit } from '../kit'
import { lining } from './displayJoinery'
import { station } from './luisBarbershop'
import { checkout, coatStand, knitTable, pendant } from './trinityOutfitters'
import type { BuildingDetail } from './types'

// 1 Silver Street and 71–72 Trumpington Street. The dated nameboard,
// two broad oriels on Silver Street and narrow ones on the return:
// https://historicengland.org.uk/listing/the-list/list-entry/1477397
// https://cambridge.edeandravenscroft.com/cdn/shop/files/Cambridge.jpg?v=1778603307&width=1080
// https://www.cambridge2000.com/cambridge2000/html/0010/PA062676.html
// Adjoining yellow brick and sashes: Cambridge Historic Core Appraisal,
// https://www.greatercambridgeplanning.org/media/1545/historic-core-appraisal-2016-silver-street.pdf
const black = 'wood:#212824',
  brass = 'metal:#d6ad69',
  milk = '#ecede5',
  gault = 'stock:#e1ce9e'
const fired = 'brick:#de9d7d',
  pane = 'glass:#828e97',
  slate = 'slate:#7d7464'
const both = [-1, 1]
const id = 'w157588880'
const clear = 'plateGlass:#bcc7c8'
const silverWidth = 40.1015,
  shopWidth = 12.254
const barberCentre = (silverWidth - shopWidth) / 3 + 0.17

// Sample in the current bay, including the diagonal shop entrance.
// The loose building keeps its original flat floor and plinth.
function pavement(k: Kit, x = 0) {
  return k.scope === 'district' ? k.ground(x, 0.33) - buildingLevel(id) : 0
}

function sash(k: Kit, x: number, y: number, w: number, h: number, n = 3) {
  k.box(x, y, 0.036, w + 0.119, h + 0.134, 0.088, '#504a42')
  k.box(x, y, 0.083, w, h, 0.037, pane)
  for (let i = 0; i <= n; i++)
    k.box(x + w * (i / n - 0.5), y, 0.108, i === 0 || i === n ? 0.066 : 0.021, h + 0.067, 0.053, milk)
  for (let j = -2; j <= 2; j++) k.box(x, y + j * h * 0.25, 0.119, w + 0.066, j % 2 ? 0.019 : 0.063, 0.051, milk)
  k.box(x, y - h * 0.5 - 0.06, 0.115, w + 0.221, 0.121, 0.184, 'portland:#e3d8c2')
}

// 4 Silver Street, Smb1001, 19 March 2022. The narrower light to the
// right of the two lettered panes ends before the separate red house door.
// https://commons.wikimedia.org/wiki/File:4_Silver_Street,_Cambridge.jpg
function politos(k: Kit) {
  const green = 'wood:#172e2c',
    gilt = '#e2b762',
    paint = 'enamel:#f4f0e7'
  lining(k, 6.21, 3.184, 3.86, '#695340', 'weatheredOak:#875735')
  for (const s of both) {
    const x = s * 1.614
    k.at(x, 0, -3.812, 0, () => station(k, s * 0.421))
    k.box(x, 2.292, -3.747, 1.247, 0.071, 0.143, 'light:#ffebce')
    for (const z of [-1.18, -2.389]) k.box(x, 3.139, z, 1.243, 0.063, 0.127, 'light:#fff6e1')
  }
  k.box(0, 0.469, -3.523, 1.557, 0.938, 0.511, '#4e3327')
  for (let i = 0; i < 5; i++) k.box(0, 0.138 + 0.174 * i, -3.248, 0.259, 0.031, 0.053, brass)
  k.ball(0, 0.979, -3.511, 0.369, 0.115, 0.22, milk)
  k.rod(0, 0.99, -3.727, 0, 1.267, -3.727, 0.021, brass)
  k.rod(0, 1.267, -3.727, 0, 1.267, -3.553, 0.021, brass)
  // Glass shelves above the washbasin, between the cutting stations.
  for (const y of [1.548, 1.963]) {
    k.box(0, y, -3.702, 1.413, 0.025, 0.214, clear)
    for (const s of both) k.box(0.594 * s, y - 0.036, -3.725, 0.03, 0.047, 0.174, brass)
    for (let i = -3; i <= 3; i++) {
      const x = 0.174 * i
      const h = i % 2 ? 0.172 : 0.233
      k.cyl(x, y + 0.013 + h / 2, -3.701, 0.06, 0.06, h, i % 2 ? green : '#904f29', 6)
      k.cyl(x, y + h + 0.033, -3.701, 0.038, 0.038, 0.04, black, 6)
      k.box(x, y + 0.102, -3.647, 0.085, 0.062, 0.013, milk)
    }
  }

  // Recessed dark green door with a brass letter plate and a projecting sill.
  k.box(-2.258, 0.56, 0.101, 1.008, 1.13, 0.111, green)
  k.box(-2.258, 1.844, 0.087, 0.754, 1.448, 0.013, clear)
  for (const s of both) k.box(-2.258 + 0.439 * s, 1.848, 0.101, 0.13, 1.454, 0.111, green)
  k.box(-2.258, 2.818, 0.103, 1.008, 0.5, 0.113, green)
  k.box(-2.258, 0.857, 0.171, 0.402, 0.114, 0.048, brass)
  k.box(-2.258, 0.867, 0.197, 0.331, 0.027, 0.011, '#67472f')
  k.box(-2.258, -0.043, 0.141, 1.132, 0.102, 0.338, '#494941')
  k.box(0, -0.169, 0.047, 6.445, 0.236, 0.119, green)

  k.box(0.739, 0.431, 0.082, 4.963, 0.943, 0.158, paint)
  k.box(0.739, 0.94, -0.093, 4.979, 0.091, 0.641, paint)
  // A small notice on the sill and the dark hoop visible through the right light.
  k.box(0.141, 1.161, -0.087, 0.253, 0.35, 0.027, milk, -0.092)
  for (let i = 0; i < 6; i++)
    k.box(0.141, 1.27 - i * 0.041, -0.08 + i * 0.0038, 0.176, i ? 0.008 : 0.024, 0.008, green)
  k.box(2.299, 1.005, -0.221, 0.379, 0.041, 0.284, black)
  k.box(2.299, 1.501, -0.221, 0.034, 1.017, 0.038, black)
  for (let j = 0; j < 16; j++) {
    const a = (j * Math.PI) / 8
    k.box(2.299 + 0.289 * Math.cos(a), 2.282 + 0.289 * Math.sin(a), -0.221, 0.049, 0.128, 0.047, black, 0, 0, a)
  }
  for (const [x, width] of [
    [-2.99, 0.46],
    [-1.685, 0.154],
    [1.582, 0.383],
    [3.018, 0.406],
  ])
    k.box(x, 1.52, 0.105, width, 3.128, 0.227, paint)
  for (const [x, width] of [
    [-0.109, 3.023],
    [2.296, 1.071],
  ]) {
    k.box(x, 2.019, 0.126, width, 2.083, 0.012, clear)
    k.box(x, 2.801, 0.163, width, 0.054, 0.103, paint)
  }
  k.box(-0.109, 2.019, 0.166, 0.079, 2.102, 0.119, paint)
  for (const x of [-0.87, 0.657]) {
    k.sign(x, 1.79, 0.139, 1.134, 0.192, "MR POLITO'S", 'transparent', gilt, 0, {
      font: 'Georgia',
      border: false,
      weight: 500,
    })
    k.sign(x, 1.636, 0.139, 0.926, 0.096, 'BARBER SHOP', 'transparent', gilt, 0, {
      border: false,
      tracking: 0.071,
    })
    for (const s of both) {
      k.ball(x + s * 0.102, 1.991, 0.145, 0.122, 0.062, 0.009, gilt)
      k.box(x + s * 0.206, 1.957, 0.145, 0.153, 0.052, 0.016, gilt, 0, 0, -s * 0.266)
    }
  }
  // Gold lettering between the two house numbers, below a slim black cornice.
  k.box(0, 3.323, 0.123, 6.449, 0.562, 0.27, green)
  k.box(0, 3.625, 0.137, 6.519, 0.084, 0.349, black)
  k.sign(0, 3.326, 0.267, 4.98, 0.402, "MR. POLITO'S BARBER SHOP", 'transparent', gilt, 0, {
    font: 'Arial',
    weight: 800,
    height: 0.83,
    border: false,
  })
  for (const s of both)
    k.sign(2.914 * s, 3.326, 0.267, 0.273, 0.399, '4', 'transparent', gilt, 0, { border: false, weight: 800 })
}

function residence(k: Kit, w: number) {
  const pitch = w / 9
  const centre = barberCentre - w / 2
  const floor = pavement(k, centre - 2.258) + 0.131
  k.at(centre, 0, 0, 0, () => {
    k.at(0, floor, 0, 0, () => politos(k))
    // Pale rendered upper bays and two small dormers within the shared roofline.
    const foot = floor + 3.577
    k.box(0, (foot + 9.25) / 2, 0.061, 6.404, 9.25 - foot, 0.146, 'plaster:#eee8d7')
    k.box(0, 9.941, 0.067, 6.396, 1.474, 0.133, slate, -0.083)
    for (const s of both) {
      const x = 1.511 * s
      for (const y of [5.044, 7.886]) k.at(x, y, 0.113, 0, () => sash(k, 0, 0, 1.286, 2.135))
      k.box(x, 9.992, 0.156, 1.154, 1.407, 0.276, milk)
      k.at(x, 9.984, 0.289, 0, () => sash(k, 0, 0, 0.983, 1.199, 2))
      k.box(x, 10.693, 0.23, 1.238, 0.077, 0.456, slate)
    }
  })
  for (let i = 0; i < 9; i++) {
    if (i === 2 || i === 3) continue
    const x = (i - 4) * pitch
    for (const [y, h] of [
      [2.08, 1.873],
      [5.62, 2.124],
      [8.936, 1.728],
    ]) {
      if (y < 3 && (i === 8 || i === 4)) {
        k.at(0, pavement(k, x), 0, 0, () => {
          k.box(x, 1.268, 0.043, 1.374, 2.526, 0.106, '#412e2c')
          k.box(x, 1.27, 0.096, 1.185, 2.463, 0.053, 'wood:#b92424')
          for (const s of both) {
            k.box(x + s * 0.672, 1.283, 0.127, 0.109, 2.52, 0.121, milk)
            for (const v of [0.601, 1.468, 2.131]) {
              k.box(x + s * 0.268, v, 0.128, 0.454, v < 2 ? 0.713 : 0.366, 0.026, 'wood:#811d1e')
              k.box(x + s * 0.268, v, 0.154, 0.378, v < 2 ? 0.627 : 0.29, 0.039, 'wood:#c13428')
            }
          }
          k.box(x, 1.074, 0.171, 0.321, 0.071, 0.027, brass)
          k.ball(x + 0.411, 1.149, 0.175, 0.059, 0.059, 0.061, brass)
          k.box(x, 2.531, 0.125, 1.282, 0.096, 0.086, milk)
          for (let j = 0; j < 14; j++) {
            const a = ((j + 0.5) * Math.PI) / 14
            const halfStep = Math.PI / 28
            k.tri(
              [x, 2.531, 0.082],
              [x + 0.594 * Math.cos(a - halfStep), 2.531 + 0.594 * Math.sin(a - halfStep), 0.082],
              [x + 0.594 * Math.cos(a + halfStep), 2.531 + 0.594 * Math.sin(a + halfStep), 0.082],
              'glass:#52565c'
            )
            k.box(
              x + 0.621 * Math.cos(a),
              2.532 + 0.621 * Math.sin(a),
              0.131,
              0.163,
              0.107,
              0.121,
              milk,
              0,
              0,
              a - Math.PI / 2
            )
            k.rod(x, 2.531, 0.102, x + 0.585 * Math.cos(a), 2.531 + 0.585 * Math.sin(a), 0.111, 0.014, milk, 5)
          }
          const bed = k.scope === 'district' ? 0.06 : 0
          k.box(x, 0.087 - bed / 2, 0.147, 1.454, 0.148 + bed, 0.363, 'stone:#a99b81')
        })
      } else {
        sash(k, x, y, 1.119, h)
        for (let j = -4; j <= 4; j++)
          k.box(x + j * 0.148, y + h / 2 + 0.185, 0.037, 0.146, 0.203, 0.109, 'stock:#cbb885', 0, 0, -j * 0.04)
        if (y > 5 && y < 6) {
          for (const v of [4.512, 5.036]) k.box(x, v, 0.24, 1.375, 0.031, 0.038, 'metal:#373329')
          for (let j = -4; j <= 4; j++) k.box(x + j * 0.161, 4.768, 0.24, 0.018, 0.534, 0.029, 'metal:#38342d')
        }
      }
    }
  }
  for (const x of [-pitch * 2.5, pitch * 2.5]) {
    const foot = pavement(k, x)
    k.cyl(x, 5.413 + foot / 2, 0.094, 0.038, 0.042, 10.82 - foot, 'metal:#7d7566', 9)
    for (let i = 0; i < 6; i++) k.cyl(x, 0.31 + i * 1.86, 0.094, 0.061, 0.061, 0.071, 'metal:#675d51')
  }
  for (const y of [0.387, 4.355, 10.662]) {
    // Keep the low brick course behind the two door leaves.
    const z = y < 1 && k.scope === 'district' ? 0.015 : 0.057
    for (const [l, r] of [
      [-w / 2, centre - 3.2],
      [centre + 3.2, w / 2],
    ])
      k.box((l + r) / 2, y, z, r - l, 0.136, 0.157, 'stock:#c1b297')
  }
}

function jacket(k: Kit, x: number, cloth: string) {
  k.cyl(x, 0.544, 0.116, 0.144, 0.157, 0.028, brass, 8)
  k.cyl(x, 1.306, 0.116, 0.022, 0.024, 1.552, brass, 8)
  k.ball(x, 1.651, 0.127, 0.251, 0.446, 0.109, cloth)
  k.box(x, 1.485, 0.122, 0.428, 0.592, 0.126, cloth)
  for (const s of both) {
    k.box(x + s * 0.257, 1.619, 0.124, 0.126, 0.685, 0.137, cloth, 0, 0, s * 0.127)
    k.box(x + s * 0.054, 1.917, 0.223, 0.073, 0.328, 0.027, '#e3dbcd', 0, 0, -s * 0.344)
  }
  k.box(x, 1.853, 0.253, 0.051, 0.377, 0.018, '#7e462e')
  // Tailored lapels and a folded pocket square on each window stand.
  for (const s of both) {
    k.tri([x + s * 0.123, 2.069, 0.251], [x + s * 0.182, 1.917, 0.258], [x, 1.618, 0.261], cloth)
    k.box(x + s * 0.139, 1.43, 0.195, 0.116, 0.03, 0.024, cloth)
  }
  k.tri([x + 0.121, 1.782, 0.228], [x + 0.193, 1.79, 0.228], [x + 0.176, 1.824, 0.228], milk)
  for (const y of [1.438, 1.539]) k.box(x, y, 0.223, 0.025, 0.025, 0.031, brass)
}

function storefront(k: Kit, w: number, south: boolean) {
  const posts = south ? [0.015, 0.206, 0.334, 0.469, 0.836, 0.977] : [0.024, 0.491, 0.936]
  // The stallrisers line up with the brick plinths under the two oriels.
  // Start at the uphill end of each row and keep the transom lights fixed.
  const sill = pavement(k, south ? (w * (posts[0] + posts[1] - 1)) / 2 : w / 2)
  const foot = k.scope === 'district' ? Math.min(...posts.map((p) => pavement(k, w * (p - 0.5)))) - 0.12 : 0
  // Stop each end pier and the projecting rails behind the diagonal door.
  // Trumpington Street meets its jamb at the shallower angle.
  const bevel = k.scope === 'district' ? (south ? 0.16 : 0.44) : 0
  const plinth = sill + 0.601
  k.box(0, (plinth + foot) / 2, 0.042, w, plinth - foot, 0.127, black)
  k.box(0, 3.395, 0.042, w, 0.809, 0.127, black)
  if (south) k.box(((posts[1] - 1) * w) / 2, 1.793 + sill / 2, 0.042, posts[1] * w, 2.391 - sill, 0.127, black)
  else k.box(w * 0.468, 1.793 + sill / 2, 0.042, w * 0.064, 2.391 - sill, 0.127, black)
  for (const y of [0.149, 0.564, 3.048, 3.692, 3.787]) {
    const skip = y < 1 && south && k.scope === 'district' ? posts[1] * w : 0
    const cut = y < 3.2 ? bevel : 0
    const centre = (skip + (south ? -cut : cut)) / 2
    k.box(centre, y < 1 ? y + sill : y, 0.217, w + 0.064 - skip - cut, 0.099, y > 3.2 ? 0.639 : 0.337, black)
  }
  const labels: [number, number, string][] = south
    ? [
        [0.213, 0.253, 'Est 1689'],
        [0.673, 0.329, 'EDE & RAVENSCROFT'],
        [0.894, 0.133, 'ROBE MAKERS'],
      ]
    : [
        [0.737, 0.256, 'Est 1689'],
        [0.337, 0.347, 'EDE & RAVENSCROFT'],
      ]
  for (const [u, span, name] of labels)
    k.sign(
      w * (u - 0.5),
      3.382,
      0.161,
      span * w,
      name === 'ROBE MAKERS' ? 0.228 : 0.4,
      name,
      '#171d1c',
      '#d5ac66',
      0,
      { font: 'Georgia,serif', border: false, weight: 600, raised: true, tracking: 0.017 }
    )
  for (let j = 0; j < posts.length; j++) {
    const x = w * (posts[j] - 0.5)
    const cut = j === (south ? posts.length - 1 : 0) ? bevel : 0
    const pier = x + (south ? -cut : cut) / 2
    k.box(pier, 1.531 + foot / 2, 0.157, 0.564 - cut, 3.062 - foot, 0.319, fired)
    k.box(pier, 0.361 + (sill + foot) / 2, 0.193, 0.618 - cut, 0.671 + sill - foot, 0.378, fired)
    k.box(pier, 2.831, 0.216, 0.591 - cut, 0.38, 0.266, 'stock:#ce946e')
    const wide = ((posts[j + 1] ?? 1) - posts[j]) * w - 0.561
    if (wide < 0.33) continue
    const mid = x + 0.282 + wide / 2
    if (south && j === 0) {
      for (const side of both)
        k.box(mid + side * wide * 0.238, 1.231 + sill, 0.153, wide * 0.44, 2.307, 0.056, 'wood:#202423')
      k.box(mid, 2.704 + sill / 2, 0.134, wide, 0.488 - sill, 0.061, 'glass:#545462')
      k.ball(mid, 1.286 + sill, 0.188, 0.061, 0.061, 0.052, brass)
      continue
    }
    k.box(mid, 1.584 + sill / 2, 0.273, wide, 1.967 - sill, 0.012, clear)
    k.box(mid, 0.568 + sill, -0.198, wide, 0.072, 0.667, '#845330')
    k.box(mid, 0.372 + sill, 0.211, wide, 0.391, 0.11, black)
    const count = Math.max(1, Math.floor(wide / 0.934))
    for (let i = 0; i < count; i++) {
      const u = mid + wide * ((i + 0.5) / count - 0.5)
      k.at(u, sill + 0.074, -0.384, (i % 2 ? -1 : 1) * 0.193, () =>
        jacket(k, 0, ['#3e4352', '#9d4239', '#a39984', '#544d42'][(i + j) % 4])
      )
    }
    k.box(mid, 2.811, 0.283, wide, 0.439, 0.012, clear)
    for (let i = 0; i < Math.round(wide / 0.314); i++)
      k.box(x + 0.307 + i * 0.314, 2.797, 0.315, 0.023, 0.482, 0.022, black)
    k.box(mid, 2.559, 0.338, wide, 0.074, 0.081, black)
    for (let i = 1; i < Math.ceil(wide / 1.14); i++)
      k.box(
        x + 0.284 + (wide * i) / Math.ceil(wide / 1.14),
        1.565 + sill / 2,
        0.292,
        0.036,
        2.036 - sill,
        0.042,
        brass
      )
  }
}

function oriel(k: Kit, w: number, south: boolean) {
  const wide = south ? 3.113 : 2.464
  k.box(0, 7.266, 0.154, wide, 6.587, 0.351, 'plaster:#756e63')
  for (const s of both) k.box(s * wide * 0.49, 7.231, 0.339, 0.073, 6.544, 0.052, milk)
  for (const y of [5.317, 9.117]) {
    k.at(0, y, 0.251, 0, () => {
      sash(k, 0, 0, wide - 0.069, 2.392, 8)
      for (const u of [-1, 0, 1]) k.box(u * wide * 0.25, 0, 0.143, 0.071, 2.453, 0.071, milk)
      k.box(0, 0.616, 0.163, wide, 0.108, 0.053, milk)
    })
    for (const s of both) k.at(s * wide * 0.49, y, 0.18, (s * Math.PI) / 2, () => sash(k, 0, 0, 0.27, 2.392, 1))
  }
  for (const u of south ? [-1, 0, 1] : [-1, 1]) {
    k.box(u * wide * 0.397, 3.769, 0.33, 0.097, 0.195, 0.345, brass, -0.447)
  }
  const span = south ? w * 0.495 : 1.379
  const top = 10.767 + span * 0.867
  k.tri([-span, 10.744, 0.079], [span, 10.744, 0.079], [0, top, 0.079], 'plaster:#c1b69f')
  for (const s of both) {
    const l = span * Math.hypot(1, 0.867)
    k.box((s * span) / 2, 10.767 + span * 0.4335, -1.329, l, 0.107, 3.122, slate, 0, 0, -s * 0.714)
    k.box((s * span) / 2, 10.767 + span * 0.4335, 0.239, l, 0.132, 0.099, milk, 0, 0, -s * 0.714)
  }
  if (south) k.at(0, 0, 0.066, 0, () => sash(k, 0, 11.794, 1.273, 1.348))
}

// One sales floor wraps round the two oriels. The Trumpington wall turns
// slightly past square, reaching 0.88 m east of the canted corner.
function outfitter(k: Kit) {
  const floor = 0.22,
    top = 3.194,
    back = -9.103
  const shades = ['#2f374a', '#423b35', '#805349', '#8d836e', '#34353b']
  for (const [y, tint] of [
    [floor, 'weatheredOak:#916443'],
    [top, '#e8d2b6'],
  ] as const) {
    k.tri([-9.763, y, 0], [0, y, 0], [0.858, y, back], tint)
    k.tri([-9.763, y, 0], [0.858, y, back], [-9.763, y, back], tint)
  }
  k.box(-9.751, 1.61, back / 2, 0.126, 3.22, -back, '#614232')
  k.box(-4.43, 1.61, back, 10.58, 3.22, 0.1, '#d9bf93')
  for (const x of [-8.317, -6.339, -1.262]) coatStand(k, x, -8.591, 0, shades)
  for (const z of [-5.759, -3.698]) coatStand(k, -9.278, z, Math.PI / 2, shades)
  checkout(k, -4.031, -6.792, 0, '#563b2c')
  knitTable(k, -5.459, -2.641, 0, shades)
  knitTable(k, -2.314, -4.479, Math.PI / 2, [...shades].reverse())
  for (const x of [-7.93, -5.92, -3.91, -1.9]) {
    pendant(k, x, -1.37, top, '#795043')
    pendant(k, x, -5.85, top, '#355044')
  }
}

function tailors(k: Kit, w: number, south: boolean) {
  k.box(0, 7.256, 0.021, w, 6.948, 0.082, fired)
  storefront(k, w, south)
  for (const side of both) k.at(side * w * 0.25, 0, 0, 0, () => oriel(k, w * 0.5, south))
  k.box(0, 10.583, 0.169, w, 0.241, 0.453, milk)
  k.cyl(0, 7.187, 0.092, 0.037, 0.047, 6.761, milk, 8)
  if (south)
    k.sign(w * 0.401, 4.392, 0.11, 1.468, 0.195, 'SILVER STREET', '#332e2b', '#efe9d9', 0, {
      tracking: 0.032,
      weight: 600,
    })
}

export default {
  id,
  name: 'Ede & Ravenscroft · Silver Street',
  view: [6.46, 182.37, 5.38, 176.42, 3.381],
  wall: gault,
  eaves: 10.762,
  shopOpenings: [
    {
      from: [-27.41, 185.06],
      to: [11.37, 174.85],
      head: 3.55,
      span: [(barberCentre - 3.13) / silverWidth, (barberCentre + 3.13) / silverWidth],
    },
    { from: [-27.41, 185.06], to: [11.37, 174.85], head: 3, span: [1 - (0.794 * shopWidth) / silverWidth, 1] },
    { from: [11.37, 174.85], to: [9.84, 165.57], head: 3, span: [0, 0.936] },
  ],
  facade(k, { w, yaw, x, z }) {
    if (w > 39 && Math.cos(yaw) > 0.94) {
      const width = shopWidth
      k.at(w / 2, 0, 0, 0, () => outfitter(k))
      k.at(-width / 2, 0, 0, 0, () => residence(k, w - width))
      k.at((w - width) / 2, 0, 0, 0, () => tailors(k, width, true))
      return true
    }
    if (x > 9 && z > 169 && Math.sin(yaw) > 0.9) {
      tailors(k, w, false)
      return true
    }
    return false
  },
  extra(k) {
    k.at(11.37, 0, 174.85, 0.997, () => {
      const step = pavement(k)
      const foot = k.scope === 'district' ? step - 0.06 : 0
      const fascia = k.scope === 'district' ? 0.64 : 0
      k.box(0, 1.524 + (foot + fascia) / 2, 0.066, 1.277, 3.056 + fascia - foot, 0.302, black)
      k.box(0, 1.273 + step, 0.236, 1.079, 2.446, 0.099, 'wood:#242321')
      k.box(0, 2.713 + step / 2, 0.225, 1.132, 0.434 - step, 0.063, 'glass:#574d49')
      k.sign(0, 3.34, 0.245, 1.154, 0.151, 'TAILORS', '#191c19', '#cfad6b', 0, { border: false })
      k.box(0.438, 1.001 + step, 0.309, 0.045, 0.328, 0.041, brass)
    })
  },
} satisfies BuildingDetail
