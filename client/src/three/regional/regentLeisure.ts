import { panel } from '../blocks/botolphMasonry'
import { counter, lining } from '../blocks/displayJoinery'
import { bead, bistro, cup, shelves } from './shopProps'
import { taper } from './millSpiceWindows'
import { espresso } from '../blocks/paradeDisplays'
import type { Kit } from '../kit'

const iron = '#302d31'
const ivory = '#f6ebd0'
const brass = 'metal:#b39554'
const oak = '#b58354'
const red = '#a13031'

function table(k: Kit, width: number, depth: number, height: number, top: string) {
  for (const s of [-1, 1]) {
    const x = s * (width / 2 - 0.087)
    for (const t of [-1, 1])
      k.box(x, (height - 0.068) / 2, t * (depth / 2 - 0.087), 0.095, height - 0.068, 0.095, iron)
  }
  k.box(0, height - 0.034, 0, width, 0.068, depth, top)
}

// Demonstration board. A broken curtain wall, turret and two groups
// of coloured pieces on round bases give a silhouette from the pavement.
function terrainTable(k: Kit) {
  table(k, 1.89, 1.121, 0.959, '#574435')
  k.box(0, 0.972, 0, 1.798, 0.026, 1.035, '#797a52')
  cup(k, -0.41, 1.056, -0.14, 0.216, 0.324, 0.142, '#88775e', 8)
  cup(k, -0.41, 1.316, -0.14, 0.145, 0.18, 0.378, '#77675b', 8)
  cup(k, -0.41, 1.516, -0.14, 0.185, 0.159, 0.06, '#a29885', 8)
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4
    k.box(
      -0.41 + Math.cos(a) * 0.145,
      1.582,
      -0.14 + Math.sin(a) * 0.145,
      0.068,
      0.088,
      0.065,
      '#938777',
      0,
      -a
    )
  }
  for (let i = 0; i < 5; i++) {
    const h = 0.116 + ((3 * i + 2) % 5) * 0.057
    k.box(-0.147 + i * 0.134, 0.985 + h / 2, -0.153, 0.132, h, 0.081, '#958370')
  }
  for (const s of [-1, 1]) {
    const paint = s === 1 ? red : '#304d7c'
    for (let i = 0; i < 5; i++) {
      const x = s * (0.198 + i * 0.135),
        z = i % 2 ? 0.256 : 0.397
      cup(k, x, 0.994, z, 0.05, 0.053, 0.018, iron)
      cup(k, x, 1.061, z, 0.025, 0.044, 0.116, paint)
      bead(k, x, 1.127, z, 0.025, 0.029, 0.026, brass)
    }
    k.box(s * 0.605, 1.223, 0.293, 0.013, 0.476, 0.013, iron)
    k.box(s * 0.681, 1.376, 0.29, 0.145, 0.144, 0.009, paint)
  }
}

// Recess south of Salon 52. Model kits one side, paint pots the other.
// https://thehobbywarehouse.co.uk/venues/warhammer-cambridge/
export function warhammer(k: Kit, w: number) {
  lining(k, w, 3.06, 8.88, '#73685b', '#756c60')
  k.sign(0, 3.35, 0.357, 4.15, 0.51, 'WARHAMMER', '#242127', '#eedcc2', 0, {
    font: 'Georgia,serif',
    border: false,
  })
  const kits = ['#704c39', '#39343c', '#863a36', '#565644', '#364356']
  for (const s of [-1, 1])
    k.at(s * (w / 2 - 0.246), 0, -4.72, (-s * Math.PI) / 2, () => shelves(k, 4.85, iron, kits, 5))
  k.at(-1.774, 0, -0.83, 0.091, () => terrainTable(k))
  k.at(0, 0, -4.21, Math.PI / 2, () => terrainTable(k))
  k.at(-1.643, 0, -8.621, 0, () => shelves(k, 2.48, iron, kits))
  k.at(1.493, 0, -7.325, 0, () => counter(k, 2.59, '#6a3528', iron))
  k.at(1.874, 0, -0.549, 0, () => {
    k.box(0, 0.864, -0.163, 1.673, 1.728, 0.198, iron)
    k.sign(0, 1.598, -0.054, 1.61, 0.232, 'PAINTS', '#7a2828', ivory)
    const pots = ['#9e3f2b', '#e29732', '#549175', '#304c77', '#79537c', '#d2b076']
    for (let row = 0; row < 4; row++) {
      const y = 0.68 + row * 0.184
      k.box(0, y, 0.043, 1.65, 0.049, 0.22, '#755239')
      for (let i = 0; i < 12; i++) {
        const x = (i - 5.5) * 0.132
        taper(k, x, y + 0.071, 0.063, 0.044, 0.048, 0.093, pots[(row + Math.floor(i / 2)) % pots.length])
        panel(k, x, y + 0.127, 0.105, 0.086, 0.024, '#c2bbb0')
      }
    }
  })
}

