import { sashWindow } from './blocks/sashWindow'
import type { Kit } from './kit'
import { panel } from './wallPanel'

// Campkins Cameras, 12A King's Parade. The left edge is St Edward's
// Passage. Proportions follow Whn64's 30 Sep 2023 photo (parade-photo/12.jpg).
// The stock is illustrative, with the security grille drawn back for trading.
const red = '#b51c34',
  cream = '#f2efe6',
  iron = 'metal:#373439'

function upperFloors(k: Kit, w: number) {
  // Leave an actual reveal around the unequal six-over-six and eight-over-eight sashes.
  const render = (l: number, r: number, low: number, high: number) =>
    k.box((l + r) / 2, (low + high) / 2, 0.065, r - l, high - low, 0.146, '#eae3da')
  let edge = 0
  for (const [u, span, head, lights] of [
    [0.18, 0.857, 10.03, 3],
    [0.692, 1.081, 10.36, 4],
  ] as const) {
    const x = u * w,
      l = x - span / 2,
      r = x + span / 2
    render(edge, l, 3.8, 10.8)
    render(l, r, 3.8, 4.41)
    render(l, r, 6.66, 8.08)
    render(l, r, head, 10.8)
    edge = r
    for (const [a, b] of [
      [4.41, 6.66],
      [8.08, head],
    ]) {
      sashWindow(k, x, (a + b) / 2, 0.029, span, b - a, lights, cream)
      for (const side of [-1, 1])
        k.box(x + side * (span / 2 + 0.021), (a + b) / 2, 0.131, 0.052, b - a, 0.076, cream)
      k.box(x, a - 0.039, 0.142, span + 0.124, 0.078, 0.18, cream)
      k.box(x, b + 0.039, 0.134, span + 0.106, 0.078, 0.077, cream)
      k.box(x, b + 0.089, 0.132, span + 0.142, 0.036, 0.118, '#505158')
    }
  }
  render(edge, w, 3.8, 10.8)
  k.box(w / 2, 10.713, 0.112, w, 0.175, 0.235, cream)
  k.box(w / 2, 10.81, 0.176, w, 0.061, 0.244, iron)
  k.cyl(0.068, 7.286, 0.184, 0.043, 0.043, 6.822, iron, 10)
  for (const y of [4.306, 6.912, 9.42]) k.cyl(0.068, y, 0.184, 0.059, 0.059, 0.085, iron, 10)
}

function camera(k: Kit, x: number, shelf: number, style: number) {
  // The lens barrel sits proud of the grip but inside the shop glass.
  const trim = style === 0 ? '#45454b' : '#ccc6b9'
  const h = style === 2 ? 0.107 : 0.146
  const r = style === 2 ? 0.046 : 0.066
  k.at(x, shelf, 0.127, style === 0 ? -0.274 : 0.185, () => {
    k.box(0, h / 2, 0, 0.229, h, 0.093, style === 2 ? '#9e4e35' : '#29272a')
    k.box(0, h - 0.014, 0, 0.231, 0.035, 0.096, trim)
    if (style !== 2) k.box(0.012, h + 0.013, 0, 0.084, 0.031, 0.071, trim)
    k.cyl(0.011, h / 2, 0.087, r, r, 0.098, iron, 10, Math.PI / 2)
    k.cyl(0.011, h / 2, 0.136, r, r, 0.013, '#b4aaa0', 10, Math.PI / 2)
    k.cyl(0.011, h / 2, 0.144, r * 0.79, r * 0.79, 0.011, 'glass:#457483', 10, Math.PI / 2)
    // A dark aperture and a thin highlight under the shelf lights. Keep
    // these flat details in the existing opaque batch, behind the case.
    const iris = (i: number): [number, number, number] => [
      0.011 + 0.49 * r * Math.cos((i * Math.PI) / 4),
      h / 2 + 0.49 * r * Math.sin((i * Math.PI) / 4),
      0.151,
    ]
    for (let i = 1; i < 7; i++) k.tri(iris(0), iris(i), iris(i + 1), '#12202c')
    k.tri(iris(2), iris(3), [0.011 - r * 0.45, h / 2 + 0.52 * r, 0.151], '#b9cbd1')
  })
}

