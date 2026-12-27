import { mannequin } from '../blocks/shopDisplays'
import type { Kit } from '../kit'
import { first } from './levels'
import { print } from './lionShops'
import type { Shop } from './retailTypes'
import { galleryHead } from './upperGalleries'
import { upperBays } from './upperRetail'

// First-floor units w1539497715–28 along w1539977595/96. Leave units
// 39, 43 and 44 unlettered. Widths follow the plan, depths and displays
// are estimates. Unit 46 announced closure for 31 December 2026.
// https://www.grandarcade.co.uk/stores/
// https://www.raspberrypi.com/raspberry-pi-store/
const white = '#fffaf0'
const bronze = 'metal:#433f3f'
const brass = 'metal:#d8ac70'
const chrome = 'metal:#c2c4c1'
const glass = 'plateGlass:#b9cbd2'
const warm = '!#ffedc4'
const dark = '#25252a'
const oak = '#ce9866'
const buff = 'portland:#f4d8b1'
const height = galleryHead - first
const sides = [-1, 1]

// Fascia, lettering and room colours. A clear transom is used above the
// two pale clothing windows. Their letters are fixed directly to the glass.
const windows = {
  phase: ['Phase Eight', glass, white, '#998064'],
  rigby: ['RIGBY & PELLER', '#122327', white, '#7c5635'],
  townhouse: ['TOWNHOUSE', '#f2e3d9', '#5a4136', '#eedbcb'],
  clinic: ['thérapie   CLINIC', '#171822', white, '#ededef'],
  elem: ['Elem Hair', '#263331', white, '#57605d'],
  face: ['FACEGYM', '#2c2628', white, '#cfb8a6'],
  electronics: ['', '#b91a50', white, '#d6a477'],
  pop: ['POLARN O. PYRET', glass, white, '#d49f73'],
  gifts: ['', '#585e54', '#f9f1e8', '#bfa286'],
}

function label(k: Kit, y: number, w: number, h: number, text: string, ink: string, serif = false) {
  k.sign(0, y, 0.084, w, h, text, 'transparent', ink, 0, {
    font: serif ? 'Georgia,serif' : 'Arial,sans-serif',
    weight: serif ? 500 : 700,
    height: 0.92,
    border: false,
    tracking: 0.075,
    raised: true,
  })
}

function jambs(k: Kit, opening: number, head: number, z: number, frame: string) {
  for (const side of sides) k.box(side * (opening / 2 + 0.024), head / 2, z, 0.048, head, 0.099, frame)
}

