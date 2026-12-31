import { counter, lining, shelves } from '../blocks/displayJoinery'
import type { Kit } from '../kit'
import { tube } from './homeBlockProfiles'
import { panel, strip } from './millPanels'
import { bench, millRoom, pendant } from './millRoadWindowRooms'
import { ribbon, taper } from './millSpiceWindows'
import { bead, cup, disc } from './shopProps'

// Mill Road, between Scholars House and the Gwydir Street lights.
// Keep the entries, posts and fascia colours of the surveyed street. The
// equipment is estimated from the tenants' menus and other branches.
const ink = '#242629',
  cream = '#fff4dc',
  steel = 'metal:#b6b9bc'
const lime = '#8ec84a',
  blue = '#255b91',
  red = '#bf3931',
  amber = '#efaa3a'
const quarter = Math.PI / 2

function menu(k: Kit, pizza: boolean) {
  for (const i of [-1, 0, 1]) {
    const x = i * 0.71
    k.box(x, 1.91, 0, 0.696, 0.52, 0.06, ink)
    panel(k, x, 1.91, 0.033, 0.656, 0.48, pizza ? '#293931' : 'light:#fff3de')
    panel(k, x, 2.086, 0.036, 0.656, 0.128, pizza ? lime : i ? blue : red)
    const u = x - 0.146
    if (pizza) {
      disc(k, u, 1.85, 0.041, 0.132, amber, 12)
      for (const s of [-1, 1]) {
        disc(k, u + 0.048 * s, 1.9, 0.045, 0.028, red, 6)
        disc(k, u + 0.048 * s, 1.8, 0.045, 0.026, i ? red : lime, 6)
      }
    } else {
      for (const s of [-1, 0, 1]) disc(k, u + s * 0.072, s ? 1.91 : 1.955, 0.04, 0.056, amber, 7)
      panel(k, u, 1.822, 0.047, 0.23, 0.147, blue)
      panel(k, u, 1.824, 0.049, 0.12, 0.038, cream)
    }
    for (let row = 0; row < 4; row++)
      panel(k, x + 0.14, 1.964 - row * 0.072, 0.042, row % 2 ? 0.19 : 0.244, 0.026, pizza ? cream : ink)
  }
}

function takeawayMeal(k: Kit, pizza: boolean) {
  k.box(0, 0.011, 0, 0.63, 0.022, 0.42, ink)
  if (pizza) {
    k.cyl(-0.073, 0.042, 0, 0.188, 0.172, 0.04, '#c38941', 12)
    k.cyl(-0.073, 0.064, 0, 0.163, 0.163, 0.01, '#ffce73', 12)
    for (let i = 0; i < 6; i++)
      cup(k, -0.073 + Math.cos(i) * 0.105, 0.074, Math.sin(i) * 0.105, 0.029, 0.029, 0.01, red, 6)
  } else {
    k.cyl(-0.125, 0.094, 0, 0.128, 0.093, 0.144, blue, 8)
    for (let i = -1; i <= 1; i++)
      k.ball(-0.125 + i * 0.068, i ? 0.171 : 0.197, 0.01, 0.062, 0.052, 0.056, '#bc7632')
    k.box(0.06, 0.071, 0.05, 0.096, 0.098, 0.074, red)
    for (let i = -2; i <= 2; i++)
      k.box(0.06 + 0.019 * i, 0.141 + (i % 2) * 0.012, 0.05, 0.012, 0.086, 0.026, amber, 0, 0, -i * 0.065)
  }
  k.cyl(0.22, 0.106, 0, 0.056, 0.043, 0.168, pizza ? lime : blue, 8)
  k.cyl(0.22, 0.196, 0, 0.059, 0.059, 0.012, cream, 8)
  k.cyl(0.22, 0.239, 0, 0.006, 0.006, 0.075, red, 5)
}

