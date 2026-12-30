import { Mesh, MeshStandardMaterial, PlaneGeometry } from 'three'
import { paintedSheet, type Kit } from './kit'
import { panel } from './blocks/botolphMasonry'
import { bistro, counter, lining, shelves } from './blocks/displayJoinery'
import { dressForm } from './blocks/displayForms'

const iron = 'metal:#333539'
const brass = 'metal:#b5925f'
const glass = 'plateGlass:#b4c5cb'
const cream = '#eee4d2'
const sides = [-1, 1]

// Nos. 35–41. Work from each left jamb, facing the shop. The old bank
// backs onto an angled party wall so its rightmost pier is wider.
function frontage(k: Kit, w: number, frame: string, pier: number, right: number, label?: string) {
  k.box(w / 2, 3.502, 0.024, w, 0.992, 0.193, frame)
  k.box(w / 2, 3.015, 0.111, w, 0.08, 0.169, frame)
  k.box(w / 2, -0.078, 0.018, w, 0.375, 0.213, '#5a5350')
  for (const [x, width] of [
    [pier / 2, pier],
    [w - right / 2, right],
  ])
    k.box(x, 1.532, 0.03, width, 3.061, 0.197, frame)
  if (label)
    k.sign(w / 2, 3.499, 0.129, w * 0.76, 0.552, label, 'transparent', cream, 0, {
      font: 'Georgia, serif',
      weight: 600,
      tracking: 0.043,
      border: false,
      raised: true,
    })
}

function windowBay(k: Kit, a: number, b: number, frame: string, sill: number) {
  const mid = (a + b) / 2
  k.box(mid, sill / 2, 0.022, b - a, sill, 0.202, frame)
  k.box(mid, sill, 0.086, b - a, 0.055, 0.149, frame)
  for (const x of [a, b]) k.box(x, 1.532, 0.043, 0.069, 2.99, 0.151, frame)
  panel(k, mid, (3 + sill) / 2, 0.073, b - a, 3 - sill, glass)
}

function door(k: Kit, a: number, b: number, frame: string, recess: number, pair = true, transom = 2.392) {
  const x = (a + b) / 2
  const width = b - a
  k.box(x, 0.064, 0.034 - recess / 2, width, 0.13, recess + 0.18, '#827e76')
  k.box(x, 2.978, -recess / 2, width, 0.087, recess + 0.158, frame)
  for (const s of sides) {
    const u = x + (s * width) / 2
    k.at(u, 0, -recess / 2, (-s * Math.PI) / 2, () => {
      panel(k, 0, 1.535, 0, recess + 0.13, 2.88, glass)
      k.box(0, 0.208, 0, recess + 0.131, 0.168, 0.071, frame)
    })
    k.box(u, 1.524, -recess, 0.088, 2.962, 0.084, frame)
  }
  k.at(x, 0, -recess, 0, () => {
    panel(k, 0, 1.535, 0, width, 2.86, glass)
    for (const y of [0.205, transom]) k.box(0, y, 0.009, width, 0.114, 0.075, frame)
    if (pair) k.box(0, (transom + 0.205) / 2, 0.007, 0.067, transom - 0.205, 0.074, frame)
    for (const u of pair ? [-0.131, 0.131] : [width / 2 - 0.144]) {
      k.box(u, 1.251, 0.087, 0.028, 0.652, 0.034, brass)
      for (const y of [0.98, 1.52]) k.box(u, y, 0.043, 0.031, 0.033, 0.09, brass)
    }
  })
}

