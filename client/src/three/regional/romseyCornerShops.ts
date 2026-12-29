import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { bar, box4, facade, lights, pane, sash, type Opening } from './kingstonTerraces'
import { oval, quad } from './millPanels'
import { bottle as carton, notice, taper } from './millSpiceWindows'
import { sheet, type P3 } from './placeParts'
import {
  apron,
  coping,
  gault,
  gutter,
  inRow,
  letters,
  lid,
  pavement,
  pipe,
  plate,
  roof,
  run,
  shopfront,
  slates,
  stack,
  wallTo,
} from './romseyShopParts'
import { cafe, cafeLedge, salon } from './romseyRooms'
import { cornerShop, cut, gaultRange } from './romseyShopsPlan'

// 258 to 270 Mill Road, on both sides of the mouth of Romsey Terrace.
// 19 August 2026, the shop at 264 to 268: https://www.geograph.org.uk/photo/8391534
// 25 July 2024 and 16 August 2023: https://www.geograph.org.uk/photo/7830706
// and https://www.geograph.org.uk/photo/7643875
// 30 August 2021: https://capturingcambridge.org/mill-road-area/mill-road/262-mill-road/
// and https://capturingcambridge.org/mill-road-area/mill-road/270-mill-road/
// 25 June 2021 and 3 October 2020, Romsey Terrace: https://www.geograph.org.uk/photo/7150064
// and https://www.geograph.org.uk/photo/6927577
// Heights come from the 2019 survey. The yard sides are estimates.
const weathered = gault('#aa9a78:#847960:0.78'),
  painted = '#dad8cf'
const foot = (k: Kit) => (k.scope === 'building' ? -0.12 : -0.75)

// EA profile across the first three houses, transferred to the mapped range.
const eaves = 6.2,
  crest = 4.5,
  ridge = 8.82,
  rear = 9.1,
  flat = 6.5,
  house = 30.25 / 6
/** Two sashes under one long lintel and one alone, the same in all six houses. */
function upper(k: Kit) {
  for (let i = 0; i < 6; i++)
    wallTo(
      k,
      [i * house, 0],
      [(i + 1) * house, 0],
      [3.6, eaves],
      weathered,
      [1.12, 3.02, 4.2].map(
        (x, j): Opening => ({
          x,
          y: 4.2,
          w: 0.92,
          h: 1.45,
          cols: i < 3 ? 2 : 1,
          depth: 0.125,
          frame: painted,
          glass:
            i === 1 && j === 2
              ? ['glass:#5e6364', 'glass:#9d9e99']
              : ['glass:#414650', (i + j) % 2 ? 'glass:#6d757f' : 'glass:#546170'],
        })
      )
    )
  for (let i = 0; i < 6; i++) {
    const at = i * house
    for (const [l, r] of [
      [0.52, 1.72],
      [2.42, 4.8],
    ]) {
      k.box(at + (l + r) / 2, 5.78, 0.01, r - l, 0.26, 0.07, painted)
      k.box(at + (l + r) / 2, 4.13, 0.03, r - l, 0.13, 0.2, painted)
      for (const x of [l + 0.16, r - 0.16]) k.box(at + x, 4.02, 0.05, 0.13, 0.11, 0.13, painted)
    }
  }
}

