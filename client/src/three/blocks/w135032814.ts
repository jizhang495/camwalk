import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import {
  along,
  apron,
  doorway,
  downpipe,
  elevation,
  fascia,
  glazing,
  gutter,
  iron,
  mainRange,
  masonry,
  opening,
  panel,
  pendant,
  red,
  room,
  run,
  sash,
  slate,
  sooty,
  strip,
  table,
  white,
  wing,
  type Quad,
} from '../regional/millTenisonShops'
import { menuPanel, mezze } from '../regional/millTenisonDisplays'
import { counter } from './displayJoinery'
import type { BuildingDetail } from './types'

// 74 Mill Road, a chemist from 1901 to 1937. Zigzag brick below the gutter, a
// red string and a dark basketwork band run between three white lintels, each
// with a small black fleur-de-lis. Photographed on 25 December 2020.
// https://www.geograph.org.uk/photo/6713675
// https://www.geograph.org.uk/photo/1632843
const brown = '#6f6257',
  black = '#141516',
  gold = '#b98f42'
const eaves = 6.8,
  ridge = 9.0
const datum = 9.98
const bays = [-1.95, -0.08, 1.82]

function lily(k: Kit, x: number, y: number, z: number) {
  const s = (a: number, b: number, c: number, d: number, w: number) =>
    strip(k, x + a, y + b, x + c, y + d, z, w, '#17181a')
  s(0, -0.1, 0, 0.11, 0.028)
  s(-0.06, -0.035, 0.06, -0.035, 0.022)
  for (const d of [-1, 1]) {
    s(d * 0.012, -0.03, d * 0.05, 0.045, 0.024)
    s(d * 0.05, 0.045, d * 0.085, 0.03, 0.022)
    s(d * 0.085, 0.03, d * 0.075, 0.0, 0.018)
    s(0, -0.05, d * 0.04, -0.09, 0.018)
  }
}

function upper(k: Kit, w: number) {
  const holes = bays.map((x) => opening(x, 0.97, 3.95, 5.86, 0.1))
  masonry(k, w, 2.9, eaves, sooty, holes, '#6d675e')
  for (const o of holes) {
    sash(k, o, 1, { head: 0, curtain: 0.5 })
    // Shouldered lintel, painted white across its full height.
    k.box(o.x, 6.09, 0.0, 1.27, 0.4, 0.1, white)
    k.box(o.x, 5.88, 0.0, 1.0, 0.06, 0.09, white)
    lily(k, o.x, 6.1, 0.054)
  }
  // The basketwork only shows between the lintels.
  const stops = [-w / 2, ...bays.flatMap((x) => [x - 0.635, x + 0.635]), w / 2]
  for (let i = 0; i < stops.length; i += 2) {
    const l = stops[i],
      r = stops[i + 1],
      x = (l + r) / 2,
      span = r - l
    k.box(x, 6.09, 0.0, span, 0.25, 0.04, '#33322f')
    const n = Math.round(span / 0.075)
    for (let j = 0; j < n; j++)
      for (const [row, y] of [6.02, 6.09, 6.16].entries())
        k.box(l + ((j + (row % 2 ? 0.75 : 0.25)) / n) * span, y, 0.024, 0.036, 0.05, 0.014, '#6d6a63')
    k.box(x, 5.94, 0.022, span, 0.05, 0.07, '#7a776f')
    k.box(x, 6.25, 0.022, span, 0.045, 0.07, '#5b5953')
  }
  k.box(0, 6.35, 0.022, w, 0.07, 0.06, red)
  // Bricks set on the diagonal give a sawtooth below the gutter.
  const n = Math.round(w / 0.2)
  for (let i = 0; i < n; i++)
    k.box(((i + 0.5) / n - 0.5) * w, 6.47, 0.0, 0.14, 0.13, 0.14, 'stock:#a2aba6', 0, Math.PI / 4)
  k.box(0, 6.6, 0.05, w, 0.13, 0.12, 'stock:#a2aba6')
  gutter(k, w, eaves - 0.05)
  for (const [l, r] of [
    [-w / 2, bays[0] - 0.63],
    [bays[0] + 0.63, bays[1] - 0.63],
    [bays[1] + 0.63, bays[2] - 0.63],
    [bays[2] + 0.63, w / 2],
  ])
    if (r - l > 0.1) k.box((l + r) / 2, 3.88, 0.004, r - l, 0.15, 0.02, red)
  downpipe(k, w / 2 - 0.09, eaves - 0.04, 3.6)
  // Blank illuminated box on the left.
  k.box(-2.92, 4.75, 0.28, 0.11, 1.2, 0.42, '#e3e5e4')
  k.box(-2.92, 5.38, 0.28, 0.13, 0.05, 0.45, '#8f9596')
}

