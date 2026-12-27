import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { holland, lionBay, print, samuel, vision, type LionBay } from './lionShops'
import { fisher, petty, rise } from './plan'

const white = '#fffaf1',
  black = '#222128',
  chrome = 'metal:#bfbcb4',
  lamp = '!#fff1d4'

// The two broad returns at Petty Cury continue under the low luminous
// ceiling. The street photograph predates MINISO. Keep the bright white
// framing of its windows and the stepped red jewellery cases opposite.
// https://www.geograph.org.uk/photo/6025077
// https://www.thelionyard.co.uk/stores/
// https://torridon.london/wp-content/uploads/2025/08/1012777-Lion-Yard-Kiosk-Unit-Leasing-v6.pdf#page=2
const hinds: LionBay = {
  name: 'F.HINDS',
  fascia: '#632030',
  ink: white,
  frame: chrome,
  back: '#f5dec1',
  serif: true,
  goods: 'jewels',
}
const miniso: LionBay = {
  name: 'MINISO',
  fascia: '#da273a',
  ink: white,
  frame: white,
  back: '#f4e9e1',
  goods: 'gifts',
}

// The unit 26 particulars show the red rounded frame, hanging black
// panel and Lush's white enamel pendant shades across the party wall.
// https://neo.completelyretail.co.uk/media/property/22/22082/CG_Unit_26_Lion_Yard_Shopping_Centre_Cambridge_brochure_2023-01-23-12-40-47.pdf#page=1
function stationery(k: Kit, w: number, door: number) {
  const colours = ['#db397e', '#9a71c3', '#66cdef', '#4ad7a7', '#f7cf53', '#f17650']
  const red = '#cf2822',
    span = w / 2 - 0.176
  k.box(0, 2.81, -0.148, w - 0.714, 0.096, 0.189, red)
  for (const side of [-1, 1]) {
    k.box(side * span, 1.315, -0.148, 0.096, 2.63, 0.189, red)
    k.box(side * (span - 0.092), 2.718, -0.148, 0.096, 0.287, 0.189, red, 0, 0, side * 0.785)
    const width = w / 2 - door - 0.25
    const x = (side * (door + w / 2)) / 2
    k.box(x, 0.42, -0.48, width, 0.79, 0.63, white)
    for (let j = 0; j < 3; j++) {
      const y = 0.82 + 0.42 * j,
        z = -0.35 - j * 0.14
      k.box(x, y, z, width, 0.043, 0.31, white)
      for (let i = 0; i < 4; i++) {
        const u = x + width * (i - 1.5) * 0.237
        k.box(u, y + 0.162, z, width * 0.2, 0.28, 0.17, colours[i + j], -0.13)
      }
      print(k, x, y + 0.018, z + 0.16, width * 0.2, 0.102, lamp)
    }
  }
  k.at(1.34, 2.425, -0.24, 0, () => {
    for (const side of [-1, 1]) {
      k.box(side * 0.491, 0.301, 0, 0.021, 0.237, 0.021, chrome)
      k.box(side * 0.805, 0, 0, 0.175, 0.438, 0.07, black)
      for (const d of [-1, 1])
        k.box(side * 0.78, d * 0.212, 0, 0.119, 0.204, 0.07, black, 0, 0, side * d * 0.785)
    }
    k.box(0, 0, 0, 1.56, 0.601, 0.07, black)
    k.sign(0, 0, 0.042, 1.32, 0.375, 'Smiggle', 'transparent', white, 0, {
      height: 0.94,
      border: false,
      weight: 800,
      font: 'Arial,sans-serif',
      tracking: -0.023,
    })
  })
}

// Timber crates of soap and hand-labelled black pots in the Lush windows.
function cosmetics(k: Kit, w: number, door: number) {
  const tones = ['#e585ac', '#92b686', '#ffca6c', '#74bace']
  for (const x of [-0.36, 0.36]) {
    const y = x > 0 ? 2.04 : 2.35
    k.box(x, (y + 2.98) / 2, -0.47, 0.022, 2.8 - y, 0.022, black)
    // Both finishes share the triangle batches used by the display cards.
    const rim = (i: number, top = false): [number, number, number] => {
      const r = top ? 0.082 : 0.218,
        a = (i * Math.PI) / 4
      return [x + r * Math.sin(a), y + (top ? 0.09 : -0.09), -0.47 + r * Math.cos(a)]
    }
    for (let i = 0; i < 8; i++) {
      const a = rim(i),
        b = rim(i + 1),
        c = rim(i + 1, true)
      k.tri(a, b, c, white)
      k.tri(a, c, rim(i, true), white)
      k.tri(b, a, [x, y - 0.09, -0.47], lamp)
    }
  }
  for (const side of [-1, 1]) {
    const x = (side * (door + w / 2)) / 2,
      width = w / 2 - door - 0.29
    for (let j = 0; j < 3; j++) {
      const y = 0.54 + j * 0.37,
        z = -0.24 - j * 0.2
      k.box(x, y / 2, z, width, y, 0.198, '#997450')
      print(k, x, y - 0.107, z + 0.104, width * 0.26, 0.135, black)
      print(k, x, y - 0.096, z + 0.109, width * 0.16, 0.018, white)
      for (let i = 0; i < 4; i++) {
        const u = x + (i - 1.5) * width * 0.23
        if (side < 0) k.box(u, y + 0.098, z, width * 0.2, 0.196, 0.169, tones[(i + j) % tones.length])
        else {
          k.cyl(u, y + 0.097, z, 0.086, 0.086, 0.195, black, 8)
          print(k, u, y + 0.094, z + 0.088, 0.092, 0.026, white)
        }
      }
    }
  }
}