/** 258 to 268, six houses with shops in one weathered range. */
export function gaultShops(k: Kit, site: Feature) {
  if (site.points.length !== 12) return false
  inRow(k, site, gaultRange, () => {
    const f = foot(k),
      long = 30.25
    upper(k)
    const rise = (ridge - eaves) / crest,
      pitch = Math.atan(rise),
      lip = eaves - 0.2 * rise,
      tile = 'slate:#d7bc99',
      iron = 'metal:#303033'
    k.box(long / 2, lip - 0.055, 0.05, long, 0.16, 0.12, '#3a3733')
    gutter(k, [0, -0.13], [long, -0.13], lip, iron)
    k.rod(-0.07, f, -0.19, -0.07, 5.75, -0.19, 0.055, iron, 7)
    k.rod(-0.07, 5.75, -0.19, 0.04, lip - 0.04, 0.19, 0.055, iron, 7)
    for (const y of [0.36, 2.85, 4.02, 5.7]) k.box(-0.059, y, -0.19, 0.14, 0.055, 0.14, iron)
    // The scan has 29 courses across three map metres. Give them about
    // 200 mm exposure, with no seam or lead strip halfway up the pitch.
    const left = -0.12,
      right = long + 0.12
    quad(
      k,
      [left, lip, 0.2],
      [right, lip, 0.2],
      [right, ridge, -crest],
      [left, ridge, -crest],
      tile,
      ([x, y, z]) => [x * 0.52, 0.04 + Math.hypot(y - lip, z - 0.2) * 0.51]
    )
    k.box(
      left + 0.044,
      (lip + ridge) / 2 - 0.029,
      (0.2 - crest) / 2,
      0.09,
      0.046,
      Math.hypot(crest + 0.2, ridge - lip),
      '#514a40',
      pitch
    )
    // The rear slope runs on over the yard between the two blocks.
    const [yard, west] = [13.5, 19.8]
    const slope = (d: number) => ridge - ((d - crest) * (ridge - flat)) / (rear - crest)
    const rearRoof = (l: number, r: number, d: number) =>
      quad(
        k,
        [r, slope(d), -d],
        [l, slope(d), -d],
        [l, ridge, -crest],
        [r, ridge, -crest],
        tile,
        ([x, y, z]) => [-x * 0.52, 2.92 - Math.hypot(ridge - y, z + crest) * 0.44]
      )
    rearRoof(-0.12, yard, rear)
    rearRoof(yard, west, 10.3)
    rearRoof(west, long + 0.2, rear)
    k.box(long / 2, ridge + 0.03, -crest, long + 0.2, 0.1, 0.22, '#655f55')
    wallTo(k, [west, 10.15], [yard, 10.15], [f, slope(10.15)], weathered, [
      { x: 1.6, y: 3.7, w: 0.9, h: 1.4 },
      { x: 4.4, y: 3.7, w: 0.9, h: 1.4 },
      { x: 3, y: 0.1, w: 1, h: 2.1, kind: 'door', paint: '#4a4f4c', look: 'boards' },
    ])
    // Both the two visible pots and the roof light above 262 are on the front pitch.
    const depth = 3.1,
      deck = eaves + rise * depth
    stack(k, [15.15, depth], [7.4, 9.82], [0.84, 1.08], 1, gault('#bcae8c'), '#d4b78c', 2)
    k.box(15.15, deck + 0.03, -depth, 1.03, 0.04, 1.46, 'metal:#666663', pitch)
    k.box(17.6, deck + 0.05, -depth, 0.88, 0.09, 1.18, 'metal:#34373a', pitch)
    k.box(17.6, deck + 0.11, -depth + 0.03, 0.73, 0.03, 1.03, 'glass:#667380', pitch)

    // Gable and long wall on Romsey Terrace, paler and rougher towards the back.
    const pale = 'stock:#f2dcc0',
      deep = 26.75,
      wide = 15.3
    run(k, [0, rear], [0, 0], (w) => {
      const vent = w - crest
      facade(
        k,
        [
          [0, f],
          [w, f],
          [w, eaves],
          [w - crest, ridge],
          [0, flat],
        ],
        weathered,
        [
          { x: vent, y: 6.87, w: 0.73, h: 1.28, kind: 'open', depth: 0.15, sill: '#a59980' },
          {
            x: w - 1.4,
            y: 4.15,
            w: 0.81,
            h: 1.42,
            kind: 'lights',
            cols: 1,
            transom: 0.82,
            frame: '#746b5e',
            sill: '#ab9b80',
          },
        ]
      )
      panel(k, vent, 7.51, -0.147, 0.73, 1.28, '#292824')
      for (let j = 0; j < 11; j++)
        bar(
          k,
          [vent - 0.362, vent + 0.362],
          [6.91 + j * 0.11, 6.965 + j * 0.11],
          [-0.15, -0.078],
          '#514c42',
          'b'
        )
    })
    run(k, [0.01, deep], [0, rear], (w) => {
      facade(k, box4([0, w], [f, flat + 0.15]), pale, [
        { x: 4.4, y: f + 0.32, w: 2.7, h: 2.75, kind: 'open', depth: 0.14 },
        ...[8.6, 13.4].map(
          (x): Opening => ({
            x,
            y: 4.7,
            w: 0.85,
            h: 0.7,
            kind: 'lights',
            cols: 1,
            frame: '#4a4742',
            sill: coping,
          })
        ),
        { x: 14.6, y: 2.3, w: 1, h: 0.75, kind: 'lights', cols: 2, frame: '#4a4742', sill: coping },
      ])
      bar(k, [-0.04, w], [flat + 0.13, flat + 0.22], [-0.24, 0.05], '#4d4b48', 'lrtb')
      // Roller shutter.
      const y = f + 0.32
      panel(k, 4.4, y + 1.37, -0.13, 2.7, 2.75, '#33619a')
      for (let i = 0; i < 13; i++) k.box(4.4, y + 0.1 + i * 0.2, -0.115, 2.7, 0.05, 0.04, '#3f70ab')
      k.box(4.4, y + 2.66, -0.06, 2.8, 0.24, 0.14, '#2b5285')
    })
    run(k, [wide, deep], [0.01, deep], (w) => {
      facade(k, box4([0, w], [f, flat + 0.15]), pale)
      for (const x of [2.5, 6, 9.5, 13]) pane(k, x, 3.9, 1.2, 1.2)
      bar(k, [0, w], [flat + 0.13, flat + 0.22], [-0.24, 0.05], '#4d4b48', 'lrtb')
    })
    // The block has a shallow notch towards the yard.
    const inner = (a: Vec2, b: Vec2, low = f, panes: number[] = []) =>
      run(k, a, b, (w) => {
        facade(k, box4([0, w], [low, flat + 0.15]), pale)
        bar(k, [0, w], [flat + 0.13, flat + 0.22], [-0.24, 0.05], '#4d4b48', 'tb')
        for (const x of panes) {
          pane(k, x, 3.9, 1, 1.2)
          if (low < 0) pane(k, x, 0.9, 1, 1.3)
        }
      })
    inner([yard, rear], [yard, 10.15], 5)
    inner([yard, 10.15], [13.45, 14.63], f, [2.4])
    inner([13.45, 14.63], [15.26, 14.63])
    inner([15.26, 14.63], [15.34, deep], f, [2.5, 6, 9.5])
    lid(
      k,
      [
        [0, rear - 0.1],
        [yard, rear - 0.1],
        [13.45, 14.63],
        [0, 14.63],
      ],
      flat
    )
    lid(
      k,
      [
        [0, 14.6],
        [15.26, 14.6],
        [15.34, deep],
        [0.01, deep],
      ],
      flat
    )
    // West block, and the gabled wing along its far side.
    const far = 29.17,
      cross = 23.2,
      wing = 25.05,
      peak = 7.75
    inner([20.15, cross], [19.53, 10.15], f, [3, 6.5, 10])
    inner([19.53, 10.15], [19.8, rear], 5)
    inner([wing - 0.06, cross], [20.15, cross], f, [2.4])
    lid(
      k,
      [
        [19.7, rear - 0.1],
        [long, rear - 0.1],
        [30.72, cross],
        [20.15, cross],
      ],
      flat
    )
    const edge = (d: number) => long + 0.0195 * d,
      line = (wing + edge(24)) / 2
    run(k, [edge(0), 0], [edge(rear), rear], (w) =>
      facade(
        k,
        [
          [0, f],
          [w, f],
          [w, flat],
          [crest, ridge],
          [0, eaves],
        ],
        weathered
      )
    )
    run(k, [edge(rear), rear], [edge(far), far], (w) => {
      facade(k, box4([0, w], [f, flat + 0.05]), pale)
      for (const x of [4, 9, 14]) pane(k, x, 3.9, 1, 1.2)
    })
    run(k, [25.11, far], [24.97, cross], (w) => {
      facade(k, box4([0, w], [f, flat + 0.05]), pale)
      pane(k, w / 2, 3.9, 1, 1.2)
    })
    run(k, [edge(far), far], [25.11, far], (w) => {
      facade(
        k,
        [
          [0, f],
          [w, f],
          [w, flat],
          [w / 2, peak - 0.02],
          [0, flat],
        ],
        pale
      )
      pane(k, w / 2, 4.1, 1.1, 1.3)
    })
    roof(
      k,
      slates,
      [wing - 0.12, far + 0.12, flat],
      [wing - 0.12, 18, flat],
      [line, 18, peak],
      [line, far + 0.12, peak]
    )
    roof(
      k,
      slates,
      [edge(18) + 0.12, 18, flat],
      [edge(far) + 0.12, far + 0.12, flat],
      [line, far + 0.12, peak],
      [line, 18, peak]
    )
    run(k, [wing - 0.1, 18.05], [edge(18) + 0.1, 18.05], (w) =>
      facade(
        k,
        [
          [0, flat - 0.1],
          [w, flat - 0.1],
          [w, flat],
          [w / 2, peak - 0.03],
          [0, flat],
        ],
        pale
      )
    )
    fronts(k)
    apron(k, [-0.5, 3 * house], 3.7, 'flags:#ada496')
    apron(k, [3 * house, long + 0.4], 3.7)
  })
  return true
}