// A rail of overlapping shoulders, cuffs and staggered hems. Keep the
// continuous bright rod above the darker garments legible at a distance.
function clothes(k: Kit, w: number, colours: string[]) {
  k.box(0, 1.859, 0, w, 0.042, 0.039, brass)
  for (const s of sides) {
    k.box(s * (w / 2 - 0.021), 0.922, 0, 0.035, 1.844, 0.035, iron)
    k.box(s * (w / 2 - 0.021), 0.025, 0, 0.068, 0.05, 0.54, iron)
  }
  const count = Math.floor(w / 0.148)
  const step = (w - 0.129) / count
  for (let i = 0; i < count; i++) {
    const x = (i + 0.5 - count / 2) * step
    const fabric = colours[Math.floor(i / 2) % colours.length]
    const h = 0.873 + ((i * 3) % 5) * 0.045
    k.box(x, 1.79, 0, 0.013, 0.139, 0.013, iron)
    k.box(x, 1.748 - h / 2, 0, step * 0.86, h, 0.417, fabric, 0, -0.225)
    k.box(x - 0.044, 1.28, 0.195, step * 0.68, 0.714, 0.136, fabric, -0.097, -0.225)
  }
}

export function no33(k: Kit, w: number) {
  const limestone = 'stone:#e5ddcd'
  const jamb = w - 2.41
  frontage(k, w, limestone, 2.028, 1.129)
  // Separate timber door and fanlight on the Trespass side, as in
  // Geograph 7373046. It does not belong to the café.
  const walnut = '#654131'
  k.box(0.594, 1.982, 0.142, 1.108, 3.932, 0.07, '#382a26')
  k.box(0.594, 1.428, 0.187, 0.908, 2.654, 0.036, walnut)
  k.box(0.594, 3.142, 0.186, 0.914, 0.519, 0.035, 'glass:#49403c')
  for (const x of [0.367, 0.821]) {
    for (const y of [0.765, 2.021]) k.box(x, y, 0.213, 0.364, 1.059, 0.032, '#855940')
    k.cyl(x, 1.239, 0.249, 0.045, 0.045, 0.055, brass, 8, Math.PI / 2)
  }
  for (const y of [0.129, 1.382, 2.755, 3.443]) k.box(0.594, y, 0.216, 0.952, 0.067, 0.071, walnut)
  k.sign(w * 0.555, 3.471, 0.134, 2.37, 0.66, 'No33', 'transparent', '#233d34', 0, {
    font: 'Georgia, serif',
    weight: 600,
    border: false,
    raised: true,
  })
  door(k, jamb, w - 1.129, iron, 0.32, false)
  // Rail below the transom and dark door frame of the former bank.
  const entry = (jamb + w - 1.129) / 2
  k.box(entry, 1.008, -0.301, 1.218, 0.123, 0.064, iron)
  k.box(entry, 2.414, 0.039, 1.301, 0.108, 0.163, iron)
  for (const s of sides) {
    k.box(entry + s * 0.64, 1.547, -0.122, 0.081, 2.963, 0.442, iron)
    k.box(entry + s * 0.729, 1.548, 0.114, 0.097, 3.035, 0.126, limestone)
  }
  k.box(entry, 3.017, 0.121, 1.556, 0.102, 0.143, limestone)
  const oak = '#885334'
  k.at(w / 2 + 0.362, 0.125, 0.048, 0, () => lining(k, w - 2.424, 2.942, 4.94, '#d6c1a4', oak))
  for (const x of [2.695, 4.812]) {
    windowBay(k, x - 0.702, x + 0.702, iron, 0.628)
    for (const s of sides) k.box(x + s * 0.742, 1.502, 0.095, 0.124, 3.013, 0.165, limestone)
    k.box(x, 2.43, 0.094, 1.385, 0.058, 0.07, iron)
    k.at(x, 0.125, -0.87, 0, () => bistro(k, oak, '#456559'))
    // Slim coffee pots and a second cup visible above the deep sills.
    k.cyl(x - 0.152, 0.982, -0.94, 0.059, 0.085, 0.211, brass, 8)
    k.cyl(x - 0.152, 1.099, -0.94, 0.036, 0.066, 0.023, iron, 8)
    k.cyl(x - 0.068, 0.917, -0.703, 0.049, 0.032, 0.081, cream, 8)
    k.box(x, 2.701, -0.888, 0.014, 0.674, 0.014, iron)
    k.cyl(x, 2.32, -0.888, 0.061, 0.167, 0.162, brass, 12)
    k.ball(x, 2.219, -0.888, 0.094, 0.08, 0.094, 'light:#ffd496')
  }
  for (const [a, b] of [
    [3.391, 4.114],
    [5.511, jamb],
  ])
    k.box((a + b) / 2, 1.49, 0.035, b - a, 2.997, 0.176, limestone)
  for (const x of [2.695, 4.812]) {
    k.box(x, 0.32, 0.126, 1.462, 0.592, 0.053, limestone)
    for (const y of [0.601, 2.975]) k.box(x, y, 0.116, 1.701, 0.091, 0.197, limestone)
  }
  // Recessed green panelling follows the table seats around the wall.
  const leftWall = 1.637
  k.box(leftWall, 0.721, -2.392, 0.055, 1.192, 4.76, '#375546')
  k.box(leftWall, 1.334, -2.392, 0.093, 0.057, 4.76, oak)
  for (const z of [-0.89, -2.139, -3.388]) {
    k.box(leftWall + 0.041, 2.055, z, 0.069, 0.842, 0.612, oak)
    k.box(leftWall + 0.081, 2.055, z, 0.019, 0.76, 0.525, cream)
    k.box(leftWall + 0.096, 2.085, z, 0.018, 0.479, 0.377, '#658278')
    for (const y of [1.764, 1.809]) k.box(leftWall + 0.096, y, z, 0.018, 0.014, 0.284, iron)
  }
  k.at(4.473, 0.125, -2.977, 0, () => counter(k, 4.67, '#365449', '#f3e7cb'))
  // Espresso machine, stacked cups and a two-tier cake cabinet.
  k.box(4.833, 1.315, -2.953, 0.808, 0.488, 0.461, '#a94936')
  k.box(4.833, 1.494, -2.7, 0.824, 0.082, 0.068, brass)
  for (const x of [4.624, 4.814, 5.002]) k.cyl(x, 1.627, -2.953, 0.079, 0.056, 0.144, cream, 9)
  for (const x of [2.32, 3.75]) k.box(x, 1.349, -2.91, 0.029, 0.551, 0.426, brass)
  for (const y of [1.084, 1.354, 1.624]) k.box(3.036, y, -2.91, 1.48, 0.028, 0.464, cream)
  for (const [i, cake] of ['#ab7243', '#5c3021', '#c99650', '#753925', '#d6ac79', '#ae6c39'].entries()) {
    const x = 2.59 + (i % 3) * 0.44
    const y = 1.162 + Math.floor(i / 3) * 0.27
    k.cyl(x, y, -2.91, 0.16, 0.16, 0.128, cake, 12)
    k.cyl(x, y + 0.069, -2.91, 0.166, 0.161, 0.018, cream, 12)
  }
  k.sign(3.858, 2.072, -4.835, 2.19, 0.57, 'COFFEE   &   CAKES', '#293e35', cream)
  k.at(6.321, 0.125, -4.62, 0, () => shelves(k, 2.19, oak, [cream, '#723b28', '#926945', '#657256']))
}

