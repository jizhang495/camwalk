import type { Kit } from '../kit'
import { print } from './lionShops'
import type { ShopFixture } from './retailLayout'
import type { Shop } from './retailTypes'
import { shopTill } from './shopTill'

const dark = '#272524'
const cream = '#fff7e8'
const oak = '#ba8655'
const steel = 'metal:#acaeac'
const light = '!#fff0cc'
const green = '#006343'
const sides = [-1, 1]
type Point = [number, number, number]
type Stock = 'coffee' | 'tea' | 'cookies' | 'rings' | 'chocolate' | 'vitamins'
type Finish = [kind: Stock, cabinet: string, trim: string, stock: string[]]

// Continue the colours of the window displays inside. The joinery, stock
// and seating are estimates within the clear areas of each Cambridge unit.
// https://www.grandarcade.co.uk/stores/
// https://www.thelionyard.co.uk/food-and-drink/
const finishes: Record<string, Finish> = {
  'court-starbucks': ['coffee', '#664230', oak, [green, '#ad784c', '#913542', '#254d4c']],
  'hall-bubble': ['tea', '#87d4c9', dark, ['#f29e45', '#df83ad', '#ae9bdb', '#a7cd71']],
  'church-cookies': ['cookies', '#da5080', '#ffead8', ['#da9c56', '#a96840', '#edc38a', '#774337']],
  'hall-doughnuts': ['rings', '#23674e', cream, ['#e5ae66', '#774234', '#f794b3', '#fff1bf']],
  'yard-hotel': ['chocolate', '#382925', '#c79c63', ['#594239', '#951e35', '#3c706e', '#88564c']],
  'yard-holland': ['vitamins', '#225b3b', '#e1be93', ['#449868', '#da7d41', '#3b8480', '#95749c']],
}

// Estimated sign on the high battens, separate from the low bar furniture.
// The coffee sprigs are folded about each leaf's midrib.
export function coffeeFrieze(k: Kit) {
  k.box(0, 0, -0.016, 3.62, 0.924, 0.096, '#143f34')
  for (const s of sides) {
    print(k, 0, s * 0.406, 0.035, 3.492, 0.016, '#d1af79')
    const x = s * 1.47
    k.box(x, -0.024, 0.044, 0.021, 0.569, 0.014, '#d1af79', 0, 0, -s * 0.42)
    for (let i = 0; i < 4; i++) {
      const u = x + s * (i - 1.5) * 0.059
      const v = i * 0.128 - 0.237
      const dir = i % 2 ? s : -s
      const a: Point = [u, v, 0.053],
        b: Point = [u + dir * 0.073, v + 0.093, 0.084]
      const tip: Point = [u + dir * 0.132, v + 0.204, 0.053]
      const l: Point = [u + dir * 0.012, v + 0.139, 0.054]
      const r: Point = [u + dir * 0.135, v + 0.049, 0.054]
      k.tri(a, b, l, '#95bc7e')
      k.tri(l, b, tip, '#95bc7e')
      k.tri(a, r, b, '#41825f')
      k.tri(b, r, tip, '#41825f')
    }
    for (let j = -1; j <= 1; j++)
      k.cyl(x + j * 0.075, -0.011 - Math.abs(j) * 0.052, 0.086, 0.044, 0.044, 0.012, '#cf5341', 6, Math.PI / 2)
  }
  k.sign(0, 0, 0.041, 2.38, 0.337, 'STARBUCKS COFFEE', 'transparent', cream, 0, {
    font: 'Arial,sans-serif',
    height: 0.943,
    weight: 700,
    tracking: 0.046,
    pixelsPerMetre: 156,
    raised: true,
  })
}

