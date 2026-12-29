import { terrain, type Kit } from '../kit'
import { buildingLevel, wallFooting } from '../foundations'
import type { Vec2 } from '../../geo'
import { length, yawOf } from '../streetPlan'
import { terraceShop, terraceUpper } from '../EastFrontages'
import { streetThreshold } from '../coreFrontage'
import { panel, windowGlass } from '../wallPanel'
import { lionPortals } from '../grandArcade/lionEntrances'
import { portalFace } from '../grandArcade/portals'
import type { BuildingDetail, Elevation } from './types'

// Petty Cury. The two runs meet at the open mall entrance, between 8 and 9.
// https://www.love-cambridge.com/wp-content/uploads/2025/12/Petty-Cury-scaled.jpg
// https://greenstreetnews.com/tachyon/2025/09/LION-YARD-0525_031-1-scaled.jpg
// https://torridon.london/wp-content/uploads/2025/08/1012777-Lion-Yard-Kiosk-Unit-Leasing-v6.pdf#page=2
// https://www.thelionyard.co.uk/stores/
// https://towncentre.app/cambridge/lion-yard
// https://pureseoul.co.uk/blogs/pureseoul-news-room/new-k-beauty-store-opening-cambridge-lion-yard-press
const id = 'w40937938'
const white = 'plaster:#f6f4ee'
const brick = 'stock:#d4ad7d'
const frame = '#252329'
const steel = 'metal:#9b9993'
const milk = '#fff9ec'
const lamp = '!#fff1ba'
const sides = [-1, 1]
const sans = { font: 'Arial', height: 0.8, border: false }

type Display = 'burger' | 'food' | 'jewels' | 'shoes' | 'suits' | 'beauty' | 'bank' | 'restaurant'
type Tenancy = [name: string, bays: number, background: string, lettering: string, kind: Display]
const west: Tenancy[] = [
  ['SHAKE SHACK', 2, '#35363a', '#94c75e', 'burger'],
  ['TESCO', 3, '#fafafa', '#d62134', 'food'],
  ['HEYTEA', 1, '#f5f4f0', frame, 'food'],
  ['Accessorize', 1, '#db9e32', milk, 'jewels'],
  ['F.HINDS', 1, '#eee9dd', '#333947', 'jewels'],
]
const east: Tenancy[] = [
  ['MINISO', 2, '#da273a', milk, 'beauty'],
  ['MOSS BROS.', 1, '#1c2026', milk, 'suits'],
  ['PURESEOUL', 1, '#77b7dc', milk, 'beauty'],
  ['Clarks', 2, '#182727', milk, 'shoes'],
  ['WINGSTOP', 1, '#164039', milk, 'restaurant'],
  ['OSEYO', 1, '#212326', milk, 'food'],
  ['KINEYA', 2, '#252522', milk, 'restaurant'],
  ['SUSHINOYA', 1, '#7b2928', milk, 'restaurant'],
  ['NatWest', 1, '#491868', milk, 'bank'],
]

// Cover the crossfall at the ends of a bay, as on the shell footing.
const footing = (k: Kit) => (k.scope === 'district' ? 0.16 : 0)

function pier(k: Kit, face: Elevation, x: number, step = streetThreshold(k, id, face, x, 0.83)) {
  const h = face.h,
    skirt = footing(k)
  // Cruciform posts continue the upper fins down to a brown tile plinth.
  // MarketLanes accounts for the projecting posts on both runs.
  k.box(x, 1.711 + (step - skirt) / 2, 0.817, 0.51, 3.422 - step + skirt, 0.351, white)
  k.box(x, 1.711 + (step - skirt) / 2, 0.831, 0.258, 3.422 - step + skirt, 0.689, white)
  k.box(x, 5.225, 0.71, 0.51, 3.63, 0.71, white)
  k.box(x, (h + 3.365) / 2, 1.071, 0.241, h - 3.365, 0.204, white)
  for (const [w, d] of [
    [0.575, 0.409],
    [0.301, 0.746],
  ]) {
    k.box(x, 0.173 + step - skirt / 2, 0.83, w, 0.346 + skirt, d, '#49332d')
    for (const y of [0.122, 0.233, 0.344]) k.box(x, y + step, 0.83, w + 0.008, 0.013, d + 0.008, '#806961')
  }
  k.box(x, h + 0.015, 1.063, 0.279, 0.052, 0.282, steel)
}