// Everyman. Charcoal window wall, gauze curtains and a striped mat
// under a brass-edged changeable letter board with rows of warm bulbs.
// https://www.grandarcade.co.uk/wp-content/uploads/2024/06/5050-Image-with-Text-638x638px-1-1.png
function* cinema(k: Kit, w: number, room: Shop) {
  const opening = 3.61
  const inset = 0.461
  const wing = w / 2 - opening
  for (const side of sides) {
    k.at(side * (opening + wing / 2), 0, 0, 0, () => {
      // The north escalator well is directly behind the curtain wall.
      k.box(0, height / 2, -0.691, wing, height, 0.065, '#a08775')
      k.box(0, height - 0.042, -0.344, wing, 0.085, 0.691, dark)
      const end = (w - room.width) / 2
      k.box((side * (wing - end)) / 2, -0.02, -0.344, end, 0.039, 0.691, dark)
      // Fold the curtains in plan. A different tint on each face traces
      // the pleats continuously across the full run of transoms.
      const count = Math.ceil(wing / 0.237)
      for (let i = 0; i < count; i++) {
        const a = wing * (i / count - 0.5),
          b = a + wing / count
        const z = i % 2 ? -0.47 : -0.582,
          Z = i % 2 ? -0.582 : -0.47
        const tint = i % 2 ? '#d9c5ac' : '#b09783'
        k.tri([a, 0, z], [b, 0, Z], [b, height, Z], tint, undefined, [0.61, 0.48, 1.45])
        k.tri([a, 0, z], [b, height, Z], [a, height, z], tint, undefined, [0.61, 1.45, 1.22])
      }
      k.box(0, height / 2, 0, wing, height, 0.009, 'plateGlass:#a8bac4')
      k.box(0, height - 0.189, 0, wing, 0.378, 0.098, '#373c44')
      k.box(0, 1.311, 0, wing, 0.043, 0.095, bronze)
      k.box(0, 0.061, 0, wing, 0.13, 0.15, bronze)
      for (let i = 1; i < 7; i++) k.box(wing * (i / 7 - 0.5), 1.778, 0, 0.06, height, 0.115, bronze)
    })
    k.box(side * opening, height / 2, -0.536, 0.23, height, 1.214, '#373c44')
    const post = side * 2.416
    k.box(post, 1.13, -inset, 2.19, 2.26, 0.01, glass)
    // Brass shelves read from the bar as well as the gallery. Leave
    // the space behind the bottles open to the foyer.
    for (const end of [-0.93, 0.93]) k.box(post + end, 1.12, -1.142, 0.029, 2.24, 0.04, brass)
    for (const y of [0.66, 1.54]) {
      k.box(post, y, -1.15, 1.86, 0.041, 0.164, brass)
      for (let i = -4; i <= 4; i++) {
        const x = post + i * 0.175
        print(k, x, y + 0.159, -1.142, 0.104, 0.278, i % 2 ? '#896837' : '#8b3925')
        print(k, x, y + 0.337, -1.142, 0.051, 0.085, '#f8ba59')
      }
    }
    // Ceramic planters tucked against the glass, clear of the gallery.
    k.box(side * 3.011, 0.227, -0.711, 0.419, 0.421, 0.379, white)
    for (let i = -3; i <= 3; i++) {
      const x = side * 3.011 + i * 0.087
      k.tri(
        [side * 3.011, 0.42, -0.69],
        [x + 0.171, 1.36 - 0.102 * Math.abs(i), -0.781],
        [x - 0.1, 1.26 - 0.116 * Math.abs(i), -0.59],
        i % 2 ? '#487443' : '#7c973c'
      )
    }
    yield
  }
  // The stripes continue over the common floor into the foyer.
  jambs(k, room.opening, 2.264, -inset, brass)
  const p = (opening - 0.116) / 21
  for (let i = 0; i < 42; i++) {
    const a = (i - 21) * p
    k.convexGround(
      [
        [a, -1.24],
        [a, 0],
        [a + p, 0],
        [a + p, -1.24],
      ],
      0.009,
      i % 2 ? white : '#252c3a'
    )
  }
  k.box(0, (height + 2.235) / 2, -0.515, opening * 2, height - 2.235, 1.074, '#353944')
  for (let i = -17; i <= 17; i++)
    for (let j = 0; j < 5; j++) {
      const x = i * 0.198,
        z = -0.112 - j * 0.198
      k.convexGround(
        [
          [x - 0.037, z - 0.037],
          [x + 0.037, z - 0.037],
          [x + 0.037, z + 0.037],
          [x - 0.037, z + 0.037],
        ],
        2.229,
        '!#ffd387'
      )
    }
  for (const y of [2.28, 3.024]) k.box(0, y, 0.034, opening * 2, 0.059, 0.072, brass)
  for (let i = 0; i < 7; i++) print(k, 0, 2.355 + i * 0.096, 0.027, opening * 2 - 0.23, 0.013, '#161821')
  label(k, 3.286, 3.32, 0.463, 'EVERYMAN', '#ffe2ae')
  label(k, 2.668, 1.691, 0.177, 'CAMBRIDGE', white)
}

