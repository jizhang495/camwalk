import type { Vec2 } from '../../geo'
import { panel, sheet } from '../blocks/botolphMasonry'
import { counter } from '../blocks/displayJoinery'
import { framedPrint } from '../blocks/shopDisplays'
import type { Kit } from '../kit'
import { basin, styling } from './kiteSalons'
import { tableForTwo, wineRack } from './millBarnabasFittings'
import { banquette, diningTable } from './millRoadTables'
import { bottles } from './regentHair'
import { hairCare, menuPanel, planter } from './millTenisonDisplays'
import { pendant } from './millTenisonShops'
import { arch, ellipse, spandrel } from './regentShopParts'
import { ink } from './regentTerraceParts'
import { desk, listings } from './regentOffices'

const white = '#f6efdf'
const walnut = '#55372a'
const brass = 'metal:#bc965c'
const gold = '#e8c281'
const warm = 'light:#ffdf9e'
const serif = { font: 'Georgia,serif', border: false }

// The fronts turn nearly 46 degrees from the salon to the bistro. Follow the
// party walls in each frontage frame. The rear spans are estimates inside the
// survey outlines. The two restaurants taper in opposite directions.
function interior(k: Kit, [a, b]: Vec2, [l, r]: Vec2, depth: number, h: number, wall: string, floor: string) {
  const z = -depth
  sheet(k, [a, 0, -0.2], [b, 0, -0.2], [r, 0, z], [l, 0, z], floor)
  sheet(k, [a, h, -0.2], [l, h, z], [r, h, z], [b, h, -0.2], '#e9e1d6')
  sheet(k, [a, 0, -0.2], [l, 0, z], [l, h, z], [a, h, -0.2], wall)
  sheet(k, [r, 0, z], [b, 0, -0.2], [b, h, -0.2], [r, h, z], wall)
  panel(k, (l + r) / 2, h / 2, z, r - l, h, wall)
}

// The 2022 photograph shows the narrow raised plaque, fluted pilasters and
// the full-height pane beside the recess. Reception and chair positions inferred.
// https://commons.wikimedia.org/wiki/File:112-116_Regent_Street,_Cambridge.jpg
export function toniRemi(k: Kit) {
  interior(k, [0.12, 4.48], [0.31, 4.61], 7.36, 3.04, '#e3d6c4', '#91755d')
  k.box(2.18, 3.15, 0.187, 2.45, 0.498, 0.094, '#572d29')
  k.sign(2.18, 3.15, 0.24, 2.38, 0.41, 'Toni & Remi', 'transparent', gold, 0, serif)
  for (const x of [0.13, 4.47])
    for (const j of [-1, 0, 1]) k.box(x + j * 0.072, 1.43, 0.129, 0.032, 2.68, 0.043, '#414040')
  k.at(0.82, 0, -0.45, 0, () => hairCare(k, false))
  k.at(1.68, 0, -1.28, 0, () => counter(k, 1.48, walnut, white))
  planter(k, 2.49, 0, -0.56, 0.17, 1, 0.89)
  for (const z of [-2.89, -4.56])
    k.at(0.136 - z * 0.027, 0, z, Math.PI / 2 - 0.027, () => styling(k, walnut, ink))
  k.at(4.21, 0, -3.91, -Math.PI / 2, () => banquette(k, 1.82, '#765047'))
  k.at(1.45, 0, -7.28, 0, () => basin(k))
  k.at(3.14, 0, -7.14, 0, () => {
    k.box(0, 0.57, 0, 0.82, 1.09, 0.24, '#463931')
    for (const y of [1.15, 1.51]) {
      k.box(0, y - 0.018, 0, 0.88, 0.036, 0.28, ink)
      k.at(0, y, 0, 0, () => bottles(k, 7))
    }
  })
  for (const x of [1.38, 3.08]) k.box(x, 3.013, -3.84, 0.113, 0.054, 5.14, warm)
}