// A pair of tall narrow lights flank each projecting brick panel.
function upper(k: Kit, w: number, h: number, corner: boolean, sheltered = false) {
  const pane = w * 0.72
  k.box(0, 3.95, 0.49, w, 1.21, 1.04, white)
  k.box(0, 5.59, 0.48, w, 2.08, 1, corner ? brick : white)
  k.box(0, 5.59, 0.96, pane, 2.08, 0.4, frame)
  for (const s of sides) {
    if (sheltered) windowGlass(k, (s * pane) / 4, 5.6, 1.186, pane / 2 - 0.115, 1.92, s, true, 'glass:#283039')
    else k.box((s * pane) / 4, 5.6, 1.165, pane / 2 - 0.115, 1.92, 0.042, 'glass:#697986')
    k.cyl((s * w) / 4, 3.334, 0.656, 0.095, 0.095, 0.032, lamp)
  }
  k.box(0, 6.707, 0.497, w, 0.172, 1.126, white)
  k.box(0, (h + 6.79) / 2, 0.39, w, h - 6.79, 0.84, white)
  k.box(0, 7.52, 0.51, w, 1.46, 1.038, brick)
  k.box(0, (h + 8.18) / 2, 0.516, w - 1.87, h - 8.18, 1.026, brick)
  k.box(0, h, 0.515, w - 1.83, 0.09, 1.096, '#a58e72')
  for (const s of sides) {
    const x = s * (w / 2 - 0.526)
    k.box(x, (8.25 + h - 0.43) / 2, 0.846, 0.825, h - 8.68, 0.12, frame)
    k.box(x, (8.25 + h - 0.55) / 2, 0.91, 0.705, h - 8.962, 0.034, 'glass:#4e5b66')
    k.box(x, 8.25, 0.929, 0.827, 0.056, 0.288, steel)
    k.box(x, 7.896, 1.065, 0.143, 1.042, 0.127, white, 0, 0, s * 0.77)
  }
}

function lettering(k: Kit, unit: Tenancy, w: number, h: number, z: number) {
  const [name, , bg, ink] = unit
  if (name === 'TESCO') {
    k.sign(0, h * 0.21, z, w, h * 0.48, name, bg, ink, 0, { height: 0.87 })
    k.sign(0, -h * 0.235, z, w, h * 0.41, 'express', bg, '#225693', 0, { height: 0.9 })
    for (let i = -2; i <= 2; i++) k.box(i * w * 0.139, 0, z + 0.008, w * 0.105, h * 0.05, 0.01, '#225693')
  } else {
    const serif = ['F.HINDS', 'Clarks', 'Accessorize'].includes(name)
    k.sign(0, 0, z, w, h, name, bg, ink, 0, serif ? { height: 0.77 } : sans)
  }
}

function blade(k: Kit, x: number, unit: Tenancy) {
  k.box(x, 4.037, 1.694, 0.066, 0.108, 1.155, steel)
  k.box(x, 3.676, 1.731, 0.047, 0.604, 0.96, unit[2])
  for (const side of sides) {
    k.at(x + 0.031 * side, 3.676, 1.731, (side * Math.PI) / 2, () => {
      if (unit[4] !== 'burger') return lettering(k, unit, 0.944, 0.58, 0.004)
      const green = '!#73bc56'
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 8
        const b = a + Math.PI / 8
        k.rod(
          0.18 * Math.cos(a),
          0.067 + 0.13 * Math.sin(a),
          0,
          0.18 * Math.cos(b),
          0.067 + 0.13 * Math.sin(b),
          0,
          0.014,
          green
        )
      }
      for (const y of [0.067, -0.024, -0.102, -0.18]) k.box(0, y, 0, 0.36, 0.024, 0.024, green)
    })
  }
}

