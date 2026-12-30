import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import {
  apron,
  corbels,
  cornerRow,
  dark,
  doorway,
  downpipe,
  elevation,
  fascia,
  glazing,
  gutter,
  limed,
  mainRange,
  masonry,
  opening,
  panel,
  pendant,
  pointedConsole,
  quad,
  room,
  run,
  slate,
  table,
  threshold,
  type Point,
  type Quad,
} from '../regional/millTenisonShops'
import { planter } from '../regional/millTenisonDisplays'
import type { BuildingDetail } from './types'

// 84 Mill Road. A square boxed oriel with coloured top lights over the best
// surviving old shopfront in the row: pointed consoles, leaded transoms and
// a chequered lobby. It stood empty in the December 2020 view. The café on
// the map has no dated photograph of its sign, so the board is left blank.
// https://www.geograph.org.uk/photo/6713646
// https://www.geograph.org.uk/photo/1632839
const cream = '#e7e4da',
  shade = '#a5a196'
const { datum, eaves, ridge } = cornerRow

function boxOriel(k: Kit) {
  const w = 2.1,
    out = 0.6,
    paint = '#eeebe2'
  const glass = ['#74604a', '#56685e', '#7d4c3f', '#62747a', '#8a7a52', '#4f5a58']
  // The front and each return share the same rails.
  const side = (span: number, lights: number) => {
    k.box(0, 4.67, -0.03, span - 0.14, 1.24, 0.03, dark)
    panel(k, 0, 4.67, -0.012, span - 0.16, 1.2, '#b9b6ab')
    const folds = Math.round(span / 0.13)
    for (let i = 0; i < folds; i++)
      panel(k, ((i + 0.5) / folds - 0.5) * (span - 0.2), 4.67, -0.009, 0.045, 1.2, '#a9a699')
    for (const y of [4.02, 5.32, 5.87]) k.box(0, y, 0, span, 0.08, 0.08, paint)
    for (const s of [-1, 1]) k.box(s * (span / 2 - 0.04), 4.95, 0, 0.09, 1.9, 0.09, paint)
    k.box(0, 6.12, 0, span, 0.44, 0.05, paint)
    for (let i = 1; i < span / 0.2; i++) panel(k, -span / 2 + i * 0.2, 6.12, 0.027, 0.012, 0.42, shade)
    const pitch = (span - 0.1) / lights
    for (let i = 0; i < lights; i++) {
      const x = (i - (lights - 1) / 2) * pitch,
        u = pitch - 0.13
      panel(k, x, 5.6, -0.02, u, 0.44, '#232527')
      const n = Math.max(2, Math.round(u / 0.08))
      for (let c = 0; c < n; c++)
        for (let r = 0; r < 5; r++)
          panel(
            k,
            x + ((c + 0.5) / n - 0.5) * u,
            5.6 + ((r + 0.5) / 5 - 0.5) * 0.44,
            -0.016,
            u / n - 0.012,
            0.076,
            'glass:' + glass[(c * 5 + r * 3 + i) % 6]
          )
      if (i) k.box(x - pitch / 2, 5.6, 0, 0.13, 0.5, 0.08, paint)
    }
  }
  k.at(0, 0, out, 0, () => side(w, 4))
  for (const s of [-1, 1]) k.at((s * w) / 2, 0, out / 2, (s * Math.PI) / 2, () => side(out, 1))
  // Boarded apron raking back to the wall.
  const y = 3.98,
    foot = 3.74
  const a: Point = [-w / 2 - 0.06, y, out + 0.06],
    b: Point = [w / 2 + 0.06, y, out + 0.06],
    c: Point = [w / 2 - 0.12, foot, 0.3],
    d: Point = [-w / 2 + 0.12, foot, 0.3]
  quad(k, d, c, b, a, '#b8b5ab')
  for (let i = 1; i < 18; i++) {
    const t = i / 18
    k.rod(
      d[0] + (c[0] - d[0]) * t,
      foot + 0.005,
      0.304,
      a[0] + (b[0] - a[0]) * t,
      y - 0.005,
      out + 0.062,
      0.006,
      shade,
      4
    )
  }
  quad(k, [-w / 2 + 0.12, foot, 0], [w / 2 - 0.12, foot, 0], c, d, '#8c897f')
  k.tri(b, c, [w / 2 + 0.06, y, 0], '#a8a59b')
  k.tri(c, [w / 2 - 0.12, foot, 0], [w / 2 + 0.06, y, 0], '#a8a59b')
  k.tri(d, a, [-w / 2 - 0.06, y, 0], '#a8a59b')
  k.tri([-w / 2 + 0.12, foot, 0], d, [-w / 2 - 0.06, y, 0], '#a8a59b')
  k.box(0, 4.0, out / 2, w + 0.12, 0.05, out + 0.12, paint)
  // Dark hood, with slates carried down from the main roof over it.
  k.box(0, 6.42, out / 2 + 0.02, w + 0.22, 0.16, out + 0.16, '#26282b')
  const l = -w / 2 - 0.13,
    r = -l,
    front = out + 0.12
  quad(k, [l, 6.5, front], [r, 6.5, front], [r, 7.05, -0.42], [l, 7.05, -0.42], slate, ([x, , z]) => [x, z])
  k.tri([r, 6.5, front], [r, 6.5, -0.42], [r, 7.05, -0.42], '#3a3b3e')
  k.tri([l, 6.5, -0.42], [l, 6.5, front], [l, 7.05, -0.42], '#3a3b3e')
}