// A full gusset at the foot, pinched shoulders and a crimped seal.
function coffeeBag(k: Kit, x: number, y: number, h: number, tint: string) {
  const shoulder = y + h - 0.085
  for (const s of sides) {
    const z = 0.046 + s * 0.074
    const a: Point = [x - s * 0.082, y, z],
      b: Point = [x + s * 0.082, y, z]
    const l: Point = [x - s * 0.089, shoulder, z],
      r: Point = [x + s * 0.089, shoulder, z]
    const p: Point = [x - s * 0.094, y + h, 0.046],
      q: Point = [x + s * 0.094, y + h, 0.046]
    const back: Point = [r[0], shoulder, 0.092 - z]
    k.tri(a, b, l, tint, undefined, [0.68, 0.71, 1])
    k.tri(l, b, r, tint, undefined, [1, 0.71, 0.89])
    k.tri(l, r, q, tint, undefined, [1.05, 1.05, 1.32])
    k.tri(l, q, p, tint, undefined, [1.05, 1.32, 1.32])
    k.tri(b, back, r, tint)
    k.tri(b, [b[0], y, back[2]], back, tint)
    k.tri(r, back, q, tint)
  }
  print(k, x, y + h + 0.009, 0.046, 0.188, 0.018, '#d6ae72')
  print(k, x, y + 0.101, 0.122, 0.093, 0.109, cream)
  k.tri([x - 0.032, y + 0.09, 0.124], [x, y + 0.09, 0.124], [x + 0.019, y + 0.14, 0.124], green)
  k.tri([x - 0.007, y + 0.089, 0.124], [x + 0.03, y + 0.108, 0.124], [x + 0.021, y + 0.134, 0.124], green)
  print(k, x, y + 0.067, 0.124, 0.061, 0.009, oak)
}

function brewShelf(k: Kit, span: number, y: number, row: number, colours: string[]) {
  const n = Math.floor(span / (row % 2 ? 0.347 : 0.238))
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) / n - 0.5) * span
    const tint = colours[(Math.floor(i / 2) + row) % 4]
    if (row % 2 === 0) coffeeBag(k, x, y, 0.283 + 0.015 * (i % 3), tint)
    else if (row === 1) {
      const glaze = i % 4 < 2 ? cream : green
      k.cyl(x, y + 0.081, 0.056, 0.087, 0.087, 0.162, glaze, 8)
      k.convexGround(
        Array.from({ length: 8 }, (_, j) => [
          x + 0.074 * Math.cos((j * Math.PI) / 4),
          0.056 - 0.074 * Math.sin((j * Math.PI) / 4),
        ]),
        y + 0.163,
        '#604433'
      )
      for (const s of sides) k.box(x + 0.106, y + 0.084 + s * 0.047, 0.056, 0.067, 0.022, 0.023, glaze)
      k.box(x + 0.138, y + 0.084, 0.056, 0.022, 0.105, 0.023, glaze)
    } else {
      k.cyl(x, y + 0.128, 0.05, 0.063, 0.049, 0.256, tint, 8)
      k.cyl(x, y + 0.273, 0.05, 0.067, 0.067, 0.034, dark, 8)
      print(k, x, y + 0.147, 0.109, 0.042, 0.014, cream)
    }
  }
}

function drink(k: Kit, x: number, y: number, z: number, tea?: string) {
  k.cyl(x, y + 0.079, z, 0.063, 0.049, 0.158, tea ?? cream, 8)
  k.cyl(x, y + 0.166, z, 0.067, 0.067, 0.016, tea ? cream : dark, 8)
  if (tea) {
    k.box(x + 0.011, y + 0.217, z, 0.014, 0.102, 0.014, dark, 0, 0, -0.21)
    for (let i = -2; i <= 2; i++) {
      const u = x + 0.017 * i,
        v = y + 0.027 + (i % 2 ? 0.017 : 0),
        d = z + 0.055 - Math.abs(i) * 0.004
      k.tri([u - 0.01, v, d], [u, v - 0.01, d], [u + 0.01, v, d], dark)
      k.tri([u - 0.01, v, d], [u + 0.01, v, d], [u, v + 0.01, d], dark)
    }
  } else k.cyl(x, y + 0.085, z + 0.054, 0.032, 0.032, 0.011, green, 8, Math.PI / 2)
}

function bistro(k: Kit) {
  k.cyl(0, 0.018, 0, 0.211, 0.211, 0.036, dark)
  k.cyl(0, 0.373, 0, 0.038, 0.038, 0.674, dark, 8)
  k.cyl(0, 0.735, 0, 0.33, 0.33, 0.05, oak, 16)
  for (const side of sides) {
    drink(k, side * 0.132, 0.76, side * 0.059)
    const z = side * 0.434
    k.box(0, 0.448, z, 0.388, 0.06, 0.36, '#926347')
    for (const x of sides) {
      k.box(x * 0.153, 0.209, z - side * 0.138, 0.03, 0.418, 0.03, dark)
      k.box(x * 0.153, 0.39, z + side * 0.14, 0.03, 0.78, 0.03, dark)
      k.box(x * 0.086, 0.75, z + side * 0.163, 0.179, 0.18, 0.036, oak, 0, side * x * 0.2)
    }
  }
}

