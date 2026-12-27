import type { Vec2 } from '../../geo'
import { mannequin } from '../blocks/shopDisplays'
import type { Kit } from '../kit'
import { lion, link, rise } from './plan'
import { shopLocal, type Shop } from './retailTypes'
import { yardFronts } from './yardRetail'

const ivory = '#fffaf1'
const warm = '!#fff0ce'
const silver = 'metal:#bfbcb4'
const black = 'metal:#303136'
const gold = 'metal:#d8ab61'
const oak = '#cea372'
const porcelain = '#f6f4ed'

type Stock = 'jewels' | 'phones' | 'gifts' | 'optical' | 'food' | 'clothes' | 'shoes' | 'bottles' | 'none'
export type LionBay = {
  name: string
  fascia: string
  ink?: string
  back?: string
  frame?: string
  serif?: boolean
  goods?: Stock
  // The entrance bay and the adjoining display-only bays can share a room.
  plan?: Shop
  side?: Shop
  transom?: boolean
  head?: number
  dress?: (k: Kit, w: number, doorHalf: number) => void
}

// These five shops turn the corners of the square. The end windows and
// the much longer side elevations share joinery, type and window stock.
// https://www.thelionyard.co.uk/stores/
// https://torridon.london/wp-content/uploads/2025/08/1012777-Lion-Yard-Kiosk-Unit-Leasing-v6.pdf
export const samuel: LionBay = {
  name: 'H.SAMUEL',
  fascia: '#c11927',
  back: '#be835f',
  frame: porcelain,
  goods: 'jewels',
}
export const ernest: LionBay = {
  name: 'ERNEST JONES',
  fascia: '#484036',
  back: '#b3a796',
  frame: 'metal:#7a6c54',
  goods: 'jewels',
}
export const specsavers: LionBay = {
  name: 'Specsavers',
  fascia: '#007947',
  back: '#bfcbb4',
  frame: silver,
  goods: 'optical',
}
export const vision: LionBay = {
  name: 'Vision Express',
  fascia: '#57172c',
  back: '#c69978',
  frame: black,
  goods: 'optical',
}
export const holland: LionBay = {
  name: 'H&B',
  fascia: '#ecf0d7',
  back: '#c8ddac',
  frame: silver,
  ink: '#1c5c37',
  serif: true,
  transom: true,
  goods: 'bottles',
}

export function print(k: Kit, x: number, y: number, z: number, w: number, h: number, color: string) {
  const l = x - w / 2,
    r = x + w / 2,
    b = y - h / 2,
    t = y + h / 2
  k.tri([l, b, z], [r, b, z], [r, t, z], color)
  k.tri([l, b, z], [r, t, z], [l, t, z], color)
}

function lettering(k: Kit, w: number, y: number, height: number, bay: LionBay) {
  if (!bay.name) return
  const ink = bay.ink || ivory
  const h = Math.min(0.43, height * 0.75)
  const width = Math.min(w - 0.21, Math.max(1.2, bay.name.length * 0.36))
  // The pale lettering at Thomas Sabo contrasts with the dark window
  // wall. Across Fisher Square the large green initials float on glass.
  // https://www.geograph.org.uk/photo/6320516
  if (bay.name === holland.name) {
    k.sign(0, y, 0.045, 2.28, 0.724, bay.name, 'transparent', ink, 0, {
      weight: 700,
      height: 0.98,
      raised: true,
      border: false,
    })
    return
  }
  if (bay.name === samuel.name) {
    k.sign(0, y + 0.083, 0.079, width, 0.41, bay.name, 'transparent', ink, 0, {
      font: 'Arial,sans-serif',
      weight: 700,
      height: 0.95,
      tracking: 0.06,
      border: false,
    })
    k.sign(0, y - 0.198, 0.079, width, 0.136, 'THE JEWELLER', 'transparent', ink, 0, {
      font: 'Arial,sans-serif',
      weight: 700,
      height: 0.91,
      tracking: 0.239,
      border: false,
    })
    return
  }
  if (bay.name === 'EE') {
    // Yellow discs and the double E in turquoise at the end of the link.
    for (const side of [-1, 1]) {
      const mid = y + side * 0.166
      k.cyl(0, mid, 0.062, 0.18, 0.18, 0.032, '!#ffe33a', 12, Math.PI / 2)
      for (const i of [-1, 0, 1]) print(k, 0, mid + i * 0.072, 0.083, 0.137, 0.034, bay.fascia)
      print(k, -0.052, mid, 0.083, 0.034, 0.145, bay.fascia)
    }
    return
  }
  k.sign(0, y, 0.079, width, h, bay.name, 'transparent', ink, 0, {
    font: bay.serif ? 'Georgia,serif' : 'Arial,sans-serif',
    weight: bay.serif ? 500 : 700,
    height: 0.92,
    border: false,
    raised: true,
    tracking: bay.name === ernest.name ? 0.125 : 0.035,
  })
}

