import type { Kit } from '../kit'
import { doorway, fascia, gabledPier, glazing, panel, room, run, table } from '../regional/millTenisonShops'
import { terraceShop } from '../regional/millTenisonTerrace'
import { counter } from './displayJoinery'
import type { BuildingDetail } from './types'

// 94 Mill Road. Keith Edkins' view of 25 December 2020 shows the charcoal
// front, gold lettering and a long timber bench behind the window. The
// Christmas transfers are left out.
// https://www.geograph.org.uk/photo/6713631
const char = '#22292c',
  edge = '#4b5559',
  gold = '#d9a45a',
  oak = '#b27a3c'

// Keep the fascia from the 2020 survey. The window bar and staggered
// lamps show up particularly well in N Chadwick's 2019 view of No. 96.
// https://www.geograph.org.uk/photo/6544135
// A window bar was also recorded for the later Hungarian Soul tenancy.
// https://cambridgefoodies.me.uk/2026/07/29/hungarian-soul-mill-roads-first-hungarian-cafe/
function coffee(k: Kit, x: number, y: number, z: number) {
  const china = '#fff4db'
  k.cyl(x, y + 0.009, z, 0.084, 0.069, 0.018, china, 10)
  k.cyl(x, y + 0.064, z, 0.054, 0.034, 0.092, china, 10)
  k.cyl(x, y + 0.11, z, 0.048, 0.048, 0.006, '#794528', 10)
  k.box(x + 0.061, y + 0.071, z, 0.036, 0.026, 0.022, china)
}

function service(k: Kit) {
  const steel = 'metal:#b9bcb7'
  k.at(1.34, 0.025, -2.54, 0, () => counter(k, 2.46, '#44352b', oak))
  // Two trays of cakes inside a glass case beside the till.
  k.at(0.86, 0.965, -2.47, 0, () => {
    for (const s of [-1, 1]) k.box(s * 0.556, 0.306, 0, 0.028, 0.612, 0.48, char)
    k.box(0, 0.591, 0, 1.09, 0.042, 0.48, char)
    k.box(0, 0.561, 0.16, 0.97, 0.018, 0.054, 'light:#ffe0a4')
    for (let i = 0; i < 2; i++) {
      const y = 0.035 + 0.265 * i
      k.box(0, y, 0, 1.09, 0.042, 0.44, steel)
      for (let j = -2; j <= 2; j++) {
        const x = j * 0.203
        k.cyl(x, y + 0.08, 0.074, 0.081, 0.081, 0.118, i ? '#794429' : '#c88b46', 8)
        k.cyl(x, y + 0.15, 0.074, 0.082, 0.082, 0.022, i ? '#f4e0b4' : '#aa4941', 8)
      }
    }
    panel(k, 0, 0.284, 0.225, 1.086, 0.568, 'plateGlass:#b5c9cd')
  })
  // The left wall behind the window bar is visible through the door.
  // Framed prints and lower timber panelling continue the warm counter tones.
  panel(k, -1.24, 0.43, -4.38, 3.07, 0.81, '#76553e')
  k.box(-1.24, 0.858, -4.36, 3.07, 0.045, 0.072, oak)
  for (const [i, x] of [-1.98, -1.14, -0.3].entries()) {
    k.box(x, 1.66, -4.367, 0.542, 0.727, 0.058, '#4a3324')
    panel(k, x, 1.66, -4.334, 0.47, 0.655, '#e2ccaa')
    panel(k, x, 1.66, -4.326, 0.39, 0.54, ['#847959', '#7a4140', '#485657'][i])
    for (const s of [-1, 1])
      panel(k, x + s * 0.081, 1.66 + s * 0.031, -4.318, 0.06, 0.293 - i * 0.041, '#c7935d')
  }
  // Chrome espresso machine and a row of cups under a dark menu board.
  k.box(1.48, 0.48, -4.05, 2.28, 0.91, 0.61, '#664835')
  k.box(1.48, 0.96, -4.05, 2.36, 0.05, 0.66, oak)
  k.box(1.91, 1.29, -4.12, 0.88, 0.61, 0.39, steel)
  k.box(1.91, 1.46, -3.85, 0.88, 0.23, 0.17, char)
  for (const x of [1.71, 2.11]) {
    k.cyl(x, 1.28, -3.86, 0.052, 0.038, 0.13, steel, 8)
    coffee(k, x, 0.985, -3.846)
  }
  panel(k, 1.43, 2.14, -4.37, 2.32, 0.7, char)
  for (const x of [0.7, 1.43, 2.16])
    for (let j = 0; j < 5; j++)
      panel(k, x, 2.34 - j * 0.1, -4.36, j % 2 ? 0.47 : 0.34, j ? 0.017 : 0.043, j ? '#e5d3b8' : gold)
}