// The western side of the old pub splays out behind the pizza counter.
// https://auctionhouselondon.co.uk/lot/83-and-83a-mill-road-cambridge-cambridgeshire-cb1-2aw-232653
export function takeaway(k: Kit, h: number, pizza: boolean) {
  const dir = pizza ? 1 : -1
  const colour = pizza ? '#44533d' : red
  millRoom(
    k,
    [
      [-1.91, 0],
      [1.91, 0],
      [pizza ? 1.91 : 1.65, -5.76],
      [pizza ? -3.84 : -1.91, -5.76],
    ],
    [1, 2, 3],
    h,
    pizza ? '#b89a77' : '#ebe1cd',
    '#a99f90'
  )
  k.at(-1.48 * dir, 0, -1.55, dir * quarter, () => bench(k, 1.82, colour))
  k.at(-0.78 * dir, 0, -1.6, 0, () => {
    k.cyl(0, 0.35, 0, 0.051, 0.06, 0.7, ink, 8)
    k.box(0, 0.729, 0, 0.78, 0.058, 1.32, pizza ? '#a26c43' : cream)
    k.at(0, 0.758, 0.24, 0.08, () => takeawayMeal(k, pizza))
    pendant(k, 0, 0, h, colour)
  })
  if (pizza) k.at(-0.09, 0, -1.7, -quarter, () => bench(k, 1.07, colour))
  k.at(-1.34 * dir, 0, -3.14, dir * quarter, () => {
    shelves(k, 1.04, ink, [blue, amber, red, lime], 5)
    k.box(0, 1.1, 0.184, 0.986, 1.9, 0.01, 'plateGlass:#bfdde1')
    k.box(0, 2.003, 0.19, 0.962, 0.027, 0.014, 'light:#fff0da')
  })
  const x = pizza ? -0.56 : -0.11
  k.at(x, 0, -4.16, 0, () => {
    counter(k, pizza ? 4.02 : 3.16, pizza ? '#664b33' : blue, cream)
    if (pizza) {
      for (let i = 0; i < 6; i++) {
        const y = 0.966 + i * 0.052
        k.box(-0.63, y, 0, 0.414, 0.05, 0.407, i % 2 ? cream : '#ba8d53', 0, i * 0.019)
        panel(k, -0.63, y, 0.229, 0.25, 0.024, colour)
      }
    } else k.at(-0.38, 0.94, 0, 0, () => takeawayMeal(k, false))
  })
  k.at(pizza ? 0.52 : -0.786, 0, -5.648, 0, () => menu(k, pizza))
  k.sign(
    pizza ? 0.52 : -0.786,
    2.362,
    -5.707,
    2.16,
    0.31,
    pizza ? 'CAPRINOS PIZZA' : 'CHICKEN COTTAGE',
    pizza ? ink : red,
    pizza ? lime : cream
  )
  k.at(pizza ? -1.83 : 0.983, 0, -5.3, 0, () => {
    const w = pizza ? 2.13 : 1.215
    k.box(0, 0.463, 0, w, 0.926, 0.8, steel)
    k.box(0, 1.51, -0.37, w, 1.17, 0.06, steel)
    k.box(0, 2.11, 0, w, 0.27, 0.81, '#606567')
    k.box(0, 1.96, 0, w - 0.12, 0.03, 0.54, 'light:#ffdfad')
    if (pizza) {
      for (const y of [1.09, 1.42]) {
        k.box(0, y, 0, w - 0.05, 0.325, 0.77, steel)
        panel(k, -0.052, y, 0.391, w - 0.35, 0.19, ink)
        panel(k, -0.052, y - 0.061, 0.395, w - 0.46, 0.033, 'light:#f2883a')
        panel(k, 0.954, y, 0.392, 0.05, 0.044, lime)
      }
    } else
      for (const s of [-1, 1]) {
        k.box(s * 0.274, 0.991, 0, 0.48, 0.13, 0.51, ink)
        k.box(s * 0.274, 1.051, 0, 0.42, 0.02, 0.42, '#ba7d32')
        k.rod(s * 0.274, 1.008, 0.162, s * 0.274, 1.306, 0.417, 0.022, steel, 6)
      }
  })
  k.box(0, h - 0.026, -3.65, 2.92, 0.052, 0.138, 'light:#fff1cc')
}