function watch(k: Kit, r: number, color: string) {
  print(k, 0, 1.56, -0.65, r * 0.87, 1.43, '#b4986c')
  const ring = (i: number, z: number): [number, number, number] => {
    const a = (i * Math.PI) / 6
    return [r * Math.cos(a), 1.699 + r * Math.sin(a), z]
  }
  for (let i = 0; i < 12; i++) {
    k.tri([0, 1.699, -0.628], ring(i, -0.628), ring(i + 1, -0.628), color)
    const [x, y, z] = ring(i, -0.62)
    print(k, x * 0.86, 1.699 + (y - 1.699) * 0.86, z, 0.025, 0.025, warm)
  }
  k.tri([0, 1.677, -0.614], [0, 1.72, -0.614], [-r * 0.55, 1.699 + r * 0.42, -0.614], warm)
  k.tri([0, 1.677, -0.614], [r * 0.63, 1.699 + r * 0.56, -0.614], [0, 1.72, -0.614], warm)
}

// A single recessed physical cabinet per window. The stands and products
// are instanced. Fine print on the boxes and necklaces uses coloured faces.
function cabinet(k: Kit, w: number, side: number, bay: LionBay) {
  const kind = bay.goods
  if (!kind || kind === 'none' || w < 0.44) return
  if (kind === 'clothes') {
    k.box(0, 0.12, -0.41, w, 0.24, 0.55, porcelain)
    k.at(0, 0, -0.65, 0, () => mannequin(k, 0, side > 0 ? '#612942' : '#222334', true, 0.24))
    return
  }
  const caseColor = kind === 'jewels' ? '#8c694d' : kind === 'optical' || kind === 'phones' ? oak : porcelain
  k.box(0, 0.218, -0.515, w * 0.96, 1.15, 0.67, caseColor)
  k.box(0, 0.819, -0.517, w, 0.052, 0.734, kind === 'jewels' ? gold : ivory)
  print(k, 0, 0.758, -0.178, w * 0.94, 0.019, warm)
  if (kind === 'jewels') {
    const velvet = bay.fascia === samuel.fascia ? '#702332' : side > 0 ? '#293436' : '#32283b'
    const r = Math.min(0.42, w * 0.28)
    // Alternate watches and illuminated drops against velvet.
    k.box(0, 1.56, -0.717, r * 2, 1.43, 0.12, side < 0 ? '#e3d9c4' : velvet)
    if (side < 0) watch(k, r * 0.88, velvet)
    else {
      for (const hand of [-1, 1]) {
        const a = hand * r * 0.88
        k.tri([-0.011, 1.61, -0.65], [a + 0.011, 2.25, -0.65], [a - 0.011, 2.25, -0.65], warm)
        k.tri([-0.011, 1.61, -0.65], [0.011, 1.61, -0.65], [a + 0.011, 2.25, -0.65], warm)
      }
      k.box(0, 1.535, -0.626, 0.127, 0.127, 0.033, warm, 0, 0, 0.785)
    }
    for (const i of [-1, 0, 1]) {
      const x = i * w * 0.32,
        h = 0.21 - 0.065 * Math.abs(i)
      k.box(x, 0.845 + h / 2, -0.35, Math.min(0.24, w * 0.24), h, 0.246, ivory)
      k.box(x, 0.905 + h, -0.345, 0.063, 0.12, 0.059, gold)
      print(k, x, 0.94 + h, -0.31, 0.073, 0.063, velvet)
    }
  } else if (kind === 'optical') {
    const lens = bay.fascia === vision.fascia ? '#dc2565' : '#68b392'
    k.box(0, 1.715, -0.868, w * 0.85, 1.748, 0.026, side < 0 ? lens : '#e8ebea')
    const span = Math.min(0.321, w * 0.153)
    print(k, 0, 2.372, -0.84, span * 4.6, 0.042, '#343539')
    for (const hand of [-1, 1]) {
      const x = hand * span * 1.16
      print(k, x, 2.212, -0.837, span * 2, 0.35, '#343539')
      print(k, x, 2.212, -0.832, span * 1.77, 0.286, side < 0 ? '#344552' : lens)
      k.tri(
        [x - span * 0.83, 2.34, -0.83],
        [x + span * 0.11, 2.108, -0.83],
        [x + span * 0.51, 2.34, -0.83],
        '#94b6c7'
      )
    }
    for (const hand of [-1, 1]) k.box(hand * w * 0.44, 1.247, -0.631, 0.028, 0.812, 0.028, silver)
    for (const j of [0, 1]) {
      const y = 1.17 + j * 0.49
      k.box(0, y, -0.467, w * 0.96, 0.035, 0.37, ivory)
      for (const i of [-1, 0, 1]) {
        const x = i * w * 0.295,
          shade = (i + j) % 2 ? '#30292a' : '#533830'
        const r = Math.min(0.078, w * 0.053)
        print(k, x, y + 0.088, -0.29, r * 4.4, 0.021, shade)
        for (const hand of [-1, 1]) {
          const u = x + hand * r * 1.22
          print(k, u, y + 0.069, -0.284, r * 1.92, 0.09, shade)
          print(k, u, y + 0.069, -0.278, r * 1.55, 0.06, '#a9c2c4')
        }
      }
    }
  } else if (kind === 'phones') {
    k.box(0, 1.727, -0.816, w * 0.84, 1.78, 0.084, bay.fascia)
    const colors = ['!#ec9691', '!#9edee4', '!#ecc45a']
    for (const i of [-1, 0, 1]) {
      const x = i * w * 0.28
      k.box(x, 0.933, -0.395, 0.087, 0.18, 0.119, ivory)
      k.box(x, 1.046, -0.332, 0.13, 0.251, 0.032, black, -0.29)
      k.box(x, 1.046, -0.313, 0.11, 0.219, 0.009, colors[i + 1], -0.29)
    }
    k.box(0, 1.862, -0.737, Math.min(w * 0.54, 0.56), 1.065, 0.075, black, 0, 0, side * 0.19)
    k.box(0, 1.862, -0.69, Math.min(w * 0.47, 0.49), 0.969, 0.035, colors[side + 1], 0, 0, side * 0.19)
  } else if (kind === 'shoes') {
    k.box(0, 1.34, -0.831, w * 0.62, 1, 0.044, oak)
    for (let j = 0; j < 3; j++) {
      const x = side * ((j % 2) - 0.5) * w * 0.42,
        y = 0.874 + j * 0.475
      k.box(x, y, -0.58, 0.493, 0.035, 0.48, oak)
      k.box(x, y + 0.051, -0.459, 0.349, 0.059, 0.151, ivory)
      k.box(x, y + 0.123, -0.459, 0.323, 0.095, 0.145, j === 1 ? '#a6523f' : '#253b5e', 0, 0, side * 0.095)
    }
  } else {
    const cocoa = ['#4c362e', '#6b4336', '#8b5640', '#f9d8a0']
    const colors =
      kind === 'food'
        ? cocoa
        : bay.transom
          ? ['#9ec934', '#efe591', '#faf9cc', '#9aab60']
          : ['#488984', '#dfad62', '#d46562', '#81a059']
    for (const hand of [-1, 1]) k.box(hand * w * 0.44, 1.284, -0.797, 0.031, 0.888, 0.031, silver)
    for (let row = 0; row < 3; row++) {
      const y = 0.851 + row * 0.438
      if (row) k.box(0, y, -0.586, w, 0.033, 0.523, bay.transom ? ivory : oak)
      for (let i = -2; i <= 2; i++) {
        const x = i * w * 0.184,
          h = 0.217 + 0.041 * ((i + 2 + row) % 3),
          span = Math.min(kind === 'bottles' ? 0.16 : 0.34, w * 0.156)
        k.box(x, y + 0.018 + h / 2, -0.498, span, h, 0.231, colors[(i + row + side + 4) % 4])
        print(k, x, y + h * 0.57, -0.378, span * 0.73, h * 0.28, ivory)
        if (kind === 'bottles')
          k.box(x, y + h + 0.053, -0.498, span * 0.56, 0.071, 0.16, bay.transom ? ivory : black)
      }
    }
  }
}

