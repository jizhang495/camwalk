import type { Kit } from '../kit'
import { clothingRail } from '../trinityCases'
import { bead, bistro as diningTable, cup, disc, shelves as stockShelves } from '../regional/shopProps'
import { panel } from '../wallPanel'
import { bistro, counter, lining, shelves } from './displayJoinery'
import { mannequin } from './shopDisplays'
import { spray } from './planting'

// The floor starts at the recessed door, but the party walls must continue
// right up to the front so the next tenant never shows through obliquely.
function room(
  k: Kit,
  width: number,
  height: number,
  depth: number,
  recess: number,
  wall: string,
  floor: string
) {
  lining(k, width, height, depth, wall, floor)
  const run = recess - 0.03
  for (const s of [-1, 1]) k.box(s * (width / 2 - 0.02), height / 2, run / 2, 0.04, height, run, wall)
  k.box(0, height + 0.02, run / 2, width, 0.04, run, '#e8e3da')
}

const brass = 'metal:#b9985d',
  steel = 'metal:#b3bab8',
  ink = '#262624',
  oak = '#9b643e',
  cream = '#f5e9d4',
  amber = 'light:#ffe0a4'

export function backBar(k: Kit, width: number, wood: string) {
  const bottles = ['#764024', '#435241', '#926028', '#395854', '#743329']
  k.box(0, 1.55, -0.115, width, 1.34, 0.05, wood)
  for (const s of [-1, 1]) k.box(s * (width / 2 - 0.03), 1.55, 0.02, 0.06, 1.34, 0.22, wood)
  const count = Math.round(width / 0.23)
  for (let r = 0; r < 3; r++) {
    const y = 0.95 + 0.42 * r
    k.box(0, y - 0.025, 0.035, width - 0.12, 0.05, 0.25, wood)
    k.box(0, y + 0.336, -0.079, width - 0.12, 0.026, 0.02, amber)
    for (let j = 0; j < count; j++) {
      const x = ((j + 0.5) / count - 0.5) * (width - 0.15)
      const h = 0.17 + 0.025 * ((j + r) % 3)
      const tint = bottles[(j + r * 2) % bottles.length]
      k.box(x, y + h / 2, 0.034, 0.115, h, 0.114, tint)
      k.box(x, y + h + 0.05, 0.034, 0.044, 0.1, 0.044, tint)
      panel(k, x, y + 0.09, 0.094, 0.083, 0.076, j % 3 ? cream : brass)
    }
  }
}

function pendant(k: Kit, x: number, z: number, ceiling: number, shade: string) {
  k.box(x, (ceiling + 2.22) / 2, z, 0.016, ceiling - 2.22, 0.016, ink)
  k.cyl(x, 2.12, z, 0.09, 0.212, 0.2, shade, 10)
  k.cyl(x, 2.012, z, 0.185, 0.185, 0.016, amber, 10)
}

// Window ledge, communal table on the left and marble bar on the right.
// https://www.brian-coffee-spot.com/2016/11/17/novi/
export function novi(k: Kit) {
  room(k, 9.82, 3.26, 5, 0.55, 'paintedStock:#d8c9b4', '#75513a')
  k.box(-0.4, 0.958, 0.116, 6.19, 0.092, 0.56, oak)
  for (let i = 0; i < 7; i++) {
    const x = -3.06 + i * 0.891
    cup(k, x, 0.35, -0.45, 0.043, 0.043, 0.7, ink, 6)
    k.cyl(x, 0.702, -0.45, 0.176, 0.176, 0.052, '#50392c', 10)
    cup(k, x, 0.026, -0.45, 0.151, 0.176, 0.052, ink, 8)
    if (i % 2) {
      cup(k, x, 1.075, 0.01, 0.043, 0.036, 0.142, i === 3 ? '#caaa56' : '#cb6f3b', 8)
      k.cyl(x + 0.031, 1.144, 0.01, 0.041, 0.041, 0.012, '#92a359', 8, Math.PI / 2)
    }
  }
  k.at(2.1, 0, -4.73, 0, () => backBar(k, 3.6, ink))
  k.at(2, 0, -3.27, 0, () => counter(k, 4.2, '#704630', 'honedStone:#f4ead8'))
  for (const x of [0.51, 1.1, 1.69]) {
    cup(k, x, 1.135, -3.2, 0.021, 0.021, 0.39, brass, 6)
    k.box(x, 1.316, -3.14, 0.036, 0.048, 0.18, brass)
  }
  // Brass-edged mirror and planters on the communal side of the room.
  k.cyl(-2.41, 1.91, -4.913, 0.784, 0.784, 0.102, brass, 20, Math.PI / 2)
  k.cyl(-2.41, 1.91, -4.852, 0.742, 0.742, 0.028, 'metal:#7b9297', 20, Math.PI / 2)
  k.box(-2.41, 1.041, -4.768, 3.43, 0.069, 0.428, oak)
  for (const s of [-1, 1]) {
    cup(k, -2.41 + s * 1.158, 1.217, -4.718, 0.162, 0.11, 0.285, '#a46144', 8)
    spray(k, -2.41 + s * 1.158, 1.337, -4.718, 0.313)
  }
  k.box(-2.41, 0.74, -2.67, 2.98, 0.08, 0.87, oak)
  for (const s of [-1, 1]) {
    k.box(-2.41 + s * 1.25, 0.35, -2.67, 0.09, 0.7, 0.73, ink)
    k.box(-2.41, 0.446, -2.67 + s * 0.72, 2.7, 0.094, 0.4, '#664434')
    for (const t of [-1, 1]) k.box(-2.41 + t, 0.2, -2.67 + s * 0.72, 0.07, 0.4, 0.34, ink)
    pendant(k, -2.41 + s * 0.74, -2.67, 3.26, brass)
    pendant(k, 2 + s * 1.08, -3.27, 3.26, ink)
  }
}

