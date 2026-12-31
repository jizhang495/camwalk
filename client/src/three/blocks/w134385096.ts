import { terrain, type Kit } from '../kit'
import { board, onEdge, opening, type Site } from '../regional/gwydirParts'
import { cup, shelves } from '../regional/shopProps'
import { steppedHome } from '../regional/stMatthewsBlocks'
import { panel } from '../wallPanel'
import { clearPane, norfolkDoor } from './norfolkJoinery'
import { coveredWalk } from './norfolkParade'
import type { BuildingDetail } from './types'

// Hugh Venables, 25 February 2017, https://www.geograph.org.uk/photo/5293466
// The corner post and the threshold on the west return put the shop about
// 3.3 m behind the upper wall. Mr Ignavy's 9 April 2026 photo shows the
// newer two-line sponsor text and a poster where the cash machine stood.
// https://www.geograph.org.uk/photo/8298170
const ink = '#1d1d21'
const white = '#f4f1e8'
const blue = '#185eca'
const steel = 'metal:#abaea5'
const stock = ['#a43832', '#ebc261', '#6d873b', '#e6d4ad', '#5594ae', '#ce6925', '#89483b']

// Two light boxes above the windows and a perpendicular sign on the pier.
// Keep the blue and cream fields, without reproducing the sponsor's artwork.
function fascia(k: Kit, start: number, end: number, side = false) {
  const w = end - start,
    x = (end + start) / 2
  k.box(x, 2.36, -0.025, w, 0.602, 0.164, steel)
  board(k, x, 2.36, 0.062, w - 0.026, 0.565, (c, width, height) => {
    c.scale(width / 1000, height / 100)
    const left = side ? 431 : 259
    const span = side ? 569 : 503
    c.fillStyle = '#fffef3'
    c.fillRect(0, 0, 1000, 100)
    // The western board catches the light from the open side of the walk.
    c.fillStyle = side ? '#5b9be9' : blue
    c.fillRect(left, 0, span, 100)
    c.fillStyle = white
    for (const [i, text] of ['ALL SEASONS', 'AFRO CARIBBEAN STORE'].entries()) {
      c.font = '900 30px Arial, sans-serif'
      c.save()
      c.translate(left + span / 2, 21 + i * 30)
      c.scale((span * (i ? 0.91 : 0.53)) / c.measureText(text).width, 1)
      c.fillText(text, 0, 0)
      c.restore()
    }
    c.fillRect(left + span * 0.37, 70, span * 0.26, 19)
    c.fillStyle = blue
    c.font = '700 14px Arial, sans-serif'
    c.fillText('4 NORFOLK ST', left + span / 2, 80, span * 0.23)
    for (const u of side ? [left / 2] : [left / 2, 880]) {
      c.font = '700 46px Arial, sans-serif'
      c.fillStyle = '#192440'
      c.fillText('Lyca', u, 34, 165)
      c.font = '600 23px Arial, sans-serif'
      c.fillText('Mobile', u + 28, 73, 90)
      c.fillStyle = '#258047'
      c.beginPath()
      c.arc(u + 78, 36, 12, 0, 2 * Math.PI)
      c.fill()
    }
  })
}

function blade(k: Kit) {
  for (const y of [2.15, 2.46]) k.box(0.15, y, 0.069, 0.035, 0.031, 0.148, steel)
  k.box(0.15, 2.31, 0.35, 0.065, 0.462, 0.458, steel)
  board(
    k,
    0.15,
    2.31,
    0.35,
    0.433,
    0.439,
    (c, w, h) => {
      c.fillStyle = white
      c.fillRect(0, 0, w, h)
      c.fillStyle = blue
      c.fillRect(0, h * 0.429, w, h)
      c.font = 'bold ' + h * 0.139 + 'px Arial, sans-serif'
      c.fillText('Lyca Mobile', w / 2, h * 0.216, w * 0.94)
      c.fillStyle = white
      for (const [i, text] of ['ALL SEASONS', 'AFRO CARIBBEAN', 'STORE'].entries())
        c.fillText(text, w / 2, h * (0.553 + i * 0.165), w * 0.92)
    },
    { yaw: -Math.PI / 2, sides: 2, scale: 460 }
  )
}

