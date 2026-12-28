import { streetThreshold } from '../coreFrontage'
import type { Kit } from '../kit'
import { shopReveal } from '../trinityReveal'
import { panel, windowGlass } from '../wallPanel'
import { marketBlind, marketSash } from './marketJoinery'
import { glazedEntrance } from './shopDisplays'
import type { Elevation } from './types'

// East side of Market Hill, north to south. Mr Addlepated's 30 November 2024
// photograph (Geograph 7939432) fixes the shop names and the two entrances.
// Geograph 7366673 shows the whole of No. 5, including the shell and dormer.
const gold = 'metal:#c0a053',
  iron = 'metal:#26292c',
  stone = 'portland:#e2d6bd',
  ivory = '#edece6',
  navy = '#29373d',
  orange = '#fb732b',
  black = '#17171b',
  pane = 'plateGlass:#b5c2bc'
const sides = [-1, 1]

function dormer(k: Kit, x: number, eave: number, gable: boolean) {
  k.at(x, eave, -0.56, 0, () => {
    k.box(0, 0.46, -0.86, 1.29, 1.22, 1.73, 'render:#ccc9be')
    marketSash(k, 0, 0.175, 0.812, 2, 1.069)
    k.box(0, 1.068, 0.049, 1.471, 0.108, 0.216, ivory)
    if (gable) {
      k.tri([-0.71, 1.11, 0.033], [0.71, 1.11, 0.033], [0, 1.61, 0.033], 'render:#ece5d5')
      for (const s of sides) {
        k.box(0.38 * s, 1.37, -0.71, 0.968, 0.098, 1.818, 'slate:#675f54', 0, 0, -0.6 * s)
        k.box(0.38 * s, 1.324, 0.134, 0.908, 0.084, 0.127, ivory, 0, 0, -0.6 * s)
      }
    } else k.box(0, 1.134, -0.77, 1.484, 0.085, 1.898, 'metal:#4e5252')
  })
}

// A fluted scallop over the balcony door. The radiating grooves run up a
// hollow from the carved boss, with a shallow curved lip below it.
function shell(k: Kit) {
  k.at(0, 6.18, 0, 0, () => {
    type Point = [number, number, number]
    const boss: Point = [0, -0.087, 0.141]
    const rim = (a: number): Point => [0.67 * Math.cos(a), (a < Math.PI ? 0.626 : 0.209) * Math.sin(a), 0.33]
    const hollow = ([x, y]: Point): Point => [0.53 * x, 0.53 * y - 0.04, 0.169]
    for (let i = 0; i < 30; i++) {
      const above = i < 18
      const angle = (j: number) => Math.PI * (above ? j / 18 : 1 + (j - 18) / 12)
      const a = rim(angle(i)),
        b = rim(angle(i + 1)),
        p = hollow(a),
        q = hollow(b)
      const tint = i % 2 ? 'stone:#ac9f91' : 'stone:#c5bcae'
      k.tri(boss, p, q, tint)
      k.tri(p, a, b, tint)
      k.tri(p, b, q, tint)
      k.rod(...a, ...b, above ? 0.094 : 0.029, stone, 6)
      if (above && i) {
        k.rod(...boss, ...p, 0.011, 'stone:#d3c7b2', 4)
        k.rod(...p, ...a, 0.016, 'stone:#d3c7b2', 4)
      }
    }
    k.ball(0, -0.09, 0.174, 0.107, 0.077, 0.073, stone)
    k.box(0, -0.213, 0.063, 1.667, 0.386, 0.137, 'stone:#b4a68e')
    k.box(0, -0.408, 0.119, 1.786, 0.114, 0.314, stone)
    for (const s of sides) {
      k.box(0.805 * s, -0.026, 0.192, 0.426, 0.106, 0.469, stone)
      k.box(0.798 * s, -0.237, 0.132, 0.151, 0.36, 0.248, stone, 0.27)
      k.cyl(0.794 * s, -0.128, 0.266, 0.107, 0.107, 0.196, stone, 10, 0, 0, Math.PI / 2)
      k.box(0.748 * s, -1.685, 0.056, 0.146, 2.475, 0.17, stone)
      k.box(0.748 * s, -0.514, 0.105, 0.198, 0.115, 0.21, stone)
    }
  })
}