// At 264–268 the three bays look into a single shop. Keep one layer of plate
// glass in front of the bottles, printed film and the deeper shelves.
const shopPaint = 'paintedStock:#d2d1cb',
  trim = '#b8b7b1'

function groceries(k: Kit, l: number, r: number, right: boolean) {
  const x = (l + r) / 2,
    w = r - l,
    step = w / 34,
    y = 1.58
  k.box(x, y - 0.04, -0.29, w, 0.08, 0.4, '#c6c4b8')
  // Front rank of spice jars, smaller tins, cartons and bottles, grouped by type.
  for (let i = 0; i < 34; i++) {
    const u = l + (i + 0.5) * step
    if (right ? i % 7 === 0 : i === 3 || i === 18 || i === 25) continue
    if ((i >= 5 && i < 18) || (right && i < 23)) {
      const h = right ? 0.19 : 0.235,
        z = -0.18,
        radius = step * 0.47
      taper(k, u, y + h / 2, z, radius, radius, h, i < 11 ? '#8d441d' : '#6c522b')
      taper(k, u, y + h, z, radius, radius, 0.038, right ? '#d2ba6b' : '#bc3925')
      panel(k, u, y + h * 0.54, z + radius * 0.9, step * 0.73, h * 0.48, '#e3dbb5')
    } else {
      const tall = i > 28 || right
      carton(
        k,
        u,
        y,
        -0.145,
        step,
        tall ? 0.31 + (i % 3) * 0.043 : 0.17 + (i % 4) * 0.025,
        i < 5 ? '#274f8a' : tall ? '#4c613d' : i % 2 ? '#994839' : '#d4ad75',
        i % 3 ? '#e5d7ae' : '#a43420'
      )
    }
  }
  // The western display has a second bank of goods further in.
  if (right) {
    k.box(x, 1.93, -0.75, w, 0.042, 0.35, '#6e6657')
    for (let i = 1; i < 20; i++)
      if (i % 6)
        carton(
          k,
          l + (i * w) / 20,
          1.951,
          -0.62,
          0.16,
          i < 12 ? 0.3 : 0.21,
          i < 6 ? '#745434' : i < 12 ? '#873737' : '#4c653e',
          '#dbb35f'
        )
  }
}

function marketWindow(k: Kit, l: number, r: number, right: boolean) {
  const mid = (l + r) / 2,
    w = r - l,
    badge = mid + ((right ? 1 : -1) * w) / 4,
    print = 2 * mid - badge
  const skirt = pavement(k, gaultRange, mid) + 0.107
  bar(k, [l, r], [foot(k), skirt], [-0.22, 0.021], 'paintedStock:#aba79e')
  bar(k, [l, r], [skirt, 0.5], [-0.22, 0.018], shopPaint, 't')
  k.box(mid, 0.51, -0.014, w, 0.05, 0.113, trim)
  panel(k, mid, 1.7, -0.036, w, 2.4, plate)
  for (const x of [l + 0.02, mid, r - 0.02]) k.box(x, 1.7, -0.012, 0.04, 2.4, 0.087, trim)
  groceries(k, l, r, right)

  // The roundel sits over a short opaque band. The opposite pane carries
  // a repeated list of goods. Use the same lettering in both bays.
  panel(k, badge, 1.055, -0.049, w / 2 - 0.054, 0.22, '#aeb2af')
  oval(k, badge, 0.998, -0.024, 0.598, 0.598, '#211f20', 20)
  oval(k, badge, 0.998, -0.019, 0.535, 0.535, '#908578', 20)
  oval(k, badge, 0.998, -0.015, 0.516, 0.516, '#282528', 20)
  letters(k, 'ROMSEY', [badge, 1, -0.007], [0.46, 0.116], ['transparent', '#e4ded1'], {
    font: 'Georgia,serif',
    weight: 500,
  })
  panel(k, print, 1, -0.056, w / 2 - 0.06, 0.89, '#aaa69a')
  const lines = [
    'SPICES • SEASONINGS • HALAL BUTCHER',
    'SOUTH ASIAN • MIDDLE EASTERN FOODS',
    'AFRO CARIBBEAN FOODS • FRESH FRUIT & VEG',
  ]
  for (let i = 0; i < 6; i++)
    letters(
      k,
      lines[i % lines.length],
      [print, 1.32 - 0.128 * i, -0.022],
      [1.98, 0.116],
      ['transparent', '#231f20'],
      { height: 0.76 }
    )
}