// The newer shopfront has more food pictures and clear stock at the
// left of the right bay. Keep the pictures small on the west return.
function cards(k: Kit, x: number, w: number, across: number, rows: number) {
  board(k, x, 0.997, -0.032, w, 0.924, (c, width, height) => {
    c.scale(width / (across * 66 + 6), height / (rows * 58 + 6))
    c.fillStyle = blue
    c.fillRect(0, 0, across * 66 + 6, rows * 58 + 6)
    for (let j = 0; j < across * rows; j++) {
      const u = 36 + (j % across) * 66,
        v = 32 + Math.floor(j / across) * 58
      c.fillStyle = white
      c.fillRect(u - 32, v - 28, 64, 56)
      for (let n = 0; n < 5; n++) {
        c.fillStyle = ['#bb5c55', '#c87962', '#e5bb96', '#a34437', '#cea394'][(n + j) % 5]
        c.beginPath()
        c.ellipse(
          u + (n - 2) * 8,
          v - 6 + Math.sin(n * 3 + j) * 7,
          6 + (j % 5),
          13 - (n % 3),
          0.56 * (j - n),
          0,
          Math.PI * 2
        )
        c.fill()
      }
      c.fillStyle = '#57544e'
      c.font = 'bold 7px Arial, sans-serif'
      const label = ['CHICKEN', 'BEEF', 'TRIPE', '', 'COW LEG', 'CHICKEN', '', 'POMO', ''][j % 9]
      if (label) c.fillText(label, u, v + 18)
      else c.fillRect(u - 15, v + 18, 30, 2)
    }
  })
}

// A poster and a small unlit shop sign are visible above the parked cars.
function notices(k: Kit) {
  board(
    k,
    1.787,
    1.143,
    -0.032,
    0.728,
    0.533,
    (c, w, h) => {
      c.scale(w / 220, h / 160)
      c.fillStyle = '#933d47'
      c.fillRect(0, 0, 220, 160)
      c.fillStyle = '#fff5d1'
      c.font = 'bold 16px Arial, sans-serif'
      c.fillText('ICE CREAM', 110, 17)
      for (const [i, tint] of ['#492a25', '#e0b557', '#e6887d', '#9c493a', '#77b7cf'].entries()) {
        const x = 24 + 43 * i
        c.save()
        c.translate(x, 81)
        c.rotate(i % 2 ? 0.16 : -0.16)
        c.fillStyle = '#e6c799'
        c.fillRect(-4, 12, 8, 38)
        c.fillStyle = tint
        c.fillRect(-15, -27, 30, 58)
        c.beginPath()
        c.arc(0, -27, 15, 0, 2 * Math.PI)
        c.fill()
        c.fillStyle = '#ffffff94'
        c.fillRect(-10, -29, 3, 44)
        c.restore()
        c.fillRect(x - 16, 139, 32, 9)
      }
    },
    { scale: 470 }
  )
  k.box(1.456, 1.673, -0.055, 0.417, 0.171, 0.038, '#211f2b')
  k.sign(1.456, 1.673, -0.033, 0.389, 0.157, 'OPEN', '#211f2b', '#a04d44', 0, { font: 'Arial', border: false })
  k.sign(0.895, 0.316, 0.003, 0.733, 0.151, 'ICE CREAM', blue, '#ffdb72', 0, { font: 'Arial', border: false })
  k.box(0.442, 1.65, -0.032, 0.139, 0.266, 0.009, '#f3ede2')
  k.tri([0.384, 1.663, -0.024], [0.5, 1.663, -0.024], [0.442, 1.772, -0.024], '#f3c11c')
  panel(k, 0.448, 1.705, -0.022, 0.037, 0.018, ink)
  k.sign(0.442, 1.592, -0.023, 0.123, 0.104, 'CCTV', '#f3c11c', ink, 0, { font: 'Arial', border: false })
}

// Continuous glazing across the shelf runs. The opening below the glass
// is closed by the black stallriser, with a deep sill on its inner side.
function displayWindow(k: Kit, a: number, b: number) {
  const x = (a + b) / 2,
    w = b - a
  k.box(x, 0.18, -0.117, w, 0.58, 0.227, ink)
  for (const u of [a + 0.024, b - 0.024]) k.box(u, 1.27, -0.028, 0.048, 1.618, 0.111, white)
  k.box(x, 0.495, -0.158, w, 0.059, 0.38, white)
  k.box(x, 2.053, -0.022, w, 0.053, 0.11, white)
  panel(k, x, 1.27, -0.018, w - 0.064, 1.54, clearPane)
}