// Pale blinds behind the four sashes and the taller double doors. Only the
// doors have the high transom immediately under the shell.
function balconyLight(k: Kit, x: number, base: number, h: number, width: number) {
  const y = base + h / 2
  k.box(x, y, 0.022, width + 0.093, h + 0.086, 0.067, '#4e433b')
  marketBlind(k, x, base, base + h, width, 0.065, x < 0 ? '#afb6b8' : '#9b9d99')
  panel(k, x, y, 0.078, width, h, pane)
  for (const s of sides) {
    k.box(x + (s * width) / 2, y, 0.108, 0.068, h, 0.074, ivory)
    k.box(x, y + (s * h) / 2, 0.112, width + 0.054, 0.064, 0.079, ivory)
  }
  k.box(x, y, 0.111, x === 0 ? 0.061 : 0.028, h, 0.048, ivory)
  k.box(x, x === 0 ? 5.214 : y, 0.147, width, 0.064, 0.079, ivory)
  if (x !== 0) k.box(x, base - 0.073, 0.079, width + 0.191, 0.09, 0.265, stone)
}

function balcony(k: Kit, w: number) {
  k.box(0, 3.141, 0.212, w, 0.184, 0.627, 'metal:#6b6d73')
  for (const y of [3.052, 3.232]) k.box(0, y, 0.521, w, 0.031, 0.048, gold)
  for (const y of [3.25, 4.04]) {
    k.box(0, y, 0.494, w - 0.045, 0.044, 0.049, iron)
    for (const s of sides) k.box((w / 2 - 0.036) * s, y, 0.247, 0.045, 0.042, 0.51, iron)
  }
  for (let j = 0; j < 41; j++)
    k.box(((j - 20) * (w - 0.069)) / 40, 3.629, 0.494, j % 10 ? 0.017 : 0.035, 0.824, 0.022, iron)
  for (const s of sides)
    for (let j = 1; j < 4; j++) k.box((w / 2 - 0.036) * s, 3.629, j * 0.123, 0.021, 0.82, 0.02, iron)
  // Paired curls spring from the three broader uprights.
  for (const x of [-(w - 0.069) / 4, 0, (w - 0.069) / 4])
    for (const s of sides)
      for (const y of [3.436, 3.782]) {
        let u = x,
          v = y + 0.168
        for (const [a, b] of [
          [0.085, 0.089],
          [0.12, -0.005],
          [0.076, -0.078],
          [0.023, -0.054],
          [0.036, 0.006],
        ]) {
          k.rod(u, v, 0.507, x + s * a, y + b, 0.507, 0.013, iron, 4)
          u = x + s * a
          v = y + b
        }
      }
}