const games = ['#b4513d', '#346584', '#d7ad48', '#517668', '#743b60', '#d68449']
function gameTable(k: Kit) {
  table(k, 1.46, 0.924, 0.766, oak)
  for (const s of [-1, 1]) {
    const x = s * 0.945
    k.box(x, 0.466, 0, 0.463, 0.088, 0.469, '#dd692e')
    k.box(x + s * 0.201, 0.737, 0, 0.078, 0.517, 0.476, '#dc702c', 0, 0, -s * 0.091)
    for (const t of [-1, 1]) k.box(x, 0.213, 0.172 * t, 0.342, 0.426, 0.03, iron)
    cup(k, s * 0.533, 0.826, 0.243, 0.058, 0.042, 0.12, ivory)
    cup(k, s * 0.533, 0.891, 0.243, 0.049, 0.049, 0.009, '#593626')
  }
  k.box(-0.06, 0.778, 0.079, 0.623, 0.024, 0.561, '#346962')
  for (let i = 0; i < 6; i++) {
    const x = -0.29 + i * 0.093
    const z = 0.181 + ((i % 3) - 1) * 0.09
    cup(k, x, 0.826, z, 0.011, 0.029, 0.072, games[i])
    bead(k, x, 0.869, z, 0.018, 0.019, 0.018, games[i])
  }
  for (let i = 0; i < 3; i++) {
    k.box(0.368, 0.82 + i * 0.108, -0.247, 0.439, 0.108, 0.322, games[i])
    panel(k, 0.368, 0.82 + i * 0.108, -0.084, 0.272, 0.033, ivory)
  }
}

// Orange seating and a long game library beside the café counter.
// https://archive.thetab.com/uk/cambridge/2022/04/19/we-visited-the-box-room-cambridges-first-board-game-cafe-160390
export function boxRoom(k: Kit, w: number) {
  lining(k, w, 3.09, 9.52, '#e6dbc7', '#b19470')
  k.sign(0, 3.4, 0.357, 4.95, 0.59, 'the box room   ·   BOARD GAME CAFÉ', '#faf9f4', '#232a30', 0, {
    border: false,
  })
  k.at(0.608, 0, -0.82, 0.03, () => gameTable(k))
  for (const z of [-3.26, -6.015]) k.at(-1.71, 0, z, Math.PI / 2, () => gameTable(k))
  k.at(1.264, 0, -3.61, -Math.PI / 2, () => gameTable(k))
  for (const z of [-3.68, -6.91])
    k.at(w / 2 - 0.241, 0, z, -Math.PI / 2, () => shelves(k, 3.125, '#624733', games, 5))
  k.at(-1.5, 0, -9.27, 0, () => shelves(k, 2.411, '#624733', games, 5))
  k.sign(-1.5, 2.349, -9.464, 2.34, 0.348, 'Game library', '#305975', ivory)
  k.at(1.044, 0, -8.174, 0, () => counter(k, 2.494, '#305975', oak))
  k.at(0.484, 0.94, -8.192, 0, () => espresso(k, '#a64d2f'))
}

function lantern(k: Kit, x: number, z: number) {
  panel(k, x, 2.681, z, 0.034, 0.535, iron)
  cup(k, x, 2.048, z, 0.202, 0.079, 0.215, '#cf4330', 8)
  cup(k, x, 2.182, z, 0.207, 0.207, 0.053, '#f2a441', 8)
  cup(k, x, 2.317, z, 0.079, 0.202, 0.217, '#cf4330', 8)
  for (const y of [1.912, 2.454]) panel(k, x, y, z, 0.186, 0.059, brass)
  panel(k, x, 1.815, z, 0.051, 0.151, red)
}

function steamer(k: Kit) {
  cup(k, 0, 0.121, 0, 0.176, 0.171, 0.242, '#d6a668', 8)
  for (const y of [0.111, 0.232]) taper(k, 0, y, 0, 0.203, 0.203, 0.019, '#a36734')
  for (const s of [-1, 1])
    for (const t of [-1, 1]) bead(k, s * 0.065, 0.26, t * 0.065, 0.05, 0.051, 0.05, ivory)
}