function goods(k: Kit, from: number, to: number, count: number) {
  const step = (to - from) / count
  for (const x of [from, to]) k.box(x, 1.262, -0.336, 0.021, 1.49, 0.038, steel)
  for (const [row, y] of [1.447, 1.744].entries()) {
    k.box((from + to) / 2, y - 0.014, -0.216, to - from, 0.028, 0.336, '#b19c73')
    for (let i = 0; i < count; i++) {
      const j = (i + row * 4) % stock.length
      const h = 0.163 + (j % 4) * 0.03
      const u = from + (i + 0.5) * step
      const paper = ['#eeddbc', '#e2c66e', '#e6e6cc'][j % 3]
      if ((j + row) % 3 === 1) {
        cup(k, u, y + h / 2, -0.167, 0.065, 0.065, h, stock[j], 7)
        cup(k, u, y + h + 0.01, -0.167, 0.066, 0.066, 0.02, '#bdba9d', 7)
        panel(k, u, y + h * 0.49, -0.099, 0.094, h * 0.43, paper)
      } else {
        k.box(u, y + h / 2, -0.159, step - 0.012, h, 0.18, stock[j])
        panel(k, u, y + h * 0.47, -0.065, step * 0.8, h * 0.61, paper)
        panel(k, u, y + h * 0.64, -0.063, step * 0.64, h * 0.122, stock[(j + 4) % stock.length])
        panel(k, u, y + h * 0.31, -0.063, step * 0.37, h * 0.166, stock[j])
      }
    }
  }
}

function shopRoom(k: Kit) {
  k.box(2.69, -0.016, -2.16, 5.38, 0.174, 4.3, '#8b8175')
  k.box(2.69, 1.34, -4.28, 5.38, 2.68, 0.12, '#aaa38c')
  k.box(2.69, 2.715, -4.018, 5.38, 0.099, 0.603, '#c3bba5')
  k.box(5.344, 1.34, -2.15, 0.111, 2.68, 4.27, '#c4b79d')
  k.box(0.065, 1.34, -3.99, 0.132, 2.68, 0.566, '#aea18d')
  for (const x of [1.36, 3.97]) {
    k.at(x, 0.071, -4.03, 0, () => shelves(k, 2.49, '#98866a', stock, 5))
    for (const z of [-1, -3.14]) k.box(x, 2.62, z, 1.27, 0.062, 0.21, 'light:#ffefcf')
  }
  k.at(5.07, 0.071, -2.18, -Math.PI / 2, () => shelves(k, 2.94, '#afa998', stock))
  k.at(1.45, 0.071, -1.79, 0, () => shelves(k, 1.942, '#8a7356', stock, 6))
  goods(k, 0.389, 2.135, 10)
  goods(k, 3.201, 5.11, 12)
  for (const start of [0.567, 3.211]) {
    for (let j = 0; j < 3; j++) {
      const y = 0.526 + j * 0.3
      k.box(start + 0.367, y - 0.008, -0.251, 0.774, 0.024, 0.31, '#9d825b')
      for (let n = 0; n < 4; n++) {
        const u = start + n * 0.184 + 0.092
        k.box(u, y + 0.137, -0.198, 0.166, 0.267, 0.195, stock[(j * 3 + n + 2) % stock.length])
        panel(k, u, y + 0.126, -0.098, 0.14, 0.152, '#d8c38e')
        panel(k, u, y + 0.154, -0.094, 0.116, 0.046, stock[(n * 4 + j + 1) % stock.length])
      }
    }
  }
  for (let row = 0; row < 2; row++)
    for (let i = 0; i < 3; i++) {
      const x = 1.346 + i * 0.173,
        y = 0.617 + row * 0.186
      k.box(x, y, -0.158, 0.165, 0.185, 0.178, white)
      panel(k, x, y + 0.035, -0.065, 0.164, 0.069, '#b4202a')
    }
  for (const x of [1.844, 1.953, 2.062]) {
    cup(k, x, 0.617, -0.135, 0.049, 0.05, 0.184, '#c6a327', 7)
    cup(k, x, 0.745, -0.135, 0.019, 0.049, 0.072, '#c39925', 7)
    cup(k, x, 0.796, -0.135, 0.021, 0.021, 0.035, '#bc3826', 7)
    panel(k, x, 0.616, -0.083, 0.071, 0.084, '#e4e0b3')
  }
  k.box(2.674, 0.079, -0.634, 0.757, 0.016, 0.84, '#494133')
}

