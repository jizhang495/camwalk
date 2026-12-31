import type { Kit } from '../kit'
import { panel as face, quad } from '../regional/millPanels'
import { paintedLine } from '../regional/millLettering'
import { display, privateDoor, shopDoor, willisShop } from '../regional/millWillisShops'
import { counter, shelves } from './displayJoinery'
import { frontRoom, millOpening } from '../regional/millTownRooms'
import type { BuildingDetail } from './types'

// The co-op's dated picture shows a yellow three-panel fascia, fine green
// insets, high transoms, hanging lights and green glazed tile risers.
// https://www.arjunawholefoods.co.uk/
// https://images.squarespace-cdn.com/content/v1/60e974f1eef18751fa147b80/1656069405312-AEZ2JKKS0GJNXSW98BCV/20220624_120825.jpg
// https://www.google.com/maps/@?api=1&map_action=pano&pano=CIHM0ogKEICAgICLxrnWMA&heading=309&pitch=13&fov=65
const yellow = '#f7d65d',
  green = '#4b6850',
  letter = '#153f2d',
  dark = '#2a3028',
  sage = '#97ad87'

function groceries(k: Kit, entry: number, w: number) {
  const wood = '#995f3d',
    foods = ['#729353', '#c77b48', '#e5c67c', '#adb768', '#588f86', '#b65e58']
  frontRoom(k, entry, w, 5.797, '#ece6cd', '#ae8d68', () => {
    k.at(-1.486, 0, -1.512, Math.PI / 2, () => counter(k, 1.881, green, '#c89f6f'))
    for (const s of [-1, 1])
      k.at(s * (w / 2 - 0.246), 0, -3.722, (-s * Math.PI) / 2, () => shelves(k, 2.295, wood, foods, 5))
    // Open crates step up towards the inside of the shop.
    for (let row = 0; row < 3; row++) {
      const z = -0.693 - row * 0.446,
        h = 0.586 + 0.33 * row
      k.box(1.25, h / 2, z, 1.124, h, 0.422, green)
      for (const s of [-1, 1]) {
        const x = 1.25 + s * 0.278
        k.box(x, h + 0.088, z, 0.541, 0.176, 0.408, '#c49659')
        face(k, x, h + 0.088, z + 0.208, 0.169, 0.082, '#fff6d3')
        for (let i = 0; i < 5; i++)
          k.ball(
            x + ((i % 3) - 1 + (i > 2 ? 0.5 : 0)) * 0.156,
            h + (i > 2 ? 0.282 : 0.207),
            z + (i > 2 ? -0.091 : 0.065),
            0.081,
            0.098,
            0.084,
            ['#e9a343', '#77a150', '#a7352f', '#cc782b', '#719655', '#b3bf5f'][row * 2 + (s + 1) / 2]
          )
      }
    }
    k.box(0, 0.479, -5.362, 3.394, 0.958, 0.677, wood)
    k.box(0, 0.978, -5.362, 3.462, 0.04, 0.715, '#d6af7c')
    k.box(0, 1.446, -5.711, 3.296, 0.896, 0.069, 'metal:#999788')
    for (let i = 0; i < 8; i++) {
      const x = (i - 3.5) * 0.399
      k.box(x, 1.528, -5.507, 0.352, 0.667, 0.35, ['#9a6037', '#c6a862', '#9b8245', '#ce8c4a'][i % 4])
      k.box(x, 1.879, -5.507, 0.368, 0.044, 0.37, green)
      k.box(x, 1.126, -5.408, 0.076, 0.155, 0.161, dark)
      face(k, x, 1.522, -5.326, 0.209, 0.119, '#ffebbb')
    }
    k.sign(0, 2.171, -5.742, 1.393, 0.28, 'Refills', green, '#fcf0c1', 0, { height: 0.77 })
  })
}