function display(k: Kit, x: number, span: number, [name, , bg, , kind]: Tenancy, step: number) {
  const skirt = footing(k)
  if (name === 'TESCO') {
    // The supermarket looks onto the arcade through full-height glazing.
    k.box(x, 0.115 - skirt / 2, 0.146, span, 0.23 + skirt, 0.19, frame)
    k.box(x, 1.516 - step / 2, 0.103, span, 2.51 - step, 0.022, 'glass:#65656a')
    for (let i = 0; i < 3; i++)
      k.box(x, 2.115 + i * 0.118 - step, 0.12, span * (0.37 + i * 0.12), 0.027, 0.012, '!#e7e5cf')
    return
  }
  k.box(x, 0.288 - skirt / 2, 0.145, span, 0.576 + skirt, 0.303, bg)
  k.box(x, 0.593, 0.167, span, 0.052, 0.332, steel)
  if (kind === 'burger') {
    k.box(x, 0.909, 0.163, span, 0.063, 0.321, '#b38c66')
    for (const s of sides) {
      k.rod(x + s * 0.149, 1.88, 0.233, x + s * 0.104, 1.54, 0.233, 0.016, lamp)
      k.box(x, 1.704 + s * 0.175, 0.233, 0.255 + s * 0.042, 0.033, 0.033, lamp)
    }
    k.rod(x, 1.817, 0.23, x + 0.072, 2.069, 0.23, 0.018, lamp)
  } else if (kind === 'restaurant') {
    k.box(x, 0.966, 0.159, span, 0.084, 0.303, '#b58351')
    k.cyl(x, 2.373 - step / 2, 0.189, 0.013, 0.013, 0.533 - step, frame)
    k.cyl(x, 2.053, 0.189, 0.071, 0.145, 0.164, bg)
    k.ball(x, 1.973, 0.189, 0.079, 0.07, 0.079, lamp)
    for (const s of sides) {
      const u = x + (s * span) / 4
      k.cyl(u, 1.072, 0.192, 0.139, 0.066, 0.128, milk)
      k.cyl(u, 1.139, 0.192, 0.12, 0.125, 0.012, '#c37942')
      for (const d of sides) k.rod(u, 1.121, 0.183, u + 0.091 + d * 0.021, 1.378, 0.19, 0.008, '#e0bc88')
    }
  } else if (kind === 'bank') {
    k.box(x, 1.364, 0.166, 0.966, 1.5, 0.21, steel)
    k.box(x, 1.53, 0.279, 0.637, 0.374, 0.043, '!#597bbb')
    k.box(x, 1.103, 0.293, 0.494, 0.061, 0.051, frame)
  } else if (kind === 'suits') {
    k.cyl(x, 1.037, 0.167, 0.033, 0.033, 0.888, steel)
    k.box(x, 1.685, 0.171, 0.524, 0.87, 0.16, '#454555')
    for (const s of sides) {
      k.box(x + s * 0.29, 1.737, 0.162, 0.139, 0.716, 0.161, '#454555', 0, 0, s * 0.155)
      k.box(x + s * 0.084, 1.927, 0.266, 0.116, 0.442, 0.044, milk, 0, 0, -s * 0.377)
    }
  } else {
    const colors = kind === 'beauty' ? ['#fbbabb', '#fff7df', '#addade'] : ['#ba5631', '#f3d77b', '#7d9a72']
    for (let i = 0; i < 3; i++) {
      const y = 0.66 + i * 0.423
      k.box(x, y, 0.187, span, 0.041, 0.263, kind === 'jewels' ? lamp : milk)
      const count = kind === 'shoes' || kind === 'jewels' ? 2 : 5
      for (let j = 0; j < count; j++) {
        const p = x + ((j + 0.5) / count - 0.5) * span
        if (kind === 'shoes') {
          k.ball(p, y + 0.103, 0.206, 0.173, 0.091, 0.072, i % 2 ? '#865533' : '#e5ded2')
          k.box(p, y + 0.044, 0.205, 0.34, 0.044, 0.137, frame)
        } else if (kind === 'jewels') {
          k.box(p, y + 0.134, 0.181, 0.227, 0.217, 0.123, '#252334', -0.25)
          for (const s of sides) k.rod(p, y + 0.086, 0.271, p + s * 0.083, y + 0.216, 0.239, 0.009, '!#ffe59a')
        } else if (name === 'HEYTEA') {
          k.cyl(p, y + 0.134, 0.199, 0.077, 0.056, 0.213, colors[(i + j) % 3])
          k.cyl(p, y + 0.253, 0.199, 0.081, 0.081, 0.027, milk)
        } else k.box(p, y + 0.139, 0.186, span / 6, 0.235, 0.155, colors[(i + j) % 3])
      }
    }
  }
}