// No. 91–93. Ramen cups and boxed biscuit sticks face Mill Road, with
// kimchi, cold drinks and frozen food in the fridges across the back.
// https://cambridgefoodies.me.uk/2022/11/05/seoul-plaza-mill-road/
export function seoul(k: Kit, h: number) {
  const noodle = [red, '#303239', amber, '#66984c']
  const sweet = ['#85497f', '#ea9550', '#cf4252', '#d0969f']
  const cold = [
    [red, '#bb512a', '#c87233'],
    ['#599b9d', cream, blue],
    [amber, red, lime, blue],
  ]
  k.at(4.735, 0, 0, 0, () => lining(k, 9.14, h, 6.74, '#dcd7cd', '#c8c4b6'))
  for (const [i, tints] of cold.entries()) {
    k.at(1.8 + 2.94 * i, 0, -6.47, 0, () => {
      shelves(k, 2.86, ink, tints, 4)
      k.box(0, 1.06, 0.195, 2.8, 1.905, 0.016, 'plateGlass:#bad1d3')
      for (const s of [-1, 1]) k.box(0.46 * s, 1.06, 0.212, 0.048, 1.9, 0.048, steel)
      k.box(0, 2.11, 0.134, 2.78, 0.055, 0.15, 'light:#fff6d9')
    })
  }
  for (const [i, x] of [1.22, 4.13, 6.88].entries()) {
    k.at(x, 0, -3.65, 0, () => {
      k.box(0, 0.656, 0, 0.95, 1.312, 2.817, '#b2ae9f')
      for (let row = 0; row < 4; row++) {
        const y = 0.174 + row * 0.316
        k.box(0, y, 0, 1.17, 0.036, 3, '#d6d1c5')
        for (const s of [-1, 1])
          k.box(s * 0.505, y + 0.127, 0, 0.13, 0.221, 2.84, (i ? sweet : noodle)[(row + i + s + 1) % 4])
      }
    })
  }
  k.at(4.894, 0, -1.3, 0, () => counter(k, 2.15, '#a23e37', '#efe5cf'))
  k.sign(4.895, h - 0.42, -1.17, 2.19, 0.36, 'SEOUL PLAZA', '#9a2a31', cream)
  for (const s of [-1, 1]) k.box(4.895 + s * 0.86, h - 0.12, -1.19, 0.023, 0.24, 0.023, steel)
  // The blind on the easternmost light is partly raised above the snacks.
  k.box(8.41, h - 0.324, -0.167, 1.32, 0.648, 0.028, '#ddd6c6')
  for (let i = 1; i <= 5; i++) panel(k, 8.41, h - i * 0.118, -0.147, 1.32, 0.017, '#c3bba9')
  for (const x of [1.224, 7.43]) {
    const cups = x < 2
    k.box(x, 0.32, -0.596, 1.51, 0.64, 0.52, '#ece6d7')
    for (const s of [-1, 1]) k.box(x + s * 0.754, 0.917, -0.687, 0.036, 0.554, 0.326, steel)
    for (let row = 0; row < 3; row++) {
      const y = 0.66 + row * 0.268
      k.box(x, y - 0.01, -0.595, 1.55, 0.022, 0.56, steel)
      for (let i = 0; i < 8; i++) {
        const u = x + (i - 3.5) * 0.186
        const tint = (cups ? noodle : sweet)[(Math.floor(i / 2) + row) % 4]
        if (cups) {
          tube(k, u, -0.46, y, y + 0.174, 0.061, 0.086, 8, tint)
          cup(k, u, y + 0.183, -0.46, 0.09, 0.086, 0.018, cream, 8)
        } else {
          k.box(u, y + 0.11, -0.46, 0.169, 0.22, 0.13, tint)
          for (const s of [-1, 1]) {
            const c = u + s * 0.016
            const stick = s < 0 ? '#764427' : amber
            strip(k, c - 0.02, y + 0.022, c + 0.02, y + 0.126, -0.391, 0.014, stick)
          }
        }
        panel(k, u, y + (cups ? 0.096 : 0.166), cups ? -0.381 : -0.386, 0.108, 0.042, cream)
      }
    }
  }
}