function fascia(k: Kit, w: number) {
  k.box(0, 3.108, 0.128, w - 0.031, 0.662, 0.243, yellow)
  k.box(w / 2 - 0.515, 3.86, 0.083, 0.421, 0.289, 0.166, '#d3cdbf')
  for (const i of [-1, 1]) face(k, w / 2 - 0.515 + i * 0.077, 3.669, 0.069, 0.018, 0.233, green)
  for (const y of [2.777, 3.429]) k.box(0, y, 0.143, w - 0.012, 0.065, 0.318, green)
  for (const s of [-1, 1]) {
    k.box(s * 1.132, 3.099, 0.254, 0.044, 0.621, 0.046, green)
    const x = s * (w / 4 + 0.566)
    paintedLine(k, x, 3.217, 0.266, s < 0 ? 1.089 : 0.642, 0.135, s < 0 ? 'ORGANIC' : '100%', letter, 0.173)
    paintedLine(k, x, 2.993, 0.266, 1.169, 0.132, s < 0 ? 'FRUIT & VEG' : 'VEGETARIAN', letter, 0.17)
  }
  k.sign(0, 3.192, 0.269, 1.968, 0.358, 'ARJUNA', 'transparent', letter, 0, {
    font: 'Arial,sans-serif',
    height: 1.041,
    weight: 600,
    tracking: 0.014,
    raised: true,
  })
  k.sign(0, 2.932, 0.269, 1.837, 0.159, 'WHOLEFOODS', 'transparent', dark, 0, {
    font: 'Arial,sans-serif',
    height: 1.016,
    weight: 600,
    tracking: 0.217,
    pixelsPerMetre: 242,
  })
}

// Shadowed shelf behind the outer pane. Painted bands and recessed labels
// approximate the tins and packets without introducing product names.
function shelf(k: Kit, x: number, w: number, h: number, seed: number) {
  const colours = ['#b57141', '#2b7158', '#638fb6', '#ead2a0', '#963f46', '#6d7852']
  k.box(x, h, 0.124, w, 0.034, 0.138, '#6c5141')
  for (let i = 0; i < 7; i++) {
    const px = x + ((i - 3) * w) / 7,
      span = w / 8
    const tall = 0.246 + ((i + seed) % 3) * 0.037,
      mid = h + 0.019 + tall / 2
    const tint = colours[(i + seed) % 6]
    const front = span * (i % 3 ? 0.736 : 0.927)
    k.box(px, mid, 0.097, front, tall, 0.058, tint)
    face(k, px, mid + tall / 2 - 0.018, 0.132, front, 0.024, '#c6bb97')
    face(k, px, mid, 0.13, front - 0.008, 0.107, '#ecdfbb')
    face(k, px, mid - 0.014, 0.134, front * 0.719, 0.032, tint)
  }
}