// The pavement drops by nearly a metre below the centre's datum.
// Leave the upper glass and fascia aligned. Set the handles and transom
// at a constant height above each pair of doors.
function doors(k: Kit, w: number, step: number) {
  const base = step - footing(k)
  for (const x of [-w / 2, 0, w / 2]) k.box(x, 1.33 + base / 2, 0.189, 0.068, 2.66 - base, 0.128, frame)
  for (const y of [0.109, 2.61]) k.box(0, y + step, 0.19, w, 0.106, 0.12, frame)
  for (const s of sides) {
    k.box((s * w) / 4, 1.336 + step / 2, 0.164, w / 2 - 0.058, 2.393 - step, 0.056, 'glass:#425463')
    k.box(s * 0.128, 1.233 + step, 0.255, 0.036, 0.646, 0.098, steel)
  }
}

function shop(k: Kit, unit: Tenancy, w: number, door: boolean, step: number) {
  const base = step - footing(k)
  const food = ['restaurant', 'food', 'burger'].includes(unit[4])
  k.box(
    0,
    1.591 + base / 2,
    0.04,
    w,
    3.182 - base,
    0.094,
    food ? 'cafeWindow:#a69482' : unit[4] === 'bank' ? 'glass:#385062' : 'shopWindow:#766b63'
  )
  k.box(0, 3.002, 0.141, w, 0.675, 0.298, unit[2])
  k.box(0, 2.632, 0.231, w, 0.048, 0.146, lamp)
  if (door) {
    k.at(0, 3.002, 0.3, 0, () => lettering(k, unit, Math.min(w - 0.724, 3.722), 0.566, 0))
    doors(k, 1.98, step)
  }
  for (const s of sides) {
    const x = s * (door ? w / 4 + 0.46 : w / 4)
    k.at(0, step, 0, 0, () => display(k, x, w / 2 - (door ? 1.151 : 0.172), unit, step))
    k.box(s * (w / 2 - 0.049), 1.335 + base / 2, 0.201, 0.092, 2.67 - base, 0.249, frame)
  }
  if (!door) k.box(0, 1.311 + base / 2, 0.176, 0.059, 2.622 - base, 0.114, frame)
}

// The hotel occupies the roof over the west arm. Its sign faces Petty Cury.
function hotel(k: Kit, h: number) {
  const purple = '#502864'
  const y = h - 1.626
  k.cyl(0, y, 1.109, 0.592, 0.592, 0.154, purple, 24, Math.PI / 2)
  k.cyl(0, y, 1.193, 0.465, 0.465, 0.032, milk, 24, Math.PI / 2)
  k.cyl(-0.124, y + 0.096, 1.218, 0.394, 0.394, 0.026, purple, 24, Math.PI / 2)
  for (const s of sides) k.ball(-0.164, y + s * 0.119, 1.242, 0.057, 0.057, 0.017, lamp)
  k.sign(0, y - 0.953, 1.055, 3.201, 0.538, 'Premier Inn', '#b48c62', milk, 0, sans)
}

function run(k: Kit, face: Elevation, units: Tenancy[]) {
  const { w: width, h } = face
  const w = width / units.reduce((n, unit) => n + unit[1], 0)
  let edge = width / 2
  for (const unit of units) {
    for (let j = 0; j < unit[1]; j++) {
      pier(k, face, edge)
      if (!j) blade(k, edge, unit)
      const axis = edge - w / 2
      k.at(axis, 0, 0, 0, () => {
        upper(k, w, h, false)
        if (unit[4] === 'burger' && j === 0) hotel(k, h)
        shop(k, unit, w, j === Math.floor(unit[1] / 2), streetThreshold(k, id, face, axis))
      })
      edge -= w
    }
  }
  pier(k, face, edge)
}