function marketEntrance(k: Kit, floor: number) {
  const a = 6.64,
    b = 8.49,
    d = 0.64,
    axis = (a + b) / 2
  k.box(7.67, (floor + foot(k)) / 2, -0.365, 4.54, floor - foot(k), 0.78, 'stone:#b0a798')
  k.box(axis, floor + 0.009, -0.35, b - a, 0.017, 0.48, '#524d43')
  k.box(axis, floor + 0.031, -d + 0.073, b - a, 0.045, 0.132, trim)
  // The glazed returns splay out from the door to the outer piers.
  const side = (w: number, west: boolean) => {
    const sill = floor + 0.3
    bar(k, [0, w], [floor, sill], [-0.13, 0.01], shopPaint, 't')
    panel(k, w / 2, (sill + 2.9) / 2, 0, w, 2.9 - sill, plate)
    k.box(w / 2, sill, 0, w, 0.045, 0.087, trim)
    for (const x of [0.02, w - 0.02]) k.box(x, (sill + 2.9) / 2, 0, 0.04, 2.9 - sill, 0.077, trim)
    if (west) {
      panel(k, w / 2, (sill + 1.31) / 2, -0.014, w - 0.054, 1.31 - sill, '#a9a9a3')
      for (let j = 0; j < 3; j++)
        notice(
          k,
          w / 2 + (j - 1) * 0.25,
          1.61,
          -0.028,
          0.23,
          0.48,
          ['#5894ad', '#ddd6c5', '#d48b50'][j],
          '#414952'
        )
    } else {
      // Nested wire baskets just inside the glass.
      for (let j = 0; j < 6; j++) {
        const x = 0.17 + j * 0.156
        k.rod(x, sill, -0.22, x + 0.212, 1.11, -0.22, 0.015, trim, 4)
      }
      for (const y of [0.56, 1.09]) k.box(w / 2, y, -0.22, 1.09, 0.028, 0.026, trim)
    }
  }
  run(k, [5.4, 0.03], [a, d], (w) => side(w, false))
  run(k, [b, d], [9.94, 0.03], (w) => side(w, true))
  panel(k, axis, (floor + 2.9) / 2, -d, b - a, 2.9 - floor, plate)
  for (const x of [a, axis, b]) k.box(x, (floor + 2.9) / 2, -d, 0.052, 2.9 - floor, 0.083, trim)
  for (const y of [floor + 0.058, 2.53]) k.box(axis, y, -d, b - a, 0.085, 0.089, trim)
  for (const dir of [-1, 1]) {
    const x = axis + dir * 0.081
    k.box(x, 1.23, -d + 0.058, 0.12, 0.332, 0.035, 'metal:#ece6d9')
    k.box(x, 1.23, -d + 0.116, 0.03, 0.332, 0.095, trim)
  }
}

function supermarket(k: Kit, floor: number) {
  const span = house * 3,
    mid = span / 2,
    f = foot(k)
  // Unlike the smaller shops next door the back of this display is
  // continuous, so the shelves are visible through the angled reveals.
  panel(k, mid, 1.4, -1.89, span, 3.2, '#736b60')
  for (const x of [0.067, span - 0.058]) k.box(x, 1.4, -0.95, 0.067, 3.2, 1.89, '#9d988c')
  k.box(mid, 2.935, -0.97, span - 0.066, 0.08, 1.9, '#756c5f')
  k.box(mid, floor - 0.055, -1.17, span - 0.066, 0.093, 1.42, '#64594c')
  // Recess the diffusers into their housings. Only a slim underside is lit.
  for (const [x, z] of [
    [1.65, -1.52],
    [2.3, -0.61],
    [2.5, -1.66],
    [3.66, -0.82],
    [8.46, -1.12],
    [12.62, -1.4],
  ]) {
    k.box(x, 2.846, z, 0.742, 0.102, 0.37, '#514e47')
    k.box(x, 2.79, z, 0.689, 0.013, 0.28, 'light:#e8d9b6')
  }
  // The bright bands and dark rectangular reflections move with the eye.
  // Use the usual street-facing glass on the backs of the displays, keeping
  // the printed panes, splayed sidelights and doors transparent in front.
  for (const [l, r] of [
    [0.22, 5.77],
    [5.89, 7.35],
    [7.46, 9.36],
    [9.48, 14.97],
  ]) {
    const z = -1.846
    quad(
      k,
      [l, 0, z],
      [r, 0, z],
      [r, 2.54, z],
      [l, 2.54, z],
      l > 7 && l < 9 ? 'streetWindow:#544a40' : 'streetWindow:#818482',
      ([x]) => [x - 1.42, 15]
    )
    k.box((l + r) / 2, 2.577, z, r - l, 0.09, 0.071, '#60584c')
  }
  // Leave a sightline down the entrance through two banks of shelving.
  for (const x of [1.45, 4.02, 6.26, 10.51, 12.36, 14.22]) {
    k.box(x, 0.45, -1.59, 1.766, 0.918, 0.43, '#746654')
    for (const y of x < 7 ? [0.91, 1.38] : [0.91, 1.38, 1.85]) {
      k.box(x, y, -1.59, 1.811, 0.04, 0.46, '#93836e')
      for (let i = 0; i < 7; i++) {
        const kind = (i + Math.round(y * 11 + x * 3)) % 5
        if (kind === 4) continue
        const h = 0.197 + kind * 0.037
        panel(
          k,
          x - 0.755 + i * 0.25,
          y + 0.02 + h / 2,
          -1.53,
          0.211,
          h,
          ['#954f34', '#697347', '#c0a16c', '#b89478'][kind]
        )
      }
    }
  }

  bar(k, [-0.008, 0.407], [f, 2.91], [-0.33, 0.06], shopPaint, 'lr')
  for (const [a, b] of [
    [4.8, 5.4],
    [9.94, 10.38],
    [14.72, span],
  ])
    bar(k, [a, b], [f, 2.91], [-0.33, 0.06], shopPaint, 'lr')
  marketWindow(k, 0.407, 4.8, false)
  marketWindow(k, 10.38, 14.72, true)
  marketEntrance(k, floor)

  k.box(mid - 0.008, 3.36, -0.05, span + 0.016, 0.92, 0.38, '#8b8080')
  k.box(mid - 0.012, 3.845, -0.027, span + 0.024, 0.062, 0.44, 'metal:#4b4a48')
  k.box(mid - 0.008, 2.923, -0.04, span + 0.016, 0.048, 0.38, '#c0babc')
  const ink: [string, string] = ['transparent', '#f1f0ec']
  // Fascia as photographed in 2026, including the small print at either end.
  letters(k, '264 - 268', [0.81, 3.54, 0.152], [1.08, 0.284], ink, { weight: 500 })
  letters(k, 'www.romseysupermarket.co.uk', [2, 3.106, 0.152], [3.39, 0.277], ink, { weight: 500 })
  letters(k, '01223 662 429', [14.01, 3.126, 0.152], [1.88, 0.292], ink, { weight: 500 })
  letters(k, 'ROMSEY SUPERMARKET', [7.72, 3.473, 0.152], [6.23, 0.566], ink, { height: 0.88 })
  letters(k, 'GROCERS & BUTCHERS', [7.72, 3.08, 0.152], [3.48, 0.281], ink, {
    height: 0.84,
    weight: 500,
    tracking: 0.05,
  })
  for (const x of [5.34, 10.1]) panel(k, x, 3.083, 0.154, 1.376, 0.019, ink[1])

  // Surviving empty bracket above the fascia, and small wall boxes.
  const bracket = 'metal:#303b54'
  k.box(5.29, 5.24, 0.036, 0.049, 0.806, 0.075, bracket)
  k.box(5.29, 5.46, 0.352, 0.039, 0.043, 0.694, bracket)
  k.rod(5.29, 5.13, 0.045, 5.29, 5.46, 0.64, 0.021, bracket, 5)
  k.box(0.236, 4.15, 0.133, 0.337, 0.232, 0.27, '#c6c2b2')
  k.box(10.27, 4.41, 0.092, 0.273, 0.311, 0.19, '#c4b997')
  for (const x of [2.52, 4.62, 10.69, 12.4]) {
    panel(k, x, 0.246, 0.027, 0.142, 0.09, '#878581')
    for (const y of [0.232, 0.262]) panel(k, x, y, 0.033, 0.105, 0.014, '#393835')
  }
}