function shop(k: Kit, w: number) {
  const l = -w / 2,
    r = w / 2
  room(k, { l: l + 0.2, r: r - 0.2, depth: 4.92, head: 2.95, tint: '#996849', floor: '#665342' })
  // The three window tables line up with the brass shades. Set the
  // banquette behind them so the food is visible above the stone sill.
  for (const [i, x] of [-0.95, 0.75, 2.39].entries()) {
    table(k, x, -1.03, '#95623b', '#462f24')
    mezze(k, x, -1.03, i === 1 ? '#708f40' : '#f4ead7')
    if (i) pendant(k, x, -1.03, 2.95, 0.75, 'metal:#b99046')
    // Green bottles and two small water glasses at the window tables.
    const neck = x + (i === 1 ? 0.213 : -0.22)
    k.cyl(neck, 0.881, -1.213, 0.045, 0.048, 0.222, '#426546', 7)
    k.cyl(neck, 1.058, -1.213, 0.021, 0.032, 0.132, '#426546', 7)
    panel(k, neck, 0.873, -1.164, 0.057, 0.084, '#f3e5c8')
    for (const side of [-1, 1])
      k.cyl(x + side * 0.246, 0.835, -0.834, 0.043, 0.038, 0.13, 'plateGlass:#e4e8e9', 8)
  }
  // Pierced drum lamp above the first table in the December 2020
  // photograph. Crossed brass strips suggest the intricate fretwork.
  k.at(-0.95, 1.898, -1.03, 0, () => {
    const brass = 'metal:#b48d4b'
    k.cyl(0, 0.598, 0, 0.009, 0.009, 0.908, black, 5)
    k.cyl(0, 0, 0, 0.337, 0.337, 0.289, 'light:#ffd185', 18)
    for (const y of [-0.153, 0.153]) k.cyl(0, y, 0, 0.355, 0.355, 0.018, brass, 18)
    for (let j = 0; j < 18; j++)
      k.at(0, 0, 0, (j * Math.PI) / 9, () => {
        for (const side of [-1, 1]) k.box(0, 0, 0.339, 0.027, 0.353, 0.015, brass, 0, 0, side * 0.552)
      })
  })
  k.box(2.91, 0.252, -3.28, 0.54, 0.454, 2.64, '#66342b')
  for (const z of [-2.47, -3.26, -4.05]) k.box(3.11, 0.76, z, 0.106, 0.562, 0.78, '#985140')
  for (const z of [-2.57, -3.95]) {
    k.box(2.18, 0.744, z, 0.75, 0.052, 0.68, '#aa784b')
    k.cyl(2.18, 0.377, z, 0.057, 0.057, 0.705, iron, 8)
    mezze(k, 2.18, z, '#d8b165')
  }
  // Small open grill behind the service counter.
  k.at(-1.06, 0.025, -3.12, 0, () => counter(k, 3.19, '#61352e', '#e3ceb0'))
  for (const x of [-2.48, -1.39]) menuPanel(k, x, 1.91, -4.87, 1.02, 'light:#c08342')
  k.box(0.31, 0.498, -4.502, 1.98, 0.946, 0.706, 'metal:#a9acaa')
  k.box(0.31, 0.997, -4.502, 2.02, 0.052, 0.72, black)
  k.box(0.31, 2.571, -4.57, 0.741, 0.757, 0.58, '#898278')
  k.box(0.31, 2.079, -4.502, 2.08, 0.228, 0.77, 'metal:#b6afa0')
  k.box(0.31, 1.951, -4.26, 1.86, 0.028, 0.09, 'light:#ffbd76')
  for (let i = 0; i < 8; i++) {
    const x = i * 0.21 - 0.45
    k.rod(x, 1.066, -4.69, x, 1.066, -4.06, 0.011, 'metal:#c2c2bd', 5)
    k.box(x, 1.068, -4.441, 0.122, 0.09, 0.343, i % 2 ? '#ab5035' : '#d88c4b')
    k.box(x, 1.069, -4.35, 0.125, 0.093, 0.042, i % 2 ? '#718542' : '#a4382d')
  }
  for (const x of [1.82, 2.55]) {
    k.box(x, 1.81, -4.88, 0.578, 0.79, 0.044, 'metal:#ab8b55')
    panel(k, x, 1.81, -4.854, 0.472, 0.682, '#455c54')
    k.box(x, 1.81, -4.847, 0.245, 0.245, 0.008, '#e2bd77', 0, 0, Math.PI / 4)
  }
  // Narrow fillets join the existing carved piers to the door and window.
  k.box(-3.147, 1.475, 0.024, 0.104, 2.95, 0.122, brown)
  k.box(-2.1375, 1.475, 0.024, 0.015, 2.95, 0.122, brown)
  k.box(-1.805, 1.475, 0.024, 0.13, 2.95, 0.122, brown)
  const posts = [-1.74, -0.16, 1.56, 3.24]
  doorway(k, -2.62, 0.95, 2.95, brown, { transom: 2.33, kick: 0.35, hand: 1 })
  k.box((posts[0] + posts[3]) / 2, 0.36, 0.02, posts[3] - posts[0], 0.74, 0.16, 'stone:#a08c80')
  // Butt joints between the polished slabs.
  for (const x of [posts[1], posts[2]]) k.box(x, 0.36, 0.1015, 0.008, 0.72, 0.004, '#4b3f38')
  for (const x of [-1.05, 0.72, 2.3]) k.box(x, 0.34, 0.105, 0.21, 0.08, 0.012, '#b59a45')
  for (let i = 0; i < 3; i++)
    run(k, [posts[i], 0.02], [posts[i + 1], 0.02], (s) => {
      glazing(k, s, 0.73, 2.95, brown, { stile: 0.09, rail: 0.07 })
      for (const y of [0.94, 1.22]) panel(k, 0, y, -0.016, s - 0.2, 0.027, '#b2b6ae')
    })
  for (const x of [l + 0.14, -2.0, r - 0.13]) {
    k.box(x, 1.48, 0.04, 0.26, 2.96, 0.16, brown)
    k.box(x, 0.24, 0.05, 0.3, 0.5, 0.2, brown)
    for (const d of [-0.06, 0, 0.06]) panel(k, x + d, 1.7, 0.122, 0.018, 2.1, '#50463e')
  }
  fascia(k, l + 0.03, r - 0.03, 2.95, 3.48, black, { cornice: brown, out: 0.15 })
  k.box(l + 0.06, 3.22, 0.09, 0.1, 0.6, 0.24, brown)
  k.box(r - 0.06, 3.22, 0.09, 0.1, 0.6, 0.24, brown)
  const letter = { font: 'Arial,sans-serif', weight: 700, border: false, pixelsPerMetre: 340 }
  k.sign(-0.35, 3.21, 0.212, 2.15, 0.4, 'SAMAAN', 'transparent', gold, 0, {
    ...letter,
    height: 0.84,
    tracking: 0.03,
  })
  k.sign(1.62, 3.15, 0.212, 1.55, 0.22, 'RESTAURANT', 'transparent', gold, 0, {
    ...letter,
    height: 0.8,
    tracking: 0.05,
  })
  k.sign(-3.12, 3.12, 0.212, 0.24, 0.17, '74', 'transparent', '#e9e7e1', 0, { ...letter, height: 0.86 })
  // Drop outline beside the name.
  for (const s of [-1, 1])
    for (const [a, b, c, d] of [
      [0, 0.19, 0.1, 0.03],
      [0.1, 0.03, 0.12, -0.07],
      [0.12, -0.07, 0.07, -0.15],
      [0.07, -0.15, 0, -0.17],
    ])
      strip(k, -1.72 + s * a, 3.22 + b, -1.72 + s * c, 3.22 + d, 0.214, 0.018, gold)
  for (const x of [-1.8, 0, 1.7]) {
    k.rod(x, 3.5, 0.2, x, 3.74, 0.34, 0.012, 'metal:#b49a5c', 6)
    k.rod(x, 3.74, 0.34, x, 3.6, 0.45, 0.012, 'metal:#b49a5c', 6)
    k.cyl(x, 3.52, 0.46, 0.04, 0.1, 0.1, 'metal:#c9a95d', 12)
    k.ball(x, 3.46, 0.46, 0.085, 0.05, 0.085, 'metal:#d4b468')
  }
  k.box(-2.62, 0.02, 0.16, 1.1, 0.05, 0.12, iron)
}

