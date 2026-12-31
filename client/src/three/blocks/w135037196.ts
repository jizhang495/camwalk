import type { Kit } from '../kit'
import { panel, quad, strip } from '../regional/millPanels'
import { dormer, lead, paint, sash } from '../regional/millTownEnd'
import { iron, pairedSashes, parade, shopDoor, yellowStock } from '../regional/millTownParade'
import { bistro, counter } from './displayJoinery'
import { bottles, frontRoom, millOpening, shade, stool } from '../regional/millTownRooms'
import type { BuildingDetail } from './types'

// The red soldier arch and narrower opening on the left of the rebuilt
// pair are clear in the 25 December 2020 view, before Fin Boys arrived.
// https://www.geograph.org.uk/photo/6713959
function upper(k: Kit) {
  pairedSashes(k, 1.84, 3)
  const x = -3.018
  panel(k, x, 4.852, 0.011, 1.132, 2.075, '#443e37')
  sash(k, x, 4.852, 0.058, 1.042, 1.98, 4)
  panel(k, x, 4.413, 0.038, 0.932, 0.875, 'glass:#394344')
  k.box(x, 3.808, 0.065, 1.238, 0.108, 0.226, '#847868')
  panel(k, x, 5.99, 0.016, 1.158, 0.249, '#c9b79c')
  const head = (t: number) => 5.845 + 0.057 * (1 - 4 * t * t)
  const shades = ['#9e513d', '#b77257', '#ad6048']
  for (let i = 0; i < 13; i++) {
    const a = i / 13 - 0.5,
      b = a + 0.069
    const left = head(a),
      right = head(b)
    quad(
      k,
      [x + 1.13 * a, left, 0.029],
      [x + 1.13 * b, right, 0.029],
      [x + 1.221 * b, right + 0.284, 0.031],
      [x + 1.221 * a, left + 0.284, 0.031],
      shades[i % 3]
    )
  }
  dormer(k, 1.84, 'brick', yellowStock, 2)
  dormer(k, x, 'narrow', yellowStock, 4)
}

// Slatted counter, short bottle racks and three bell shades set back from
// the window glass. Leave the gap at the centre clear through to the pass.
// https://fin-boys.com/
function fishCounter(k: Kit, w: number) {
  const oak = '#bd905f',
    steel = 'metal:#adaba1',
    white = '#f5ebda'
  frontRoom(k, 0, w - 0.392, 6.86, '#d7c9b6', '#856d56', () => {
    // Shallow bottle case and slatted host desk in the left light.
    const rack = 1.02 - w / 2
    k.box(rack, 0.872, -0.367, 1.409, 1.744, 0.057, '#513c31')
    for (const s of [-1, 1]) k.box(rack + s * 0.686, 0.879, -0.205, 0.043, 1.758, 0.317, oak)
    for (let i = 0; i < 3; i++) {
      const y = 0.47 + i * 0.388
      k.box(rack, y, -0.198, 1.335, 0.043, 0.305, oak)
      bottles(k, rack, y + 0.022, -0.14, 8)
    }
    const desk = rack + 1.563
    k.box(desk, 0.468, -0.473, 1.166, 0.936, 0.657, '#534537')
    for (let i = 0; i < 11; i++)
      k.box(desk + (i - 5) * 0.106, 0.471, -0.123, 0.069, 0.933, 0.044, i % 3 ? '#9a7551' : '#b48c65')
    k.box(desk, 0.971, -0.464, 1.237, 0.076, 0.747, oak)
    for (const z of [-1.873, -3.42, -4.809]) k.at(-2.396, 0, z, 0, () => bistro(k, '#896546', '#49595a'))

    // Iced fish and salmon fillets on a steel tray. Turn the oak counter
    // along the right wall, leaving a clear line to the kitchen pass.
    k.box(2.56, 0.451, -1.272, 3.17, 0.902, 0.676, '#58432f')
    k.box(2.56, 0.94, -1.272, 3.316, 0.076, 0.863, oak)
    k.box(3.822, 0.451, -3.52, 0.64, 0.902, 3.754, '#58432f')
    k.box(3.822, 0.94, -3.559, 0.793, 0.076, 3.707, oak)
    for (const x of [1.293, 2.421, 3.594]) stool(k, x, -0.447, oak, '#7c5136')
    for (const z of [-2.223, -3.231, -4.239])
      k.at(3.038, 0, z, -Math.PI / 2, () => stool(k, 0, 0, oak, '#7c5136'))
    k.box(2.273, 1.041, -1.315, 2.252, 0.099, 0.466, steel, 0.213)
    k.box(2.273, 1.102, -1.301, 2.192, 0.046, 0.408, '#dce3df', 0.213)
    for (let i = 0; i < 5; i++) {
      const x = 1.411 + i * 0.421
      k.ball(x, 1.153, -1.296, 0.149, 0.049, 0.08, i % 2 ? '#77939b' : '#e18a69')
      k.tri([x - 0.098, 1.15, -1.289], [x - 0.202, 1.227, -1.332], [x - 0.202, 1.138, -1.22], '#66838d')
    }
    k.box(3.785, 1.19, -1.149, 0.371, 0.441, 0.034, iron, -0.109)
    for (let i = 0; i < 5; i++) panel(k, 3.785, 1.32 - 0.053 * i, -1.105, i % 2 ? 0.21 : 0.258, 0.014, white)
    for (const x of [-2.998, 1.683, 3.158]) shade(k, x, -1.206, x === 1.683 ? 1.95 : 2.075, '#dccbb3')

    k.box(0, 0.452, -5.57, 3.71, 0.904, 0.632, '#4c575a')
    k.box(0, 0.94, -5.57, 3.83, 0.072, 0.774, steel)
    k.box(0, 2.359, -5.61, 3.88, 0.563, 0.927, steel)
    k.box(0, 2.068, -5.349, 3.664, 0.028, 0.153, 'light:#ffedbd')
    for (const s of [-1, 1]) {
      k.box(s * 1.828, 1.53, -5.243, 0.058, 1.108, 0.057, steel)
      k.box(s * 0.876, 1.681, -6.773, 1.619, 1.274, 0.075, '#4c5454')
      k.cyl(s * 1.278, 1.064, -5.546, 0.159, 0.159, 0.177, white, 10)
    }
    k.at(2.638, 0, -6.222, 0, () => counter(k, 1.38, '#7b543e', oak))
  })
}