// Let each display take a separate step on the square and its three
// approaches. Kit keeps the caller's frame when it resumes a bay.
export function lionBay(k: Kit, a: Vec2, b: Vec2, bay: LionBay) {
  k.later(() => shopfront(k, a, b, bay))
}

// Endpoints in hall coordinates, from left to right facing the display.
// Fascias and shelving are level. Fit the sill, returns and top panel
// to the walk's gradient, including the fall towards Petty Cury.
function shopfront(k: Kit, a: Vec2, b: Vec2, bay: LionBay) {
  const dx = b[0] - a[0],
    ds = b[1] - a[1],
    w = Math.hypot(dx, ds),
    half = w / 2
  const x = (a[0] + b[0]) / 2,
    s = (a[1] + b[1]) / 2,
    level = bay.plan?.base ?? rise(x, s)
  const y = (u: number) => rise(x + (dx * u) / w, s + (ds * u) / w) - level
  const left = y(-half),
    right = y(half),
    head = bay.plan?.head ?? bay.head ?? 2.89
  const bottom = Math.min(left, right) - 0.075
  const height = bay.head !== undefined ? 0.48 : Math.min(0.752, 3.73 + Math.min(left, right) - head)
  const frame = bay.frame ?? silver,
    back = bay.back ?? '#ebcea7'
  // Longer units continue behind adjacent windows. At the corners the
  // sales floor starts inside the return, slightly offset from the fascia.
  const room = bay.plan ?? bay.side
  const u = room ? shopLocal(room, x, s)[0] : 0
  const entrance = bay.plan ? bay.plan.door - u : 0
  const door = (bay.plan?.opening ?? 0) / 2
  const pane = 'plateGlass:#bbd5dd'
  k.at(x, level, -s, Math.atan2(ds, dx), () => {
    // Only the blind corner cases need a back. Stop at the sales floor
    // behind the glass, leaving the view through from inside intact.
    const backing = (a: number, b: number) => {
      if (b <= a) return
      k.tri([a, bottom, -0.89], [b, bottom, -0.89], [b, head, -0.89], back, undefined, [0.52, 0.52, 1.6])
      k.tri([a, bottom, -0.89], [b, head, -0.89], [a, head, -0.89], back, undefined, [0.52, 1.6, 1.6])
    }
    if (room) {
      backing(-half, -room.width / 2 - u)
      backing(room.width / 2 - u, half)
      // The long side windows fall with the pavement. Line the steps
      // between the level sales floor and the sloping plinth and soffit.
      if (bay.side) {
        const floor = room.base - level
        const top = floor + room.height
        const low = Math.min(floor, bottom)
        const high = Math.max(floor, left, right)
        k.box(0, (top + head) / 2, -0.862, w, top - head, 0.049, porcelain)
        k.box(0, (low + high) / 2, -0.862, w, high - low, 0.049, frame)
      }
    } else backing(-half, half)
    k.box(0, head + 0.066, -0.45, w, 0.056, 0.898, back)
    k.box(0, head + 0.021, -0.55, w * 0.9, 0.037, 0.108, warm)
    if (bay.transom) {
      k.box(0, head + height / 2, 0, w - 0.055, height, 0.009, pane)
      k.box(0, head + height / 2, -0.46, w - 0.055, height, 0.02, bay.fascia)
    } else k.box(0, head + height / 2, -0.095, w - 0.055, height, 0.29, bay.fascia)
    k.box(0, head + 0.019, -0.005, w - 0.03, 0.037, 0.105, frame)
    const top = bay.transom ? head + height - 0.01 : head
    k.tri([-half, top, -0.132], [half, top, -0.132], [half, right + 3.78, -0.132], porcelain)
    k.tri([-half, top, -0.132], [half, right + 3.78, -0.132], [-half, left + 3.78, -0.132], porcelain)
    for (const side of [-1, 1]) {
      const end = side * half,
        base = y(end)
      k.box(end - side * 0.03, (base + head) / 2, -0.44, 0.06, head - base + 0.04, 0.9, back)
      k.box(end - side * 0.037, base + 1.862, -0.029, 0.075, 3.77, 0.17, frame)
      const jamb = entrance + side * door
      const mid = (end + jamb) / 2,
        span = Math.abs(end - jamb)
      const pitch = Math.atan((y(end) - y(jamb)) / (end - jamb))
      const run = span / Math.cos(pitch)
      k.box(mid, y(mid) - 0.018, -0.51, run, 0.078, 0.76, porcelain, 0, 0, pitch)
      k.box(mid, y(mid) + 0.062, 0, run, 0.154, 0.082, frame, 0, 0, pitch)
      k.box(mid, (bottom + head) / 2, 0, span, head - bottom, 0.009, pane)
      if (!bay.dress) k.at(mid, y(mid), 0, 0, () => cabinet(k, span - 0.19, side, bay))
      // Leave a pocket behind the jamb for the sliding glass.
      if (door) k.box(jamb + side * 0.021, head / 2, -0.018, 0.042, head + 0.161, 0.108, frame)
    }
    bay.dress?.(k, w, door)
    lettering(k, w, head + height / 2, height, bay)
  })
}