// The neighbouring agent had two rows of suspended particulars. The present
// tenant is unconfirmed. Keep the blue stairs door outside the office.
export function cornerOffice(k: Kit) {
  interior(k, [0.25, 6.24], [1.81, 6.27], 6.14, 3.06, '#ece7dd', '#716c65')
  for (const [i, x] of [0.908, 1.903, 4.125, 5.175].entries()) {
    spandrel(k, arch(x, 2.48, 0.997, 0.211, ellipse, 7), 2.78, -0.055, ink)
    k.at(0, 0.356, -0.163, 0, () => listings(k, x, '#c36b2e', i, 2, 2.7))
  }
  for (const x of [1.405, 4.65]) k.box(x, 0.922, -0.113, 1.918, 0.045, 0.014, '#c4743f')
  k.at(4.76, 0, -2.82, 0, () => desk(k, '#c29872', '#49545f'))
  k.at(1.26, 0, -2.18, Math.PI / 2 - 0.257, () => banquette(k, 1.59, '#475965'))
  k.at(4.64, 0, -4.91, 0, () => counter(k, 2.42, ink, '#ae8568'))
  framedPrint(k, 3.7, 1.73, -6.133, 1.28, 0.88, 1)
  planter(k, 5.55, 0, -0.94, 0.207, 2, 0.92)
  for (const x of [2.29, 5.11]) k.box(x, 3.029, -3.1, 0.272, 0.062, 3.94, 'light:#fff6e2')
}

// Round linen-covered tables, mustard chair backs, tea service and chopsticks.
// https://yimwahexpress.co.uk/
function roundTable(k: Kit) {
  const yellow = '#d8a431'
  k.cyl(0, 0.19, 0, 0.158, 0.212, 0.38, walnut, 8)
  k.cyl(0, 0.562, 0, 0.594, 0.657, 0.38, white, 16)
  for (const s of [-1, 1]) {
    const x = s * 0.838
    for (const u of [-0.16, 0.16]) {
      k.box(x - s * 0.154, 0.216, u, 0.034, 0.432, 0.034, walnut)
      k.box(x + s * 0.172, 0.42, u, 0.035, 0.84, 0.035, walnut)
    }
    k.box(x, 0.454, 0, 0.414, 0.075, 0.43, yellow)
    k.box(x + s * 0.204, 0.799, 0, 0.069, 0.484, 0.432, yellow, 0, 0, -s * 0.104)
    k.cyl(s * 0.393, 0.768, 0, 0.123, 0.095, 0.032, '#e5ddd0', 10)
    k.cyl(s * 0.393, 0.823, 0, 0.076, 0.044, 0.078, white, 9)
    for (const z of [0.161, 0.189]) k.box(s * 0.381, 0.758, z, 0.238, 0.012, 0.009, walnut)
  }
  k.cyl(0, 0.832, 0, 0.084, 0.11, 0.16, '#abc7bc', 10)
  k.cyl(0, 0.924, 0, 0.038, 0.091, 0.024, white, 8)
  k.rod(0.07, 0.818, 0, 0.158, 0.909, 0, 0.023, white, 6)
}

export function yimWah(k: Kit) {
  interior(k, [0.328, 10.28], [0.68, 8.16], 7.29, 2.96, '#e7cfb4', '#866051')
  k.sign(5.35, 2.95, 0.158, 5.86, 0.439, 'YIM WAH EXPRESS', 'transparent', white, 0, { tracking: 0.141 })
  for (const [x, z] of [
    [3.33, -1.31],
    [6.82, -1.19],
    [3.53, -3.75],
    [6.7, -4.22],
  ]) {
    k.at(x, 0, z, 0, () => roundTable(k))
    pendant(k, x, z, 2.96, 0.746, '#8f2a30')
  }
  // Roast meat counter and a pair of menu panels behind the till. Leave a
  // broad aisle back from the entrance nearest the bistro.
  k.at(1.97, 0, -5.8, 0, () => counter(k, 1.45, '#632723', brass))
  for (const x of [1.91, 3.71]) menuPanel(k, x, 1.92, -7.248, 1.65, '#90282c')
  k.box(3.92, 0.479, -5.8, 2.4, 0.958, 0.641, '#632723')
  k.box(3.92, 1.831, -5.8, 2.4, 0.122, 0.641, brass)
  k.box(3.92, 1.758, -5.57, 2.33, 0.024, 0.097, warm)
  k.box(3.92, 1.363, -5.502, 2.39, 0.81, 0.015, 'plateGlass:#abbdc4')
  for (const x of [2.75, 5.09]) k.box(x, 1.36, -5.51, 0.047, 0.816, 0.055, brass)
  for (let j = 0; j < 5; j++) {
    const x = 3.024 + j * 0.442
    k.box(x, 1.639, -5.81, 0.014, 0.263, 0.014, brass)
    k.cyl(x, 1.345, -5.81, 0.105, 0.139, 0.343, j % 2 ? '#a84c26' : '#7f2a14', 8, 0, 0, -0.173)
  }
  framedPrint(k, 6.71, 1.73, -7.28, 1.95, 1.17, 2)
}