// Looking north from St Andrew the Great, 25 October 2021.
// https://www.geograph.org.uk/photo/7023928
// At Lion House the survey follows the upper storeys. Return the solid
// backing inside vertices 30–32, about 1.29 m behind the original piers.
// The low wall and fixed glazing stay on the original street boundary.
const shelter = 1.29
const lionBack: Vec2[] = [
  [275.965, -135.485],
  [272.356, -128.369],
  [266.356, -126.099],
]

function lowWall(k: Kit, w: number) {
  const left = 0.28 - w / 2,
    end = w / 2 - 0.73,
    iron = 'metal:#27282a',
    buff = 'stock:#c0a577'
  // The taller brick stop receives the end of the pipe. Keep it on
  // the building side of the birch, clear of the side path w139888688.
  k.box((left + end) / 2, 0.254, 0.042, end - left, 0.938, 0.231, buff)
  k.box(end - 0.678, 0.948, 0.042, 1.356, 0.461, 0.231, buff)
  k.box(end - 0.678, 1.192, 0.042, 1.394, 0.043, 0.265, 'stone:#a89d80')
  k.box(end - 0.603, 0.522, 0.163, 0.588, 0.425, 0.019, '#d26457')
  k.rod(left, 0.516, 0.247, end - 0.61, 0.516, 0.247, 0.068, 'metal:#656a68')
  k.cyl(end - 0.61, 0.516, 0.234, 0.108, 0.108, 0.147, iron, 10, Math.PI / 2)
  const railEnd = -0.15
  k.box((left + railEnd) / 2, 1.638, 0.127, railEnd - left, 0.034, 0.038, iron)
  k.box((left + railEnd) / 2, 0.748, 0.127, railEnd - left, 0.053, 0.055, iron)
  for (let i = 0; i <= 15; i++)
    k.box(left + (i * (railEnd - left)) / 15, 1.185, 0.127, 0.023, 0.921, 0.026, iron)
}