function bench(k: Kit) {
  k.box(-0.5, 0.94, -0.36, 2.35, 0.075, 0.42, oak)
  for (const x of [-1.6, 0.6]) k.box(x, 0.48, -0.36, 0.06, 0.9, 0.34, '#2c2a28')
  for (const x of [-1.2, -0.5, 0.2]) {
    k.box(x, 0.68, -0.88, 0.34, 0.05, 0.34, '#7a4a2f')
    k.box(x, 0.86, -1.04, 0.34, 0.3, 0.03, '#7a4a2f')
    for (const s of [-1, 1])
      for (const d of [-1, 1]) k.box(x + s * 0.14, 0.34, -0.88 + d * 0.14, 0.026, 0.66, 0.026, '#7a4a2f')
  }
  coffee(k, -1.18, 0.978, -0.34)
  coffee(k, 0.23, 0.978, -0.34)
  // Open shelves at the end of the bar.
  for (const y of [0.55, 1.0, 1.45]) k.box(1.35, y, -0.55, 0.5, 0.03, 0.3, oak)
  for (const s of [-1, 1])
    for (const d of [-1, 1]) k.box(1.35 + s * 0.23, 0.75, -0.55 + d * 0.13, 0.03, 1.46, 0.03, oak)
  for (const [i, x] of [1.2, 1.35, 1.5].entries()) {
    k.cyl(x, 1.1, -0.55, 0.05, 0.05, 0.17, ['#d8d2c2', '#8d4b35', '#5c6f64'][i], 8)
    k.cyl(x, 1.196, -0.55, 0.053, 0.053, 0.022, 'metal:#bba987', 8)
    panel(k, x, 1.107, -0.499, 0.059, 0.053, '#ead8b9')
  }
  // A row of folded paper bags inside the lower shelf.
  for (const s of [-1, 1]) {
    const x = 1.35 + s * 0.094
    k.box(x, 0.699, -0.546, 0.156, 0.268, 0.114, '#c79a65')
    k.box(x, 0.82, -0.48, 0.16, 0.028, 0.022, '#916838')
    panel(k, x, 0.682, -0.484, 0.097, 0.078, '#efe2c6')
  }
  for (const z of [-2.08, -3.5]) {
    table(k, -1.15, z, oak, '#814838')
    coffee(k, -1.27, 0.77, z)
  }
  for (let i = 0; i < 9; i++) {
    const x = -1.42 + i * 0.47,
      z = i % 2 ? -0.44 : -0.82,
      drop = 0.59 + ((i * 3) % 5) * 0.113
    k.box(x, 2.86 - drop / 2, z, 0.011, drop, 0.011, char)
    k.cyl(x, 2.86 - drop, z, 0.029, 0.039, 0.107, 'metal:#bc8653', 8)
    k.ball(x, 2.755 - drop, z, 0.052, 0.069, 0.052, 'light:#ffdda6')
  }
}