function fragrance(k: Kit, w: number, door: number) {
  const width = w / 2 - door - 0.25
  for (const side of [-1, 1]) {
    const x = (side * (w / 2 + door)) / 2,
      tint = side < 0 ? '#965875' : '#5b4c68'
    k.box(x, 0.36, -0.49, width, 0.73, 0.52, black)
    k.box(x, 0.76, -0.49, width, 0.07, 0.545, white)
    print(k, x, 1.79, -0.863, width * 0.86, 1.65, tint)
    for (const i of [-1, 0, 1]) {
      const u = x + i * width * 0.29,
        h = i === 0 ? 0.49 : 0.29
      k.box(u, 0.79 + h / 2, -0.45, 0.242, h, 0.209, i === 0 ? '#eda46a' : '#e4a7be')
      k.box(u, 0.84 + h, -0.45, 0.134, 0.116, 0.143, chrome)
      print(k, u, 0.79 + h / 2, -0.339, 0.14, 0.107, white)
    }
    // Oversize outline of a flacon above each plinth.
    print(k, x, 1.9, -0.851, 0.56, 0.63, lamp)
    print(k, x, 1.9, -0.846, 0.476, 0.546, tint)
    print(k, x, 2.31, -0.851, 0.231, 0.154, lamp)
  }
}

// Three stepped trays face the street under the burgundy fascia at
// F.Hinds. The bracelet faces and straps share the sign-free print batch.
function watches(k: Kit, w: number) {
  const gold = 'metal:#d8ab61',
    width = w / 2 - 0.22
  const centre = petty[2][0] - w / 2,
    s = petty[2][1]
  for (const side of [-1, 1]) {
    const x = (side * w) / 4,
      base = rise(centre + x, s) - rise(centre, s)
    k.box(x, base + 0.11, -0.48, width, 0.59, 0.634, '#975a32')
    for (const hand of [-1, 1]) k.box(x + (hand * width) / 2, base + 1.347, -0.49, 0.043, 2.02, 0.044, gold)
    for (let j = 0; j < 3; j++) {
      const y = base + 0.427 + j * 0.578,
        z = -0.35 - j * 0.14
      k.box(x, y, z, width, 0.051, 0.327, gold)
      print(k, x, y - 0.015, z + 0.166, width * 0.988, 0.02, lamp)
      for (let i = -2; i <= 2; i++) {
        const u = x + i * width * 0.184,
          tone = (i + j) % 2 ? white : black
        const strap = tone === white ? '#5d4739' : '#d2a578'
        k.box(u, y + 0.198, z, 0.296, 0.347, 0.153, tone)
        print(k, u, y + 0.191, z + 0.079, 0.069, 0.287, strap)
        print(k, u, y + 0.224, z + 0.082, 0.136, 0.121, lamp)
        print(k, u, y + 0.224, z + 0.085, 0.104, 0.089, '#474251')
      }
    }
  }
}

// The long MINISO window drops 60 cm across this bay. Step the islands
// down the slope, keeping the boxes and their ribbon bands level.
function gifts(k: Kit, w: number) {
  const colours = ['#e4b2aa', '#86bcbe', '#b798be', '#dbaa69']
  const width = w * 0.216
  for (let j = 0; j < 4; j++) {
    const x = (j - 1.5) * w * 0.234,
      step = rise(147 - x, petty[0][1]) - rise(147, petty[0][1]),
      top = 0.73 + step + (j % 2) * 0.18
    k.box(x, (top - 0.31) / 2, -0.472, width, top + 0.31, 0.61, white)
    k.box(x, top, -0.472, width, 0.036, 0.635, lamp)
    for (let i = -1; i <= 1; i++) {
      const u = x + i * width * 0.273,
        h = 0.323 + (i === 0 ? 0.154 : 0),
        tint = colours[(i + j + 1) % 4]
      k.box(u, top + h / 2, -0.469, 0.421, h, 0.38, tint)
      k.box(u, top + h, -0.469, 0.447, 0.068, 0.399, tint)
      print(k, u, top + h / 2, -0.264, 0.074, h + 0.07, white)
    }
  }
}