function pendants(k: Kit, x: number, w: number) {
  face(k, x, 2.441, 0.148, 0.015, 0.405, green)
  face(k, x, 2.263, 0.153, w * 0.572, 0.021, '#776c54')
  for (const s of [-1, 0, 1]) {
    const px = x + s * w * 0.276
    face(k, px, 2.179, 0.156, 0.014, 0.166, '#61584c')
    quad(
      k,
      [px - 0.097, 1.966, 0.16],
      [px + 0.097, 1.966, 0.16],
      [px + 0.04, 2.097, 0.16],
      [px - 0.04, 2.097, 0.16],
      '#c8b792'
    )
    face(k, px, 2.046, 0.165, 0.039, 0.064, '!#ffe9ae')
    face(k, px, 1.968, 0.165, 0.191, 0.014, '#fff0ce')
  }
}
function wholefoods(k: Kit, w: number) {
  const left = 0.139 - w / 2,
    right = w / 2 - 1.019,
    entry = (left + right) / 2
  fascia(k, w)
  privateDoor(k, right + 0.56, 0.821, yellow, green)
  groceries(k, entry, right - left - 0.204)
  shopDoor(k, entry, 0.926, yellow, null, 0.192)
  k.box(entry, 2.697, 0.158, 0.198, 0.043, 0.132, dark)
  k.box(entry, 2.648, 0.161, 0.153, 0.077, 0.102, '#e5c991')
  for (const s of [-1, 1]) face(k, entry + s * 0.04, 2.651, 0.218, 0.012, 0.076, dark)
  for (const s of [-1, 1]) {
    const post = s < 0 ? left : right
    k.box(post, 1.344, 0.131, 0.229, 2.786, 0.262, yellow)
    face(k, post, 1.482, 0.267, 0.091, 1.936, green)
    face(k, post, 1.482, 0.272, 0.059, 1.872, yellow)
    k.box(post, 2.637, 0.218, 0.225, 0.231, 0.188, green, -0.249)
    k.box(post, 2.516, 0.217, 0.198, 0.049, 0.198, green)
    const a = s < 0 ? left + 0.108 : entry + 0.451,
      b = s < 0 ? entry - 0.451 : right - 0.117
    const cx = display(k, s, a, b, 0.538, 0.219, yellow, '#214739', null, true)
    face(k, cx, 2.658, 0.212, b - a - 0.057, 0.097, green)
    face(k, cx, 2.658, 0.216, 0.021, 0.108, yellow)
    face(k, cx, 2.593, 0.219, b - a - 0.074, 0.023, yellow)
    for (let i = 0; i < 9; i++) face(k, a + ((i + 0.5) * (b - a)) / 9, 0.236, 0.222, 0.008, 0.509, '#657e6f')
    for (let i = 0; i < 4; i++) {
      const y = 0.101 + i * 0.117
      face(k, cx, y, 0.223, b - a, 0.009, '#657e6f')
      const x = s < 0 ? b + 0.002 : a - 0.002
      quad(
        k,
        [x, y - 0.004, 0.09],
        [x, y - 0.004, 0.219],
        [x, y + 0.004, 0.219],
        [x, y + 0.004, 0.09],
        '#657e6f'
      )
    }
    if (s > 0) pendants(k, cx, b - a)
    else
      for (const offset of [-0.405, 0.405]) {
        face(k, cx + offset, 2.553, 0.145, 0.014, 0.132, green)
        face(k, cx + offset, 2.487, 0.151, 0.055, 0.044, '!#ffe9ae')
      }
    for (const side of [-1, 1])
      k.box(cx + side * ((b - a) / 2 - 0.067), 0.976, 0.071, 0.032, 0.817, 0.136, '#6c5141')
    shelf(k, cx, b - a - 0.123, s < 0 ? 0.717 : 1.301, s + 1)
    if (s < 0) {
      face(k, cx + 0.309, 0.157, 0.227, 0.264, 0.106, '#8b9c80')
      for (let j = 0; j < 3; j++) face(k, cx + 0.309, 0.128 + j * 0.029, 0.231, 0.213, 0.012, green)
      shelf(k, cx, b - a - 0.11, 1.122, 3)
      paintedLine(k, cx, 2.268, 0.221, 0.958, 0.105, 'A WORKERS’', '#f4f6cd')
      paintedLine(k, cx, 2.073, 0.221, 1.136, 0.105, 'CO-OPERATIVE', '#f4f6cd')
      face(k, cx, 1.649, 0.159, 0.862, 0.166, sage)
      k.sign(cx, 1.649, 0.168, 0.823, 0.103, 'ARJUNA WHOLEFOODS', 'transparent', letter, 0, {
        font: 'Arial,sans-serif',
        height: 0.975,
        pixelsPerMetre: 267,
      })
    } else {
      // A cluster of paper notices on the inside of the right display.
      for (const [j, tone] of ['#dcd3ad', '#e1d282', '#e3decc'].entries()) {
        const pos = cx - 0.522 + (j % 2) * 0.224,
          y = j > 1 ? 1.159 : 1.497
        face(k, pos, y, 0.177, 0.198, 0.263, tone)
        for (let i = 0; i < 5; i++)
          face(k, pos, y + 0.082 - i * 0.04, 0.182, i % 2 ? 0.127 : 0.164, i === 0 ? 0.022 : 0.013, '#797568')
      }
      face(k, cx, 0.776, 0.221, b - a - 0.054, 0.372, sage)
      // Preserve the stall and plants in their existing positions.
      k.box(cx, 0.738, 0.298, b - a + 0.047, 0.079, 0.358, '#80633d')
      for (const side of [-1, 1]) k.box(cx + side * 0.53, 0.332, 0.397, 0.063, 0.79, 0.054, 'metal:#39352a')
      k.box(cx, 1.011, 0.277, b - a - 0.071, 0.371, 0.043, dark, -0.161)
      k.sign(cx, 1.064, 0.312, b - a - 0.137, 0.152, 'Organic Fruit & Veg', 'transparent', '#f4e9d2', 0, {
        weight: 500,
      })
      for (let j = -4; j <= 4; j++) {
        k.box(cx + j * 0.129, 0.822, 0.366, 0.111, 0.085, 0.111, '#80634b')
        k.ball(cx + j * 0.129, 0.901, 0.364, 0.091, j % 2 ? 0.106 : 0.077, 0.077, j % 2 ? '#657d3a' : '#95a157')
      }
    }
  }
}
const model: BuildingDetail = {
  id: 'w135037193',
  name: 'Arjuna Wholefoods',
  aliases: ['12 Mill Road'],
  shopOpenings: millOpening([1090.8, 283.5], [1086.4, 280.6], 0.241, 1.12, 2.727),
  view: [1095.05, 272.26, 1088.6, 282.05, 3.3],
  ...willisShop({ number: 12, front: [1090.8, 283.5], bay: yellow, span: 1.828, dormer: 1.643 }, wholefoods),
}
export default model