// No. 95. Keep the left domestic door separate from the computer shop.
// https://lid.zoocdn.com/645/430/9071351b44166d6f16697af3abe29483ee05b7c4.jpg
function desktop(k: Kit, x: number) {
  k.box(x - 0.067, 0.014, -0.076, 0.224, 0.028, 0.146, ink)
  k.box(x - 0.067, 0.102, -0.102, 0.064, 0.171, 0.049, steel)
  k.box(x - 0.067, 0.273, -0.064, 0.484, 0.282, 0.059, ink)
  k.box(x - 0.067, 0.273, -0.032, 0.453, 0.249, 0.009, '!#304670')
  for (let j = 0; j < 4; j++)
    k.box(x - 0.167 + j * 0.009, 0.34 - j * 0.034, -0.024, 0.139 + j * 0.018, 0.011, 0.008, '!#87d9ca')
  k.box(x - 0.067, 0.015, 0.116, 0.354, 0.03, 0.123, ink)
  k.box(x + 0.257, 0.175, 0, 0.131, 0.35, 0.325, ink)
  k.box(x + 0.257, 0.271, 0.163, 0.1, 0.014, 0.009, steel)
  k.box(x + 0.257, 0.068, 0.163, 0.025, 0.008, 0.009, '!#69caaa')
}

export function cantab(k: Kit, h: number) {
  millRoom(
    k,
    [
      [1.456, 0],
      [6.406, 0],
      [6.237, -5.82],
      [1.456, -5.82],
    ],
    [1, 2, 3],
    h,
    '#eadfca',
    '#86807b'
  )
  for (const [i, x] of [2.42, 5.35].entries()) {
    k.at(x, 0.81, -0.71, 0, () => {
      k.box(0, -0.405, 0, 1.56, 0.81, 0.702, '#ede7dd')
      k.box(0, -0.039, 0.356, 1.56, 0.078, 0.023, '#9c2740')
      desktop(k, i ? -0.371 : 0.371)
      k.at(i ? 0.366 : -0.366, 0, 0, 0, () => {
        k.box(0, 0.018, 0.041, 0.424, 0.036, 0.278, steel)
        k.box(0, 0.037, 0.039, 0.378, 0.007, 0.15, ink)
        k.box(0, 0.037, 0.144, 0.124, 0.007, 0.054, '#77787a')
        k.box(0, 0.167, -0.112, 0.422, 0.282, 0.024, ink)
        panel(k, 0, 0.168, -0.098, 0.393, 0.252, i ? '!#5a7893' : '!#389585')
        panel(k, -0.042, 0.182, -0.092, 0.228, 0.137, '#dfe2de')
        panel(k, -0.042, 0.23, -0.088, 0.199, 0.017, '#596893')
      })
      k.box(-0.014, 0.066, 0.27, 0.195, 0.131, 0.014, cream)
      panel(k, -0.014, 0.107, 0.279, 0.175, 0.023, red)
    })
    k.at(i ? 6.059 : 1.66, 0, -2.56, i ? -quarter : quarter, () =>
      shelves(k, 2.14, '#635a52', [ink, '#414c65', '#29545a', '#883034'])
    )
    k.box(x, h - 0.028, -2.715, 0.126, 0.056, 4.19, 'light:#f3f2e4')
  }
  k.at(3.72, 0, -4.326, 0, () => counter(k, 3.48, '#932636', steel))
  k.at(3.02, 0.94, -4.33, 0, () => {
    k.box(0, 0.009, 0, 0.83, 0.018, 0.491, '#496e8b')
    k.box(-0.109, 0.059, 0, 0.455, 0.082, 0.375, steel)
    k.box(-0.109, 0.105, 0, 0.417, 0.013, 0.353, '#205846')
    k.cyl(-0.168, 0.142, -0.026, 0.081, 0.081, 0.064, ink, 8)
    for (let j = -1; j <= 1; j++) k.box(0.012 + j * 0.027, 0.132, 0, 0.016, 0.053, 0.281, steel)
  })
  k.sign(3.832, 2.13, -5.804, 2.85, 0.426, 'CanTab Millennium', '#932636', cream)
  k.box(3.8, 0.469, -5.436, 4.074, 0.938, 0.623, '#68594c')
  for (const x of [2.36, 3.35, 5.021]) k.at(x, 0.938, -5.407, 0, () => desktop(k, 0))
}