// The Oak, 6 Lensfield Road. The right door and the arched lights share a
// dining room. The lower wing and garden stay out of view beyond the bar.
// https://www.theoakbistro.co.uk/gallery/table-settings
// https://www.sugarvine.com/restaurant/the-oak-bistro-cambridge/
export function oakBistro(k: Kit) {
  const claret = '#8c3536'
  interior(k, [0.32, 8.28], [0.32, 7.07], 7.24, 2.94, '#ead7b7', '#74513a')
  k.sign(4.2, 2.824, 0.158, 2.94, 0.334, 'The Oak Bistro', 'transparent', white, 0, serif)
  for (const x of [1.78, 6.64]) {
    k.box(x, 1.38, 0.036, 0.31, 0.448, 0.072, walnut)
    panel(k, x, 1.38, 0.074, 0.266, 0.403, white)
    for (let j = 0; j < 6; j++)
      panel(k, x, 1.515 - j * 0.048, 0.076, j % 3 === 0 ? 0.114 : 0.211, 0.014, walnut)
  }

  // Tablecloths, folded napkins and a flower in a glass vase at each window.
  for (const x of [3.05, 5.38]) {
    k.at(x, 0, -1.16, 0, () => tableForTwo(k, walnut, white, '#cfbba2'))
    k.cyl(x, 0.844, -1.13, 0.036, 0.051, 0.148, '#b1bcae', 8)
    for (const s of [-1, 0, 1]) {
      const dx = s * 0.063
      const top = 1.141 - Math.abs(dx)
      k.rod(x, 0.913, -1.13, x + dx, top, -1.13, 0.006, '#455939', 5)
      k.cyl(x + dx, top, -1.13, 0.038, 0.021, 0.052, claret, 7)
    }
    pendant(k, x, -1.16, 2.94, 0.821, brass)
  }
  // The brick wall along the banquette has a series of pictures and sconces.
  k.at(0.63, 0, -4.42, Math.PI / 2, () => {
    panel(k, 0, 1.47, -0.295, 5.39, 2.94, 'stock:#b78161')
    banquette(k, 4.79, claret)
    for (const x of [-1.55, 0, 1.55]) {
      framedPrint(k, x, 1.759, -0.284, 0.911, 0.732, x < 0 ? 0 : x > 0 ? 1 : 2)
      k.at(x, 0, 0.715, 0, () => diningTable(k, 0.95, white))
      k.box(x, 0.63, 1.049, 0.96, 0.276, 0.024, white)
      k.box(x, 0.445, 1.385, 0.46, 0.078, 0.437, claret)
      k.box(x, 0.745, 1.602, 0.443, 0.52, 0.064, walnut, 0.09)
      for (const s of [-1, 1]) k.box(x + s * 0.19, 0.21, 1.385, 0.04, 0.42, 0.353, walnut)
    }
    for (const x of [-0.77, 0.77]) {
      k.box(x, 1.64, -0.218, 0.07, 0.284, 0.144, brass)
      k.cyl(x, 1.856, -0.174, 0.089, 0.152, 0.198, warm, 8)
    }
  })
  k.at(4.9, 0, -7.06, 0, () => wineRack(k, 3.02, walnut))
  k.at(4.91, 0, -5.55, 0, () => counter(k, 3.21, walnut, '#a07957'))
  k.box(4.9, 2.243, -7.038, 3.1, 0.141, 0.434, walnut)
  k.box(4.9, 2.157, -6.963, 2.96, 0.038, 0.117, warm)
}