// The cobalt jambs and two deep side panes follow Geograph 7935787.
export function trespass(k: Kit, w: number) {
  const blue = 'enamel:#273b81'
  const a = 3.445,
    b = 5.175
  frontage(k, w, blue, 0.254, 0.257)
  k.box(w - 0.275, 3.384, 0.623, 0.091, 0.506, 1.067, blue)
  for (const side of sides)
    k.sign(
      w - 0.275 + side * 0.05,
      3.384,
      0.623,
      0.95,
      0.207,
      'TRESPASS',
      'transparent',
      '#f6f8ff',
      (side * Math.PI) / 2,
      { font: 'Arial', weight: 600, border: false }
    )
  windowBay(k, 0.239, a, blue, 0.387)
  windowBay(k, b, w - 0.231, blue, 0.387)
  door(k, a, b, blue, 0.971)
  k.at(w / 2, 0.125, 0.048, 0, () => lining(k, w - 0.241, 2.934, 5.28, '#e5ddce', '#928679'))
  const colours = ['#af593a', '#4f6562', '#bf9e55', '#244368', '#634147']
  // The front soffit has a run of small black track lights. Line
  // the return walls with shelves of folded fleece above boot boxes.
  for (const [x, width] of [
    [1.784, 2.971],
    [6.994, 3.477],
  ])
    k.box(x, 2.961, -0.252, width, 0.059, 0.048, iron)
  for (const s of sides) {
    k.at(w / 2 + s * (w / 2 - 0.371), 0.125, -2.299, (-s * Math.PI) / 2, () => {
      for (let r = 0; r < 4; r++) {
        const y = 0.427 + r * 0.49
        k.box(0, y, 0, 3.611, 0.048, 0.399, iron)
        for (let j = 0; j < 6; j++) {
          const u = (j - 2.5) * 0.584
          const tint = r === 0 ? '#b59974' : colours[(j + r + 1 + s) % colours.length]
          k.box(u, y + 0.161, 0, 0.493, 0.278, 0.338, tint)
          for (const h of [0.108, 0.202]) panel(k, u, y + h, 0.172, 0.491, 0.012, iron)
          panel(k, u, y, 0.204, 0.119, 0.041, cream)
        }
      }
      for (const u of [-1.703, 0, 1.703]) k.box(u, 1.049, -0.18, 0.042, 2.098, 0.042, iron)
    })
  }
  for (const [i, x] of [1.321, 6.313].entries()) {
    for (const dx of [-0.485, 0.053, 0.887, 1.484]) {
      k.box(x + dx, 2.881, -0.253, 0.079, 0.132, 0.096, iron, 0.31)
      k.box(x + dx, 2.812, -0.274, 0.065, 0.014, 0.071, 'light:#fff1cf', 0.31)
    }
    k.box(x + 0.373, 0.271, -0.547, 2.047, 0.29, 1.157, iron)
    k.at(x, 0.416, -0.666, 0, () => dressForm(k, 0, 0, colours[i + 2], 'jacket'))
    // Two-tone rucksack with front pouch, webbing straps and loop.
    const pack = x + 0.873
    k.box(pack, 0.619, -0.363, 0.589, 0.407, 0.52, '#bea683')
    k.box(pack, 1.113, -0.363, 0.393, 0.576, 0.225, colours[i])
    k.box(pack, 1.025, -0.224, 0.311, 0.279, 0.076, '#324047')
    for (const s of sides) k.box(pack + s * 0.122, 1.186, -0.232, 0.032, 0.394, 0.065, '#604e36')
    k.box(pack, 1.427, -0.363, 0.105, 0.052, 0.034, iron)
    k.at(x + 0.662, 0.125, -2.272, 0.14, () => clothes(k, 2.351, colours))
  }
  k.at(4.341, 0.125, -3.738, 0, () => counter(k, 2.442, blue, cream))
  for (const x of [1.728, w - 1.728]) k.at(x, 0.125, -4.813, 0, () => clothes(k, 2.845, colours))
  k.sign(4.343, 2.029, -5.176, 2.458, 0.45, 'TRESPASS', '#263d81', '#f9f7ed')
}