function churchColonnade(k: Kit, face: Elevation, recess = 0) {
  const { w, h, a, b } = face
  const front = b[0] === 273.28,
    bays = Math.max(1, Math.round(w / 4.6))
  const back = recess ? 'render:#a5a5a1' : 'render:#cfcec7',
    paint = 'render:#f5f4ef'
  const threshold = (u: number) => streetThreshold(k, id, face, u, 0.15)
  const base = Math.min(threshold(-w / 2), threshold(0), threshold(w / 2)) - footing(k)
  k.box(0, (3.38 + base) / 2, 0.027 - recess, w, 3.38 - base, 0.069, back)
  if (recess) {
    // Close the floor, slab edge and roof above both sheltered bays.
    // Stagger the soffits slightly at the mitre.
    k.box(0, threshold(0) - 0.076, -recess / 2, w, 0.173, recess + 0.035, 'stone:#8b827a')
    k.box(0, (h + 3.34) / 2, -0.975, w, h - 3.35, 0.796, white)
  }
  k.box(0, front ? 3.322 : 3.332, 0.185 - recess / 2, w, 0.081, 0.407 + recess, '#aaa9a4')
  k.box(0, 3.935, 0.224, w, 1.176, 0.315, paint)
  k.box(0, 3.354, 0.377, w, 0.054, 0.048, 'metal:#989893')
  const edge = (i: number) => (front && i === 1 ? -1.12 : w * (i / bays - 0.5))
  function post(x: number) {
    const step = threshold(x)
    // The middle post stands behind the ironwork and the low wall.
    const behindWall = front && x === edge(1)
    k.at(0, 0, behindWall ? -1.13 : -0.844, 0, () => pier(k, face, x, step))
    if (!recess) return
    k.box(x, 3.236, behindWall ? -0.286 : 0, 0.595, 0.128, 0.765, paint)
    if (behindWall) return
    k.box(x, step + 0.358, -0.014, 0.598, 0.038, 0.435, '#715449')
    k.box(x, step + 0.358, -0.014, 0.323, 0.039, 0.773, '#715449')
    for (const s of sides) k.box(x + s * 0.102, step + 0.17, 0.364, 0.009, 0.339, 0.009, '#937b70')
  }
  for (let i = 0; i < bays; i++) {
    const pitch = edge(i + 1) - edge(i)
    const x = edge(i) + pitch / 2
    // The paired upper lights and brick fins are visible through the
    // trees. Continue the proportions of the existing Petty Cury bays.
    k.at(x, 0, -0.73, 0, () => upper(k, pitch, h, true, true))
    // The display at Church Walk already occupies the end of this face.
    if (i > 0 || a[0] !== 269.39) post(edge(i))
    if (recess && !front) {
      // Fixed side lights behind the posts. The skirting and outer
      // pane close the recess at the existing collision line.
      const step = threshold(x),
        height = 3.18 - step
      k.box(x, step + 0.056, 0, pitch, 0.353, 0.164, '#584941')
      windowGlass(k, x, step + height / 2, 0.09 - recess, pitch - 0.38, height, 6, true, 'glass:#323639')
      panel(k, x, step + height / 2, 0.012, pitch - 0.23, height, 'plateGlass:#879496')
      for (const s of sides) k.box(x + s * pitch * 0.166, step + height / 2, 0.036, 0.044, height, 0.086, steel)
      k.box(x, 3.216, 0.038, pitch, 0.12, 0.102, frame)
    }
  }
  if (recess && !front) post(w / 2)
  // A plain service door and a dark, metal-framed glazed panel face
  // the churchyard footway on the short return at vertices 32 and 31.
  // The mapped entrance to Lion House is farther back inside the site.
  if (!front) return
  const door = -0.85,
    light = w / 2 - 1.35
  k.at(0, threshold(0), 0, 0, () => lowWall(k, w))
  k.at(door, threshold(door), -recess, 0, () => {
    k.box(0, 1.085, 0.079, 1.31, 2.225, 0.092, '#797973')
    k.box(0, 1.08, 0.118, 1.211, 2.151, 0.042, back)
    k.box(0.466, 1.04, 0.153, 0.144, 0.038, 0.059, steel)
  })
  k.at(light, threshold(light), -recess, 0, () => {
    k.box(0, 1.396, 0.079, 1.383, 2.845, 0.084, frame)
    windowGlass(k, 0, 1.395, 0.128, 1.277, 2.695, 6, false, 'glass:#282843')
    for (let i = 0; i < 9; i++) k.box(0.1, 1.31 + 0.111 * i, 0.143, 0.984, 0.024, 0.012, '#60617e')
    panel(k, 0, 1.395, 0.173, 1.33, 2.702, 'plateGlass:#9faab2')
    for (const s of sides) k.box(s * 0.688, 1.399, 0.134, 0.042, 2.842, 0.098, steel)
    k.box(0, 2.805, 0.139, 1.41, 0.054, 0.093, steel)
    k.box(0, 0.053, 0.139, 1.41, 0.126, 0.089, steel)
  })
}