const gold = 'metal:#c79750'
const sides = [-1, 1]
// The Prana advertisement has a clear view of its dining room. Star panels
// lit from behind above the buttoned orange bench, black chairs, white cloths,
// suspended rings and a wood counter. https://archive.varsity.co.uk/903.pdf#page=27
function pranaPanel(k: Kit, w: number, h: number, d: number) {
  const rear = 0.023 - d / 2,
    y = h + 0.661
  const n = Math.max(1, Math.round(w / 0.69)),
    pitch = w / n,
    r = Math.min(0.329, pitch * 0.46)
  k.box(0, y + 0.49, rear, w, 0.98, 0.043, '!#ad719e')
  for (let j = 0; j < n; j++) {
    const x = (j + 0.5) * pitch - w / 2
    k.box(x, y + 0.49, rear + 0.038, pitch - 0.052, 0.918, 0.032, '!#eab465')
    // Inlay two squares at 45 degrees, with four spokes through the centre.
    for (let a = 0; a < 8; a++) {
      const t = (a * Math.PI) / 4
      const u = r * Math.cos(t),
        v = r * Math.sin(t)
      strip(k, x + u, y + 0.49 + v, x - v, y + 0.49 + u, rear + 0.059, 0.024, ink)
      if (a < 4) strip(k, x + u, y + 0.49 + v, x - u, y + 0.49 - v, rear + 0.059, 0.025, ink)
    }
    for (const s of sides) disc(k, x + pitch * s * 0.217, h + 0.323, 0.114 - d / 2, 0.024, '#753b24', 6)
  }
}

// The back of the dresser is never visible from either street. Set the
// half-round bottles against its dark lining and keep the shelf lighting.
function pranaBar(k: Kit) {
  const wood = '#64412c'
  const bottles = ['#5e3622', '#3d6350', '#b57736', '#88342a', '#758980']
  panel(k, 0, 1.55, -0.1, 4.59, 1.3, '#322923')
  k.box(0, 0.45, 0, 4.59, 0.9, 0.39, wood)
  for (const x of [-2.263, 0, 2.263]) k.box(x, 1.56, 0, 0.064, 1.32, 0.37, wood)
  k.box(0, 0.92, 0, 4.59, 0.04, 0.414, wood)
  for (const [row, y] of [0.94, 1.52].entries()) {
    const above = row ? 2.18 : 1.52
    k.box(0, above - 0.02, 0, 4.59, 0.04, 0.414, wood)
    k.box(0, above - 0.05, 0.14, 4.46, 0.02, 0.038, 'light:#ffd494')
    for (let i = 0; i < 20; i++) {
      const x = (i - 9.5) * 0.22
      const tint = bottles[(row + i) % bottles.length]
      const h = 0.198 + ((2 * i + row) % 3) * 0.033
      taper(k, x, y + h / 2, -0.1, 0.048, 0.064, h, tint)
      taper(k, x, y + h + 0.014, -0.1, 0.024, 0.048, 0.028, tint)
      taper(k, x, y + h + 0.062, -0.1, 0.022, 0.024, 0.068, tint)
      panel(k, x, y + h * 0.47, -0.046, 0.075, 0.093, '#f6e2b8')
    }
  }
}