const sleeves = ['#c09566', '#367687', '#c04e42', '#9cabb0', '#eee3c4', '#725887']
function vinyl(k: Kit, w: number, tiers: number) {
  const n = Math.floor(w / 0.382)
  k.box(0, 0.393, 0, w, 0.786, 0.463, '#332e32')
  for (let r = 0; r < tiers; r++) {
    const y = 0.783 + r * 0.391,
      z = -r * 0.223
    k.box(0, y, z, w, 0.062, 0.445, '#463936')
    k.box(0, y + 0.042, z + 0.214, w, 0.051, 0.024, '#bd352f')
    for (let i = 0; i < n; i++) {
      const x = ((i + 0.5) / n - 0.5) * w,
        id = i + r * 3
      k.box(x, y + 0.198, z, 0.329, 0.328, 0.193, sleeves[id % 6])
      const ink = sleeves[(id + 3) % 6]
      panel(k, x, y + 0.321, z + 0.099, 0.264, 0.031, '#e6dfc9')
      if (id % 4 === 0) {
        k.cyl(x, y + 0.178, z + 0.106, 0.113, 0.113, 0.014, '#202129', 14, Math.PI / 2)
        k.cyl(x, y + 0.178, z + 0.118, 0.038, 0.038, 0.014, ink, 8, Math.PI / 2)
      } else if (id % 2) {
        const d = z + 0.104
        k.tri([x - 0.149, y + 0.047, d], [x + 0.063, y + 0.047, d], [x - 0.047, y + 0.297, d], ink)
        k.tri(
          [x - 0.065, y + 0.047, d + 0.003],
          [x + 0.154, y + 0.047, d + 0.003],
          [x + 0.083, y + 0.21, d + 0.003],
          '#302d38'
        )
      } else {
        for (let j = 0; j < 5; j++)
          panel(
            k,
            x + (j - 2) * 0.055,
            y + 0.166,
            z + 0.101,
            0.041,
            0.221 - ((j + id) % 4) * 0.033,
            j % 2 ? ink : iron
          )
      }
      panel(k, x + 0.067, y + 0.042, z + 0.229, 0.103, 0.031, cream)
    }
  }
}