// The 11.4 m eaves calculated across the whole shopping centre obscure
// the single-storey extension at Post Office Terrace. The 1 m EA TL4555
// DSM minus terrain (tools/heights) reads about 4–5 m over the shop and
// 7.7–8.5 m at the ridge of the recessed range. OSM vertices 45 and 49
// run behind the shop, 4–5 m back from its frontage on edge 46–47.
function terraceWing(k: Kit, points: Vec2[]) {
  type Vertex = [number, number, number]
  const front = 3.534,
    back = 4.78,
    eaves = 6.674
  const stone = 'plaster:#ebdfc6'
  const vertex = (i: number, y: number): Vertex => [points[i][0], y, points[i][1]]
  const returns = [back, front, front, 4.691, back]
  // Steve Mole's Cambridge Central ATE photograph looks west from the
  // service fork beside the exchange. The same north wall continues to
  // the St Andrew's passage. Its eastern end is outside the photograph.
  // https://telephone-exchanges.org.uk/exchanges/cambridge-exchanges/
  // https://telephone-exchanges.org.uk/wp-content/uploads/2024/12/Cambridge-Central_ATE.jpg
  const serviceBrick = 'stock:#f0d6c2'
  function serviceSide(i: number, w: number, step: number, base: number) {
    // Only the backs facing the exchange have documented high vents.
    // Leave the ground floor clear of the shop windows on Church Walk.
    if (i >= 52) {
      const count = i === 53 ? 2 : 1
      for (let j = 0; j < count; j++) {
        const u = ((j + 0.5) / count - 0.5) * w
        k.box(u, 5.26, 0.025, 0.629, 1.306, 0.075, '#38332e')
        k.box(u, 5.26, 0.068, 0.497, 1.155, 0.017, 'perforated:#534b41')
        k.box(u, 4.598, 0.05, 0.67, 0.058, 0.108, 'stone:#8b7967')
      }
      k.box(w * 0.353, 2.496, 0.031, 0.255, 0.391, 0.071, 'metal:#584a3f')
      k.box(w * 0.353, 2.496, 0.072, 0.187, 0.296, 0.018, 'grate:#312d28')
    }
    k.box(0, 0.048 + (step + base) / 2, 0.008, w, 0.116 + step - base, 0.028, 'stock:#9d8c7c')
  }
  // Join the thin channel and concrete margin at each mapped change of
  // bearing. Keep the asphalt unmarked on this side of the lane.
  const edge = (index: number, inset: number, y: number): Vertex => {
    const p = points[index]
    const a = yawOf(points[index + 1], p),
      b = index === 47 ? a : yawOf(p, points[index - 1])
    const scale = inset / (1 + Math.cos(a - b))
    return [p[0] + scale * (Math.sin(a) + Math.sin(b)), y, p[1] + scale * (Math.cos(a) + Math.cos(b))]
  }
  function channel(i: number) {
    const strip = (lo: number, hi: number, y: number, finish: string, outer = y) => {
      const a = edge(i + 1, lo, y),
        b = edge(i + 1, hi, outer)
      const c = edge(i, hi, outer),
        d = edge(i, lo, y)
      k.tri(a, b, c, finish)
      k.tri(a, c, d, finish)
    }
    strip(0, 0.124, 0.023, 'aggregate:#9e9488', 0.017)
    strip(0.124, 0.142, 0.017, 'stone:#716961', -0.003)
    strip(0.142, 0.237, -0.003, 'asphalt:#574f4a', -0.001)
    strip(0.237, 1.17, -0.001, 'asphalt:#c8c3b7', -0.004)
  }
  terrain(k, () => {
    for (let i = 47; i < 54; i++) channel(i)
  })
  function face(i: number, j: number, h: number, top = h, detail?: (k: Kit, w: number) => void) {
    const a = points[j],
      b = points[i],
      w = length(a, b),
      x = (a[0] + b[0]) / 2,
      z = (a[1] + b[1]) / 2,
      yaw = yawOf(a, b)
    const base = k.scope === 'district' ? wallFooting(a, b, buildingLevel(id), 0) : 0
    const step = streetThreshold(k, id, { x, z, yaw }, 0, i === 46 ? 0.372 : 0.12)
    k.at(x, 0, z, yaw, () => {
      const low = Math.min(h, top)
      const finish = i >= 47 ? serviceBrick : stone
      k.box(0, (low + base) / 2 - 0.033, -0.076, w + 0.02, low + 0.066 - base, 0.152, finish)
      if (h !== top) k.tri([-w / 2, top, 0], [w / 2, h, 0], [h < top ? -w / 2 : w / 2, low, 0], finish)
      if (i >= 47) return serviceSide(i, w, step, base)
      if (detail === terraceShop && step < 0) {
        // Keep a 9 cm sill at the middle of the doorway. Close the gap
        // above the lowered shop with a course below the original eaves.
        const drop = 0.085 - step
        k.box(0, low - drop / 2, 0.088, w, drop + 0.012, 0.178, 'stock:#d1c4ac')
        k.at(0, -drop, 0, 0, () => terraceShop(k, w))
      } else if (detail) detail(k, w)
      else if (w > 1.5) {
        k.box(0, 0.221 + (step + base) / 2, 0.031, w, 0.478 + step - base, 0.086, 'stone:#ab9982')
        k.rod(-w / 2, top - 0.046, 0.039, w / 2, h - 0.046, 0.039, 0.057, 'metal:#454641')
        if (low === eaves) {
          const n = Math.ceil(w / 3.1)
          for (let bay = 0; bay < n; bay++) {
            const x = w * ((bay + 0.5) / n - 0.5)
            k.box(x, 4.81, 0.031, 1.162, 1.536, 0.076, 'sash:#e2dbc9')
            k.box(x, 4.01, 0.064, 1.331, 0.119, 0.157, 'stone:#beac92')
          }
        }
      }
    })
  }
  for (let i = 39; i < 54; i++) {
    if (i >= 45 && i < 49) face(i, i + 1, returns[i - 45], returns[i - 44], i === 46 ? terraceShop : undefined)
    else face(i, i + 1, eaves)
  }
  face(45, 49, eaves, eaves, terraceUpper)

  // Fill the sloping shop roof against the actual skew wall line. The
  // deeper range has a separate hipped ridge behind its upper windows.
  const slate = 'slate:#878486'
  for (let i = 46; i < 49; i++)
    k.tri(vertex(45, back), vertex(i + 1, returns[i - 44]), vertex(i, returns[i - 45]), slate)
  const ridge: Vertex[] = [
    [277.57, 8.68, -86.87],
    [286, 8.48, -89],
    [294, 8.156, -92],
    [304, 7.818, -95.85],
  ]
  const sections = [
    [39, 40, 41, 42, 43, 44, 45, 49],
    [49, 50, 51, 52, 53, 54, 39],
  ]
  const peaks = [
    [0, 1, 1, 2, 2, 2, 3],
    [3, 3, 2, 1, 0, 0],
  ]
  for (const [s, line] of sections.entries()) {
    let previous = peaks[s][0]
    for (let i = 0; i < line.length - 1; i++) {
      const peak = peaks[s][i],
        a = vertex(line[i], eaves),
        b = vertex(line[i + 1], eaves)
      k.tri(a, ridge[peak], b, slate)
      if (peak !== previous) k.tri(a, ridge[previous], ridge[peak], slate)
      previous = peak
    }
  }
}