function carton(k: Kit, x: number, y: number, i: number) {
  const colour = ['#aa352b', '#ede2c4', '#293641', '#e09a2c', '#477074'][i % 5]
  const h = i % 2 ? 0.295 : 0.211
  k.box(x, y + h / 2, 0.139, 0.304, h, 0.161, colour)
  panel(k, x, y + h * 0.76, 0.223, 0.303, 0.036, i % 5 === 1 ? '#363431' : cream)
  panel(k, x - 0.062, y + 0.06, 0.223, 0.097, 0.046, '#393337')
}

function cabinet(k: Kit, left: number, right: number) {
  const mid = (left + right) / 2,
    span = right - left
  // Common uprights support the open shelves. The three moulded bays
  // share a view through to the counter.
  const bay = span / 3
  for (const x of [left, left + bay, right - bay, right]) k.box(x, 1.46, 0.049, 0.046, 2.1, 0.068, '#745738')
  k.box(mid, 0.211, 0.15, span, 0.419, 0.292, cream)
  k.box(mid, 0.414, 0.16, span, 0.066, 0.337, red)
  k.box(mid, 0.045, 0.145, span, 0.091, 0.334, red)
  k.sign(mid, 0.236, 0.304, span - 0.084, 0.256, "EVERY PHOTOGRAPHER'S ASSISTANT", cream, '#262023', 0, {
    font: 'Arial,sans-serif',
    height: 0.764,
    border: false,
  })
  for (let i = 0; i < 3; i++) {
    const x = left + (i + 0.5) * bay
    // Alternate shelf heights and keep a light strip under each pelmet.
    const raised = i === 1 ? 0.18 : 0
    k.box(x, 2.76 + raised, 0.135, bay - 0.03, 0.64 - raised * 2, 0.218, i ? '#eae0cc' : '#222937')
    k.box(x, 2.423 + raised * 2, 0.144, bay - 0.1, 0.022, 0.091, '!#ffdc99')
    for (const [j, y] of [0.602, 1.211, 1.837].entries()) {
      const level = y + raised
      k.box(x, level, 0.156, bay - 0.023, 0.042, 0.246, '#473831')
      k.box(x, level + 0.013, 0.272, bay - 0.035, 0.014, 0.018, '#e3cd9c')
      const stand = (n: number) => x + (((n + i + j) % 3) - 1) * 0.443
      const lift = (i + j) % 2 ? 0.084 : 0.151
      k.box(stand(0), level + 0.021 + lift / 2, 0.156, 0.34, lift, 0.203, cream)
      camera(k, stand(0), level + 0.021 + lift, (i + 2 * j) % 3)
      k.box(stand(0), level + 0.064, 0.258, 0.113, 0.042, 0.008, '#6a5644')
      carton(k, stand(1), level + 0.021, i * 3 + j)
      if (j === 0) carton(k, stand(2), level + 0.021, 2 + i)
      if (j === 1) camera(k, stand(2), level + 0.021, i)
      if (j === 2) {
        for (const side of [-1, 1]) {
          const u = stand(2) + side * 0.095,
            h = side > 0 ? 0.247 : 0.172
          k.cyl(u, level + 0.021 + h / 2, 0.169, 0.071, 0.071, h, iron, 10)
          k.cyl(u, level + h - 0.031, 0.169, 0.074, 0.074, 0.033, side > 0 ? '#b9382b' : cream, 10)
        }
      }
    }
  }
  k.sign(mid - bay, 2.87, 0.252, bay - 0.057, 0.28, 'OLYMPUS', '#222937', cream, 0, { tracking: 0.069 })
  for (const [i, tint] of ['#825984', '#28708d', '#cf7a37', '#77789f', '#af4963', '#59707d'].entries()) {
    const r = i % 2 ? 0.079 : 0.114
    k.cyl(
      mid - bay + (i - 2.5) * 0.18,
      2.57 + (i % 3) * 0.045,
      0.249 + i * 0.005,
      r,
      r,
      0.014,
      tint,
      10,
      Math.PI / 2
    )
  }
  k.sign(mid + bay, 2.77, 0.252, bay - 0.057, 0.481, 'Canon', '#eae0cc', '#ab1824', 0, { height: 0.89 })
  k.box(mid, 1.747, 0.302, span, 2.614, 0.008, 'plateGlass:#abc1c6')
  for (const x of [left, left + bay, right - bay, right]) k.box(x, 1.747, 0.306, 0.044, 2.647, 0.05, cream)
}