// White cloths and bamboo steamers, clustered near the pass.
// https://gyppotravelreviews.wordpress.com/2017/04/20/charlie-chan-cambridge-3/
export function charlieChan(k: Kit) {
  room(k, 6.48, 3.12, 4.82, 0.9, '#bba173', '#614539')
  // A low dado and open timber lattice follow the seating bays.
  for (const s of [-1, 1])
    k.at(s * 3.182, 0, -1.94, (-s * Math.PI) / 2, () => {
      k.box(0, 0.477, 0, 3.85, 0.954, 0.043, '#653828')
      k.box(0, 0.976, 0.026, 3.88, 0.052, 0.075, oak)
      for (const x of [-0.972, 0.972]) {
        k.box(x, 1.828, 0, 1.575, 1.301, 0.042, '#55311f')
        k.box(x, 1.828, 0.023, 1.464, 1.208, 0.021, '#e4c892')
        for (const t of [-1, 1]) {
          k.box(x + t * 0.53, 1.828, 0.052, 0.036, 1.232, 0.047, oak)
          k.box(x, 1.828 + t * 0.408, 0.052, 1.524, 0.036, 0.046, oak)
        }
        k.cyl(x, 1.828, 0.042, 0.349, 0.349, 0.033, oak, 8, Math.PI / 2)
        k.cyl(x, 1.828, 0.063, 0.214, 0.214, 0.039, '#8b3830', 8, Math.PI / 2)
      }
    })
  const steamer = (x: number, y: number, z: number, n: number) => {
    for (let i = 0; i < n; i++) {
      k.cyl(x, y + 0.038 + i * 0.076, z, 0.127, 0.127, 0.076, '#dda959', 10)
      k.cyl(x, y + 0.068 + i * 0.076, z, 0.13, 0.13, 0.01, oak, 10)
    }
    k.box(x, y + 0.086 + (n - 1) * 0.076, z, 0.065, 0.02, 0.019, oak)
  }
  for (const x of [-1.47, 1.76]) {
    for (const z of [-0.91, -2.56])
      k.at(x, 0, z, x * 0.11, () => {
        bistro(k, cream, '#703538')
        k.cyl(0, 0.678, 0, 0.362, 0.387, 0.138, cream, 14)
        steamer(-0.072, 0.75, 0, 2)
        for (const s of [-1, 1]) k.box(-0.07, 0.755, 0.2 + s * 0.011, 0.22, 0.01, 0.009, oak)
      })
    k.box(x, 2.74, -0.91, 0.014, 0.76, 0.014, ink)
    k.ball(x, 2.19, -0.91, 0.218, 0.196, 0.218, '#b23f2e')
    for (const y of [2, 2.38]) k.cyl(x, y, -0.91, 0.098, 0.098, 0.052, brass, 8)
    k.cyl(x, 1.89, -0.91, 0.025, 0.044, 0.18, '#ab3123', 6)
  }
  k.at(0.31, 0, -4.6, 0, () => backBar(k, 2.78, '#573321'))
  k.at(0.19, 0, -3.74, 0, () => counter(k, 3.24, '#843734', '#302923'))
  for (let i = 0; i < 4; i++) steamer(-1 + i * 0.37, 0.94, -3.74, 2 + (i % 2))
}