// Unsigned filter bar. Coffee equipment interpreted from the café
// account, keeping the display well behind the splayed doorway.
// https://caffeinehunter.com/shop/cambridge-rubiaceae-doms-coffee/
function coffeeBar(k: Kit) {
  const steel = 'metal:#b9b9ab'
  const iron = '#302d2c'
  const oak = '#ad8151'
  const bean = '#503327'
  k.box(0.06, 0.501, -3.22, 3.27, 0.952, 0.624, '#644632')
  k.box(0.06, 1.014, -3.22, 3.34, 0.074, 0.696, oak)
  for (const x of [-1.488, -0.452, 0.585, 1.621]) k.box(x, 0.528, -2.892, 0.046, 0.867, 0.032, oak)
  // Open cake stand, with a lower tray of loaf slices.
  for (const x of [-1.411, -0.609]) k.box(x, 1.267, -3.184, 0.026, 0.432, 0.386, steel)
  for (const [i, y] of [1.067, 1.273, 1.479].entries()) {
    k.box(-1.01, y, -3.184, 0.776, 0.032, 0.39, cream)
    if (i === 2) continue
    for (const x of [-1.252, -1.01, -0.768]) {
      k.box(x, y + 0.06, -3.153, 0.177, 0.088, 0.156, i ? bean : '#c68b46')
      k.box(x, y + 0.116, -3.153, 0.181, 0.024, 0.159, i ? '#dca789' : bean)
    }
  }
  // Espresso group heads, handles and cups.
  k.box(0.119, 1.136, -3.25, 0.691, 0.17, 0.434, steel)
  k.box(0.119, 1.314, -3.392, 0.681, 0.186, 0.146, iron)
  k.box(0.119, 1.478, -3.25, 0.748, 0.142, 0.434, steel)
  panel(k, 0.119, 1.478, -3.029, 0.275, 0.068, '#79412b')
  for (const side of [-1, 1]) {
    const x = 0.119 + side * 0.143
    k.cyl(x, 1.37, -3.17, 0.064, 0.047, 0.074, iron, 8)
    k.rod(x, 1.346, -3.151, x + side * 0.087, 1.334, -2.97, 0.015, iron, 5)
    for (let i = 0; i < 2; i++) k.cyl(x, 1.609 + i * 0.083, -3.244, 0.066, 0.043, 0.12, cream, 8)
  }
  // A black gooseneck kettle and a porcelain filter over a pot.
  k.cyl(0.777, 1.173, -3.158, 0.079, 0.118, 0.244, iron, 10)
  k.cyl(0.777, 1.303, -3.158, 0.095, 0.095, 0.016, iron, 10)
  k.rod(0.85, 1.104, -3.158, 0.96, 1.113, -3.158, 0.013, iron)
  k.rod(0.96, 1.113, -3.158, 1.02, 1.329, -3.158, 0.013, iron)
  k.rod(1.02, 1.329, -3.158, 1.08, 1.35, -3.158, 0.013, iron)
  k.cyl(1.302, 1.137, -3.158, 0.065, 0.099, 0.172, bean, 9)
  k.cyl(1.302, 1.291, -3.158, 0.107, 0.042, 0.136, cream, 9)
  for (const y of [1.48, 2.043]) {
    k.box(0, y, -4.303, 3.51, 0.045, 0.275, oak)
    for (let i = -4; i <= 4; i++) {
      const x = i * 0.39
      if (Math.abs(i) === 4) planter(k, x, y + 0.023, -4.298, 0.104, i + 6)
      else {
        k.box(x, y + 0.151, -4.29, 0.201, 0.256, 0.118, '#bb8156')
        k.box(x, y + 0.289, -4.29, 0.207, 0.037, 0.049, bean)
        panel(k, x, y + 0.163, -4.226, 0.114, 0.127, i % 2 ? '#789253' : cream)
      }
    }
  }
}