const model: BuildingDetail = {
  id: 'w135032814',
  name: 'Samaan Restaurant',
  aliases: ['74 Mill Road', 'Samaan'],
  view: [1289, 398.55, 1284.9, 404.85, 3.5],
  wall: sooty,
  roof: slate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    const main: Quad = [p[1], p[2], p[3], along(p[1], p[0], 8.43)]
    const up = datum - foundationLevel(site)
    mainRange(k, site, main, {
      eaves: eaves + up,
      ridge: ridge + up,
      wall: sooty,
      rear: [opening(1.6, 0.85, 4.2, 5.7, 0.1)],
    })
    // Raised verge above the slates of 72.
    elevation(k, site, p[2], p[3], (w) => {
      const rise = ridge - eaves,
        slope = Math.hypot(w / 2, rise)
      for (const s of [-1, 1])
        k.box(
          (s * w) / 4,
          eaves + up + rise / 2 + 0.05,
          -0.09,
          slope + 0.1,
          0.13,
          0.24,
          'stock:#a2aba6',
          0,
          0,
          -s * Math.atan2(rise, w / 2)
        )
    })
    wing(k, site, [main[3], p[4], p[5], p[0]], {
      eaves: 3.6,
      ridge: 4.8,
      brick: sooty,
      form: 'left',
      lights: [[[0.6, 0.95, 0.9, 1.2]], [[0.9, 0.95, 0.8, 1.2]]],
      doors: [-0.8],
    })
    elevation(k, site, p[1], p[2], (w) => {
      k.at(0, up, 0, 0, () => upper(k, w))
      shop(k, w)
    })
    apron(k, site, p[1], p[2], 'w1530338643')
    return true
  },
}
export default model