export function foppRecords(k: Kit, w: number) {
  const granite = 'castConcrete:#393a42'
  frontage(k, w, granite, 0.836, 0.519)
  door(k, 0.833, 2.79, iron, 0.515)
  k.box(3.117, 1.502, 0.025, 0.698, 3.018, 0.212, granite)
  windowBay(k, 3.452, w - 0.499, iron, 0.216)
  k.at(w / 2, 0.125, 0.048, 0, () => lining(k, w - 0.655, 2.96, 5.893, '#76594d', '#7e6953'))
  k.at(6.239, 0.125, -0.314, 0, () => vinyl(k, 5.371, 2))
  for (const x of [3.776, 6.728]) k.at(x, 0.125, -2.521, 0, () => vinyl(k, 2.11, 1))
  for (const x of [1.705, 7.919]) k.at(x, 0.125, -5.558, 0, () => shelves(k, 2.296, iron, sleeves, 5))
  k.at(4.737, 0.125, -4.639, 0, () => counter(k, 3.285, '#9f2f2c', iron))
  k.sign(4.737, 2.086, -5.79, 3.319, 0.416, 'ROCK   •   POP   •   JAZZ', '#24222a', cream)
  // Two hanging release cards, separated to retain the view down the aisle.
  for (const [i, x] of [4.523, 7.931].entries()) {
    for (const s of sides) k.box(x + s * 0.454, 2.802, -0.176, 0.008, 0.498, 0.008, iron)
    // Adapt the two large posters in Geograph 7935787 to the space above the bins.
    k.box(x, 2.059, -0.176, 1.052, 1.064, 0.017, i ? '#24222a' : '#e8d9b7')
    k.sign(x, 2.421, -0.161, 1.014, 0.244, i ? 'VINYL' : 'NEW IN', 'transparent', i ? cream : '#201c21')
    if (i) {
      for (let j = 0; j < 6; j++) {
        const u = x + ((j % 3) - 1) * 0.278
        const y = 1.794 + Math.floor(j / 3) * 0.293
        panel(k, u, y, -0.16, 0.241, 0.238, sleeves[j])
        panel(k, u, y + 0.063, -0.155, 0.181, 0.024, cream)
        panel(k, u, y - 0.041, -0.155, 0.131, 0.094, sleeves[(j + 2) % 6])
      }
    } else {
      k.cyl(x, 1.954, -0.152, 0.317, 0.317, 0.02, '#363440', 24, Math.PI / 2)
      k.cyl(x, 1.954, -0.136, 0.114, 0.114, 0.019, '#b73235', 12, Math.PI / 2)
      panel(k, x, 1.954, -0.124, 0.027, 0.028, cream)
    }
  }
}

