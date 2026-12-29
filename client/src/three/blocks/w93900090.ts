import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { inscription, paintedLine } from '../regional/millLettering'
import { taproom } from './kingStreetTaproom'

const green = '#1d3735'
const black = 'enamel:#24292a'
const tile = 'paintedStock:#204240'
const brass = 'metal:#b49b62'
const sides = [-1, 1]
const letters = { font: 'Arial,sans-serif', weight: 900, height: 1.16, tracking: 0.35 }

// The March 2026 repaint runs round the corner. "KING" faces Malcolm Street.
function upper(k: Kit, w: number, h: number, side: boolean) {
  const band = h - 2.64
  k.box(w / 2, h - 0.1, 0.047, w, 0.2, 0.12, 'castConcrete:#786e61')
  k.box(w / 2, band, 0.013, w, 1.42, 0.033, 'paintedStock:#392f2c')
  for (const s of sides) k.box(w / 2, band + s * 0.687, 0.032, w, 0.047, 0.01, '#c6b9a2')
  // Painted capitals on the brickwork. Space the strokes independently
  // of the smaller fascia below so the name spans both street elevations.
  const ink = '#c7bca9'
  if (side) inscription(k, w - 2.96, band, 0.04, 1.15, 'KING', ink, false, 10.23)
  else {
    const line = 'STREET BREWHOUSE'
    for (const [i, ch] of [...line].entries()) {
      const x = ((i + 0.5) * w) / line.length
      if (ch === 'W') paintedLine(k, x, band, 0.04, 0.834, 0.993, ch, ink)
      else inscription(k, x, band, 0.04, 1.15, ch, ink)
    }
  }
  for (const i of side ? [0] : [0, 1, 2, 3, 4]) {
    for (const y of [band - 1.25, band + 1.25]) {
      if ((side && y < band) || (!side && (y < band ? i === 2 : i > 2))) continue
      const x = side ? 3.05 : ((i + 0.5) * w) / 5
      const width = side ? 4.56 : w / 5 - 0.35
      k.box(x, y, 0.04, width + 0.1, 0.98, 0.109, black)
      for (let j = 0; j < 5; j++) {
        const blank = side ? j === 2 : (i === 1 && j === 0) || (i === 2 && j === 4)
        k.box(
          x + ((j - 2) * width) / 5,
          y,
          0.1,
          width / 5 - 0.073,
          0.813,
          0.035,
          blank ? '#424849' : 'glass:#515660'
        )
      }
      k.box(x, y - 0.49, 0.08, width + 0.16, 0.06, 0.188, black)
    }
  }
  const x = side ? 4.56 : w / 2
  k.box(x, 4.06, 0.079, 0.109, 1.23, 0.18, black)
  k.cyl(x, 4.1, 0.713, 0.614, 0.614, 0.109, green, 24, 0, 0, Math.PI / 2)
  for (const s of sides) {
    k.cyl(x + s * 0.054, 4.1, 0.713, 0.547, 0.547, 0.018, '#efe2bd', 24, 0, 0, Math.PI / 2)
    const lines = side ? ['KING STREET', 'BREW HOUSE'] : ['BREW']
    for (const [i, line] of lines.entries())
      k.sign(
        x + s * 0.065,
        side ? 4.19 - i * 0.18 : 4.1,
        0.713,
        0.953,
        side ? 0.148 : 0.286,
        line,
        'transparent',
        green,
        (s * Math.PI) / 2,
        letters
      )
  }
}

// One continuous opening per folding run. The rails and the two door
// leaves frame a single sheet of glass visible from either side.
function joinery(k: Kit, left: number, right: number, n: number, door = false) {
  const width = right - left
  const mid = (left + right) / 2
  const sill = door ? 0.16 : 1.06
  const finish = door ? 'weatheredOak:#865333' : green
  k.box(mid, (sill + 2.76) / 2, 0, width, 2.76 - sill, 0.014, 'plateGlass:#a3b5b7')
  for (let i = 0; i <= n; i++)
    k.box(left + (i * width) / n, 1.445, 0, 0.068, 2.69, 0.104, i === 0 || i === n ? green : finish)
  for (const y of [sill, 2.255, 2.73]) k.box(mid, y, 0, width, 0.085, 0.125, finish)
  if (door) {
    k.box(mid, 1.043, 0, width, 0.158, 0.129, finish)
    for (const s of n === 1 ? [1] : sides) {
      const x = n === 1 ? right - 0.137 : mid + s * 0.094
      for (const f of sides) {
        k.rod(x, 1.08, f * 0.137, x, 1.56, f * 0.137, 0.019, brass)
        for (const y of [1.106, 1.529]) k.box(x, y, f * 0.09, 0.029, 0.027, 0.104, brass)
      }
    }
  } else {
    k.box(mid, 0.553, 0, width, 0.994, 0.07, green)
    for (let j = 0; j < n; j++) {
      const x = left + ((j + 0.5) * width) / n
      k.box(x, 0.574, 0.048, width / n - 0.143, 0.782, 0.043, '#29423c')
      k.box(x, 2.49, 0, 0.038, 0.474, 0.051, green)
    }
  }
}

function planter(k: Kit, x: number, width: number) {
  k.box(x, 0.36, 0.215, width, 0.67, 0.423, 'weatheredOak:#5c4333')
  const n = Math.round(width / 0.32)
  for (let i = 0; i < n; i++)
    k.ball(
      x + width * ((i + 0.5) / n - 0.5),
      0.743 + 0.064 * Math.cos(i * 4),
      0.214,
      0.234,
      0.169,
      0.19,
      i % 2 ? '#515e37' : '#354730'
    )
}