// A tilted tray keeps the icing and the chips visible from across the aisle.
function pastries(k: Kit, width: number, y: number, f: Finish, variant: number) {
  const count = Math.max(1, Math.min(12, Math.floor(width / 0.205)))
  k.box(0, y + 0.082, 0, width, 0.022, 0.301, steel, 0.42)
  k.box(0, y + 0.061, -0.109, width * 0.94, 0.122, 0.028, dark)
  for (let i = 0; i < count; i++) {
    const x = ((i + 0.5) / count - 0.5) * width
    const colour = f[3][(variant + Math.floor(i / 2)) % 4]
    const point = (j: number, r: number, h: number): Point => {
      const a = (j * Math.PI) / 4,
        d = r * Math.sin(a)
      return [x + r * Math.cos(a), y + 0.094 + h - d * 0.446, d]
    }
    for (let j = 0; j < 8; j++) {
      const a = point(j, 0.082, 0.038),
        b = point(j + 1, 0.082, 0.038)
      const lower = point(j, 0.09, 0)
      k.tri(a, b, lower, '#bd743e')
      k.tri(lower, b, point(j + 1, 0.09, 0), '#bd743e')
      if (f[0] === 'rings') {
        const hole = point(j, 0.026, 0.014)
        k.tri(a, hole, b, colour)
        k.tri(b, hole, point(j + 1, 0.026, 0.014), colour)
        if (i % 4 >= 2 && j % 2 === 0)
          k.tri(point(j, 0.049, 0.027), point(j + 0.35, 0.055, 0.03), point(j + 0.27, 0.06, 0.031), cream)
      } else {
        k.tri(a, point(0, 0, 0.038), b, colour)
        const r = 0.039 + ((j % 3) - 1) * 0.018
        k.tri(
          point(j, r + 0.014, 0.04),
          point(j - 0.24, r - 0.009, 0.04),
          point(j + 0.25, r, 0.04),
          j % 3 ? '#512e27' : cream
        )
      }
    }
  }
}

function espresso(k: Kit, y: number) {
  k.box(0, y + 0.23, -0.092, 0.82, 0.46, 0.108, dark)
  k.box(0, y + 0.046, 0.055, 0.81, 0.092, 0.286, steel)
  k.box(0, y + 0.397, 0.05, 0.85, 0.171, 0.298, steel)
  for (const s of sides) {
    const x = s * 0.209
    k.box(x, y + 0.28, 0.069, 0.095, 0.079, 0.081, dark)
    k.box(x, y + 0.351, 0.202, 0.16, 0.042, 0.011, dark)
    print(k, x, y + 0.351, 0.209, 0.117, 0.011, light)
    k.cyl(x, y + 0.156, 0.071, 0.064, 0.064, 0.128, cream, 8)
    k.cyl(x, y + 0.222, 0.071, 0.053, 0.053, 0.005, '#633626', 8)

    // Burr grinders with bean hoppers on either side of the group heads.
    const grinder = s * 0.674
    k.box(grinder, y + 0.16, -0.037, 0.181, 0.32, 0.192, dark)
    k.box(grinder, y + 0.02, 0.103, 0.18, 0.04, 0.15, steel)
    k.box(grinder, y + 0.241, 0.099, 0.124, 0.081, 0.1, steel)
    k.cyl(grinder, y + 0.423, -0.014, 0.107, 0.061, 0.206, '#8a5231', 8)
    k.cyl(grinder, y + 0.539, -0.014, 0.113, 0.113, 0.026, dark, 8)
    for (const u of [1.027, 1.201, 1.375]) drink(k, s * u, y, 0.058)
    for (let i = 0; i < 4; i++) {
      const u = s * (1.75 + i * 0.223)
      k.cyl(u, y + 0.141, 0.016, 0.071, 0.071, 0.282, ['#d39351', '#804532', '#724138', '#b36a32'][i], 8)
      print(k, u, y + 0.125, 0.088, 0.084, 0.108, cream)
      print(k, u, y + 0.146, 0.09, 0.052, 0.019, green)
      k.box(u, y + 0.329, 0.016, 0.034, 0.094, 0.034, steel)
      k.box(u, y + 0.38, 0.049, 0.046, 0.022, 0.108, dark)
    }
  }
}