// Tailored jackets on brass stands. Tapered lower halves, open
// lapels and a narrow tie distinguish the forms from the padded coats.
function suit(k: Kit, fabric: string, tie: string) {
  k.cyl(0, 0.023, 0, 0.184, 0.212, 0.046, iron, 10)
  k.cyl(0, 0.402, 0, 0.019, 0.019, 0.752, brass, 8)
  k.cyl(0, 1.071, 0, 0.193, 0.161, 0.69, fabric, 10)
  k.cyl(0, 1.442, 0, 0.074, 0.102, 0.118, cream, 10)
  k.ball(0, 1.536, 0, 0.061, 0.061, 0.061, brass)
  k.tri([-0.115, 1.418, 0.176], [0, 1.057, 0.186], [0.115, 1.418, 0.176], cream)
  k.tri([-0.032, 1.408, 0.198], [0, 1.081, 0.207], [0.036, 1.408, 0.198], tie)
  for (const s of sides) {
    k.box(s * 0.228, 1.065, 0, 0.103, 0.654, 0.189, fabric, 0, 0, s * 0.093)
    k.box(s * 0.089, 1.217, 0.18, 0.074, 0.427, 0.042, fabric, 0, 0, -s * 0.38)
    k.box(s * 0.119, 1.312, 0.183, 0.087, 0.116, 0.035, fabric, 0, 0, s * 0.33)
    k.box(s * 0.108, 0.902, 0.134, 0.105, 0.033, 0.039, fabric)
  }
  for (const y of [0.912, 1.015]) k.cyl(0, y, 0.176, 0.011, 0.011, 0.014, brass, 6, Math.PI / 2)
  k.box(0.135, 1.21, 0.158, 0.081, 0.019, 0.017, cream, 0, 0, 0.083)
}

export function cavani(k: Kit, w: number) {
  const paint = '#282827'
  frontage(k, w, paint, 0.328, 0.324, 'HOUSE OF CAVANI')
  windowBay(k, 0.323, 2.652, paint, 0.249)
  door(k, 2.652, 4.272, paint, 0.41)
  windowBay(k, 4.272, w - 0.323, paint, 0.249)
  k.at(w / 2, 0.125, 0.048, 0, () => lining(k, w - 0.298, 2.935, 5.54, '#aa9072', '#73503d'))
  for (const [i, x] of [0.921, 1.973, 4.739].entries()) {
    k.box(x, 0.247, -0.539, 0.788, 0.244, 0.807, '#70513a')
    k.box(x, 0.387, -0.539, 0.758, 0.036, 0.766, brass)
    k.at(x, 0.405, -0.539, 0.132 - i * 0.123, () =>
      suit(k, ['#776250', '#26344b', '#907e62'][i], i === 1 ? '#963337' : '#263644')
    )
  }
  const cloth = ['#685647', '#3c4655', '#957554', '#584c42', '#424d4f']
  for (const s of sides) {
    k.at(w / 2 + s * 2.171, 0.125, -2.947, (-s * Math.PI) / 2, () => {
      clothes(k, 3.344, cloth)
      // Joinery around the brass rails, with folded shirt boxes above.
      k.box(0, 1.319, -0.345, 3.615, 2.638, 0.066, '#574134')
      for (const u of [-1.77, 1.77]) k.box(u, 1.319, 0, 0.068, 2.638, 0.681, '#674a33')
      for (const y of [0.574, 2.034, 2.576]) k.box(0, y, 0, 3.539, 0.049, 0.684, '#866144')
      k.box(0, 1.992, 0.23, 3.403, 0.025, 0.056, 'light:#ffe1af')
      for (let j = 0; j < 7; j++) {
        const u = (j - 3) * 0.475
        const fabric = cloth[(j + 2 + s) % cloth.length]
        k.box(u, 2.193, 0.022, 0.423, 0.266, 0.414, fabric)
        for (const v of [2.145, 2.237]) panel(k, u, v, 0.233, 0.418, 0.014, brass)
      }
    })
  }
  k.at(2.711, 0.125, -3.924, 0, () => counter(k, 2.642, paint, '#bda57a'))
  k.at(2.731, 0.125, -5.069, 0, () => clothes(k, 3.759, cloth))
  k.box(2.755, 2.332, -5.413, 3.935, 0.072, 0.027, brass)
}