// Oak folding frames, loose cushions and a pair of nesting tables.
// https://www.loopnet.co.uk/listing/16-20-regent-st-cambridge/27648976/
export function futonCompany(k: Kit) {
  room(k, 8.16, 3.18, 4.69, 0.3, '#efe5ce', '#b68c64')
  const ash = '#c3996d'
  // Floor lamp beside the folded bed and a narrow ladder of folded throws in
  // the opposite window. Keep the opening between them clear.
  k.cyl(-3.665, 0.036, -0.629, 0.199, 0.212, 0.072, oak, 10)
  k.cyl(-3.665, 0.858, -0.629, 0.023, 0.032, 1.59, ash, 6)
  k.cyl(-3.665, 1.602, -0.629, 0.207, 0.294, 0.386, 'light:#fce7c4', 12)
  k.at(3.718, 0, -1.598, -1.179, () => {
    for (const s of [-1, 1]) k.box(s * 0.377, 1.066, 0, 0.048, 2.132, 0.049, ash)
    for (const [i, fabric] of ['#405e7f', '#7d8d77', '#dc9d41', '#ac6044'].entries()) {
      const y = 0.806 + i * 0.391
      k.box(0, y, 0, 0.713, 0.039, 0.042, ash)
      k.box(0, y - 0.131, 0.047, 0.549, 0.33, 0.069, fabric)
      k.box(0, y - 0.238, 0.086, 0.55, 0.039, 0.014, cream)
    }
  })
  for (const [x, z, angle, fabric] of [
    [-2.22, -0.99, 0.13, '#405e7f'],
    [2.55, -3.08, -0.38, '#7d8d77'],
  ] as const)
    k.at(x, 0, z, angle, () => {
      // Low plinth raises the folded mattress above the brick stallriser.
      k.box(0, 0.166, 0, 2.18, 0.332, 1.04, '#d8c7a5')
      for (const s of [-1, 1]) {
        k.box(s * 0.927, 0.45, 0, 0.084, 0.236, 0.95, ash)
        k.box(0, 0.53, s * 0.39, 1.77, 0.076, 0.064, ash)
        k.box(s * 0.892, 0.845, -0.392, 0.062, 0.74, 0.068, ash, -0.18)
      }
      k.box(0, 0.668, 0.055, 1.86, 0.2, 0.79, fabric)
      k.box(0, 0.99, -0.288, 1.86, 0.611, 0.183, fabric, -0.18)
      for (const s of [-1, 1])
        k.box(s * 0.57, 0.961, -0.077, 0.406, 0.388, 0.143, s < 0 ? '#dc9d41' : cream, -0.21, 0, 0.084 * s)
    })
  for (const s of [-1, 1]) {
    const x = 2.68 + s * 0.453
    const h = 0.76 + s * 0.12
    k.box(x, h - 0.035, -0.89, 0.825, 0.07, 0.58, ash)
    for (const t of [-1, 1]) k.box(x + t * 0.342, (h - 0.07) / 2, -0.89, 0.06, h - 0.07, 0.56, oak)
    k.cyl(x, h + 0.169, -0.89, 0.052, 0.119, 0.338, s < 0 ? '#728777' : '#bb5a35', 10)
    pendant(k, x, -0.89, 3.18, 'light:#fce7c4')
  }
  k.at(-1.83, 0, -4.43, 0, () => shelves(k, 3.68, ash, ['#e0cfac', '#ac6044', '#7d8d77', '#405e7f']))
}

