import type { Kit } from '../kit'
import {
  doorway,
  fascia,
  gabledPier,
  glazing,
  pendant,
  panel,
  quad,
  run,
  room,
  threshold,
} from '../regional/millTenisonShops'
import { terraceShop } from '../regional/millTenisonTerrace'
import { counter, shelves } from './displayJoinery'
import type { BuildingDetail } from './types'

// 90 Mill Road. Bright red joinery, pleated red curtains and a door set back
// beside an angled window. Views of December 2009, December 2020 and the
// June 2021 watercolour agree on the arrangement.
// https://www.geograph.org.uk/photo/6713632
// https://www.geograph.org.uk/photo/1632836
// https://capturingcambridge.org/wp-content/uploads/2023/12/Mill-Road-South-Side.pdf#page=73
const scarlet = 'enamel:#d12d38',
  deep = '#7f1820',
  cloth = ['#8f2733', '#7c1f2b', '#99303b']
const door: [number, number] = [-2.18, -0.98],
  corner = -0.96

// Draw back the red curtains of the Christmas photograph for the shop display.
function curtains(k: Kit, w: number) {
  const n = Math.round(w / 0.085)
  for (let i = 0; i < n; i++) {
    const a = (i / n - 0.5) * w,
      b = ((i + 1) / n - 0.5) * w
    const u = -0.13 + (i % 2 ? 0.035 : 0),
      v = -0.13 + (i % 2 ? 0 : 0.035)
    quad(k, [a, 0.5, u], [b, 0.5, v], [b, 2.8, v], [a, 2.8, u], cloth[(i * 7) % 3])
  }
}

// Wine at the front, craft beers farther back. Case sizes and the position
// of the counter are estimates.
// https://cambridgefoodies.me.uk/2022/02/15/bacchanalia-mill-road/
function wine(k: Kit, width: number, n: number, row: number) {
  const foil = ['#ae403d', '#e6bf6b', '#43363a', '#b7a487']
  const labels = ['#f5e0b5', '#d99669', '#efe9d9', '#b6a88c']
  for (let i = 0; i < n; i++) {
    const group = (Math.floor(i / 3) + row) % 4,
      x = ((i + 0.5) / n - 0.5) * width,
      h = group === 2 ? 0.18 : 0.205,
      tint = ['#293827', '#53342b', '#485732', '#232c2c'][group]
    k.cyl(x, h / 2, 0, 0.045, 0.045, h, tint, 6)
    k.cyl(x, h + 0.02, 0, 0.017, 0.045, 0.04, tint, 6)
    k.cyl(x, h + 0.08, 0, 0.017, 0.017, 0.08, foil[group], 6)
    panel(k, x, h * 0.49, 0.046, 0.062, 0.095, labels[group])
    panel(k, x, h * 0.56, 0.048, 0.044, 0.013, foil[group])
    if (n === 5) {
      panel(k, x, h * 0.41, 0.048, 0.029, 0.005, '#633b35')
      panel(k, x - 0.016, h * 0.79, 0.044, 0.007, 0.057, '#afb59b')
    }
  }
}

function merchant(k: Kit) {
  const timber = '#805338',
    pine = '#bd9363'
  // Small open pine cases on two raised stacks. Stagger them to leave
  // an uninterrupted view in from the angled return.
  for (const [i, x] of [-0.28, 0.47].entries()) {
    const base = 0.945 + i * 0.18
    k.at(x, base, -0.58 - i * 0.23, i ? -0.23 : 0.1, () => {
      k.box(0, (0.025 - base) / 2, 0, 0.635, base - 0.025, 0.44, timber)
      for (let j = 0; j < 3; j++) {
        const y = -base * ((j + 0.5) / 3)
        k.box(0, y, 0.226, 0.61, base / 3 - 0.032, 0.018, pine)
        panel(k, 0, y, 0.239, 0.16, 0.052, '#4c3629')
      }
      k.box(0, 0.057, 0.208, 0.64, 0.114, 0.022, pine)
      k.box(0, 0.057, -0.213, 0.64, 0.114, 0.022, pine)
      k.box(0.096, 0.028, 0.224, 0.171, 0.1, 0.008, '#f6ebce')
      panel(k, 0.093, 0.047, 0.23, 0.125, 0.009, '#74332b')
      panel(k, 0.093, 0.016, 0.23, 0.076, 0.013, '#493831')
      for (const s of [-1, 1]) k.box(s * 0.31, 0.073, -0.012, 0.02, 0.146, 0.415, pine)
      for (const j of [0, 1]) k.at(0, 0, 0.11 - 0.19 * j, 0, () => wine(k, 0.59, 5, 2 * i + j))
    })
  }
  k.at(1.55, 0.025, -1.64, 0, () => counter(k, 1.82, '#633826', pine))
  k.at(-1.52, 0.025, -3.68, 0, () =>
    shelves(k, 2.62, '#544234', ['#685443', '#d79047', '#764a43', '#688383', '#a99e58'], 5)
  )
  for (const x of [-1.46, 0.97]) pendant(k, x, -1.42, 2.84, 0.62, '#805338')
  // A dark-backed rack behind the till, with cupboards below.
  k.box(1.02, 0.49, -3.65, 2.34, 0.93, 0.43, timber)
  k.box(1.02, 1.55, -3.83, 2.34, 1.19, 0.07, '#483632')
  for (const x of [-0.115, 2.155]) k.box(x, 1.55, -3.61, 0.07, 1.19, 0.36, timber)
  k.box(1.02, 2.16, -3.61, 2.41, 0.04, 0.369, pine)
  for (let j = 0; j < 3; j++) {
    const y = 0.97 + j * 0.38
    k.box(1.02, y, -3.61, 2.2, 0.042, 0.36, timber)
    k.at(1.02, y + 0.021, -3.51, 0, () => wine(k, 2.12, 15, j))
    for (const u of [-2, -1, 0, 1, 2]) panel(k, 1.02 + u * 0.424, y, -3.425, 0.128, 0.036, '#f1e7cc')
  }
}