const model: BuildingDetail = {
  id: 'w135029005',
  name: 'Little Petra',
  aliases: ['94 Mill Road', 'Little Petra Mill Road'],
  view: [1347.95, 435.75, 1343.85, 442.15, 3.4],
  ...terraceShop(
    {
      front: 1,
      single: -1.8,
      triple: 1,
      frame: '#aab6bd',
      dormer: ['#eceae2', '#f4f2ea'],
      curtain: 0.62,
      pipe: -2.86,
      stacks: ['right'],
      pots: [4, 2],
      rear: (site, main) => [main[3], site.points[4], site.points[5], site.points[0]],
      form: 'left',
      rearLights: [
        [
          [-1.4, 0.95, 0.8, 1.25],
          [1.2, 0.95, 1, 1.25],
        ],
        [[0.75, 0.95, 0.8, 1.25]],
      ],
    },
    (k, w) => {
      const l = -w / 2 + 0.2,
        r = w / 2 - 0.2
      room(k, { l: l - 0.05, r: r + 0.05, depth: 4.4, head: 2.86, tint: '#93806a', floor: '#80634a' })
      bench(k)
      service(k)
      fascia(k, l, r, 2.86, 3.33, char, { cornice: '#1b2124' })
      doorway(k, -2.31, 0.98, 2.86, char, { transom: 2.22, kick: 0.5 })
      // Menu and notices seen at the door, omitting seasonal transfers.
      panel(k, -2.31, 0.862, -0.006, 0.534, 0.516, '#303436')
      for (let i = 0; i < 7; i++)
        panel(k, -2.31, 1.043 - i * 0.059, -0.002, i % 2 ? 0.374 : 0.256, i ? 0.012 : 0.024, '#d9d7c6')
      panel(k, -2.175, 1.674, -0.006, 0.147, 0.204, '#81bec9')
      panel(k, -1.46, 1.346, -0.044, 0.318, 0.465, '#e5e4d7')
      panel(k, -1.14, 1.408, -0.044, 0.21, 0.29, '#ddccae')
      for (let i = 0; i < 6; i++)
        panel(k, -1.46, 1.484 - i * 0.052, -0.04, i % 2 ? 0.227 : 0.146, i ? 0.009 : 0.017, '#746b5a')
      run(k, [-1.82, 0], [r, 0], (span) => {
        k.box(0, 0.25, -0.04, span, 0.5, 0.17, 'brick:#5b5f69')
        k.box(0, 0.49, 0.02, span, 0.09, 0.2, '#2f4350')
        glazing(k, span, 0.53, 2.86, char, { stile: 0.09, rail: 0.07 })
        for (const x of [-0.35, 1.0]) k.box(x, 0.2, 0.048, 0.24, 0.075, 0.012, '#a9a79f')
      })
      for (const x of [-w / 2, w / 2]) gabledPier(k, x, 0.42, char, edge)
      k.sign(0.02, 3.1, 0.19, 2.2, 0.448, 'Little Petra', 'transparent', gold, 0, {
        font: '"Comic Sans MS","Comic Neue","Trebuchet MS",sans-serif',
        weight: 700,
        height: 0.72,
        border: false,
        pixelsPerMetre: 340,
      })
      k.sign(-2.5, 3.23, 0.19, 0.3, 0.13, '94', 'transparent', gold, 0, {
        font: 'Arial,sans-serif',
        weight: 400,
        border: false,
        pixelsPerMetre: 500,
      })
      k.sign(-2.38, 3.0, 0.19, 0.6, 0.13, 'Est 2019', 'transparent', gold, 0, {
        font: 'Arial,sans-serif',
        weight: 400,
        border: false,
        pixelsPerMetre: 400,
      })
      // Swan-neck lamps over the board.
      for (const x of [-1.3, 0.05, 1.4, 2.55]) {
        k.rod(x, 3.45, 0.2, x, 3.5, 0.4, 0.012, '#15191b', 6)
        k.cyl(x, 3.42, 0.42, 0.03, 0.07, 0.1, '#15191b', 9, -0.5)
      }
    }
  ),
}
export default model