function fishButchery(k: Kit, w: number) {
  upper(k)
  const half = w / 2,
    edge = half - 0.156,
    width = edge - 0.611
  const door = 1.194
  fishCounter(k, w)
  for (const s of [-1, 1]) {
    const x = s * (0.611 + width / 2)
    k.box(x, 0.216, 0.095, width + 0.052, 0.457, 0.232, yellowStock)
    k.box(x, 0.451, 0.168, width + 0.041, 0.081, 0.252, '#c5bba2')
    k.box(x, 1.579, 0.216, width, 2.248, 0.018, 'plateGlass:#b7cbca')
    k.box(x, 2.17, 0.198, width + 0.021, 0.071, 0.12, iron)
    for (let i = 1; i <= 2; i++) panel(k, x + ((i - 1.5) * width) / 3, 2.471, 0.238, 0.044, 0.558, iron)
    k.box(s * (edge - 0.013), 1.579, 0.123, 0.077, 2.263, 0.24, iron)
    k.box(s * 0.607, 1.38, 0.125, 0.079, 2.752, 0.242, iron)
    panel(k, x, 2.229, 0.23, width - 0.079, 0.025, '#787069')
  }
  // April 2026 Street View shows grey joinery under the charcoal board.
  // https://www.google.com/maps/@?api=1&map_action=pano&pano=_YoFm-dKXek49JfVYEvb4w&heading=191&pitch=10
  shopDoor(k, 0, door, '#a6a49b', 0.778)
  panel(k, 0, 2.546, 0.167, 0.992, 0.044, iron)
  // The small round device on the entrance glass is indicated by a
  // painted rim and two strokes. No third-party mark or artwork is used.
  let rimX = 0,
    rimY = 1.56 + 0.223
  for (let i = 1; i <= 14; i++) {
    const angle = (i * Math.PI) / 7
    const x = 0.223 * Math.sin(angle),
      y = 1.56 + 0.223 * Math.cos(angle)
    strip(k, rimX, rimY, x, y, 0.145, 0.012, paint)
    rimX = x
    rimY = y
  }
  for (const y of [1.526, 1.592]) panel(k, 0, y, 0.148, 0.36, 0.014, paint)
  k.box(0, 3.079, 0.13, w - 0.048, 0.709, 0.269, '#424244')
  k.box(0, 3.469, 0.146, w - 0.021, 0.079, 0.357, lead)
  panel(k, 0, 3.409, 0.271, w - 0.052, 0.021, '#554c44')
  // Discard 15 blank rows at each edge. Preserve the cap height and density.
  k.sign(0, 3.073, 0.277, 3.264, (0.508 * 105) / 135, 'FISH BUTCHERY', 'transparent', paint, 0, {
    font: 'Arial',
    weight: 600,
    tracking: 0.021,
    height: (0.821 * 135) / 105,
  })
  for (const s of [-1, 1]) {
    k.sign(
      s * (half - 0.879),
      3.072,
      0.277,
      1.331,
      0.306,
      s < 0 ? 'FIN BOYS' : 'N°2 Mill Rd',
      'transparent',
      paint,
      0,
      { font: 'Arial', weight: 500, tracking: 0.014, height: 0.841 }
    )
  }
}

const model: BuildingDetail = {
  id: 'w135037196',
  name: 'Fin Boys',
  aliases: ['2 Mill Road', 'Fin Boys Fish Butchery'],
  shopOpenings: millOpening([1064.6, 266.4], [1056.7, 261.4], 0.175, 0.175, 2.709),
  view: [1068, 253.91, 1060.65, 263.9, 3.3],
  ...parade([1064.6, 266.4], yellowStock, fishButchery, true),
}
export default model