function rooms(k: Kit, no: number, w: number, h: number) {
  k.box(0, h + 0.042, 0.068, w, 0.137, 0.36, stone)
  if (no === 5) {
    for (const s of sides) {
      balconyLight(k, s * w * 0.322, 3.712, 1.953, 1.137)
      balconyLight(k, s * w * 0.314, 7.086, 1.607, 1.118)
      for (const y of [5.743, 8.762]) k.box(s * w * 0.318, y, 0.058, 1.315, 0.082, 0.248, stone)
      k.box(s * (w / 2 - 0.312), h + 0.418, -0.87, 0.466, 1.22, 0.719, 'stock:#c4ad8e')
      k.cyl(s * (w / 2 - 0.312), h + 1.252, -0.87, 0.103, 0.125, 0.5, 'brick:#b57558', 9)
    }
    balconyLight(k, 0, 3.294, 2.411, 1.319)
    shell(k)
    // The stack drops just inside No. 5 at the junction with the painted terrace.
    const pipe = w / 2 - 0.106
    k.rod(pipe, 3.226, 0.079, pipe, h - 0.86, 0.079, 0.049, iron, 8)
    for (const y of [3.551, 5.724, 7.724, h - 1.083]) k.box(pipe, y, 0.064, 0.154, 0.045, 0.159, iron)
    k.box(pipe, h - 0.972, 0.078, 0.175, 0.18, 0.19, iron)
    balcony(k, w)
    dormer(k, 0, h, false)
  } else {
    const n = no === 4 ? 4 : 2
    for (let i = 0; i < n; i++) {
      const x = w * ((i + 0.5) / n - 0.5)
      const tall = no === 3
      for (const sill of tall ? [3.782, 6.894] : [3.263, 5.707]) {
        marketSash(k, x, sill, tall ? 1.928 : 1.636, tall ? 1 : 2, tall ? 0.86 : 0.964)
        k.box(x, sill + (tall ? 2.015 : 1.72), 0.058, 1.176, 0.085, 0.212, ivory)
      }
    }
    if (no === 4) for (const s of sides) dormer(k, s * w * 0.25, h, true)
  }
  // Modillions along the painted cornice, below the parapet of No. 5.
  if (no !== 3) {
    const y = h - (no === 5 ? 0.816 : 0.169),
      n = Math.round(w / 0.215)
    for (let i = 0; i < n; i++) k.box(w * ((i + 0.5) / n - 0.5), y - 0.104, 0.104, 0.084, 0.121, 0.193, stone)
    k.box(0, y, 0.09, w, 0.105, 0.318, ivory)
  }
}

// Estimated merchandise behind the November glass. Keep the deep red cabinet,
// warm top light and paler side displays, omitting the temporary decorations.
const stock = ['#36767a', '#e8b864', '#823552', '#f7dfbd', '#b74432', '#525779', '#b38a68', '#618166']
type Stock = 'books' | 'folds' | 'cartons' | 'flasks' | 'hat'

function cluster(k: Kit, kind: Stock, w: number, h: number, seed: number) {
  const colour = (n: number) => stock[(seed + n * 3) % stock.length]
  if (kind === 'books') {
    // The spines share one block of pages, with a loose volume leaning on it.
    const left = -w * 0.49,
      run = w * 0.68
    k.box(left + run / 2, h * 0.41, 0.158, run, h * 0.82, 0.141, '#ad8766')
    for (let i = 0; i < 6; i++) {
      const x = left + ((i + 0.5) * run) / 6,
        height = h * (0.85 + ((seed + 3 * i) % 5) * 0.036)
      k.box(x, height / 2, 0.244, run / 6 - 0.004, height, 0.038, colour(i))
      panel(k, x, height * (i % 3 ? 0.71 : 0.26), 0.267, run / 8, i % 2 ? 0.013 : 0.033, '#ffe2a3')
    }
    k.box(w * 0.341, h * 0.456, 0.199, w * 0.144, h * 0.9, 0.171, colour(7), 0, 0, 0.16)
  } else if (kind === 'folds') {
    // Soft folds build up an uneven pile, with a contrasting edge to the top layer.
    const layers = h > 0.3 ? 5 : 4
    for (let i = 0; i < layers; i++) {
      const shift = (((seed + i * 2) % 5) - 2) * 0.009
      k.box(
        shift,
        ((i + 0.5) * h) / layers,
        0.186 + shift,
        w * (0.84 - i * 0.034),
        h / layers,
        0.183,
        colour(i),
        0,
        shift * 8
      )
    }
    k.box(0, h + 0.016, 0.184, w * 0.61, 0.034, 0.181, '#f7e5c7', 0, -0.14)
  } else if (kind === 'cartons') {
    for (const s of sides) {
      const x = s * w * 0.242,
        height = s < 0 ? h : h * 0.7,
        z = s < 0 ? 0.21 : 0.293
      k.box(x, height / 2, z - 0.074, w * 0.443, height, 0.148, colour(1 + s))
      panel(k, x, height * 0.87, z + 0.004, w * 0.45, 0.021, '#efb668')
      panel(k, x + w * 0.067, height / 2, z + 0.006, 0.025, height, colour(4 + s))
    }
  } else if (kind === 'flasks') {
    for (const s of sides) {
      const x = s * w * 0.223,
        height = s < 0 ? h * 0.72 : h,
        z = 0.188 - s * 0.038
      k.cyl(x, height * 0.36, z, 0.044, 0.071, height * 0.72, colour(1 + s), 8)
      k.cyl(x, height * 0.84, z, 0.026, 0.026, height * 0.32, gold, 8)
      panel(k, x, height * 0.24, z + 0.066, 0.068, 0.045, ivory)
    }
  } else {
    k.cyl(0, 0.016, 0.19, 0.135, 0.135, 0.032, colour(2), 8)
    k.cyl(-0.026, h / 2, 0.19, 0.013, 0.111, h, colour(2), 8, 0, 0, 0.17)
    k.cyl(-0.011, 0.074, 0.19, 0.101, 0.101, 0.041, '#e0ad53', 8)
  }
}