// Display units sit against the rear and side walls. Reuse the same
// camera bodies and lens cartons as the street case at each return.
function shelving(k: Kit, seed: number) {
  const width = 1.8
  k.box(0, 1.437, -0.027, width, 1.92, 0.058, '#554a40')
  k.box(0, 0.364, 0.135, width, 0.51, 0.356, '#ada396')
  k.box(0, 2.379, 0.135, width, 0.126, 0.37, red)
  for (const x of [-0.878, 0.878]) k.box(x, 1.45, 0.127, 0.044, 1.8, 0.339, cream)
  for (let row = 0; row < 4; row++) {
    const y = 0.62 + 0.432 * row
    k.box(0, y, 0.144, width, 0.032, 0.337, cream)
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 0.338
      const n = seed + row * 3 + i
      if (row === 2 && n % 2 === 0) camera(k, x, y + 0.016, n % 3)
      else carton(k, x, y + 0.016, n)
      if (i % 2) panel(k, x, y, 0.316, 0.095, 0.028, '#e3b659')
    }
  }
}

function showroom(k: Kit, w: number) {
  const depth = 6.9
  k.box(w / 2, 0.052, -depth / 2, w, 0.122, depth, '#a29c92')
  k.box(w / 2, 3.045, -depth / 2, w, 0.11, depth, cream)
  k.box(w / 2, 1.54, -depth, w, 3.08, 0.1, 'plaster:#e4d8c5')
  for (const x of [0.106, w - 0.068]) k.box(x, 1.54, -depth / 2, 0.13, 3.08, depth, 'plaster:#eee6d8')
  k.box(0.765, 0.118, -0.63, 1.146, 0.01, 1.218, '#424041')
  for (const x of [1.3, 4.38]) {
    k.box(x, 2.963, -3.4, 0.049, 0.066, 6.58, iron)
    for (const z of [-1.06, -3.32, -5.7]) {
      k.cyl(x, 2.864, z, 0.083, 0.083, 0.15, cream, 8)
      k.cyl(x, 2.786, z, 0.071, 0.071, 0.008, '!#fff0ce', 8)
    }
  }
  for (const [i, x] of [1.18, 2.98, 4.78].entries()) k.at(x, 0, -6.794, 0, () => shelving(k, i * 2))
  for (const [i, z] of [-1.66, -3.46].entries()) k.at(w - 0.19, 0, z, -Math.PI / 2, () => shelving(k, 3 + i))
  k.at(0.226, 0, -3.52, Math.PI / 2, () => shelving(k, 2))

  // Counter with a recessed display beneath the top and a till at one end.
  k.at(3.48, 0, -4.92, 0, () => {
    k.box(0, 0.4, 0, 3.95, 0.574, 0.671, '#6a5546')
    k.box(0, 0.703, 0, 4, 0.032, 0.697, '#dcc3a5')
    k.box(0, 0.877, -0.305, 3.95, 0.34, 0.062, '#473831')
    for (const x of [-1.954, -0.65, 0.65, 1.954]) k.box(x, 0.877, 0, 0.042, 0.34, 0.69, iron)
    for (const [i, x] of [-1.55, -1.056, -0.29, 0.18, 0.975, 1.53].entries()) camera(k, x, 0.719, i % 3)
    k.box(0, 1.074, 0, 4.031, 0.073, 0.719, cream)
    k.box(0, 1.063, 0.364, 4.028, 0.042, 0.015, red)
    k.box(-1.41, 1.203, -0.075, 0.089, 0.21, 0.121, iron)
    k.box(-1.41, 1.39, -0.075, 0.437, 0.276, 0.057, iron, 0.17)
  })

  // A working-height demonstration tripod facing the front display.
  k.at(3.72, 0, -1.21, -0.55, () => {
    for (let i = 0; i < 3; i++) {
      const a = i * ((2 * Math.PI) / 3)
      k.rod(0, 1.303, 0, 0.46 * Math.cos(a), 0.116, 0.46 * Math.sin(a), 0.022, iron)
    }
    k.cyl(0, 1.432, 0, 0.024, 0.024, 0.276, iron, 8)
    k.cyl(0, 1.541, 0, 0.066, 0.066, 0.061, red, 8)
    k.at(0, 1.571, -0.127, 0, () => camera(k, 0, 0, 1))
  })
}