function jar(k: Kit, x: number, y: number, z: number, colour: string) {
  k.cyl(x, y + 0.106, z, 0.088, 0.088, 0.212, '#965b2f', 6, 0, Math.PI / 6)
  k.box(x, y + 0.232, z, 0.112, 0.04, 0.112, green)
  print(k, x, y + 0.11, z + 0.078, 0.084, 0.15, cream)
  print(k, x, y + 0.092, z + 0.08, 0.073, 0.051, colour)
}

// Two facings share a carton, with a seam and printed bands.
function cartons(k: Kit, w: number, y: number, z: number, f: Finish, variant: number) {
  const n = Math.ceil(w / 0.574),
    pitch = w / n
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5 - n / 2) * pitch
    const j = (i + variant) % 4,
      h = 0.219 + 0.024 * j
    const pack = f[3][j]
    const gift = f[0] === 'chocolate'
    k.box(x, y + h / 2, z, pitch * 0.96, h, 0.208, pack)
    print(k, x, y + h / 2, z + 0.106, 0.01, h, dark)
    for (const s of sides)
      print(
        k,
        x + s * pitch * 0.24,
        y + h / 2,
        z + 0.107,
        pitch * (gift ? 0.07 : 0.32),
        gift ? h : 0.068,
        gift ? f[2] : cream
      )
    if (gift) print(k, x, y + 0.162, z + 0.109, pitch * 0.96, 0.021, f[2])
  }
}

function pralines(k: Kit, y: number) {
  k.box(0, y + 0.03, 0, 0.55, 0.06, 0.336, dark)
  k.box(0, y + 0.063, 0, 0.529, 0.011, 0.316, '#e4b779')
  for (let i = -2; i <= 2; i++)
    for (let j = -1; j <= 1; j++) {
      const tint = ['#643523', '#3f221c', '#a66243', cream][(i + 2 * j + 4) % 4]
      k.box(i * 0.102, y + 0.095, j * 0.103, 0.083, 0.054, 0.082, tint, 0, 0.09 * j)
    }
}

function menu(k: Kit, width: number, f: Finish) {
  const n = Math.ceil(width / 1.21),
    w = width / n
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5 - n / 2) * w
    k.box(x, 1.764, -0.121, w * 0.938, 0.543, 0.097, dark)
    print(k, x, 1.951, -0.07, w * 0.44, 0.051, f[3][(i + 1) % 4])
    for (let j = 0; j < 5; j++) {
      const y = 1.861 - 0.066 * j
      const line = w * (0.35 + ((j + i) % 3) * 0.071)
      print(k, x - w * 0.356 + line / 2, y, -0.07, line, 0.014, cream)
      print(k, x + w * 0.31, y, -0.07, w * 0.087, 0.019, cream)
    }
  }
}