function shop(k: Kit, w: number) {
  const l = -w / 2 + 0.24,
    r = w / 2 - 0.24
  room(k, { l, r, depth: 4.47, head: 3.02, tint: '#aa9f84', floor: '#7b6852' })
  coffeeBar(k)
  table(k, -1.113, -1.677)
  k.cyl(-1.14, 0.787, -1.65, 0.111, 0.091, 0.034, cream, 10)
  k.cyl(-1.14, 0.854, -1.65, 0.078, 0.049, 0.1, cream, 10)
  k.cyl(-1.14, 0.904, -1.65, 0.064, 0.064, 0.007, '#573427', 10)
  for (const x of [-1.073, 0.874]) pendant(k, x, -2.598, 3.02, 0.748, '#426558')
  // The 2020 photo shows broad leaves almost up to the transom.
  // Reserve that height for the plant on the left, clear of the bar.
  k.box(-0.977, 0.53, -0.329, 2.186, 0.06, 0.588, '#9b784b')
  for (const [i, x] of [-1.743, -1.25, -0.717, -0.21].entries())
    planter(k, x, 0.56, -0.329, [0.164, 0.112, 0.196, 0.114][i], [1, 3, 6, 7][i], [1.34, 0, 0.475, 0][i])
  const light = (s: number) => {
    k.box(0, 0.22, 0, s, 0.46, 0.13, '#d5d2c7')
    k.box(0, 0.06, 0.01, s, 0.12, 0.14, '#2f2f2e')
    glazing(k, s, 0.46, 2.5, cream, { stile: 0.055, rail: 0.06 })
    // Rows of small leaded panes over the plate glass.
    panel(k, 0, 2.76, -0.01, s, 0.48, 'plateGlass:#83969b')
    for (const y of [2.52, 3.0]) k.box(0, y, 0, s, 0.05, 0.1, cream)
    const n = Math.max(2, Math.round(s / 0.13))
    for (let i = 1; i < n; i++) panel(k, (i / n - 0.5) * s, 2.76, 0.007, 0.014, 0.46, '#a3a69f')
    for (const y of [2.64, 2.76, 2.88]) panel(k, 0, y, 0.0075, s, 0.012, '#a3a69f')
  }
  const depth = -1.12
  run(k, [l, 0.02], [0.12, 0.02], light)
  run(k, [0.12, 0.02], [0.42, depth], light)
  run(k, [1.36, depth], [1.6, 0.02], light)
  run(k, [1.6, 0.02], [r, 0.02], light)
  doorway(k, 0.89, 0.94, 3.0, cream, { transom: 2.45, kick: 0.6, z: depth })
  threshold(k, 0.12, 1.6, 0.045)
  // Black and white tiles, laid square to the pavement.
  const step = 0.151
  for (let i = 0; i < 10; i++)
    for (let j = 0; j < 8; j++) {
      const x = 0.12 + i * step,
        z = 0.02 - j * 0.143
      const t = j / 8
      if (x < 0.12 + 0.3 * t || x + step > 1.6 - 0.24 * t) continue
      quad(
        k,
        [x, 0.034, z],
        [x + step, 0.034, z],
        [x + step, 0.034, z - 0.143],
        [x, 0.034, z - 0.143],
        (i + j) % 2 ? '#e2dfd5' : '#2b2b2b'
      )
    }
  quad(k, [0.12, 0.03, 0.02], [1.6, 0.03, 0.02], [1.36, 0.03, depth], [0.42, 0.03, depth], '#77746c')
  quad(k, [0.12, 2.99, 0.02], [0.42, 2.99, depth], [1.36, 2.99, depth], [1.6, 2.99, 0.02], '#d8d5cb')
  for (const s of [-1, 1]) pointedConsole(k, s * (w / 2 - 0.12), 0.23, '#ecebe5', shade)
  fascia(k, l - 0.01, r + 0.01, 3.02, 3.56, cream, { out: 0.12, cornice: '#dcd9cf' })
}

const model: BuildingDetail = {
  id: 'w135032820',
  name: '84 Mill Road',
  view: [1312.95, 414.1, 1309, 420.4, 3.5],
  wall: limed,
  roof: slate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    const [a, b]: Vec2[] = [p[1], p[2]]
    const main: Quad = [a, b, p[3], p[0]]
    const up = datum - foundationLevel(site)
    mainRange(k, site, main, {
      eaves: eaves + up,
      ridge: ridge + up,
      wall: limed,
      rear: [
        opening(-1, 0.85, 4.3, 5.7, 0.1),
        opening(1.1, 0.85, 4.3, 5.7, 0.1),
        opening(1.1, 0.95, 0.95, 2.3, 0.1),
      ],
    })
    elevation(k, site, a, b, (w) => {
      k.at(0, up, 0, 0, () => {
        masonry(k, w, 2.95, eaves, limed, [], '#b7b3a7')
        boxOriel(k)
        corbels(k, [-1.42, 1.42], 6.56, limed, 0.42, 0.25)
        k.box(0, 6.62, 0.025, w, 0.14, 0.08, limed)
        for (const s of [-1, 1]) {
          const span = (w - 2.36) / 2
          k.at(s * (w / 2 - span / 2), 0, 0, 0, () => gutter(k, span, eaves - 0.04))
        }
        downpipe(k, w / 2 - 0.12, eaves - 0.04, 3.7, '#d9d8d2')
        k.box(1.62, 4.95, 0.04, 0.17, 0.3, 0.09, '#e0dcc9')
      })
      shop(k, w)
    })
    apron(k, site, a, b, 'w1530338643')
    return true
  },
}
export default model