// Steel takeaway tiffins and orange lorry relief behind the counter.
// https://melonpandax.hatenablog.com/entry/2019/11/15/170017
export function tiffinTruck(k: Kit) {
  // Limited by the skew wall to Richmond House at the north end.
  room(k, 8.08, 2.98, 3.18, 0.5, '#476e6c', '#856048')
  k.at(-1.73, 0, -2.116, 0, () => counter(k, 3.5, '#37767d', steel))
  k.box(-1.73, 1.78, -3.102, 3.44, 1.41, 0.07, '#cf562c')
  k.box(-1.96, 1.81, -3.03, 1.23, 0.52, 0.07, '#25717b')
  k.box(-1.132, 1.773, -3.03, 0.35, 0.446, 0.07, '#283944')
  k.box(-1.11, 1.856, -2.978, 0.218, 0.154, 0.035, cream)
  k.box(-1.74, 1.54, -2.99, 1.86, 0.077, 0.07, brass)
  for (const x of [-2.31, -1.16]) {
    k.cyl(x, 1.471, -2.98, 0.148, 0.148, 0.062, ink, 10, Math.PI / 2)
    disc(k, x, 1.471, -2.945, 0.068, cream, 10)
  }
  for (let j = 0; j < 5; j++)
    k.box(-2.427 + j * 0.227, 1.81, -2.986, 0.132, 0.132, 0.018, j % 2 ? '#d96136' : cream, 0, 0, Math.PI / 4)
  // Spice tins on the rear shelves, visible through the recessed door.
  const spices = ['#df9f35', '#a54128', '#789055', '#b06334']
  k.box(1.21, 1.552, -3.096, 2.056, 1.502, 0.086, '#244447')
  for (let row = 0; row < 3; row++) {
    const y = 1.004 + 0.423 * row
    k.box(1.21, y, -2.965, 2.103, 0.054, 0.238, oak)
    for (let j = 0; j < 6; j++) {
      const x = 0.421 + j * 0.316
      const h = 0.198 + ((row + j) % 3) * 0.04
      k.box(x, y + 0.027 + h / 2, -2.957, 0.157, h, 0.147, spices[(row + j) % 4])
      k.box(x, y + 0.045 + h, -2.957, 0.163, 0.036, 0.153, steel)
      panel(k, x, y + 0.139, -2.88, 0.114, 0.057, cream)
    }
  }
  for (const s of [-1, 1])
    k.at(s * 3.984, 0, -1.488, (-s * Math.PI) / 2, () => {
      k.box(0, 0.509, 0, 2.88, 1.018, 0.055, '#245256')
      k.box(0, 1.021, 0.018, 2.88, 0.047, 0.093, brass)
      for (const x of [-0.734, 0.734]) {
        k.box(x, 1.778, 0, 1.05, 1.065, 0.068, oak)
        k.box(x, 1.778, 0.037, 0.942, 0.954, 0.03, '#d59a3a')
        k.box(x, 1.778, 0.062, 0.622, 0.622, 0.025, '#cf562c', 0, 0, Math.PI / 4)
        k.box(x, 1.778, 0.08, 0.4, 0.4, 0.014, '#25717b')
        k.box(x, 1.778, 0.093, 0.218, 0.218, 0.014, cream, 0, 0, Math.PI / 4)
      }
    })
  const tiffin = (x: number, y: number, z: number) => {
    for (let j = 0; j < 3; j++) {
      cup(k, x, y + 0.035 + j * 0.076, z, 0.093, 0.087, 0.07, steel, 8)
      cup(k, x, y + 0.073 + j * 0.076, z, 0.096, 0.096, 0.006, ink, 8)
    }
    for (const s of [-1, 1]) k.box(x + s * 0.097, y + 0.142, z, 0.012, 0.284, 0.018, steel)
    k.box(x, y + 0.284, z, 0.206, 0.016, 0.023, ink)
  }
  for (const x of [-3.04, -2.72, -2.4, -1.33]) tiffin(x, 0.94, -2.11)
  for (const x of [-2.11, 2.61]) {
    k.at(x, 0, -0.86, x * 0.059, () => diningTable(k, oak, '#d59a3a'))
    tiffin(x - 0.126, 0.75, -0.83)
    pendant(k, x, -0.86, 2.98, '#d45727')
  }
  k.at(2.61, 0, -2.36, -0.16, () => diningTable(k, oak, '#ca542c'))
}