// Knitted pairs hang from individual tabs, with contrasting toes and
// cuffs. A narrow strip of floor between the cases leads to the till.
function socks(k: Kit, columns: number, rows: number, seed: number) {
  const colours = ['#d89428', '#b43a51', '#206b68', '#6781bc', '#ce632e', '#764679']
  for (let j = 0; j < rows; j++) {
    const y = 0.499 + 0.39 * j
    k.box(0, y + 0.173, 0, columns * 0.196, 0.041, 0.063, iron)
    for (let i = 0; i < columns; i++) {
      const x = (i - (columns - 1) / 2) * 0.193
      const id = (i * 5 + j * 2 + seed + ((i * j) % 3)) % 6
      k.box(x, y, 0.064, 0.102, 0.275, 0.052, colours[id])
      k.box(x, y + 0.146, 0.064, 0.122, 0.057, 0.068, cream)
      k.box(x + 0.028, y - 0.126, 0.064, 0.158, 0.08, 0.051, colours[id], 0, 0, 0.236)
      k.box(x + 0.093, y - 0.11, 0.065, 0.046, 0.081, 0.054, colours[(id + 2) % 6], 0, 0, 0.236)
      for (const h of [0.018, 0.076])
        k.box(x, y + h, 0.093, 0.104, 0.022, 0.009, id % 2 ? cream : colours[(id + 2) % 6])
    }
  }
}

// The three cyan outlines hang in front of the stock, with clear centres
// so the pairs on the rails remain visible between and through the letters.
function sockLights(k: Kit, x: number) {
  const { map, onBeforeRender } = paintedSheet(384, 512, (c, scale) => {
    c.textBaseline = 'middle'
    c.textAlign = 'center'
    c.font = '900 133px Arial, sans-serif'
    c.lineJoin = 'round'
    c.shadowBlur = 8 * scale
    c.shadowColor = '#00b9ed'
    for (const y of [91, 255, 419]) {
      c.lineWidth = 9
      c.strokeStyle = '#007eb5'
      c.strokeText('SOCKS', 192, y, 356)
      c.lineWidth = 4
      c.strokeStyle = '#81faff'
      c.strokeText('SOCKS', 192, y, 356)
    }
  })
  const mat = new MeshStandardMaterial({ map, emissiveMap: map, emissive: 0x95f5ff, alphaTest: 0.31 })
  mat.onBeforeRender = onBeforeRender
  const mesh = new Mesh(new PlaneGeometry(0.789, 1.319), mat)
  mesh.position.set(x, 1.706, -0.056)
  k.mountSign(mesh)
}

