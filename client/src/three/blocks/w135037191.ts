import type { Kit } from '../kit'
import { inscription } from '../regional/millLettering'
import { panel as face, quad } from '../regional/millPanels'
import { field, millSpiceTerrace } from '../regional/millSpiceTerrace'
import { bottle, bulb, shopEntrance, taper, windowBay } from '../regional/millSpiceWindows'
import { counter } from './displayJoinery'
import { frontRoom, millOpening, shade } from '../regional/millTownRooms'
import type { BuildingDetail } from './types'

// The three dark recessed panels and the deep olive fascia are visible
// from Guest Road in April 2026. The white door belongs to No 16.
// https://www.google.com/maps/@?api=1&map_action=pano&pano=OBjSZhYRyE54BJqLavhoOg&heading=280&pitch=2&fov=15
// The salon's own photographs show honey coloured cabinetry, small boxed
// products, high display shelves, white pendant lights and black glazing.
// https://www.refreshcambridge.co.uk/
const paint = '#515153',
  black = '#36393a',
  oat = '#dbccb0',
  ash = '#c09a69'

function cabinet(k: Kit, x: number, w: number) {
  face(k, x, 1.411, 0.079, w, 1.968, '#947956')
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.031), 1.402, 0.14, 0.064, 1.96, 0.146, ash)
    field(k, x + s * w * 0.227, 0.667, 0.187, w * 0.437, 0.405, ash, '#c6a476', 0.016)
  }
  for (const [i, y] of [0.903, 1.269, 1.631, 1.99, 2.345].entries()) {
    k.box(x, y, 0.146, w, 0.044, 0.173, ash)
    if (i === 4) continue
    for (let j = 0; j < 8; j++) {
      const px = x + ((j - 3.5) * (w - 0.159)) / 8
      const h = 0.175 + ((i + Math.floor(j / 2)) % 3) * 0.032
      if (i > 0) {
        const tall = (i + j) % 3 === 1
        bottle(
          k,
          px,
          y + 0.022,
          0.214,
          tall ? 0.093 : 0.123,
          tall ? h + 0.04 : h,
          [oat, '#ede9d7', '#56776a', '#b78951'][(i + Math.floor(j / 3)) % 4],
          black
        )
        if (tall) face(k, px + 0.009, y + h + 0.073, 0.215, 0.068, 0.016, black)
        face(k, px, y + h * 0.5 + 0.025, 0.22, 0.046, 0.016, ['#9b846d', '#7c6954', '#396755'][i - 1])
      } else {
        const colour = ['#4c4865', '#728345', '#929a52', '#3c354e'][Math.floor(j / 2)]
        face(k, px, y + 0.108, 0.196, 0.166, 0.172, colour)
        face(k, px, y + 0.132, 0.202, 0.122, 0.052, '#d2bf92')
        if (j % 3 === 1) face(k, px, y + 0.261, 0.166, 0.136, 0.134, colour)
      }
    }
  }
}

// The work shelf faces the chair. Keep the row towards the left clear
// of the glazed entry so the salon can be seen along its full depth.
function station(k: Kit) {
  const chrome = 'metal:#aaa8a0'
  k.box(0, 1.504, 0, 1.023, 1.288, 0.076, ash)
  field(k, 0, 1.504, 0.058, 0.954, 1.221, black, 'glass:#a3b4b3', 0.041)
  k.box(0, 0.898, 0.179, 1.068, 0.062, 0.321, ash)
  for (const s of [-1, 1]) {
    k.box(s * 0.395, 0.436, 0.109, 0.134, 0.872, 0.216, ash)
    bottle(k, s * 0.319, 0.929, 0.208, 0.102, 0.186, s < 0 ? '#fbf3dd' : '#537563', black)
  }
  k.cyl(0, 0.032, 0.764, 0.274, 0.305, 0.064, chrome, 10)
  k.cyl(0, 0.27, 0.764, 0.062, 0.062, 0.448, chrome, 8)
  k.box(0, 0.549, 0.764, 0.604, 0.136, 0.541, black)
  k.box(0, 0.826, 1.016, 0.62, 0.457, 0.101, '#494641', 0.143)
  k.box(0, 1.079, 1.059, 0.285, 0.103, 0.108, '#554e49')
  for (const s of [-1, 1]) {
    k.box(s * 0.318, 0.651, 0.742, 0.034, 0.231, 0.183, chrome)
    k.box(s * 0.318, 0.793, 0.742, 0.076, 0.061, 0.419, black)
  }
}