// Low cakes and coffee equipment inside the café's single display window.
// https://cafe-24.menu-world.com/menu
export function cafe24(k: Kit) {
  room(k, 4.12, 2.81, 4.53, 0.4, '#cab89a', 'flags:#b49e83')
  const cherry = '#803934'
  k.at(-0.64, 0, -2.21, Math.PI / 2, () => counter(k, 1.91, cherry, '#cab195'))
  k.box(-0.64, 0.336, -0.82, 1.86, 0.672, 0.813, '#705145')
  // Open shelves with a steel surround. The existing window is the only glass.
  for (const s of [-1, 1]) k.box(-0.64 + s * 0.907, 0.96, -0.82, 0.047, 0.504, 0.813, steel)
  for (const y of [0.69, 0.96, 1.23]) k.box(-0.64, y, -0.82, 1.86, 0.036, 0.831, steel)
  for (const [i, y] of [0.69, 0.96].entries()) {
    for (let j = 0; j < 4; j++) {
      const x = -1.268 + j * 0.417
      cup(k, x, y + 0.029, -0.619, 0.188, 0.16, 0.022, cream, 8)
      const icing = [cherry, '#f5cf84', '#faf1d9', '#50291e'][(j + 2 * i) % 4]
      cup(k, x, y + 0.0895, -0.619, 0.132, 0.132, 0.099, '#a35633', 8)
      cup(k, x, y + 0.151, -0.619, 0.134, 0.134, 0.024, icing, 8)
      bead(k, x, y + 0.179, -0.619, 0.028, 0.022, 0.028, cherry)
    }
  }
  k.box(-0.64, 1.353, -0.77, 0.31, 0.215, 0.022, '#47362a')
  for (let i = 0; i < 3; i++) panel(k, -0.64, 1.411 - i * 0.044, -0.754, 0.21 - i * 0.029, 0.018, cream)
  k.at(-1.789, 0, -2.41, Math.PI / 2, () =>
    stockShelves(k, 2.36, '#604538', [cherry, cream, '#496563', '#b08143'])
  )
  k.box(-0.64, 1.187, -1.786, 0.56, 0.494, 0.721, steel)
  for (const z of [-1.938, -1.644]) cup(k, -0.62, 1.517, z, 0.116, 0.065, 0.166, '#573522', 8)
  // Narrow coffee bar along the opposite wall, with the passage between
  // it and the cake counter kept clear from the doorway.
  k.box(1.793, 0.975, -1.934, 0.435, 0.064, 1.943, oak)
  for (const z of [-1.452, -2.443]) {
    k.box(1.818, 0.472, z, 0.387, 0.944, 0.06, '#705145')
    cup(k, 1.258, 0.334, z, 0.031, 0.033, 0.668, steel, 6)
    k.cyl(1.258, 0.694, z, 0.157, 0.159, 0.069, cherry, 10)
    cup(k, 1.258, 0.033, z, 0.131, 0.183, 0.066, steel, 8)
    cup(k, 1.772, 1.021, z, 0.088, 0.071, 0.028, cream, 8)
    cup(k, 1.772, 1.085, z, 0.061, 0.045, 0.101, cream, 8)
    cup(k, 1.772, 1.137, z, 0.051, 0.051, 0.007, '#573522', 8)
  }
  k.at(1.998, 0, -1.913, -Math.PI / 2, () => {
    k.box(0, 1.876, 0, 1.853, 1.107, 0.066, oak)
    k.box(0, 1.876, 0.041, 1.729, 0.99, 0.035, '#29332e')
    for (const [i, line] of ['COFFEE', 'Espresso', 'Cappuccino', 'Latte'].entries())
      k.sign(
        0,
        2.191 - 0.208 * i,
        0.068,
        1.26,
        i ? 0.142 : 0.209,
        line,
        'transparent',
        i ? cream : '#f5cf84',
        0,
        { border: false, font: 'Georgia,serif', height: 0.88 }
      )
  })
  k.at(0.76, 0, -3.81, 0.21, () => diningTable(k, oak, cherry))
  pendant(k, -0.812, -0.78, 2.81, cherry)
}