// Thin gilt lining with round corners on the cabinet beside the door.
function caseLining(k: Kit, x: number, width: number) {
  const brass = '!#cf9e59',
    z = 0.332,
    half = width / 2 - 0.086
  for (const s of sides) {
    panel(k, x + s * (half + 0.076), 1.099, z, 0.02, 1.254, brass)
    panel(k, x, 1.099 + s * 0.703, z, half * 2, 0.02, brass)
  }
  for (let j = 0; j < 4; j++) {
    const cx = x + (j === 0 || j === 3 ? half : -half),
      cy = 1.099 + (j < 2 ? 0.627 : -0.627)
    const point = (i: number, r: number): [number, number, number] => {
      const a = ((3 * j + i) * Math.PI) / 6
      return [cx + r * Math.cos(a), cy + r * Math.sin(a), z]
    }
    for (let i = 0; i < 3; i++) {
      k.tri(point(i, 0.086), point(i + 1, 0.086), point(i + 1, 0.066), brass)
      k.tri(point(i, 0.086), point(i + 1, 0.066), point(i, 0.066), brass)
    }
  }
}

function gifts(k: Kit, x: number, width: number, side: number) {
  k.at(x, 0, 0, 0, () => {
    const dir = side ? 1 : -1,
      main = width * (side ? 0.648 : 0.596)
    const inner = (dir * (main - width)) / 2,
      outer = (dir * main) / 2
    panel(k, 0, 1.351, 0.038, width, 2.015, '#652037')
    panel(k, inner, 1.098, 0.056, main, 1.48, side ? '#372424' : '#331c2c')
    // The left case supplies the shared centre return behind the brass mullion.
    const returns = [inner + (dir * main) / 2, dir * (width / 2 - 0.046)]
    if (!side) returns.push(width / 2)
    for (const u of returns) {
      k.box(u, 1.327, 0.176, 0.057, 1.915, 0.273, '#982d41')
      panel(k, u, 1.12, 0.318, 0.017, 1.416, '#daab64')
    }
    function shelf(x: number, w: number, y: number, h: number, seed: number, goods: Stock[]) {
      const pitch = (w - (x === outer ? 0.15 : 0.074)) / goods.length
      k.box(x, y - 0.02, 0.18, w, 0.04, 0.288, '#a84545')
      panel(k, x, y - 0.011, 0.328, w - 0.051, 0.014, '#e8b05f')
      goods.forEach((kind, i) => {
        const u = x + (i - (goods.length - 1) / 2) * pitch
        k.at(u, y, 0, 0, () => cluster(k, kind, pitch, h * (1 - ((seed + i) % 3) * 0.109), seed + 5 * i))
      })
    }
    if (side) {
      shelf(inner, main, 0.395, 0.281, 2, ['flasks', 'cartons', 'books'])
      shelf(inner, main, 0.761, 0.303, 5, ['books', 'folds', 'cartons'])
      shelf(inner, main, 1.154, 0.246, 0, ['cartons', 'books', 'flasks'])
      shelf(inner, main, 1.493, 0.265, 6, ['folds', 'hat', 'cartons'])
      caseLining(k, inner + 0.023, main - 0.061)
      for (let j = 0; j < 6; j++)
        shelf(
          outer,
          width - main,
          0.394 + j * 0.246,
          0.178,
          3 + j,
          j === 1 || j === 4 ? ['folds', 'cartons'] : ['cartons', 'cartons']
        )
    } else {
      shelf(inner, main, 0.395, 0.229, 7, ['books', 'flasks', 'cartons'])
      shelf(inner, main, 0.709, 0.263, 3, ['folds', 'cartons', 'flasks'])
      shelf(inner, main, 1.058, 0.276, 0, ['flasks', 'books', 'folds'])
      shelf(inner, main, 1.414, 0.318, 1, ['cartons', 'hat', 'books'])
      shelf(outer, width - main, 0.395, 0.337, 6, ['cartons', 'books'])
      shelf(outer, width - main, 0.824, 0.505, 5, ['hat', 'folds'])
      shelf(outer, width - main, 1.467, 0.268, 1, ['flasks', 'cartons'])
    }
    k.box(inner, 1.857, 0.183, main, 0.096, 0.267, '#9c3041')
    panel(k, inner + side * 0.023, 1.812, 0.322, main - (side ? 0.233 : 0.056), 0.026, '!#ffda8e')
    panel(k, inner, 1.903, 0.322, main - 0.056, 0.011, '#e8b05f')
    // Small warm lights set back in the shadow of the window head.
    k.box(0, 2.232, 0.169, width - 0.154, 0.129, 0.24, '#311823')
    for (const u of [-0.31, 0.02, 0.334]) {
      panel(k, width * u, 2.142, 0.214, 0.112, 0.05, '#965139')
      panel(k, width * u, 2.122, 0.22, 0.068, 0.026, '!#ffe1a0')
    }
    k.box(0, 1.35, 0.341, width, 2.012, 0.009, pane)
  })
}