// The May 2025 shop tour shows the blue three-panel fascia, shallow
// transom and brick plinths. The December 2026 homepage image adds a K
// to the script lettering. Keep the two leaves shut for this display.
// https://retailrevealed.com/exhibitors/socktopus
// https://socktopus.com/cdn/shop/files/cambridgexmas.jpg?v=1796121185
export const socktopusPaint = 'enamel:#8bd0eb'
export function socktopus(k: Kit, w: number) {
  const paint = socktopusPaint
  const lip = 'enamel:#a7e1f4'
  const ink = '#1f2631'
  const half = w / 2
  frontage(k, w, paint, 0.23, 0.23)
  k.box(half, 3.5, 0.128, 1.536, 0.844, 0.04, '#6bbce2')
  for (const y of [3.075, 3.932]) k.box(half, y, 0.156, w - 0.083, 0.058, 0.088, lip)
  for (const dx of [-1.459, -0.782, 0.782, 1.459]) k.box(half + dx, 3.499, 0.145, 0.043, 0.832, 0.079, paint)
  const script = {
    font: '"Brush Script MT", "URW Chancery L", cursive',
    weight: 900,
    tracking: -0.033,
    border: false,
    raised: true,
  }
  k.sign(half, 3.497, 0.168, 1.37, 0.465, 'socktopus', 'transparent', ink, 0, script)
  k.box(0.158, 3.291, 0.215, 0.155, 0.18, 0.084, '#b83036')
  k.box(0.158, 3.329, 0.26, 0.129, 0.024, 0.01, cream)
  door(k, half - 0.503, half + 0.503, paint, 0.132, true, 2.648)
  k.box(half, 0.126, 0.108, 1.126, 0.046, 0.162, paint)
  k.at(half, 0.125, 0.048, 0, () => lining(k, w - 0.211, 2.935, 4.99, '#e6e0d7', '#75492e'))
  for (const s of sides) {
    const x = half + (s * (half + 0.273)) / 2
    const width = half - 0.733
    windowBay(k, x - width / 2, x + width / 2, paint, 0.389)
    k.box(x, 0.192, 0.108, width, 0.354, 0.064, 'brick:#994f3f:#b09684:0.74')
    k.box(x, 0.393, 0.146, width + 0.032, 0.063, 0.109, lip)
    k.box(half + s * (half - 0.117), 1.522, 0.166, 0.217, 3.026, 0.122, paint)
    k.box(half + s * (half - 0.167), 1.522, 0.237, 0.029, 2.976, 0.028, lip)
    for (const t of sides) {
      k.box(x + t * 0.161, 0.186, 0.144, 0.077, 0.111, 0.014, iron)
      k.box(x + t * 0.401, 1.544, -0.314, 0.034, 2.84, 0.057, iron)
    }
    k.at(x, 0.143, -0.311, 0, () => socks(k, 4, 6, s + 1))
    k.at(half + s * 1.369, 0.125, -2.546, (-s * Math.PI) / 2, () => socks(k, 7, 5, 3 + s))
    k.box(half + s * 0.817, 2.962, -2.328, 0.051, 0.085, 4.106, iron)
    for (const z of [-0.64, -1.991, -3.338]) {
      k.cyl(half + s * 0.817, 2.867, z, 0.063, 0.067, 0.117, iron, 8)
      k.cyl(half + s * 0.817, 2.805, z, 0.056, 0.056, 0.01, 'light:#fff4df', 8)
    }
    if (s > 0) sockLights(k, x)
    else {
      for (const t of [-1, 0, 1]) {
        const u = x + t * 0.279
        k.box(u, 2.59, -0.096, 0.008, 0.754, 0.008, cream)
        for (let j = 0; j < 5; j++) k.ball(u, 2.252 + j * 0.138, -0.093, 0.016, 0.016, 0.016, 'light:#ffeabd')
      }
      k.sign(x, 2.037, -0.066, 0.851, 0.278, 'socktopus', 'transparent', cream, 0, script)
    }
  }
  // The Cambridge branch describes a punt filled with socks. Keep the
  // short, flat-bottomed display to one side of the centre aisle.
  k.at(half - 0.674, 0.125, -2.095, Math.PI / 2, () => {
    const oak = '#996039'
    k.box(0, 0.294, 0, 1.913, 0.089, 0.552, oak)
    for (const t of sides) {
      k.box(0, 0.459, t * 0.268, 2.018, 0.258, 0.051, oak, t * 0.173)
      k.box(0, 0.601, t * 0.291, 2.043, 0.036, 0.068, '#c08d54')
      k.box(t * 0.927, 0.472, 0, 0.067, 0.305, 0.509, oak, 0, 0, -t * 0.335)
      k.box(t * 0.685, 0.143, 0, 0.102, 0.286, 0.433, iron)
    }
    for (let i = 0; i < 9; i++) {
      const x = (i - 4) * 0.195
      k.box(x, 0.485, 0, 0.173, 0.295, 0.428, '#a27a59')
      for (let j = 0; j < 3; j++) {
        const fabric = ['#e1a24e', '#bc3f4f', '#2a7478', '#545aa1'][(i + j) % 4]
        k.cyl(x, 0.657, (j - 1) * 0.151, 0.065, 0.065, 0.168, fabric, 7, 0, 0, 0.125)
        k.cyl(x, 0.681, (j - 1) * 0.151, 0.068, 0.068, 0.039, cream, 7, 0, 0, 0.125)
      }
    }
  })
  k.at(half, 0.125, -3.921, 0, () => counter(k, 1.322, ink, '#edc687'))
  k.at(half, 0.125, -4.721, 0, () => socks(k, 12, 6, 4))
}
