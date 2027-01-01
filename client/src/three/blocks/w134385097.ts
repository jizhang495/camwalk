import type { Kit } from '../kit'
import { board } from '../regional/gwydirParts'
import { bead, cup } from '../regional/shopProps'
import { steppedHome } from '../regional/stMatthewsBlocks'
import { panel } from '../wallPanel'
import { cafeTable, recessedShop, shopLights } from './norfolkParade'
import { plant } from './peasHillFronts'
import type { BuildingDetail } from './types'

// Simon Tompkins, 12 February 2022. The 2026 parade view still shows
// the red frame, green banner and menu display at Eko Kitchen.
// https://cambridgefoodies.me.uk/2022/02/13/eko-kitchen-norfolk-street/
const oak = '#b07e4d',
  black = '#292522',
  cream = '#fff0cd'
const dishes = ['#de8e38', '#85442a', '#ab512e', '#766129', '#be742f', '#9e4730', '#d3a248', '#9e3d29']

// Original illustrations for the banner and the food collage in the
// right window. The photograph itself is not used as a texture.
function plate(c: CanvasRenderingContext2D, x: number, y: number, r: number, i: number) {
  c.fillStyle = '#f4eed3'
  c.beginPath()
  c.arc(x, y, r, 0, Math.PI * 2)
  c.fill()
  c.fillStyle = dishes[i]
  c.beginPath()
  c.arc(x, y, r * 0.88, 0, Math.PI * 2)
  c.fill()
  for (let j = 0; j < 19; j++) {
    const a = j * 2.4 + i,
      d = Math.sqrt(j / 19) * r * 0.72
    c.fillStyle = ['#733623', '#c75e31', '#ecbe60', '#697735'][(i + j) % 4]
    c.beginPath()
    c.ellipse(x + d * Math.sin(a), y + d * Math.cos(a), r * 0.136, r * 0.07, a, 0, Math.PI * 2)
    c.fill()
  }
}
function banner(k: Kit) {
  for (let i = 0; i < 6; i++) panel(k, 0.775 + 0.77 * i, 2.436, -0.187, 0.743, 0.184, 'glass:#2c2628')
  board(k, 2.697, 2.163, -0.124, 4.643, 0.367, (c, w, h) => {
    c.scale(w / 1260, h / 100)
    c.fillStyle = '#98b94b'
    c.fillRect(0, 0, 1260, 100)
    c.fillStyle = '#27301d'
    c.font = 'bold 24px Georgia, serif'
    c.fillText('NIGERIAN/AFRICAN CUISINE', 554, 83, 563)
    c.fillStyle = '#a42228'
    c.font = 'bold 82px Georgia, serif'
    c.fillText('EKO KITCHEN', 554, 39, 570)
    c.fillStyle = '#29211d'
    c.font = 'italic bold 24px Georgia, serif'
    c.fillText('8 Norfolk Street', 1141, 38, 222)
    c.fillRect(1060, 67, 162, 3)
    for (let i = 0; i < 9; i++) {
      c.fillStyle = [
        '#a7462e',
        '#d78438',
        '#f1b546',
        '#fece68',
        '#d47835',
        '#89402b',
        '#ad6537',
        '#7a372e',
        '#4b302b',
      ][i]
      c.fillRect(12, i * 12, 217, 12)
    }
    c.fillStyle = '#ffdb75'
    c.beginPath()
    c.arc(158, 46, 25, 0, Math.PI * 2)
    c.fill()
    c.fillStyle = '#3b2820'
    c.beginPath()
    c.moveTo(72, 64)
    c.lineTo(196, 77)
    c.lineTo(180, 94)
    c.lineTo(88, 84)
    c.fill()
    for (const x of [6, 229])
      for (let i = 0; i < 8; i++) {
        c.fillStyle = i % 2 ? '#b75835' : '#e7cc6b'
        c.fillRect(x, i * 13, 11, 13)
      }
    plate(c, 934, 50, 43, 4)
  })
}