function doorway(k: Kit, x: number, width: number, step: number, trim: string, double = false) {
  k.at(x, step, 0, 0, () => {
    const head = 2.092 - step
    shopReveal(k, 0, [width / 2 - 0.117, 0.058], [width / 2, 0.388], head, trim, 0.29)
    glazedEntrance(k, width - 0.222, head, trim, double)
  })
}

function wizard(k: Kit, w: number, step: number) {
  const l = -w / 2,
    glass = 0.638 * w,
    from = l + 0.075 * w
  const entry = from + glass + 0.057,
    right = w / 2 - 0.072 * w
  k.box(0, 2.674, 0.144, w, 0.681, 0.403, black)
  for (const y of [2.341, 2.984]) k.box(0, y, 0.358, w, 0.038, 0.041, gold)
  k.sign(0, 2.665, 0.356, w * 0.657, 0.424, 'House of Wizard', 'transparent', '#e9ce91', 0, {
    font: 'Georgia',
    weight: 700,
    height: 0.86,
    tracking: 0.029,
    raised: true,
  })
  for (const side of sides) {
    const x = side * (w / 2 - 0.213)
    k.box(x, 1.231, 0.166, 0.424, 2.471, 0.4, black)
    k.box(x, 2.729, 0.199, 0.387, 0.528, 0.377, gold)
    for (let i = -2; i <= 2; i++) k.rod(x, 2.535, 0.396, x + i * 0.081, 2.879, 0.398, 0.021, 'metal:#dbbc6a', 5)
    for (const s of sides) k.box(x + s * 0.17, 1.298, 0.378, 0.025, 1.847, 0.032, gold)
    k.box(x, 0.374, 0.377, 0.37, 0.029, 0.032, gold)
    for (const y of [2.517, 2.913]) k.box(x, y, 0.393, 0.442, 0.05, 0.069, gold)
    k.cyl(0.382 * w * side, 2.667, 0.357, 0.132, 0.132, 0.014, gold, 18, Math.PI / 2)
    k.cyl(0.382 * w * side, 2.667, 0.366, 0.106, 0.106, 0.012, black, 18, Math.PI / 2)
  }
  const middle = from + glass / 2
  k.box(middle, 0.109, 0.157, glass + 0.089, 0.473, 0.423, black)
  for (const i of [0, 1]) gifts(k, from + ((i + 0.5) * glass) / 2, glass / 2, i)
  for (const x of [from, middle, from + glass]) k.box(x, 1.319, 0.331, 0.061, 2.066, 0.106, gold)
  for (const y of [0.345, 2.313]) k.box(middle, y, 0.337, glass, 0.043, 0.103, gold)
  // The November view shows light and stock inside the open doorway.
  k.at((entry + right) / 2, step, 0, 0, () => {
    const half = (right - entry) / 2
    shopReveal(k, 0, [half - 0.099, 0.054], [half, 0.388], 2.096 - step, black, 0.25)
    panel(k, 0, 1.021, 0.048, 2 * half - 0.182, 2.048, '#32201b')
    panel(k, -0.062, 1.025, 0.064, 0.52, 1.572, '#794532')
    panel(k, 0.013, 1.768, 0.092, 0.489, 0.047, '!#fbc677')
    k.box(0.319, 0.864, 0.151, 0.038, 1.728, 0.223, '#733932')
    const goods: Stock[] = ['cartons', 'books', 'folds', 'flasks']
    goods.forEach((kind, j) => {
      const y = 0.484 + j * 0.311
      k.box(0.121, y, 0.175, 0.389, 0.041, 0.239, '#8e493b')
      k.at(0.121, y + 0.02, 0, 0, () => cluster(k, kind, 0.37, 0.21, 3 + j))
    })
    k.box(-0.331, 1.034, 0.186, 0.078, 1.888, 0.297, '#231b1b')
    k.box(-0.254, 1.027, 0.302, 0.027, 0.329, 0.035, gold)
  })
  k.box((entry + right) / 2, 2.216, 0.159, right - entry, 0.251, 0.351, black)
}