// Lion Yard ground-floor shops and the square, from the 2024 letting
// plan and w375384960. Window depths and the display furniture are estimates.
export function lionShops(k: Kit) {
  const ee: LionBay = { name: 'EE', fascia: '#098c97', back: '#a2d6d1', frame: '#0b9299', goods: 'phones' }
  const sabo: LionBay = {
    name: 'Thomas Sabo',
    fascia: '#25232c',
    ink: '#faf6ee',
    back: '#bbaa9e',
    frame: black,
    serif: true,
    goods: 'jewels',
  }
  const tiger: LionBay = {
    name: 'Flying Tiger Copenhagen',
    fascia: '#fffbef',
    ink: '#20242a',
    back: '#ededdb',
    frame: porcelain,
    goods: 'gifts',
  }
  const hotel: LionBay = {
    name: 'Hotel Chocolat',
    fascia: '#322722',
    frame: '#382925',
    back: '#996c53',
    serif: true,
    goods: 'food',
  }
  const unit = (key: keyof typeof yardFronts, bay: LionBay) => {
    const { a, b, plan } = yardFronts[key]
    lionBay(k, a, b, { ...bay, plan })
  }
  unit('ee', ee)
  unit('sabo', sabo)
  unit('vision', vision)
  lionBay(k, lion[2], lion[3], { ...vision, name: '' })
  unit('holland', holland)
  lionBay(k, lion[6], lion[7], { ...samuel, name: '' })
  lionBay(k, lion[7], [111.5, 101.5], { ...samuel, name: '' })
  // The backlit projecting box faces the approach beside the escalators.
  k.later(() => {
    k.at(111.5, rise(...lion[7]), -102.83, -Math.PI / 2, () => {
      k.box(0, 3.265, -0.309, 2.5, 0.75, 0.766, '!#be1421')
      lettering(k, 2.65, 3.265, 0.75, samuel)
    })
  })
  lionBay(k, lion[8], lion[9], specsavers)
  lionBay(k, lion[9], lion[10], { ...specsavers, name: '' })
  lionBay(k, lion[11], lion[12], { ...ernest, name: '' })
  unit('ernest', ernest)
  unit('hotel', hotel)
  unit('tiger', tiger)
  k.later(() => linkReturns(k))
}