// The dark mirrors, salon chairs, nail colours and illuminated skincare
// shelves use the same shallow cabinets, with the fittings set behind glass.
function treatments(k: Kit, kind: keyof typeof windows, w: number) {
  const salon = kind === 'elem'
  if (salon || kind === 'townhouse') {
    k.box(0, 1.707, -1.208, w * 0.79, 1.694, 0.124, salon ? '#445660' : '#f8f2ea')
    for (const side of sides) k.box(side * w * 0.399, 1.707, -1.116, 0.051, 1.756, 0.049, salon ? warm : brass)
    k.box(0, 0.318, -0.651, 0.118, 0.55, 0.117, chrome)
    k.box(0, 0.041, -0.651, 0.499, 0.078, 0.413, chrome)
    k.box(0, 0.601, -0.651, 0.584, 0.153, 0.48, salon ? dark : white)
    k.box(0, 0.856, -0.441, 0.588, 0.509, 0.108, salon ? dark : '#d6baa0', -0.166)
    k.box(0, 0.44, -1.139, w * 0.874, 0.88, 0.254, salon ? dark : white)
    k.box(0, 0.913, -1.092, w * 0.94, 0.08, 0.352, oak)
    if (salon) {
      print(k, -w * 0.176, 1.806, -1.139, 0.091, 1.391, '#879296')
      return
    }
  } else {
    for (const s of sides) k.box(s * w * 0.419, 0.994, -0.791, 0.043, 1.987, 0.051, chrome)
  }
  const colors = kind === 'townhouse' ? ['#93363c', '#f7948b', '#a87078'] : ['#e5d7bc', '#a6bec6', '#8d9389']
  for (let j = 0; j < 3; j++) {
    const y = 1.11 + j * 0.414,
      z = kind === 'townhouse' ? -1.035 : -0.734
    k.box(0, y, z, w * 0.843, 0.035, 0.201, white)
    print(k, 0, y - 0.029, z + 0.091, w * 0.831, 0.023, warm)
    for (let i = -3; i <= 3; i++) {
      const x = i * w * 0.109,
        h = kind === 'townhouse' ? 0.095 : 0.17 + 0.042 * ((i + 3 + j) % 3)
      print(k, x, y + 0.018 + h / 2, z + 0.059, 0.083, h, colors[(i + j + 3) % 3])
      print(k, x, y + 0.048 + h, z + 0.059, 0.057, 0.06, dark)
    }
  }
}

function display(k: Kit, kind: keyof typeof windows, side: number, w: number) {
  if (kind === 'electronics') {
    k.box(0, 0.501, -0.553, w * 0.89, 1, 0.591, oak)
    k.box(0, 1.009, -0.553, w * 0.96, 0.085, 0.624, white)
    k.box(0, 1.036, -1.187, w * 0.956, 2.072, 0.071, oak)
    k.box(0, 1.699, -1.101, w * 0.897, 0.624, 0.116, dark)
    print(k, 0, 1.699, -1.039, w * 0.835, 0.555, side > 0 ? '#226898' : '#21504a')
    for (let i = -2; i <= 2; i++)
      print(k, w * i * 0.131, 1.695 + 0.1 * Math.cos(i), -1.032, 0.081, 0.078, i % 2 ? '#ebdf51' : '#d67868')
    k.box(0, 1.084, -0.461, 0.43, 0.049, 0.158, white, 0.114)
    for (const y of [1.098, 1.118]) print(k, 0, y, -0.375, 0.394, 0.01, dark)
  } else if (kind === 'phase' || kind === 'rigby') {
    k.box(0, 0.147, -0.621, w * 0.92, 0.298, 0.772, kind === 'phase' ? white : oak)
    if (kind === 'phase') {
      k.at(0, 0, -0.779, 0, () => mannequin(k, 0, side > 0 ? '#244890' : '#4b3b40', true, 0.296))
    } else {
      k.box(0, 1.399, -0.893, w * 0.666, 2.215, 0.063, '#273838')
      for (let i = -3; i <= 3; i++)
        k.box(
          i * w * 0.074,
          1.36,
          -0.782,
          0.128,
          1.592 - 0.129 * Math.abs(i),
          0.037,
          i % 2 ? '#ae8b6a' : '#d9bea1',
          0,
          0,
          -0.107 * side
        )
    }
  } else if (kind === 'pop' || kind === 'gifts') {
    for (const s of sides) k.box(s * w * 0.46, 0.954, -0.754, 0.033, 1.908, 0.036, chrome)
    if (kind === 'pop' && side < 0) {
      // Striped children's knits, with folded stock in the next window.
      k.box(0, 1.91, -0.756, w * 0.94, 0.036, 0.04, chrome)
      for (const j of [-1, 0, 1]) {
        const x = j * w * 0.299
        k.box(x, 1.737, -0.767, 0.016, 0.34, 0.018, chrome)
        k.box(x, 1.255, -0.762, w * 0.222, 0.63, 0.162, j ? '#284979' : '#b5373e')
        for (const s of sides)
          k.box(x + s * w * 0.124, 1.396, -0.766, w * 0.064, 0.376, 0.151, white, 0, 0, s * 0.2)
        for (let t = 0; t < 5; t++) print(k, x, 1.022 + t * 0.11, -0.675, w * 0.222, 0.049, white)
      }
      return
    }
    for (const y of [0.614, 1.162, 1.71]) {
      k.box(0, y, -0.842, w * 0.934, 0.047, 0.495, oak)
      for (const i of [-1, 0, 1]) {
        const x = w * i * 0.264
        k.box(x, y + 0.173, -0.751, w * 0.226, 0.291, 0.249, i === side ? '#bc4954' : i ? '#356a85' : white)
        for (const v of [-1, 0, 1])
          print(k, x, y + 0.17 + v * 0.071, -0.622, w * 0.217, 0.017, i ? white : dark)
      }
    }
  } else treatments(k, kind, w)
}

