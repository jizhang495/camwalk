import type { Kit } from '../kit'
import { panel } from '../regional/millPanels'
import { counter, lining, shelves } from './displayJoinery'
import type { BuildingDetail } from './types'

// D10 B225, 135 Green End Road. The older view gives the full hipped
// roof and small side store. The later image resolves the display and door.
// https://www.geograph.org.uk/photo/2794956
// https://www.geograph.org.uk/photo/6754202
const wall = 'render:#e4e1d8'
const white = '#e8e6df'
const dark = '#292828'
const blue = 'enamel:#193971'
const trim = 'metal:#d2cbbf'
const head = 2.786
const stock = ['#a43929', '#a4884d', '#3b5c4b', '#ece4c7', '#c46932', '#566d8b']
const red = 'brick:#8a4b38'

function inside(k: Kit) {
  k.at(3.781, 0, -0.067, 0, () => lining(k, 6.789, 2.842, 3.347, '#766a59', 'aggregate:#a7967c'))
  for (const x of [1.551, 3.747, 5.943]) {
    k.at(x, 0, -3.17, 0, () => shelves(k, 2.159, '#594c40', stock, 5))
    k.box(x, 2.137, -3.159, 2.146, 0.098, 0.332, '#bfae8e')
    k.box(x, 2.133, -2.972, 2.087, 0.026, 0.045, 'light:#ffebc4')
  }
  k.at(6.881, 0, -1.489, -Math.PI / 2, () => shelves(k, 2.476, '#94887c', stock, 5))
  k.at(4.472, 0, -1.224, 0, () => counter(k, 1.82, '#836949', '#b3a082'))
  k.at(2.161, 0, -0.856, 0, () => shelves(k, 1.752, '#cbc7b5', stock, 3))
}

// The posters are behind the glass. Leave the strip beside the door
// clear so the depth of the store and till can still be seen.
function display(k: Kit) {
  for (const [x, width] of [
    [1.791, 2.368],
    [3.985, 1.668],
  ]) {
    panel(k, x, 2.223, -0.064, width, 0.817, '#e9e4d6')
    for (let i = 0; i < 9; i++) {
      const centre = x + ((i - 4) * width) / 10
      const colour = stock[i % stock.length]
      const h = 0.302 + (i % 3) * 0.045
      panel(k, centre, 2.201, -0.062, 0.105, h, colour)
      panel(k, centre, 2.447, -0.062, 0.041, 0.163, colour)
      panel(k, centre, 2.171, -0.06, 0.105, 0.107, white)
    }
    panel(k, x, 1.542, -0.064, width, 0.54, '#17498a')
    panel(k, x, 1.631, -0.062, width - 0.067, 0.314, white)
    panel(k, x - 0.244, 1.639, -0.06, width - 0.788, 0.121, '#308364')
    panel(k, x + width / 2 - 0.322, 1.639, -0.06, 0.378, 0.121, '#4d6590')
  }
  panel(k, 1.791, 0.949, -0.064, 2.368, 0.676, '#17498a')
  panel(k, 1.133, 0.974, -0.062, 0.872, 0.513, white)
  for (let i = 0; i < 4; i++) panel(k, 1.083, 0.813 + i * 0.109, -0.059, 0.637 - i * 0.035, 0.057, '#344c73')
  for (const x of [1.845, 2.416]) {
    panel(k, x, 0.985, -0.062, 0.457, 0.177, white)
    panel(k, x, 0.808, -0.062, 0.332, 0.051, '#d8ae77')
  }
  for (let i = 0; i < 7; i++) {
    const x = 3.304 + i * 0.348
    panel(k, x, 0.902, -0.064, 0.332, 0.539, '#243155')
    panel(k, x, 1.102, -0.062, 0.284, 0.075, '#af5e53')
    panel(k, x, 0.885, -0.062, 0.217, 0.055, white)
  }
}

function shop(k: Kit, w: number) {
  inside(k)
  display(k)
  // From the sill up the right side of the shop is fully glazed. The
  // door stays closed like the rest of the street's shop interiors.
  panel(k, 3.769, head / 2, -0.021, 6.558, head, 'plateGlass:#a0b4bd')
  k.box(0.238, 1.321, -0.017, 0.493, 2.978, 0.236, wall)
  k.box(w - 0.244, 1.327, -0.017, 0.498, 2.98, 0.236, wall)
  k.box(2.994, 0.175, 0.014, 5.034, 0.547, 0.205, 'matte:#cec6b5')
  k.box(2.997, 0.438, 0.062, 5.057, 0.053, 0.177, trim)
  k.box(3.746, 2.763, 0.014, 6.582, 0.085, 0.136, trim)
  for (const x of [0.531, 3.063, 5.556, 6.681, 6.991]) {
    k.box(x, 1.373, 0.015, 0.064, 2.781, 0.116, trim)
  }
  for (const y of [0.087, 2.294]) k.box(6.112, y, 0.025, 1.084, 0.103, 0.108, trim)
  k.box(5.69, 1.242, 0.139, 0.039, 0.506, 0.043, trim)
  for (const y of [1.023, 1.466]) k.box(5.69, y, 0.062, 0.046, 0.045, 0.152, trim)
  panel(k, 5.939, 1.616, -0.034, 0.309, 0.194, white)
  panel(k, 5.939, 1.628, -0.031, 0.231, 0.063, dark)
  k.box(6.114, 0, 0.033, 1.079, 0.072, 0.401, 'stone:#857f70')
}