export function pettyShops(k: Kit, night = false, _rain = false) {
  // w1539794538–43, w1539808844–46, w1539977581. Keep the larger shops
  // level in short sections around the change of grade at x=132.
  const near = petty[0][1],
    far = petty[1][1]
  const west = (a: number, b: number, shop: LionBay) => lionBay(k, [a, far], [b, far], shop)
  const east = (a: number, b: number, shop: LionBay) => lionBay(k, [b, near], [a, near], shop)
  west(110.45, 115.99, {
    name: '',
    fascia: '#f5f3e9',
    back: night ? '#f7b980' : '#ffd986',
    frame: white,
    dress: stationery,
  })
  west(115.99, 121.83, { name: 'LUSH', fascia: black, back: '#6d4933', frame: black, dress: cosmetics })
  west(121.83, 127.06, {
    name: 'ANN SUMMERS',
    fascia: '#271c2c',
    back: '#883758',
    frame: black,
    ink: '#efa5c1',
    goods: 'clothes',
  })
  west(127.06, 133.17, { name: 'Typo', fascia: white, back: '#d6ad8a', ink: black, goods: 'gifts' })
  west(133.17, 138.59, { name: 'O₂', fascia: '#174186', back: '#538cc9', goods: 'phones' })
  west(138.59, 145.5, hinds)
  west(145.5, 152, { ...hinds, door: false, name: '' })
  west(152, petty[2][0], { ...hinds, door: false, head: 2.82, dress: watches })
  east(petty[0][0], 122.13, { ...samuel, door: false })
  east(122.13, 127.33, { name: 'THE PERFUME SHOP', fascia: '#242127', back: '#f6d1d8', dress: fragrance })
  east(127.33, 132, { ...miniso, name: '', door: false })
  east(132, 142, miniso)
  east(142, 152, { ...miniso, name: '', door: false, dress: gifts })
  east(152, petty[3][0], { ...miniso, door: false, head: 2.82 })
}

// Past the shop windows the passage turns behind Vision Express. The
// pavement falls to the open entrance from s=125. Keep the skirting
// against that same grade as it rounds both reveals.
function lining(k: Kit, a: Vec2, b: Vec2) {
  const dx = b[0] - a[0],
    ds = b[1] - a[1]
  const w = Math.hypot(dx, ds),
    y = rise(...a),
    dy = rise(...b) - y
  const tilt = Math.atan2(dy, w),
    run = Math.hypot(w, dy)
  k.at((a[0] + b[0]) / 2, y + dy / 2, -(a[1] + b[1]) / 2, Math.atan2(ds, dx), () => {
    k.box(0, 1.88, -0.11, w, 4 + Math.abs(dy), 0.222, '#ebe5d9')
    k.box(0, 0.143, 0.009, run, 0.355, 0.032, '#5a5655', 0, 0, tilt)
    k.box(0, 0.34, 0.011, run, 0.042, 0.039, chrome, 0, 0, tilt)
    k.box(0, 2.77, 0.002, run, 0.032, 0.021, '#b6ada1', 0, 0, tilt)
    const n = Math.ceil(w / 1.22)
    for (let i = 1; i < n; i++)
      k.box(w * (i / n - 0.5), 1.55 + dy * (i / n - 0.5), 0.002, 0.012, 2.39, 0.009, '#c5bbab')
  })
}

// Mark both bends. From the square the exit itself is hidden behind
// the shop return. The council toilets are outside this entrance.
// https://www.thelionyard.co.uk/centre-information/
function directions(k: Kit, label: string, w: number, hand: number) {
  k.box(0, 2.27, 0.041, w, 0.71, 0.074, black)
  k.sign(-hand * 0.29, 2.27, 0.083, w - 0.99, 0.43, label, 'transparent', white, 0, {
    height: 0.91,
    border: false,
    font: 'Arial,sans-serif',
    weight: 700,
  })
  const x = hand * (w / 2 - 0.425)
  print(k, x, 2.27, 0.084, 0.39, 0.061, lamp)
  for (const s of [-1, 1])
    k.box(x + hand * 0.112, 2.27 + s * 0.078, 0.085, 0.247, 0.061, 0.009, lamp, 0, 0, -hand * s * 0.79)
}

export function fisherShops(k: Kit, _night = false, _rain = false) {
  const left: Vec2 = [94, 116.9],
    right: Vec2 = [101, 118]
  lionBay(k, fisher[0], left, { ...vision, name: '', door: false })
  lionBay(k, right, fisher[7], { ...holland, name: '', door: false })
  const start: Vec2[] = [left, fisher[1], fisher[2], [90.1, 125], fisher[3]]
  const end: Vec2[] = [fisher[4], fisher[5], fisher[6], [101, 125], right]
  for (const points of [start, end]) for (let i = 1; i < points.length; i++) lining(k, points[i - 1], points[i])
  const face = fisher[6][1],
    turn = fisher[2][0]
  k.at(97.5, rise(97.5, face), -face, 0, () => directions(k, 'Fisher Square', 4.23, -1))
  k.at(turn, rise(turn, 125.8), -125.8, Math.PI / 2, () => directions(k, 'Exit   ·   Toilets', 3.45, 1))
}