/** Shops as last photographed: 264 to 268 in August 2026, 262 in July 2024, 258 and 260 in 2021 to 2026. */
function fronts(k: Kit) {
  const at = (n: number) => n * house,
    base = (n: number) => pavement(k, gaultRange, at(n) + house / 2)
  const f = foot(k)
  supermarket(k, base(1) + 0.024)

  // A shallow step clears the slight rise under the front of each room.
  const black = '#1e2023'
  shopfront(k, {
    span: [at(3), at(4)],
    floor: base(3) + 0.075,
    foot: f,
    head: 2.82,
    top: 3.62,
    frame: black,
    fascia: black,
    riser: 'stock:#c3a77b',
    sill: 0.55,
    transom: 2.3,
    room: salon,
    units: [
      { w: 0.26, kind: 'solid' },
      { w: 0.95, kind: 'door', back: 0.15 },
      { w: 3.4, kind: 'glass', lights: 2, frosted: 0.62 },
      { w: 0.42, kind: 'solid' },
    ],
  })
  letters(k, 'SALON 262', [at(3.5), 3.23, 0.152], [2.3, 0.44], ['transparent', '#cdb571'], {
    height: 0.74,
    weight: 500,
    tracking: 0.1,
  })

  const navy = '#2b2f3b',
    clean = '#eeeeea'
  shopfront(k, {
    span: [at(4), at(5)],
    floor: base(4) + 0.075,
    foot: f,
    head: 2.72,
    top: 3.6,
    frame: clean,
    fascia: navy,
    sill: 0.3,
    transom: 2.2,
    room: cafe,
    units: [
      { w: 0.14, kind: 'solid' },
      { w: 1.75, kind: 'door', double: true, back: 0.12 },
      { w: 2, kind: 'glass', ledge: cafeLedge },
      { w: 0.14, kind: 'solid' },
      { w: 0.9, kind: 'glass', ledge: cafeLedge },
    ],
  })
  letters(k, 'Relevant', [at(4) + 1.25, 3.2, 0.152], [1.8, 0.5], ['transparent', '#eceae6'], {
    font: 'Georgia,serif',
    weight: 500,
    height: 0.78,
  })
  // Small record and stylus below the first letter.
  k.cyl(at(4) + 0.3, 3.02, 0.15, 0.133, 0.133, 0.025, '#c0303a', 16, Math.PI / 2)
  k.cyl(at(4) + 0.3, 3.02, 0.166, 0.057, 0.057, 0.012, '#eceae6', 10, Math.PI / 2)
  k.rod(at(4) + 0.195, 3.202, 0.18, at(4) + 0.277, 3.062, 0.18, 0.011, '#eceae6', 5)
  shopfront(k, {
    span: [at(5), at(6) - 0.015],
    floor: base(5),
    foot: f,
    head: 2.72,
    top: 3.66,
    frame: clean,
    fascia: clean,
    sill: 0.3,
    transom: 2.2,
    room: '#b9b2a3',
    stock: 'shelves',
    units: [
      { w: 0.12, kind: 'solid' },
      { w: 0.85, kind: 'glass', lights: 1 },
      { w: 0.12, kind: 'solid' },
      { w: 1.75, kind: 'glass', lights: 1 },
      { w: 2, kind: 'door', double: true, back: 0.12 },
      { w: 0.2, kind: 'solid' },
    ],
  })
  letters(k, "The Children's Society", [at(5.5), 3.22, 0.152], [4, 0.5], ['transparent', '#24252a'], {
    font: 'Georgia,serif',
    height: 0.76,
  })
}