function display(k: Kit) {
  board(k, 4.242, 1.277, -0.205, 1.274, 0.656, (c, w, h) => {
    c.scale(w / 400, h / 200)
    c.fillStyle = '#f0efe5'
    c.fillRect(0, 0, 400, 200)
    for (let i = 0; i < 8; i++) {
      const x = 56 + (i % 4) * 96,
        y = i < 4 ? 52 : 147
      c.fillStyle = ['#64382d', '#88714e', '#aca492', '#66675d'][i % 4]
      c.fillRect(x - 47, y - 46, 94, 92)
      plate(c, x, y, 41, i)
    }
  })
  board(
    k,
    1.789,
    1.487,
    -0.209,
    0.486,
    0.66,
    (c, w, h) => {
      c.fillStyle = '#b99557'
      c.fillRect(0, 0, w, h)
      c.fillStyle = '#fff8e8'
      c.fillRect(6, 6, w - 12, h - 12)
      c.fillStyle = '#b33427'
      c.font = 'bold 16px Arial,sans-serif'
      c.fillText('EKO KITCHEN', w / 2, h * 0.112, w * 0.82)
      for (const [j, text] of ['Jollof rice', 'Pepper soup', 'Plantain', 'Moin-Moin'].entries()) {
        c.fillStyle = '#70352a'
        c.font = 'bold 11px Arial,sans-serif'
        c.fillText(text, w * 0.54, h * (0.245 + j * 0.166), w * 0.61)
        c.fillStyle = '#928674'
        c.fillRect(w * 0.227, h * (0.283 + j * 0.166), w * 0.619, 2)
      }
      for (let i = 0; i < 5; i++) plate(c, w * (0.174 + i * 0.165), h * 0.894, w * 0.076, i)
    },
    { scale: 390 }
  )
  for (const [i, x] of [0.572, 0.879, 1.196, 1.756, 2.031, 3.693, 4.019, 4.542, 4.801].entries()) {
    const h = 0.185 + (i % 3) * 0.043
    k.box(x, 0.582 + h / 2, -0.299, 0.209, h, 0.021, i % 2 ? cream : '#bb955a', -0.121)
    for (let line = 0; line < 4; line++)
      panel(k, x, 0.645 + line * 0.031, -0.271, 0.134, 0.007, line === 3 ? '#964733' : '#846e51')
  }
  for (const x of [1.896, 3.319]) {
    k.at(0, 0, -0.529, 0, () => plant(k, x, 0.583, 0.63, '#ded8cb'))
    k.rod(x, 0.71, -0.356, x - 0.045, 1.057, -0.347, 0.005, '#536d4a', 4)
    for (let i = 0; i < 5; i++)
      bead(
        k,
        x - 0.052 + Math.sin(i) * 0.055,
        1.045 + 0.035 * Math.cos(i * 2),
        -0.343,
        0.031,
        0.027,
        0.018,
        '#eddde7'
      )
  }
  // Clusters of stickers and small framed cards along the glass. Their
  // specific offers and awards in the 2022 photograph may have changed.
  const stickers = ['#c5cdba', '#749aa0', '#b6a174', '#699da2', '#e2d7bd', '#cbb18a']
  for (const [i, [x, y]] of [
    [0.64, 1.219],
    [0.93, 1.33],
    [1.227, 1.113],
    [3.231, 1.722],
    [3.512, 1.835],
    [3.758, 1.746],
  ].entries()) {
    const tint = stickers[i]
    panel(k, x, y, -0.222, 0.177, 0.213, tint)
    panel(k, x, y + 0.018, -0.22, 0.131, 0.121, '#ede7d7')
    panel(k, x, y + 0.03, -0.218, 0.081, 0.037, tint)
    panel(k, x, y - 0.072, -0.22, 0.126, 0.012, cream)
  }
  for (const [i, x] of [0.879, 1.196, 3.693, 4.019, 4.542].entries()) {
    k.cyl(x, 0.72, -0.258, 0.079, 0.079, 0.02, stickers[i], 8, Math.PI / 2)
    k.cyl(x, 0.72, -0.245, 0.048, 0.048, 0.015, cream, 8, Math.PI / 2)
  }
  k.box(0.91, 1.661, -0.271, 0.527, 0.278, 0.029, black)
  k.sign(0.91, 1.661, -0.252, 0.472, 0.177, 'OPEN', black, '#b34834', 0, {
    font: 'Arial',
    border: false,
    tracking: 0.09,
  })
  for (const x of [0.748, 1.058]) k.rod(x, 1.812, -0.26, 0.91, 1.983, -0.263, 0.005, black, 3)
  cup(k, 1.337, 1.608, -0.289, 0.072, 0.067, 0.117, '#865d39', 8)
  for (const y of [1.547, 1.663]) cup(k, 1.337, y, -0.289, 0.082, 0.082, 0.016, '#ceb792', 8)
  for (const s of [-1, 1]) k.rod(1.337 + s * 0.066, 1.655, -0.289, 1.337, 1.977, -0.289, 0.008, cream, 4)
  panel(k, 2.644, 0.348, -0.308, 0.246, 0.043, 'metal:#b5b5b1')
  k.sign(2.644, 1.944, -0.265, 0.124, 0.091, '8', 'transparent', cream, 0, { border: false })
}

function fit(k: Kit) {
  banner(k)
  shopLights(k, [0.994, 3.64], true)
  display(k)
  for (const [x, z] of [
    [1.352, -1.396],
    [1.242, -3.272],
    [4.033, -1.996],
  ])
    cafeTable(k, x, z, oak)
  // The review describes a counter, a few café tables and two wall screens.
  k.box(2.732, 1.358, -5.354, 4.958, 2.602, 0.09, 'brick:#896c51')
  k.box(3.522, 0.584, -4.169, 2.942, 0.908, 0.573, oak)
  k.box(3.522, 1.057, -4.169, 3.023, 0.061, 0.671, black)
  for (const x of [2.214, 4.013]) {
    k.box(x, 1.977, -5.173, 1.036, 0.594, 0.065, black)
    panel(k, x, 1.976, -5.135, 0.992, 0.553, 'glass:#393945')
  }
  k.box(2.462, 1.201, -4.16, 0.362, 0.229, 0.11, '#332c29')
  for (let i = 0; i < 6; i++) cup(k, 3.31 + 0.121 * i, 1.157, -4.151, 0.051, 0.051, 0.131, cream)
}

export default {
  id: 'w134385097',
  name: 'Eko Kitchen',
  aliases: ['8 Norfolk Street', 'Eko Kitchen Cambridge'],
  view: [1337.54, -72.58, 1334.88, -80.85, 1.79],
  wall: 'stock:#d8c29f',
  mass(k, b) {
    steppedHome(k, b, 8, (k, s) =>
      recessedShop(
        k,
        s,
        {
          door: 2.644,
          frame: '#882632',
          base: 0.551,
          pier: 'paintedStock:#f1f2eb',
          flat: '#302a27',
          floor: '#726355',
          plaster: '#dbab51',
          flatNumber: '14',
        },
        fit
      )
    )
    return true
  },
} satisfies BuildingDetail