function shopfront(k: Kit) {
  k.box(0.15, 1.285, -0.164, 0.3, 2.77, 0.328, ink)
  displayWindow(k, 0.3, 2.207)
  displayWindow(k, 3.08, 5.284)
  // Glazed door recessed between the two windows. Its collision stays closed.
  for (const x of [2.224, 3.063]) k.box(x, 1.013, -0.093, 0.058, 2.13, 0.196, ink)
  norfolkDoor(k, opening(2.644, 0.817, 0.072, 2.094, 0.205), 2.042, white, 0.46, 1.963)
  k.box(2.644, 0.008, -0.094, 0.848, 0.13, 0.221, '#454142')
  k.box(2.644, 2.099, -0.183, 0.874, 0.108, 0.212, ink)
  k.box(2.881, 1.11, -0.103, 0.024, 0.232, 0.028, steel)
  for (const y of [1.009, 1.209]) k.box(2.881, y, -0.144, 0.021, 0.023, 0.084, steel)
  k.box(2.643, 0.293, -0.148, 0.292, 0.049, 0.026, steel)
  fascia(k, 0.302, 5.32)
  blade(k)
  notices(k)
  cards(k, 0.983, 0.765, 3, 3)
  cards(k, 4.573, 1.214, 4, 4)
  k.box(5.381, 1.305, -0.066, 0.223, 2.73, 0.177, 'stock:#decbb2')
  k.at(0, 0, -3.75, -Math.PI / 2, () => {
    k.box(0.188, 1.305, -0.097, 0.38, 2.73, 0.193, 'stock:#ebdec8')
    displayWindow(k, 0.37, 3.424)
    fascia(k, 0.08, 3.427, true)
    cards(k, 2.384, 1.9, 6, 3)
    k.box(1.092, 1.922, -0.26, 1.17, 0.049, 0.063, steel)
    for (let i = 0; i < 5; i++)
      k.box(0.703 + 0.196 * i, 1.26, -0.26, 0.192, 1.29, 0.071, stock[(i + 1) % stock.length])
  })
  shopRoom(k)
}

// Frosted doors at either end of the arcade. The shoulder on the west
// is slightly skewed relative to the front, as on the surveyed outline.
function sideDoor(k: Kit, x: number, w: number) {
  k.box(x, 1.3, 0.018, w, 2.738, 0.078, white)
  for (const [y, h] of [
    [1.307, 1.004],
    [2.19, 0.554],
  ])
    panel(k, x, y, 0.06, w - 0.155, h, 'glass:#45474d')
  k.box(x, 0.071, 0.084, w, 0.033, 0.114, '#a59f91')
  k.box(x - w / 2 + 0.056, 1.035, 0.09, 0.118, 0.034, 0.074, steel)
}

function shop(k: Kit, s: Site) {
  coveredWalk(k, s, true)
  k.at(0, 0, -3.31, 0, () => {
    shopfront(k)
    sideDoor(k, 5.978, 0.993)
  })
  onEdge(k, s.ring[0], s.ring[1], (w) => sideDoor(k, w - 0.657, 1.082))
  if (k.scope === 'district') {
    terrain(k, () => {
      for (let i = 0; i < 40; i++) k.box((i + 0.5) * 0.161, 0.011, -3.217, 0.156, 0.021, 0.189, '#443c39')
      for (let i = 0; i < 24; i++)
        k.box(-0.095, 0.011, -3.139 - (i + 0.5) * 0.161, 0.188, 0.021, 0.156, '#433c3a')
    })
  }
}

export default {
  id: 'w134385096',
  name: 'All Seasons Food',
  aliases: ['4 Norfolk Street', 'All Seasons Afro Caribbean Store'],
  view: [1328.1, -74.85, 1326.49, -82.53, 1.92],
  wall: 'stock:#c6b08a',
  mass(k, b) {
    steppedHome(k, b, 4, shop)
    return true
  },
} satisfies BuildingDetail