/** Store behind the range, with its door to the yard. */
export function gaultStore(k: Kit, site: Feature) {
  if (site.points.length !== 4) return false
  inRow(k, site, gaultRange, () => {
    const brick = 'stock:#ecd5b4',
      f = foot(k),
      top = 3.75,
      [a, b, c, d]: Vec2[] = [
        [25.12, 29.17],
        [30.82, 29.19],
        [31.06, 38.52],
        [25.25, 38.57],
      ]
    wallTo(k, b, c, [f, top], brick, [], true)
    wallTo(k, c, d, [f, top], brick, [{ x: 2.9, y: 1.7, w: 1.4, h: 0.8, kind: 'lights', cols: 2 }], true)
    const y = -0.08
    wallTo(
      k,
      d,
      a,
      [f, top],
      brick,
      [
        {
          x: 5.4,
          y,
          w: 2.6,
          h: 2.55,
          kind: 'door',
          leaf: 2.55,
          look: 'boards',
          paint: '#5a5f5b',
          frame: '#4b4f4c',
        },
        { x: 1.9, y: 1.6, w: 1, h: 0.9, kind: 'lights', cols: 2 },
      ],
      true
    )
    lid(k, [a, b, c, d], top - 0.12)
  })
  return true
}

const cream = 'paintedStock:#eddabf',
  brickHead = 'brick:#6d4a3b',
  yellow = gault('#ab9c72'),
  sill = '#5b4a3f',
  bottle = '#22392f'
/** 270, a corner shop with a splayed corner and a taller range along Romsey Terrace. */
export function cornerHouse(k: Kit, site: Feature) {
  if (site.points.length !== 4) return false
  inRow(k, site, cornerShop, () => {
    const f = k.scope === 'building' ? -0.12 : -0.42,
      east = (d: number) => 0.0316 * d,
      west = (d: number) => 6.4 + 0.027 * d
    const depth = 9,
      mid = 4.5,
      low = 6.15,
      high = 9,
      shop = 3.1,
      board = 3.62
    const E = (d: number): Vec2 => [east(d), d],
      W = (d: number): Vec2 => [west(d), d]
    // Front, with a canted oriel over the shop window.
    const corner: Vec2 = [6.4 - cut, 0],
      turn: Vec2 = [west(cut), cut]
    wallTo(k, [0, 0], [6.4, 0], [shop, low], yellow, [
      { x: 3.25, y: 3.85, w: 1.9, h: 1.95, kind: 'open', depth: 0.02 },
    ])
    oriel(k, 3.25, 3.72, 5.98)
    const door = pavement(k, cornerShop, 0.8)
    wallTo(k, [0, 0], corner, [f, shop], cream, [
      {
        x: 0.78,
        y: door + 0.04,
        w: 1,
        h: 2.75,
        kind: 'door',
        leaf: 2.05,
        paint: bottle,
        frame: bottle,
        depth: 0.16,
      },
      {
        x: 3.05,
        y: door + 0.85,
        w: 2.5,
        h: 1.95,
        kind: 'lights',
        cols: 2,
        transom: 1.5,
        frame: bottle,
        glass: net,
        depth: 0.1,
        sill: bottle,
      },
    ])
    run(k, corner, turn, (w) => {
      facade(k, box4([0, w], [f, shop]), cream, [
        {
          x: w / 2,
          y: door + 0.75,
          w: w - 0.34,
          h: 2.05,
          kind: 'lights',
          cols: 1,
          transom: 1.6,
          frame: bottle,
          glass: net,
          depth: 0.08,
          sill: bottle,
        },
      ])
      bar(k, [0.1, w - 0.1], [door + 0.12, door + 0.62], [0, 0.03], 'paintedStock:#efe7da', 'lrtb')
    })
    // The side towards Romsey Terrace.
    const net4: Opening = {
      x: 3.55,
      y: door + 1.05,
      w: 3,
      h: 1.35,
      kind: 'lights',
      cols: 2,
      transom: 1.02,
      frame: bottle,
      glass: net,
      depth: 0.08,
      sill: bottle,
    }
    run(k, turn, W(depth), (w) =>
      facade(k, box4([0, w], [f, shop]), cream, [
        { ...net4, x: net4.x - cut },
        ...[6.75, 7.45].map(
          (x): Opening => ({
            x: x - cut,
            y: door + 1.3,
            w: 0.42,
            h: 0.75,
            kind: 'lights',
            cols: 1,
            frame: bottle,
            depth: 0.06,
            sill: bottle,
          })
        ),
      ])
    )
    run(k, W(0), W(depth), (w) => {
      facade(
        k,
        [
          [0, shop],
          [w, shop],
          [w, low],
          [mid, high - 0.02],
          [0, low],
        ],
        yellow,
        [3.1, 7.3].map(
          (x, i): Opening => ({
            x,
            y: 4.15 - i * 0.1,
            w: i ? 0.95 : 1.02,
            h: 1.7 - i * 0.2,
            head: brickHead,
            shape: 'flat',
            frame: '#eeece5',
            sill,
          })
        )
      )
      letters(k, 'ROMSEY TERRACE', [3.2, 3.88, 0.03], [1.5, 0.2], ['#eceae2', '#1f1f1f'], {
        height: 0.72,
        font: 'Georgia,serif',
      })
      // Dark moulded bricks climb the gable below the slates.
      for (const s of [-1, 1]) {
        const n = 26
        for (let i = 0; i < n; i++) {
          const x = mid + s * ((i + 0.5) / n) * mid
          k.box(
            x,
            high - 0.18 - ((high - low) * (i + 0.5)) / n,
            0.045,
            0.19,
            0.14,
            0.1,
            brickHead,
            0,
            0,
            -s * Math.atan2(high - low, mid)
          )
        }
      }
    })
    cornice(k, west, [shop, board])
    // Underside of the brickwork over the cut corner.
    roof(k, '#cfc9be', [corner[0], 0, shop + 0.005], [6.4, 0, shop + 0.005], [turn[0], turn[1], shop + 0.005])
    wallTo(k, E(depth), E(0), [f, low], yellow)
    run(k, E(depth), E(0), (w) =>
      facade(
        k,
        [
          [0, low - 0.01],
          [w, low - 0.01],
          [mid, high - 0.02],
        ],
        yellow
      )
    )
    const o = 0.14,
      ends = (d: number, y: number): [P3, P3] => [
        [east(d) - o, d, y],
        [west(d) + o, d, y],
      ]
    const [a, b] = ends(-0.2, low - 0.03),
      [c, d] = ends(mid, high),
      [e, g] = ends(depth + 0.2, low - 0.03)
    roof(k, slates, a, b, d, c)
    roof(k, slates, g, e, c, d)
    run(k, [-o, mid], [6.52 + o, mid], (w) => k.box(w / 2, high + 0.04, 0, w, 0.12, 0.2, '#5e5a58'))
    gutter(k, [0, -0.14], [6.4, -0.14], low - 0.04, 'metal:#26272a')
    stack(k, [0.75, mid + 0.1], [8.2, 10.25], [0.72, 0.6], 1, yellow, '#a4432f')
    stack(k, [3.6, 6.9], [7, 9.85], [0.6, 0.6], 1, yellow, '#a4432f')
    apron(k, [-0.3, 6.9], 3)
    range270(k, f, yellow, { east, west, depth, low, high: 8.9, end: 17.3 })
  })
  return true
}
const net: [string, string] = ['glass:#9aa09c', 'glass:#6f7876']