// A single projecting disc on No. 4. The signed public doorway is on No. 3.
function bracket(k: Kit, x: number) {
  k.box(x, 2.739, 0.563, 0.088, 0.106, 0.719, iron)
  k.cyl(x, 2.747, 0.921, 0.344, 0.344, 0.128, orange, 24, 0, 0, Math.PI / 2)
  for (const side of sides) {
    for (let i = 0; i < 12; i++) {
      const a = (Math.PI * i) / 6
      k.cyl(
        x + side * 0.068,
        2.747 + Math.sin(a) * 0.282,
        0.921 + Math.cos(a) * 0.282,
        0.018,
        0.018,
        0.016,
        ivory,
        6,
        0,
        0,
        Math.PI / 2
      )
    }
    k.sign(x + side * 0.069, 2.747, 0.921, 0.361, 0.43, 'P', 'transparent', ivory, (side * Math.PI) / 2, {
      font: 'Arial',
      weight: 900,
      height: 0.985,
    })
  }
}

function display(k: Kit, x: number, w: number, kind: number) {
  k.at(x, 0, 0, 0, () => {
    panel(k, 0, 1.14, 0.025, w, 1.868, kind === 2 ? '#d3c3a8' : '#896044')
    for (const s of sides) {
      panel(k, s * w * 0.251, 1.971, 0.153, 0.118, 0.045, '!#ffe6b8')
      k.box(s * w * 0.303, 0.446, 0.147, 0.063, 0.441, 0.084, iron)
    }
    k.box(0, 0.709, 0.147, w, 0.069, 0.233, '#9e724d')
    // Orange circular artwork and a freestanding board in separate panes.
    if (kind === 0) {
      k.box(-0.076, 1.24, 0.185, 0.791, 1.245, 0.071, '#d97b2d')
      panel(k, -0.076, 1.24, 0.223, 0.708, 1.146, '!#dec695')
      for (const y of [0.781, 1.687]) panel(k, -0.076, y, 0.229, 0.677, 0.108, orange)
      for (let i = 0; i < 3; i++) panel(k, -0.166, 1.499 - i * 0.064, 0.23, 0.387 - i * 0.061, 0.029, '#64452c')
    } else if (kind === 1) {
      k.cyl(0, 1.318, 0.162, 0.582, 0.582, 0.037, '!#e7782e', 24, Math.PI / 2)
    }
    if (kind !== 2) {
      const u = kind === 0 ? 0.028 : 0,
        y = kind === 0 ? 1.077 : 1.31,
        s = kind === 0 ? 0.59 : 1
      k.ball(u, y + s * 0.144, 0.239, s * 0.34, s * 0.137, 0.044, '#db9a45')
      for (const [i, c] of ['#8c4723', '#f1cb72', '#73914d', '#dca456'].entries())
        k.box(u, y + s * (0.022 - i * 0.081), 0.253, s * (i === 2 ? 0.718 : 0.634), s * 0.079, 0.053, c)
    }
    k.box(0, 1.149, 0.313, w, 1.884, 0.01, pane)
  })
}