function fascia(k: Kit, w: number) {
  const mid = w / 2
  k.box(mid, 3.573, 0.086, w - 0.168, 0.637, 0.213, blue)
  k.box(mid, 3.286, 0.201, w - 0.258, 0.022, 0.048, '#dbc793')
  k.box(mid, 3.571, 0.227, 1.159, 0.514, 0.093, 'enamel:#102248')
  k.sign(mid, 3.573, 0.286, 1.071, 0.338, 'Mace', 'transparent', white, 0, {
    border: false,
    font: 'Arial',
    weight: 900,
    height: 0.91,
  })
  k.box(mid, 3.011, 0.087, 3.242, 0.459, 0.242, blue)
  k.sign(mid, 3.018, 0.225, 2.721, 0.289, 'OFF LICENCE', 'transparent', white, 0, {
    border: false,
    tracking: 0.135,
    weight: 500,
    height: 0.88,
    font: 'Arial',
  })
  for (const x of [0.55, 2.813, 5.213, 6.86]) {
    k.box(x, 3.925, 0.086, 0.113, 0.144, 0.185, dark)
    k.box(x, 3.974, 0.204, 0.172, 0.108, 0.086, 'light:#efdfbd', -0.486)
  }
  k.box(0.523, 4.825, 0.397, 0.072, 0.921, 0.727, '#a6312e')
  k.box(0.523, 4.41, 0.396, 0.077, 0.203, 0.726, blue)
}

function upper(k: Kit) {
  for (const [x, w] of [
    [1.319, 0.577],
    [3.744, 1.138],
    [6.124, 0.566],
  ]) {
    panel(k, x, 4.668, 0.018, w, 1.418, 'glass:#7c8483')
    for (const side of [-1, 1]) k.box(x + (side * w) / 2, 4.673, 0.051, 0.052, 1.424, 0.089, white)
    for (const y of [3.985, 4.994, 5.342]) k.box(x, y, 0.064, w, 0.051, 0.068, white)
    for (const edge of [-1, 1]) {
      k.box(x + edge * w * 0.361, 4.488, 0.029, w * 0.143, 0.952, 0.009, '#b9b4a9')
      k.box(x + edge * w * 0.316, 4.427, 0.033, 0.051, 0.826, 0.008, '#d0c9b8', 0, 0, edge * 0.042)
    }
    if (w > 1) k.box(x, 4.483, 0.067, 0.045, 1.012, 0.068, white)
    k.box(x, 3.953, 0.067, w + 0.125, 0.061, 0.174, 'stone:#c7bdad')
  }
}

function stacks(k: Kit) {
  for (const x of [0.373, 7.061]) {
    k.box(x, 6.835, -3.688, 0.568, 2.837, 0.641, red)
    k.box(x, 8.229, -3.688, 0.707, 0.116, 0.758, red)
    k.cyl(x, 8.393, -3.688, 0.15, 0.165, 0.241, '#8b462c', 10)
  }
}

export default {
  id: 'w135922252',
  name: 'Mace, 135 Green End Road',
  aliases: ['Athish Food and Wine'],
  wall,
  roof: 'mossyClay:#503b2a',
  eaves: 5.536,
  roofRise: 3.053,
  view: [2056.65, -2010.919, 2050.38, -2013.959, 2.168],
  shopOpenings: [{ from: [2048.3, -2010.4], to: [2052.1, -2016.9], head }],
  facade(k, { a, w }) {
    k.box(0, 5.49, 0.093, w + 0.253, 0.114, 0.234, dark)
    if (a[0] === 2048.3) {
      k.at(-w / 2, 0, 0, 0, () => {
        shop(k, w)
        fascia(k, w)
        upper(k)
        stacks(k)
        k.box(7.454, 2.747, 0.09, 0.078, 5.529, 0.093, dark)
      })
    }
    return true
  },
} satisfies BuildingDetail