export default {
  id,
  name: 'Lion Yard · Petty Cury',
  // Carry the Petty Cury sightline through the open passage to its
  // eastern return, preserving the original entrance angle and pitch.
  view: [191, -130.33, 200.312, -126.138, 4.64],
  shell(b) {
    const p = b.points
    return { ...b, points: [...p.slice(0, 31), ...lionBack, ...p.slice(32, 40), ...p.slice(54)] }
  },
  extra(k, b, h) {
    terraceWing(k, b.points)
    lionPortals(k, h)
    for (const i of [32, 31]) {
      const a = b.points[i],
        end = b.points[i - 1],
        x = (a[0] + end[0]) / 2,
        z = (a[1] + end[1]) / 2,
        yaw = yawOf(a, end)
      k.at(x, 0, z, yaw, () => churchColonnade(k, { a, b: end, w: length(a, end), x, z, yaw, h }, shelter))
    }
  },
  facade(k, face) {
    const { w, h, x, z } = face
    if (z < -132 && w > 60) run(k, face, east)
    else if (z < -119 && x < 180 && w > 40) run(k, face, west)
    else if (portalFace(face.a, face.b)) return true
    else if (lionBack.includes(face.a) || lionBack.includes(face.b)) return true
    // Vertices 36–30 face w137152218. The mall portal stops at 36.
    else if (x > 266 && x < 277 && z > -135.66 && z < -101.69) churchColonnade(k, face)
    else if (x < 151 && z < -110) {
      upper(k, w, h, true)
      shop(k, west[0], w, true, streetThreshold(k, id, face, 0))
      pier(k, face, w / 2)
      for (const s of sides)
        k.sign(0, 9.535 - s * 0.576, 1.054, 3.25, 1.144, s < 0 ? 'Lion' : 'yard', '#cda775', frame, 0, sans)
      k.sign(1.277, 3.672, 1.021, 3.218, 0.266, 'Premier Inn entrance →', '#f6f4ee', '#3c224f', 0, sans)
    } else return false
    return true
  },
} satisfies BuildingDetail