function storefront(k: Kit, kind: keyof typeof windows, w: number, room: Shop) {
  const [name, fascia, ink, back] = windows[kind]
  const frame = kind === 'rigby' || kind === 'elem' ? bronze : chrome
  const door = room.opening / 2,
    head = 2.747
  k.box(0, (height + room.height) / 2, -0.059, w, height - room.height, 0.1, back)
  k.box(0, head, -0.038, w, 0.035, 0.116, frame)
  k.box(0, head + (height - head) / 2, 0, w, height - head, fascia === glass ? 0.009 : 0.108, fascia)
  for (const side of sides) {
    const mid = (w / 2 + door) * 0.5,
      span = w / 2 - door
    k.box(side * mid, head / 2, 0, span, head, 0.009, glass)
    k.box(side * mid, 0.061, 0, span, 0.117, 0.121, frame)
    k.box(side * mid, head - 0.068, -0.063, span - 0.094, 0.036, 0.081, warm)
    if (kind === 'gifts' && side < 0) {
      // Only the end case projects beyond the party wall of the shop.
      // The other window looks through onto the sales floor.
      const shelf = w - room.width
      k.at(side * (w / 2 - shelf / 2), 0, 0, 0, () => {
        k.box(0, height / 2, -1.31, shelf, height, 0.069, back)
        k.box(0, -0.02, -0.656, shelf, 0.04, 1.312, oak)
        k.box(0, height - 0.045, -0.656, shelf, 0.09, 1.31, back)
        display(k, kind, side, shelf - 0.118)
      })
    } else k.at(side * mid, 0, 0, 0, () => display(k, kind, side, span - 0.118))
  }
  jambs(k, room.opening, head, -0.021, frame)
  if (kind === 'rigby') {
    // The stacked brass name is centred on a deeper dark fascia.
    k.box(0, 2.884, 0.023, 2.748, 1.326, 0.089, fascia)
    label(k, 3.218, 1.941, 0.391, 'RIGBY', white, true)
    label(k, 2.947, 0.263, 0.254, '&', '#e7b151', true)
    label(k, 2.679, 2.047, 0.391, 'PELLER', white, true)
  } else if (name) label(k, 3.113, Math.min(w * 0.894, name.length * 0.342), 0.428, name, ink, kind === 'phase')
}

// Quiet hoardings flank the new cinema and the two end windows.
function panels(k: Kit, w: number, teal: boolean) {
  k.box(0, height / 2, -0.057, w, height, 0.112, teal ? '#366075' : '#f4eadd')
  for (let i = -5; i <= 5; i++) {
    const x = i * w * 0.078
    print(k, x, height / 2, 0.008, w * 0.061, 2.326 - 0.325 * Math.cos(i / 2), teal ? '#547988' : '#d9cab3')
  }
  for (const y of [0.107, height - 0.107]) k.box(0, y, 0.018, w, 0.046, 0.068, brass)
}

export function upperShops(k: Kit) {
  k.later(function* () {
    for (const { bay: kind, span, pier, yaw, x, s, room } of upperBays) {
      k.at(x, first, -s, yaw, () => {
        // Widen the reveals at the splayed Lion Yard junction so neither
        // the backing nor the display plinth projects into the next walk.
        for (const end of sides) {
          const mid = end * ((span + pier) / 2)
          if (kind === 'gifts') {
            k.box(mid, height / 2, 0.028, pier, height, 0.098, buff)
            k.box(end * (span / 2 + 0.018), height / 2, -0.648, 0.036, height, 1.304, buff)
          } else if (kind === 'cinema') k.box(mid, height / 2, -0.319, pier, height, 0.791, buff)
          else k.box(mid, height / 2, -0.621, pier, height, 1.404, buff)
        }
        if (kind === 'paper' || kind === 'teal') panels(k, span, kind === 'teal')
        else if (room) {
          if (kind === 'cinema') k.later(() => cinema(k, span, room))
          else storefront(k, kind, span, room)
        }
      })
      yield
    }
  })
}