// Bronze elephant displayed in the shop window. The pose and plinth are
// approximate. https://cms.capturingcambridge.org/wp-content/uploads/2023/12/Screenshot-2023-12-21-at-14.49.49.jpg
function elephant(k: Kit) {
  const bronze = 'metal:#986338'
  k.box(0, 0.024, 0, 0.841, 0.048, 0.39, ink)
  k.box(0, 0.054, 0, 0.818, 0.012, 0.367, gold)
  k.ball(-0.071, 0.324, 0, 0.245, 0.158, 0.137, bronze)
  k.ball(0.167, 0.367, 0, 0.135, 0.136, 0.116, bronze)
  for (const s of sides) {
    for (const x of [-0.219, 0.076]) k.cyl(x, 0.173, s * 0.068, 0.061, 0.046, 0.226, bronze, 7)
    k.ball(0.107, 0.364, s * 0.108, 0.083, 0.101, 0.029, gold)
    bead(k, 0.223, 0.39, s * 0.104, 0.01, 0.01, 0.01, ink)
    k.rod(0.24, 0.326, s * 0.057, 0.35, 0.289, s * 0.068, 0.012, cream, 6)
  }
  k.rod(0.239, 0.383, 0, 0.312, 0.24, 0, 0.042, bronze)
  k.rod(0.307, 0.24, 0, 0.38, 0.212, 0, 0.028, bronze)
  k.rod(0.375, 0.216, 0, 0.405, 0.269, 0, 0.021, bronze)
  k.rod(-0.277, 0.377, 0, -0.333, 0.164, 0, 0.011, bronze)
}

// No. 97. A single dining room seen from both streets. The skew east
// wall follows the return of the shopfront on Gwydir Street.
export function prana(k: Kit, h: number, w: number) {
  millRoom(
    k,
    [
      [1.47, 0],
      [w, 0],
      [w - 0.842, -6.846],
      [1.47, -6.846],
    ],
    [2, 3],
    h,
    '#86573e',
    '#664a38'
  )
  k.box(2.26, 0.297, -0.57, 1.04, 0.594, 0.53, '#573929')
  k.at(2.26, 0.594, -0.57, 0, () => elephant(k))
  k.at(1.783, 0, -2.95, quarter, () => {
    bench(k, 3.18, '#c3662d')
    pranaPanel(k, 3.18, 0.352, 0.518)
  })
  for (const [x, z] of [
    [2.718, -1.806],
    [2.718, -2.93],
    [2.718, -4.08],
    [5.744, -2.293],
    [5.744, -3.805],
  ]) {
    k.at(x, 0, z, 0, () => {
      tube(k, 0, 0, 0, 0.65, 0.072, 0.059, 8, ink)
      k.box(0, 0.673, 0, 0.793, 0.174, 0.853, cream)
      for (const s of sides) {
        cup(k, 0, 0.78, s * 0.221, 0.115, 0.088, 0.04, steel, 8)
        cup(k, 0, 0.8, s * 0.221, 0.097, 0.092, 0.009, s < 0 ? '#c67b2e' : '#a44b21', 8)
        tube(k, s * 0.24, -0.155, 0.76, 0.898, 0.008, 0.008, 4, steel)
        cup(k, s * 0.24, 0.932, -0.155, 0.047, 0.008, 0.068, '#923b42', 6)
      }
      const side = x < 3 ? 1 : -1
      k.at(side * 0.712, 0, 0, -side * quarter, () => {
        k.box(0, 0.45, 0, 0.442, 0.081, 0.465, ink)
        k.box(0, 0.7, -0.192, 0.438, 0.532, 0.068, ink)
        for (const s of sides)
          for (const t of sides) k.box(s * 0.185, 0.206, t * 0.178, 0.039, 0.412, 0.039, ink)
      })
    })
  }
  k.at(3.89, 0, -5.51, 0, () => counter(k, 4.11, '#75442d', '#c4996c'))
  k.at(3.97, 0, -6.61, 0, () => pranaBar(k))
  for (const x of [2.79, 5.15]) {
    for (const z of [-1.523, -3.852]) {
      tube(k, x, z, 2.286, h, 0.009, 0.009, 5, ink)
      k.box(x, 2.286, z, 0.443, 0.018, 0.02, gold)
      // A continuous bevelled diffuser under the suspension bar.
      for (const s of sides)
        ribbon(k, 12, 'light:#ffdaa1', (j) => {
          const a = (j * Math.PI) / 6
          const r = 0.209 + s * 0.018
          return [
            [x + 0.209 * Math.cos(a), 2.261, z + 0.209 * Math.sin(a)],
            [x + r * Math.cos(a), 2.291, z + r * Math.sin(a)],
          ]
        })
    }
  }
}