function malcolm(k: Kit, w: number) {
  const end = w - 4.98
  k.box(end / 2, 1.39, 0.03, end, 2.78, 0.09, 'paintedStock:#25403f')
  // Simplified white and ochre brewing-vessel diagram on the blind wall.
  for (const [i, x] of [0.695, 1.39, 3.09, 3.836, 4.582].entries()) {
    const y = 1.31 + 0.24 * Math.sin(i * 4)
    const c = i % 2 ? '#d4a764' : '#e4d9be'
    k.box(x, y, 0.085, 0.56, 0.87, 0.014, c)
    k.box(x, y, 0.096, 0.49, 0.78, 0.012, green)
    for (const s of sides) {
      k.rod(x + s * 0.216, y - 0.423, 0.092, x + s * 0.216, 0.36, 0.092, 0.018, c, 5)
      k.rod(x + s * 0.272, y + s * 0.424, 0.092, x, y + s * 0.573, 0.092, 0.019, c, 5)
    }
    k.box(x, (2.35 + y + 0.57) / 2, 0.092, 0.04, 2.35 - y - 0.57, 0.02, c)
    k.box(x, y, 0.104, 0.41, i % 2 ? 0.68 : 0.35, 0.018, c)
  }
  for (const y of [0.36, 2.35]) k.box(2.63, y, 0.093, 3.97, 0.037, 0.023, '#e4d9be')
  const board = 2.22
  k.box(board, 1.47, 0.122, 0.94, 1.29, 0.121, black)
  k.box(board, 2.123, 0.145, 1.12, 0.084, 0.215, black)
  k.sign(board, 1.866, 0.19, 0.755, 0.231, 'MENU', 'transparent', '#f7e0a5', 0, { tracking: 0.1 })
  for (let i = 0; i < 6; i++)
    k.box(board, 1.625 - i * 0.12, 0.186, i % 2 ? 0.52 : 0.704, 0.028, 0.012, '#b6b2a2')
  joinery(k, end, w - 2.55, 5)
  planter(k, end - 0.23, 0.43)
}

// Distances are measured east from the southwest corner. The licence
// plan shows a diagonal main entrance and a second exit by the stair.
function king(k: Kit, w: number) {
  k.box(0.25, 1.4, -0.25, 0.515, 2.9, 0.515, tile)
  k.at(1.275, 0, -1.275, -Math.PI / 4, () => {
    const end = 2.55 / Math.SQRT2
    joinery(k, -end, -0.82, 2)
    joinery(k, -0.82, 0.82, 2, true)
    joinery(k, 0.82, end, 2)
  })
  joinery(k, 2.55, 4.53, 4)
  joinery(k, 4.53, 9.09, 6)
  joinery(k, 13.64, 18.19, 6)
  joinery(k, 18.19, w, 6)
  for (const x of [4.53, 9.09, 13.64, 18.19, w - 0.17]) k.box(x, 1.39, 0, 0.34, 2.82, 0.4, tile)
  for (const x of [6.81, 15.915, 20.46]) {
    k.box(x, 2.958, 0.197, 4.185, 0.18, 0.418, green)
    for (const s of sides) k.cyl(x + 1.23 * s, 2.784, 0.221, 0.115, 0.095, 0.138, 'light:#ffd28c', 8)
    planter(k, x, 4.031)
  }
  k.sign(11.36, 3.123, 0.195, 4.336, 0.397, 'KING STREET BREW HOUSE', 'transparent', '#8d6041', 0, {
    ...letters,
    raised: true,
    tracking: 0.055,
  })
  // Recessed stair and fire exit. Leave a view into the room at the right.
  k.box(9.17, 1.43, -0.86, 0.166, 2.76, 1.72, tile)
  k.box(13.55, 1.43, -0.86, 0.166, 2.76, 1.72, tile)
  k.box(10.73, 1.43, -1.62, 3.03, 2.71, 0.151, green)
  for (let i = 0; i < 11; i++)
    k.box(9.45 + i * 0.244, 0.2 + i * 0.099, -0.855, 0.244, 0.18 + i * 0.198, 1.238, 'weatheredOak:#684536')
  k.rod(9.4, 1.12, -0.188, 11.42, 2.743, -0.188, 0.04, brass)
  for (let i = 0; i < 4; i++) k.box(9.45 + i * 0.61, 0.69 + i * 0.495, -0.22, 0.043, 0.931, 0.043, black)
  k.box(12.165, 1.39, -0.843, 0.175, 2.78, 1.658, green)
  k.at(12.86, 0, -1.6, 0, () => joinery(k, -0.62, 0.62, 1, true))
  taproom(k, w)
}

export default {
  id: 'w93900090',
  name: 'King Street Brew House',
  aliases: ['The Cambridge Brew House', 'King Street Brewhouse', '1 King Street'],
  view: [324, -372, 327, -379.2, 3.2],
  wall: 'stock:#c9b69a',
  shopOpenings: [
    { from: [317.59, -379.37], to: [340.32, -378.97], head: 2.76 },
    { from: [317.78, -389.68], to: [317.59, -379.37], head: 2.76, span: [0.516, 1] },
  ],
  facade(k, { w, h, yaw }) {
    const side = Math.sin(yaw) < -0.94 && w > 9
    if (!side && Math.cos(yaw) <= 0.94) return false
    k.at(-w / 2, 0, 0, 0, () => {
      upper(k, w, h, side)
      k.box(w / 2, 2.9, 0.052, w, 0.335, 0.242, green)
      k.box(w / 2, -0.078, -0.068, w, 0.403, 0.146, green)
      if (side) malcolm(k, w)
      else king(k, w)
    })
    return true
  },
} satisfies BuildingDetail