/** Moulded cornice of the shop, square at the corner over the splay. */
function cornice(k: Kit, west: (d: number) => number, [low, high]: Vec2) {
  const pale = '#cdc8c0',
    reach = 5.7
  // [out, y] from below: bed mould, face, then the leaning top.
  const steps: Vec2[] = [
    [0, low - 0.04],
    [0.1, low],
    [0.12, low + 0.24],
    [0.36, high - 0.14],
    [0.36, high - 0.04],
  ]
  const ring = (out: number, y: number): P3[] => [
    [-0.02, y, out],
    [6.4 + out, y, out],
    [west(reach) + out, y, -reach],
  ]
  for (let i = 1; i < steps.length; i++) {
    const p = ring(...steps[i - 1]),
      q = ring(...steps[i])
    for (const j of [0, 1]) sheet(k, [p[j], p[j + 1], q[j + 1], q[j]], pale)
  }
  const top = ring(0.36, high - 0.04),
    wall = ring(0, high + 0.1)
  for (const j of [0, 1]) sheet(k, [top[j], top[j + 1], wall[j + 1], wall[j]], 'metal:#7d8184')
  // Closed ends.
  for (const [j, s] of [
    [0, -1],
    [2, 1],
  ])
    for (let i = 1; i < steps.length; i++) {
      const p = ring(...steps[i - 1])[j],
        q = ring(...steps[i])[j],
        r = ring(0, steps[i][1])[j],
        t = ring(0, steps[i - 1][1])[j]
      sheet(k, s < 0 ? [t, p, q, r] : [p, t, r, q], pale)
    }
  // Paired consoles at the corner and at both ends.
  const console = (x: number, z: number, turn: number) =>
    k.at(x, 0, z, turn, () => {
      k.box(0, high - 0.26, 0.2, 0.09, 0.2, 0.32, pale)
      k.box(0, high - 0.44, 0.12, 0.09, 0.2, 0.18, pale)
    })
  for (const x of [0.12, 0.34, 5.86, 6.18]) console(x, 0, 0)
  for (const d of [0.24, 0.52, reach - 0.42, reach - 0.14]) console(west(d), -d, Math.PI / 2)
}

function oriel(k: Kit, x: number, low: number, high: number) {
  const half = 1.12,
    face = 0.72,
    out = 0.5
  const plan: Vec2[] = [
    [x - half, 0],
    [x - face, -out],
    [x + face, -out],
    [x + half, 0],
  ]
  const grown = (by: number): Vec2[] =>
    plan.map(([u, d], i) => [u + Math.sign(u - x) * by * (i % 3 ? 0.6 : 1), i % 3 ? d - by : d])
  for (let i = 0; i < 3; i++)
    run(k, plan[i], plan[i + 1], (w) => {
      facade(k, box4([0, w], [low, high]), '#ecebe5')
      k.at(w / 2, low + 0.32, 0.004, 0, () => {
        if (i === 1) lights(k, w - 0.16, high - low - 0.5, '#f2f1ec', 2, 'glass:#8a939a', 0.95)
        else sash(k, w - 0.14, high - low - 0.5, '#f2f1ec', 1, ['glass:#8a939a', 'glass:#6e7880'])
      })
    })
  // Moulded foot and hood.
  const ledge = (by: number, y0: number, y1: number, tint: string) => {
    const p = grown(by)
    for (let i = 0; i < 3; i++)
      run(k, p[i], p[i + 1], (w) => panel(k, w / 2, (y0 + y1) / 2, 0, w, y1 - y0, tint))
    for (const y of [y0, y1]) lid(k, y === y0 ? [...p].reverse() : p, y, tint)
  }
  ledge(0.07, low - 0.02, low + 0.12, '#e2e0d8')
  ledge(0.1, high - 0.1, high + 0.06, '#d8d4ca')
  const top = grown(0),
    base: P3[] = [
      [x - half * 0.8, 0.0, low - 0.34],
      [x - face * 0.8, -0.1, low - 0.34],
      [x + face * 0.8, -0.1, low - 0.34],
      [x + half * 0.8, 0.0, low - 0.34],
    ]
  for (let i = 0; i < 3; i++)
    roof(k, '#dedbd2', base[i], base[i + 1], [...top[i + 1], low - 0.01] as P3, [...top[i], low - 0.01] as P3)
  roof(k, '#cfccc3', base[3], base[2], base[1], base[0])
}