function stylingRoom(k: Kit, w: number, window: number) {
  frontRoom(k, 0, w, 5.978, '#ece0ca', '#a78865', () => {
    k.at(window, 0, -1.467, 0, () => station(k))
    k.at(w / 2 - 0.463, 0, -1.691, -Math.PI / 2, () => counter(k, 2.154, ash, oat))
    for (const s of [-1, 1]) {
      k.at(s * (w / 2 - 0.087), 0, -3.656, (-s * Math.PI) / 2, () => station(k))
      k.at(s * 0.852, 0, -5.881, 0, () => station(k))
      shade(k, s * 0.852, -4.713, 2.408, '#fff3d7')
      const x = s * (w / 2 - 0.337)
      k.cyl(x, 0.299, -5.286, 0.24, 0.168, 0.598, '#9b7256', 8)
      for (let i = -1; i <= 1; i++)
        k.ball(x + i * 0.129, 0.818, -5.286, 0.117, 0.427 - 0.099 * Math.abs(i), 0.155, '#6d8254')
    }
    k.box(1.458, 0.179, -0.107, 1.576, 0.358, 0.257, ash)
  })
}

function salon(k: Kit, w: number) {
  const left = -w / 2 + 0.743,
    pane = w - 1.594,
    x = 0.5385
  // A light diagonal motif flanks the lettering on the charcoal sign.
  face(k, 0, 3.075, 0.323, w - 0.528, 0.545, '#646256')
  for (const s of [-1, 1])
    for (let i = 0; i < 7; i++) {
      const u = s * (1.27 + i * 0.148)
      quad(
        k,
        [u - 0.058, 2.816, 0.331],
        [u + 0.016, 2.816, 0.331],
        [u + 0.214, 3.332, 0.331],
        [u + 0.139, 3.332, 0.331],
        '#827e6b'
      )
    }
  k.sign(0, 3.076, 0.347, 2.039, 0.437, 'ReFresh', 'transparent', '#f1ebde', 0, {
    font: 'Arial,sans-serif',
    weight: 500,
    height: 0.939,
    tracking: 0.015,
  })
  k.box(0, 2.592, 0.169, w - 0.481, 0.352, 0.267, paint)
  const panel = (w - 0.614) / 3
  for (const i of [-1, 0, 1]) {
    field(k, i * panel, 2.59, 0.327, panel - 0.067, 0.264, '#68635f', '#474449', 0.026)
    // Service names from the salon's website approximate the indistinct
    // lettering in these three panels.
    inscription(k, i * panel, 2.59, 0.317, 0.066, ['HAIR', 'BEAUTY', 'MASSAGE'][i + 1], '#cbb69e', false, 9)
  }
  shopEntrance(k, left, 1.077, black, null, 2.444, 0.12, 0, -1)
  windowBay(k, x, pane, 0.386, 2.427, black, null, 'plateGlass:#cddee0')
  const centre = x - 0.142
  k.box(centre, 1.409, 0.265, 0.049, 2.058, 0.081, black)
  for (const s of [-1, 1]) {
    const width = pane / 2 + s * 0.142
    field(k, centre + (s * width) / 2, 0.152, 0.265, width - 0.106, 0.249, paint, '#403e41')
  }
  stylingRoom(k, w - 0.521, x - pane * 0.347)
  cabinet(k, x + pane * 0.248, pane * 0.415)
  for (const i of [-1, 0, 1]) {
    const u = x - 0.746 + i * 0.53
    bulb(k, u, 2.137, 0.153, 2.414)
    taper(k, u, 2.212, 0.149, 0.067, 0.106, 0.129, '#f5ecd6')
  }
  // A small label on the pull and a black transfer on the glass.
  face(k, left + 0.326, 1.034, 0.16, 0.081, 0.168, '#f0eee8')
  inscription(k, left + 0.323, 1.034, 0.17, 0.044, 'PULL', black, true)
  inscription(k, x - 0.818, 1.611, 0.292, 0.081, 'GREEN SALON', '#272923')
  inscription(k, x - 0.818, 1.494, 0.292, 0.083, 'COLLECTIVE', '#272923', false, 6.5)
}

const model: BuildingDetail = {
  id: 'w135037191',
  name: 'ReFresh',
  aliases: ['16 Mill Road', '16A Mill Road'],
  shopOpenings: millOpening([1101.9, 290.7], [1096.3, 287.3], 0.254, 1.294, 2.428),
  view: [1105.6, 279.16, 1099.1, 289, 3.97],
  ...millSpiceTerrace(
    {
      front: [1101.9, 290.7],
      wall: 'stock:#c2bcac',
      offset: -0.25,
      bayWidth: 1.612,
      frame: '#4b5353',
      cap: '#46494a',
      flat: 16,
      flatPaint: '#f4f1e8',
      paint,
      stack: true,
    },
    salon
  ),
}
export default model