function kitchen(k: Kit, w: number, main: boolean, step: number) {
  const left = -w / 2,
    doorL = left + 0.078 * w,
    doorR = left + w * (main ? 0.646 : 0.261)
  const glassL = doorR + (main ? 0.428 : 0.43),
    glassR = left + w * 0.934
  const door = (doorL + doorR) / 2
  k.box(0, 2.796, 0.133, w, 0.544, 0.388, navy)
  k.box(0, 3.087, 0.117, w, 0.092, 0.377, iron)
  for (const [a, b] of [
    [left, doorL],
    [doorR, glassL],
    [glassR, -left],
  ]) {
    k.box((a + b) / 2, 1.208, 0.169, b - a, 2.714, 0.409, navy)
    k.box((a + b) / 2, 2.512, 0.224, b - a + 0.052, 0.09, 0.358, iron)
  }
  for (const [a, b] of [
    [doorL, doorR],
    [glassL, glassR],
  ]) {
    const n = Math.round((b - a) / 0.27)
    panel(k, (a + b) / 2, 2.299, 0.234, b - a, 0.45, 'glass:#b6c6c4')
    for (let i = 0; i <= n; i++) k.box(a + ((b - a) * i) / n, 2.299, 0.268, 0.035, 0.439, 0.068, iron)
    for (const y of [2.095, 2.505]) k.box((a + b) / 2, y, 0.279, b - a, 0.067, 0.14, navy)
  }
  doorway(k, door, doorR - doorL, step, navy, main)
  k.box((glassL + glassR) / 2, 0.042, 0.162, glassR - glassL, 0.385, 0.392, navy)
  if (main) {
    windowGlass(k, (glassL + glassR) / 2, 1.144, 0.205, glassR - glassL, 1.871, 4, true)
    k.box(door, 2.807, 0.353, doorR - doorL + 0.096, 0.522, 0.108, orange)
    k.sign(door, 2.814, 0.416, doorR - doorL - 0.044, 0.471, 'POPEYES', 'transparent', '#fffcf2', 0, {
      font: 'Arial',
      weight: 900,
      height: 1.112,
      tracking: 0.058,
      raised: true,
    })
  } else {
    bracket(k, (doorR + glassL) / 2)
    const pitch = (glassR - glassL) / 3
    for (let i = 0; i < 3; i++) display(k, glassL + (i + 0.5) * pitch, pitch, i)
    for (let i = 1; i < 3; i++) k.box(glassL + i * pitch, 1.154, 0.305, 0.067, 1.834, 0.114, navy)
  }
}

export function marketFront(k: Kit, f: Elevation, no: 3 | 4 | 5) {
  if (Math.sin(f.yaw) >= -0.9 || f.w <= 4.8) return false
  const id = no === 5 ? 'w1211948491' : no === 4 ? 'w1211948490' : 'w1211948489'
  const door = no === 5 ? 0.326 : no === 4 ? -0.33 : -0.138
  const step = streetThreshold(k, id, f, f.w * door, 0.402)
  rooms(k, no, f.w, f.h)
  if (no === 5) wizard(k, f.w, step)
  else {
    // The neighbouring floor datums differ by 104 mm. Line up the transom,
    // fascia and cornice across the party wall, keeping each threshold local.
    const offset = no === 3 && k.scope === 'district' ? -0.104 : 0
    k.at(0, offset, 0, 0, () => kitchen(k, f.w, no === 3, step - offset))
  }
  return true
}