type Shape = {
  east: (d: number) => number
  west: (d: number) => number
  depth: number
  low: number
  high: number
  end: number
}
/** Three storeys behind the shop, with two gablets over Romsey Terrace. */
function range270(k: Kit, f: number, brick: string, { east, west, depth, high, end }: Shape) {
  const eave = 6.45,
    gablets = [10.75, 14.2],
    half = 1.05,
    apex = 8.15
  const line = (d: number) => (east(d) + west(d)) / 2
  const E = (d: number): Vec2 => [east(d), d],
    W = (d: number): Vec2 => [west(d), d]
  const ground = (d: number) => (k.scope === 'building' ? 0 : k.ground(west(d) + 0.4, -d) - cornerShop.level)
  run(k, W(depth), W(end), (w) => {
    const at = gablets.map((d) => d - depth)
    const outline: Vec2[] = [
      [0, f],
      [w, f],
      [w, eave],
      [at[1] + half, eave],
      [at[1], apex],
      [at[1] - half, eave],
      [at[0] + half, eave],
      [at[0], apex],
      [at[0] - half, eave],
      [0, eave],
    ]
    const step = ground(gablets[0]) + 0.16
    const trim = { head: brickHead, shape: 'flat' as const, frame: '#eeece5', sill: '#d9d4c8' }
    facade(k, outline, brick, [
      {
        x: at[0],
        y: step,
        w: 1,
        h: 2.6,
        kind: 'door',
        leaf: 2.05,
        paint: bottle,
        frame: bottle,
        head: brickHead,
        shape: 'flat',
        depth: 0.18,
      },
      { x: at[1], y: 0.85, w: 0.95, h: 1.5, ...trim },
      ...at.flatMap((x): Opening[] => [
        { x, y: 3.65, w: 0.88, h: 1.4, ...trim },
        { x, y: 6.05, w: 0.78, h: 1.08, ...trim },
      ]),
    ])
    k.box(at[0], (f + step) / 2, 0.14, 1.3, step - f, 0.32, 'stone:#b4ada0')
    // Dark verge under each gablet.
    for (const x of at)
      for (const s of [-1, 1])
        k.box(
          x + (s * half) / 2,
          (eave + apex) / 2 - 0.03,
          0.04,
          Math.hypot(half, apex - eave) + 0.05,
          0.13,
          0.12,
          brickHead,
          0,
          0,
          -s * Math.atan2(apex - eave, half)
        )
    pipe(k, (at[0] + at[1]) / 2, f, eave, '#3a3d3c')
    pipe(k, 0.12, f, eave, '#3a3d3c')
  })
  const y = eave - 0.04,
    o = 0.13
  // West slope between the gablets, which stand forward of it as small roofs.
  const slope = (d0: number, d1: number) =>
    roof(k, slates, [west(d0) + o, d0, y], [west(d1) + o, d1, y], [line(d1), d1, high], [line(d0), d0, high])
  slope(depth - 1.2, gablets[0] - half - 0.1)
  slope(gablets[0] + half + 0.1, gablets[1] - half - 0.1)
  slope(gablets[1] + half + 0.1, end + 0.12)
  for (const d of gablets) {
    const back = west(d) + o - ((west(d) + o - line(d)) * (apex + 0.05 - y)) / (high - y),
      h = half + 0.1
    // Where the little ridge meets the main slope.
    for (const s of [-1, 1]) {
      const foot: P3 = [west(d) + o, d + s * h, y - 0.02],
        tip: P3 = [west(d) + o, d, apex + 0.05],
        meet: P3 = [back, d, apex + 0.05]
      roof(k, slates, ...((s > 0 ? [foot, meet, tip] : [foot, tip, meet]) as P3[]))
      roof(k, slates, [line(d + s * h), d + s * h, high], [line(d), d, high], meet)
      roof(k, slates, foot, [line(d + s * h), d + s * h, high], meet)
    }
  }
  roof(
    k,
    slates,
    [east(end) - o, end + 0.12, y],
    [east(depth - 1.2) - o, depth - 1.2, y],
    [line(depth - 1.2), depth - 1.2, high],
    [line(end), end + 0.12, high]
  )
  k.box(line(13), high + 0.03, -(depth + end) / 2, 0.2, 0.11, end - depth, '#5e5a58')
  run(k, W(end), E(end), (w) => {
    facade(
      k,
      [
        [0, f],
        [w, f],
        [w, eave],
        [w / 2, high - 0.02],
        [0, eave],
      ],
      brick
    )
    for (const x of [1.7, 4.6]) pane(k, x, 3.65, 0.9, 1.35)
  })
  run(k, E(end), E(depth), (w) => {
    facade(k, box4([0, w], [f, eave]), brick)
    for (const x of [2.2, 6]) {
      pane(k, x, 3.65, 0.9, 1.35)
      pane(k, x, 0.9, 0.9, 1.35)
    }
  })
  stack(k, [line(12.4), 12.5], [8, 10.2], [0.66, 1.5], 4, brick, '#a4432f')
  // Lean-to at the end of the plot.
  const last = 18.9
  run(k, W(end), W(last), (w) =>
    facade(
      k,
      [
        [0, f],
        [w, f],
        [w, 2.2],
        [0, 2.9],
      ],
      brick
    )
  )
  run(k, W(last), E(last), (w) => {
    facade(k, box4([0, w], [f, 2.2]), brick)
    pane(k, w / 2, 0.9, 1, 0.9)
  })
  run(k, E(last), E(end), (w) =>
    facade(
      k,
      [
        [0, f],
        [w, f],
        [w, 2.9],
        [0, 2.2],
      ],
      brick
    )
  )
  roof(
    k,
    slates,
    [west(last) + 0.05, last + 0.1, 2.18],
    [east(last) - 0.05, last + 0.1, 2.18],
    [east(end) - 0.05, end, 2.95],
    [west(end) + 0.05, end, 2.95]
  )
}