function linkReturns(k: Kit) {
  // Under the paired escalators the kiosk backs onto a plain return.
  const deck = rise(...lion[7])
  k.box(111.59, deck + 1.87, -97.75, 0.18, 3.78, 7.5, porcelain)
  k.box(112.83, deck + 1.87, -104.67, 0.266, 3.78, 0.266, porcelain)
  k.at(111.5, deck, -95.6, -Math.PI / 2, () => {
    k.box(0, 0.088, 0.016, 3.18, 0.187, 0.035, silver)
    for (const hand of [-1, 1]) {
      const x = hand * 0.59
      k.box(x, 1.593, 0.033, 0.99, 1.368, 0.058, silver)
      print(k, x, 1.593, 0.065, 0.925, 1.316, hand > 0 ? '#85224a' : '#3f2955')
      for (let j = -2; j <= 2; j++)
        k.box(
          x + j * 0.133,
          1.59,
          0.077,
          0.098,
          0.942 - 0.164 * Math.abs(j),
          0.012,
          (j + hand) % 2 ? '#ee9669' : '#edbdaf',
          0,
          0,
          -0.29 * hand
        )
    }
  })
  // A fully open passage under the bridge between the two centres.
  for (const i of [0, 1]) {
    const [x, s] = lion[i],
      end = link[i][1],
      hand = i ? 1 : -1
    k.box(x - 0.057, 1.875, -(s + end) / 2, 0.142, 3.82, Math.abs(s - end), porcelain)
    k.box(x + 0.021, 0.094, -(s + end) / 2, 0.029, 0.211, Math.abs(s - end), silver)
    k.box(x + 0.021, 1.884, -end - hand * 0.058, 0.034, 3.65, 0.074, silver)
    for (const y of [0.921, 1.846, 2.771])
      k.box(x + 0.015, y, -(s + end) / 2, 0.006, 0.013, Math.abs(s - end), '#c9c8c2')
    k.box(x - 0.749, 1.832, -end - hand * 0.07, 1.51, 3.75, 0.141, porcelain)
    k.box(x - 0.749, 0.094, -end - hand * 0.017, 1.51, 0.211, 0.063, silver)
  }
}