const model: BuildingDetail = {
  id: 'w135028960',
  name: 'Bacchanalia',
  aliases: ['90 Mill Road', 'Bacchanalia Mill Road'],
  view: [1337.5, 429.15, 1333.5, 435.5, 3.4],
  ...terraceShop(
    {
      front: 1,
      single: -2,
      triple: 0.9,
      frame: '#30363a',
      dormer: ['#2b2e31', '#2e3134'],
      stacks: ['right'],
      pots: [5, 1],
      rear: (site, main) => [main[3], main[2], site.points[4], site.points[0]],
      form: 'gable',
      rearLights: [
        [
          [-1.5, 0.95, 0.9, 1.25],
          [1.3, 0.95, 0.9, 1.25],
        ],
      ],
    },
    (k, w) => {
      const l = -w / 2 + 0.2,
        r = w / 2 - 0.34
      room(k, { l, r: r + 0.05, depth: 3.9, head: 2.84, skew: 0.16, tint: '#ae896d', floor: '#73553a' })
      merchant(k)
      const front = (span: number) => {
        const fold = span * 0.16
        for (const s of [-1, 1]) k.at((s * (span - fold)) / 2, 0, 0, 0, () => curtains(k, fold))
        k.box(0, 0.19, -0.05, span, 0.38, 0.14, '#23211f')
        k.box(0, 0.42, 0.02, span + 0.06, 0.13, 0.2, scarlet)
        glazing(k, span, 0.48, 2.84, scarlet, { stile: 0.06, rail: 0.06 })
      }
      run(k, [corner, 0], [r, 0], front)
      run(k, door, [corner, 0], (span) => {
        front(span)
        // The small white notice on the angled glass, clear of the curtain.
        panel(k, -0.41, 1.47, -0.038, 0.274, 0.31, '#eee8d4')
        for (let i = 0; i < 5; i++)
          panel(k, -0.41, 1.575 - i * 0.043, -0.034, i ? 0.169 : 0.135, i ? 0.009 : 0.017, '#685946')
      })
      // The slender posts are picked out in white.
      for (const x of [corner, 0.83]) k.cyl(x, 1.66, 0.045, 0.028, 0.028, 2.36, '#efebe2', 8)
      k.cyl(door[0], 1.4, door[1] + 0.05, 0.035, 0.035, 2.8, '#efebe2', 8)
      const [bx, bz] = door
      threshold(k, l, corner, 0.01)
      quad(k, [l, 0.03, 0.03], [corner, 0.03, 0.03], [bx, 0.03, bz], [l, 0.03, bz], '#7d4a3e')
      quad(k, [l, 2.8, 0.03], [l, 2.8, bz], [bx, 2.8, bz], [corner, 2.8, 0.03], '#6b2a2c')
      k.at(l + 0.01, 0, bz / 2, Math.PI / 2, () => {
        panel(k, 0, 1.4, 0, -bz, 2.8, '#4b3c33')
        for (const [x, y, s] of [
          [-0.2, 2.1, 0.3],
          [0.15, 1.55, 0.36],
          [-0.12, 0.95, 0.28],
        ])
          panel(k, x, y, 0.004, s, s * 1.2, '#6d5236')
      })
      doorway(k, (l + bx) / 2, bx - l, 2.8, deep, {
        leaf: 'enamel:#9c1c27',
        solid: true,
        transom: 2.3,
        z: bz + 0.04,
        hand: 1,
      })
      fascia(k, l, r, 2.84, 3.33, scarlet)
      gabledPier(k, w / 2 - 0.17, 0.4, scarlet, deep)
      k.sign(-0.05, 3.08, 0.19, 2.74, 0.45, 'Bacchanalia', 'transparent', '#f6efe4', 0, {
        font: 'Georgia,"Times New Roman",serif',
        weight: 400,
        height: 0.8,
        border: false,
        pixelsPerMetre: 340,
      })
      // Alarm box and the off-licence board on the party wall.
      k.box(-0.62, 4.32, 0.05, 0.18, 0.28, 0.09, '#dfe3e4')
      k.box(-2.72, 3.95, 0.5, 0.09, 0.62, 0.72, '#2b2b2a')
      for (const s of [-1, 1])
        k.sign(
          -2.72 + s * 0.048,
          3.95,
          0.5,
          0.66,
          0.56,
          'OFF LICENCE',
          '#e8e5da',
          '#2f2f2d',
          (s * Math.PI) / 2,
          {
            font: 'Arial,sans-serif',
            weight: 700,
            height: 0.22,
            pixelsPerMetre: 300,
          }
        )
    }
  ),
}
export default model