export function campkins(k: Kit, w: number) {
  upperFloors(k, w)
  k.box(w / 2, -0.069, 0.11, w, 0.188, 0.35, 'stone:#a2998b')
  // Recessed entrance next to the passage, centred on the mapped approach.
  k.box(0.526, 0.28, 0.043, 0.682, 0.56, 0.102, red)
  k.box(0.526, 2.825, 0.043, 0.682, 0.65, 0.102, red)
  for (const side of [-1, 1]) k.box(0.526 + side * 0.297, 1.53, 0.043, 0.082, 1.94, 0.102, red)
  k.box(0.526, 1.53, 0.084, 0.516, 1.94, 0.008, 'plateGlass:#abc1c6')
  k.box(0.526, 0.407, 0.104, 0.408, 0.074, 0.024, iron)
  k.box(0.526, 2.821, 0.102, 0.657, 0.389, 0.019, '#d6c6ac')
  k.box(0.503, 1.712, 0.093, 0.261, 0.344, 0.01, '#d7c4a5')
  k.box(0.503, 1.798, 0.101, 0.228, 0.082, 0.01, '#98484a')
  for (const y of [1.61, 1.661, 1.712]) k.box(0.503, y, 0.101, 0.179, 0.014, 0.009, '#5f514d')
  k.box(0.098, 1.58, 0.133, 0.196, 3.16, 0.31, red)
  k.box(0.538, 0.068, 0.153, 0.786, 0.087, 0.312, 'stone:#b4a89a')
  for (const z of [0.158, -0.072]) {
    k.rod(0.8, 0.91, z, 0.8, 1.229, z, 0.018, 'metal:#bfa373')
    for (const y of [0.927, 1.213]) k.box(0.8, y, (z + 0.043) / 2, 0.032, 0.032, 0.116, iron)
  }
  cabinet(k, 1.24, w - 0.421)
  showroom(k, w)

  // The two tall, dark inset pilasters terminate in small triangular caps.
  // Return the cream fascia just inside the red rails at the passage end.
  k.box(w / 2, 3.39, 0.151, w - 0.016, 0.587, 0.317, cream)
  k.box(w / 2, 3.076, 0.165, w, 0.068, 0.356, red)
  k.box(w / 2, 3.742, 0.172, w, 0.137, 0.397, red)
  k.box(w / 2, 3.851, 0.159, w, 0.083, 0.431, iron)
  k.box(w / 2, 3.782, 0.341, w - 0.008, 0.028, 0.092, '#d43d4d')
  k.box(w / 2, 3.123, 0.297, w - 0.008, 0.028, 0.109, '#87172d')
  for (const x of [1.033, w - 0.219]) {
    k.box(x, 1.843, 0.152, 0.409, 3.686, 0.355, red)
    k.box(x, 0.243, 0.164, 0.438, 0.486, 0.388, red)
    for (const [y, h] of [
      [1.333, 1.622],
      [2.688, 0.643],
    ]) {
      k.box(x, y, 0.33, 0.286, h, 0.026, iron)
      k.cyl(x, y + h / 2, 0.344, 0.143, 0.143, 0.026, iron, 10, Math.PI / 2)
      k.cyl(x, y + h / 2, 0.363, 0.066, 0.066, 0.019, '#635251', 10, Math.PI / 2)
    }
    for (const y of [0.471, 2.315, 3.136, 3.667]) k.box(x, y, 0.329, 0.429, 0.052, 0.072, '#a01830')
    k.box(x, 3.93, 0.205, 0.216, 0.216, 0.25, iron, 0, 0, Math.PI / 4)
    for (const s of [-1, 1]) k.box(x + s * 0.094, 4.002, 0.22, 0.29, 0.055, 0.284, red, 0, 0, -s * 0.82)
  }
  const lettering = { font: 'Arial,sans-serif', height: 0.846, weight: 700, border: false }
  for (const y of [3.173, 3.608]) k.box(0.415, y, 0.314, 0.761, 0.021, 0.009, red)
  for (const [i, word] of ['CAMPKINS', 'CAMERAS'].entries())
    k.sign(0.415, 3.488 - i * 0.196, 0.318, 0.786, 0.191, word, cream, red, 0, lettering)
  k.sign(3.202, 3.396, 0.321, 3.8, 0.365, 'CAMERA & OPTICS CENTRE', cream, '#231e1f', 0, {
    ...lettering,
    pixelsPerMetre: 310,
  })
  for (const y of [3.178, 3.205]) k.box(3.202, y, 0.321, 3.663, 0.014, 0.013, red)
  k.box(5.36, 3.523, 0.318, 0.183, 0.093, 0.012, red)
  k.sign(5.36, 3.379, 0.326, 0.452, 0.26, '1952', red, cream, 0, lettering)
}