function shelves(k: Kit, fixture: ShopFixture, f: Finish, index: number) {
  const { width: w, height: h, depth: d } = fixture
  const [kind, body, trim, stock] = f
  const cafe = kind !== 'vitamins' && kind !== 'chocolate'
  const rear = !fixture.face && cafe
  const top = rear ? 0.859 : 0.49
  k.box(0, h / 2, -d / 2 + 0.024, w - 0.013, h - 0.01, 0.048, body)
  k.box(0, (top - 0.046) / 2, 0, w - 0.02, top - 0.046, d - 0.02, body)
  k.box(0, h - 0.056, 0, w, 0.098, d - 0.004, trim)
  print(k, 0, h - 0.09, d / 2 - 0.001, w - 0.12, 0.016, light)
  for (const s of sides) k.box(s * (w / 2 - 0.023), 1.27, 0, 0.042, 1.581, d - 0.008, trim)
  const panels = Math.ceil(w / 0.739)
  for (let i = 0; i < panels; i++) {
    const x = (i / panels - 0.5) * w
    if (i) print(k, x, (top - 0.046) / 2, d / 2 - 0.008, 0.008, top - 0.046, dark)
    print(k, x + 0.127, top - 0.131, d / 2 - 0.008, 0.113, 0.022, trim)
  }
  if (rear) menu(k, w - 0.125, f)
  const span = w - 0.175
  const bakery = kind === 'rings' || kind === 'cookies'
  const rows = rear ? (bakery ? 2 : 1) : 4
  for (let r = 0; r < rows; r++) {
    const y = top + r * (rear ? 0.309 : 0.41)
    k.box(0, y - 0.023, 0, w - 0.08, 0.046, d - 0.004, trim)
    print(k, 0, y - 0.035, d / 2 - 0.001, span, 0.008, light)
    if (kind === 'coffee') {
      if (rear) espresso(k, y)
      else brewShelf(k, span, y, r, stock)
      continue
    }
    if (!rear && r !== 1 && !(r === 2 && bakery)) cartons(k, span, y, 0.045, f, index + r)
    else if (bakery) pastries(k, span, y, f, index + r)
    else {
      const n = Math.floor(span / 0.39)
      if (kind === 'chocolate') pralines(k, y)
      for (let i = 0; i < n; i++) {
        const x = ((i + 0.5) / n - 0.5) * span
        const tint = stock[(i + index) % 4]
        if (kind === 'vitamins') jar(k, x, y, 0.053, tint)
        else if (kind === 'chocolate') {
          if (Math.abs(x) > 0.48) k.at(x, y, 0, 0, () => cartons(k, 0.33, 0, 0.045, f, i))
        } else {
          if (rear) {
            k.cyl(x, y + 0.461, -0.059, 0.089, 0.089, 0.238, tint, 8)
            k.box(x, y + 0.573, -0.076, 0.203, 0.039, 0.206, steel)
            k.box(x, y + 0.32, -0.017, 0.035, 0.054, 0.182, dark)
          }
          drink(k, x, y, 0.068, tint)
        }
      }
    }
  }
}

export function shopFood(k: Kit, shop: Shop, fixture: ShopFixture, index: number) {
  const f = finishes[shop.id] ?? finishes['yard-holland']
  const [kind, body, trim, stock] = f
  if (fixture.kind === 'wall') return shelves(k, fixture, f, index)
  const till = fixture.kind === 'counter'
  if (!till && kind === 'coffee') return k.at(0, 0, 0, Math.PI / 5, () => bistro(k))
  const { width: w, depth: d, height: h } = fixture
  const y = till ? h - 0.29 : h - 0.65
  k.box(0, 0.047, 0, w - 0.1, 0.094, d - 0.092, dark)
  k.box(0, y / 2 + 0.016, 0, w - 0.04, y - 0.155, d - 0.04, body)
  k.box(0, y - 0.034, 0, w, 0.068, d, trim)
  if (till) {
    shopTill(k, fixture)
    print(k, 0, y - 0.116, d / 2 - 0.018, w - 0.12, 0.014, light)
    if (kind === 'coffee' || kind === 'chocolate') {
      const slats = Math.floor(w / 0.074)
      for (let i = 1; i < slats; i++)
        print(k, (i / slats - 0.5) * w, y / 2 - 0.012, d / 2 - 0.018, 0.009, y - 0.268, dark)
    } else {
      const stripe = kind === 'rings' ? '#c62838' : trim
      print(k, 0, 0.209, d / 2 - 0.018, w - 0.04, 0.087, stripe)
      print(k, 0, 0.279, d / 2 - 0.018, w - 0.04, 0.027, cream)
    }
    for (const s of sides) {
      const x = s * (w / 4 + 0.08)
      if (kind === 'tea' || kind === 'coffee') drink(k, x, y, 0.047, kind === 'tea' ? stock[s + 1] : undefined)
      else if (kind === 'vitamins') jar(k, x, y, 0, stock[s + 1])
      else
        k.at(x, y, 0, 0, () => {
          if (kind === 'chocolate') pralines(k, 0)
          else pastries(k, w / 2 - 0.164, 0, f, s + 1)
        })
    }
  } else {
    k.box(0, y + 0.16, 0, w - 0.14, 0.32, d - 0.62, body)
    for (const s of sides)
      k.at(0, y, s * (d / 2 - 0.158), s < 0 ? Math.PI : 0, () => cartons(k, w - 0.15, 0, 0, f, index + s + 1))
    if (kind === 'chocolate') pralines(k, y + 0.32)
    else for (let i = -1; i <= 1; i++) jar(k, i * 0.267, y + 0.32, 0, stock[(index + i + 1) % 4])
  }
}