// The round backlit mirrors on oak battens are distinctive to this branch.
// https://www.pizzaexpress.com/cambridge-regent-street
export function pizzaExpress(k: Kit) {
  room(k, 6.52, 3, 5.21, 0.6, '#dad4be', '#826451')
  // Continue the battens opposite the pass so they read on the oblique
  // approach from the college gates too.
  for (const s of [-1, 1])
    k.at(s * 3.17, 0, -2.53, (-s * Math.PI) / 2, () => {
      k.box(0, 1.33, 0, 4.86, 2.66, 0.084, oak)
      for (let i = -12; i <= 12; i++) k.box(i * 0.193, 1.33, 0.06, 0.119, 2.66, 0.036, '#ce9b6a')
      for (const x of [-1.42, 0, 1.42]) {
        k.cyl(x, 1.648, 0.099, 0.477, 0.477, 0.041, amber, 16, Math.PI / 2)
        disc(k, x, 1.648, 0.123, 0.435, ink, 16)
        disc(k, x, 1.648, 0.127, 0.414, 'metal:#85928f', 16)
      }
    })
  for (const x of [-1.762, 1.934]) {
    for (const z of [-0.757, -2.29]) {
      k.at(x, 0, z, x * 0.103, () => {
        diningTable(k, 'honedStone:#f3ebde', '#293e4f')
        cup(k, -0.074, 0.761, -0.048, 0.178, 0.162, 0.022, '#f5e8c9', 12)
        cup(k, -0.074, 0.784, -0.048, 0.155, 0.147, 0.024, '#d89042', 12)
        for (let i = 0; i < 5; i++)
          cup(
            k,
            -0.074 + Math.sin(i * 1.26) * 0.091,
            0.799,
            -0.048 + Math.cos(i * 1.26) * 0.091,
            0.025,
            0.025,
            0.005,
            '#af3921',
            6
          )
        cup(k, 0.199, 0.826, -0.119, 0.043, 0.036, 0.152, '#28698e', 8)
      })
      pendant(k, x, z, 3, steel)
    }
  }
  k.at(0.488, 0, -3.807, 0, () => counter(k, 4.33, '#355263', 'honedStone:#f0e7d5'))
  // Dark bread oven mouth with a stainless hood over the pass.
  k.box(-0.233, 1.21, -4.811, 2.41, 2.42, 0.69, steel)
  k.box(-0.233, 1.39, -4.457, 1.8, 0.509, 0.02, ink)
  for (const y of [1.15, 1.38]) k.box(-0.233, y, -4.419, 1.71, 0.017, 0.08, '#d38b55')
  k.box(-0.233, 2.314, -4.411, 2.54, 0.212, 0.319, ink)
}

// Window figures, donated coats and china. The separate passage at 6.05 m
// remains outside the sales floor.
// https://www.arhc.org.uk/shops/detail/regent-street-cambridge/
export function arthurRank(k: Kit) {
  room(k, 5.04, 2.95, 4.37, 0.8, '#e1d4bc', '#ab987b')
  const colours = ['#41566f', '#cd9055', '#487571', '#943a4b', '#cdb391', '#443f47']
  k.box(-1.24, 0.267, -0.167, 1.7, 0.534, 0.85, '#c2a580')
  k.at(0, 0, -0.315, 0, () => {
    mannequin(k, -1.61, colours[0], false, 0.534)
    mannequin(k, -0.862, colours[3], true, 0.534)
  })
  k.box(-1.273, 0.226, -2.213, 1.76, 0.452, 0.54, oak)
  for (const x of [-1.688, -0.858]) clothingRail(k, x, -2.213, colours)
  k.at(-0.643, 0, -4.12, 0, () => stockShelves(k, 3.37, '#efe1ca', colours))
  k.at(1.87, 0, -2.72, -Math.PI / 2, () => counter(k, 1.97, '#428491', '#e5ddc9'))
  // The raised shelf carries smaller donations above the lamp and bowls.
  for (const x of [1.075, 2.205]) k.box(x, 1.268, -0.336, 0.036, 0.881, 0.042, brass)
  k.box(1.641, 1.709, -0.126, 1.205, 0.052, 0.51, oak)
  for (let j = 0; j < 5; j++) {
    const h = 0.24 + ((j * 3) % 5) * 0.026,
      x = 1.159 + 0.066 * j
    k.box(x, 1.735 + h / 2, -0.112, 0.062, h, 0.192, colours[j])
    panel(k, x, 1.735 + h * 0.739, -0.012, 0.051, 0.02, cream)
  }
  k.box(1.889, 1.972, -0.264, 0.463, 0.478, 0.052, brass)
  k.box(1.889, 1.972, -0.233, 0.413, 0.429, 0.018, cream)
  panel(k, 1.889, 1.972, -0.22, 0.343, 0.347, '#87a5b3')
  panel(k, 1.889, 1.867, -0.21, 0.343, 0.137, '#487571')
  disc(k, 1.857, 2.046, -0.215, 0.052, '#f5cf84', 10)
  cup(k, 1.676, 1.849, 0.015, 0.045, 0.092, 0.228, '#426a87', 10)
  cup(k, 1.676, 1.993, 0.015, 0.057, 0.045, 0.067, cream, 10)
  k.box(1.651, 0.414, -0.126, 1.23, 0.828, 0.74, '#8b6044')
  cup(k, 1.905, 1.056, -0.182, 0.033, 0.132, 0.456, '#395d65', 8)
  k.cyl(1.905, 1.366, -0.182, 0.167, 0.227, 0.245, amber, 10)
  for (let i = 0; i < 4; i++)
    cup(k, 1.365, 0.867 + i * 0.063, -0.041, 0.164, 0.104, 0.079, i % 2 ? cream : '#426a87', 8)
}