// Grey shopfront next to haart. Estimated twin rows of dining tables.
// https://www.opentable.co.uk/r/seven-days
export function sevenDays(k: Kit, w: number) {
  const wood = '#573931'
  lining(k, w, 2.95, 8.834, '#e1c6a3', '#886555')
  k.sign(0, 3.15, 0.357, 4.27, 0.51, 'Seven days', '#40464b', '#ed4962', 0, { weight: 800, border: false })
  for (const x of [-2.833, 0.056, 3.337]) {
    const side = x > 3
    for (const z of side ? [-2.8, -5.454] : [-1.128, -3.57, -5.94]) {
      k.at(x, 0, z, side ? Math.PI / 2 : 0, () => {
        bistro(k, wood, '#822b29')
        k.at(-0.07, 0.75, -0.108, 0, () => steamer(k))
        for (const t of [-1, 1]) k.box(-0.141, 0.759, 0.147 + t * 0.018, 0.268, 0.018, 0.013, wood)
      })
      if (z > -5) lantern(k, x, z)
    }
  }
  for (const s of [-1, 1]) {
    const x = s * (w / 2 - 0.086)
    k.box(x, 0.581, -4.4, 0.054, 1.162, 8.62, wood)
    for (const y of [1.21, 2.471]) k.box(x, y, -4.4, 0.072, 0.094, 8.62, wood)
    k.at(x, 1.84, -4.417, (-s * Math.PI) / 2, () => {
      for (let i = 0; i < 22; i++) panel(k, (i - 10.5) * 0.398, 0, 0.031, 0.046, 1.18, wood)
    })
  }
  k.at(1.38, 0, -7.566, 0, () => counter(k, 3.641, red, wood))
  k.at(-1.982, 0, -7.566, 0, () => {
    table(k, 2.767, 0.82, 0.94, wood)
    for (const x of [-0.81, -0.23, 0.356]) k.at(x, 0.94, 0, 0, () => steamer(k))
  })
  k.sign(-1.982, 1.96, -8.782, 2.45, 0.53, 'Dim sum', red, ivory)
}

function chest(k: Kit) {
  k.box(0, 0.217, 0, 0.879, 0.434, 0.48, '#805137')
  k.box(0, 0.506, 0, 0.886, 0.144, 0.482, '#975e35')
  for (const s of [-1, 1]) {
    k.box(0.32 * s, 0.288, 0, 0.076, 0.589, 0.494, iron)
    k.box(0.32 * s, 0.371, 0.252, 0.092, 0.101, 0.021, brass)
  }
  k.box(0, 0.391, 0.251, 0.126, 0.151, 0.025, brass)
  k.cyl(0, 0.402, 0.271, 0.026, 0.026, 0.017, iron, 8, Math.PI / 2)
  k.box(0, 0.362, 0.267, 0.026, 0.052, 0.019, iron)
}

// The left door belongs to the separate stair. Only the check-in and
// briefing room are represented behind the main run of glass.
// https://www.cambridgebid.co.uk/news/2020/11/13/employers-encouraged-to-reward-staff
export function lockhouse(k: Kit, w: number) {
  const yellow = '#f9d042'
  k.sign(0.89, 3.35, 0.357, 6.28, 0.6, 'LOCKHOUSE ESCAPE GAMES', yellow, '#1f2425', 0, {
    weight: 800,
    border: false,
  })
  k.at(0.716, 0, 0, 0, () => {
    lining(k, w - 1.432, 3.044, 7.82, '#554236', '#8c7158')
    k.at(-2.313, 0, -0.754, 0, () => {
      table(k, 2.054, 0.807, 0.736, '#885634')
      for (const s of [-1, 1]) k.at(0.487 * s, 0.736, 0, s * 0.095, () => chest(k))
    })
    k.at(-0.515, 0, -3.132, 0.137, () => {
      table(k, 1.788, 1.088, 0.786, oak)
      k.at(-0.298, 0.786, 0, -0.162, () => chest(k))
      k.box(0.474, 0.799, 0.015, 0.42, 0.027, 0.571, ivory, 0, 0.159)
      for (const s of [-1, 1]) {
        k.box(0, 0.414, s * 0.832, 1.724, 0.106, 0.419, '#855545')
        for (const x of [-0.667, 0.667]) k.box(x, 0.181, s * 0.832, 0.068, 0.362, 0.363, iron)
      }
    })
    k.at(-3.469, 0, -4.085, Math.PI / 2, () =>
      shelves(k, 4.192, '#33261f', ['#6a3429', '#b18545', '#525d50', '#955f4c'])
    )
    k.at(1.596, 0, -6.357, 0, () => counter(k, 3.236, '#4b3126', oak))
    k.sign(1.596, 2.071, -7.767, 2.81, 0.492, 'CHECK IN', iron, yellow)
    // A brass clock hangs beside the display chests.
    k.cyl(-0.554, 2.592, -0.449, 0.017, 0.017, 0.91, brass, 6)
    k.cyl(-0.554, 1.828, -0.449, 0.378, 0.378, 0.087, brass, 20, Math.PI / 2)
    k.cyl(-0.554, 1.828, -0.396, 0.338, 0.338, 0.023, ivory, 20, Math.PI / 2)
    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI) / 6
      k.box(
        -0.554 + Math.sin(angle) * 0.284,
        1.828 + Math.cos(angle) * 0.284,
        -0.374,
        0.017,
        0.058,
        0.015,
        iron,
        0,
        0,
        -angle
      )
    }
    k.rod(-0.554, 1.828, -0.354, -0.697, 1.946, -0.354, 0.021, iron, 5)
    k.rod(-0.554, 1.828, -0.354, -0.447, 2.062, -0.354, 0.015, red, 5)
  })
}
