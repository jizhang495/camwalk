import { panel, sheet } from '../blocks/botolphMasonry'
import { clearPane } from '../blocks/norfolkJoinery'
import type { Kit } from '../kit'
import type { Coat } from './homeFinish'
import { paintWall, type Hole } from './homeFronts'
import { iron, rail } from './renardLights'

export const metal = 'metal:#303539'
const curtains = ['#d2d6c9', '#aea998', '#c0b7ae', '#8a9ca0', '#cbcaba']
const rooms = ['#75858e', '#6f7673', '#515c67', '#879ca7', '#626f77']

// Tall thermally broken frames. The lower third is normally a fixed
// pane. Doors in the recessed balconies have no intermediate rail.
export function light(k: Kit, o: Hole, seed: number, sliding = false) {
  const { x, w, low, top } = o
  const h = top - low
  const y = (low + top) / 2
  const z = -o.deep
  const pair = w > 1.045
  const mullion = x + (sliding ? 0 : (seed % 2 ? 1 : -1) * w * 0.103)
  const blind = seed % 7 === 0 || seed % 7 === 3
  const tint = 'glass:' + curtains[seed % 5]
  panel(k, x, y, z, w, h, metal)
  panel(k, x, y, z + 0.011, w - 0.119, h - 0.125, 'glass:' + rooms[seed % 5], 0.926, 0.556)
  if (blind) {
    const drop = (seed % 3 === 1 ? 0.418 : 0.968) * (h - 0.124)
    panel(k, x, top - 0.062 - drop / 2, z + 0.019, w - 0.131, drop, tint, 1.051, 0.829)
    if (seed % 3 === 1) panel(k, x, top - 0.061 - drop, z + 0.026, w - 0.132, 0.035, iron)
    else if (pair)
      for (const s of [-1, 1])
        panel(k, x + s * w * 0.29, y, z + 0.024, 0.029, h - 0.132, 'glass:#a4a6a4', 0.8, 0.67)
  } else if (seed % 4 !== 1) {
    const s = seed % 2 ? -1 : 1
    const part = (w - 0.123) * (0.12 + (seed % 4) * 0.041)
    panel(k, x + (s * (w - 0.124 - part)) / 2, y, z + 0.02, part, h - 0.131, tint, 0.747, 0.508)
    panel(k, x + s * ((w - 0.124) / 2 - part), y, z + 0.024, 0.022, h - 0.135, 'glass:#82858a', 0.647, 0.469)
  }
  if (pair) panel(k, mullion, y, z + 0.042, 0.063, h - 0.055, metal)
  if (!sliding && h > 1.56) panel(k, x, low + h * 0.384, z + 0.035, w - 0.061, 0.061, metal)
  k.box(x, low + 0.004, z + 0.085, w + 0.035, 0.032, 0.191, metal)
  if (!sliding && pair && h > 1.85 && seed % 13 === 3) {
    // A few of the outward opening lights stand ajar.
    const l = x - w / 2 + 0.034,
      r = mullion - 0.018,
      b = low + h * 0.39,
      t = top - 0.039
    sheet(k, [l, b, 0.063], [r, b, 0.063], [r, t, z + 0.048], [l, t, z + 0.048], metal)
    sheet(
      k,
      [l + 0.043, b + 0.044, 0.07],
      [r - 0.044, b + 0.044, 0.07],
      [r - 0.044, t - 0.038, z + 0.062],
      [l + 0.043, t - 0.038, z + 0.062],
      'glass:#acb4b3',
      0.896,
      0.716
    )
    k.box((l + r) / 2, b, 0.05, r - l, 0.04, 0.059, metal)
  }
}

export function wall(k: Kit, w: number, high: number, brick: Coat, holes: Hole[], seed: number, base = -0.465) {
  paintWall(k, {
    w,
    base,
    tops: [
      [0, high],
      [w, high],
    ],
    holes,
    paint: () => brick,
    sills: 'plain',
  })
  holes.forEach((o, i) => {
    if (o.kind === 'window') light(k, o, seed + i * 3)
  })
  k.box(w / 2, high + 0.006, -0.089, w + 0.022, 0.088, 0.221, metal)
}

export function store(k: Kit, o: Hole, garage = false) {
  const { x, w, low, top, deep } = o
  const y = (low + top) / 2,
    h = top - low
  panel(k, x, y, -deep, w, h, metal)
  panel(k, x, y, 0.02 - deep, w - 0.135, h - 0.099, garage ? 'metal:#3f4546' : 'metal:#4c5354', 0.86, 1.05)
  if (garage) {
    for (let i = 1; i < 5; i++) panel(k, x, low + (h * i) / 5, 0.029 - deep, w - 0.138, 0.014, '#2f3436')
  } else {
    panel(k, x, y, 0.036 - deep, 0.038, h - 0.033, metal)
    panel(k, x + 0.089, y + 0.37, 0.042 - deep, 0.098, 0.247, '#ddd8cd')
  }
  k.box(x - 0.1, low + 0.927, 0.046 - deep, 0.134, 0.047, 0.062, 'metal:#afaca6')
  k.box(x, low - 0.036, -0.018, w + 0.053, 0.091, 0.351, 'castConcrete:#aaa497')
}

// A loggia is a cut through the full floor height, with its own slab,
// sheltered door and guard. Some corners have a second opening on the return.
export function loggia(k: Kit, o: Hole, seed: number, screen = false, flowers = false) {
  const { x, w, low, top, deep } = o
  panel(k, x, (low + top) / 2, -deep, w, top - low, 'stock:#988169', 0.872, 0.61)
  const slider: Hole = {
    ...o,
    kind: 'window',
    w: Math.min(2.22, w - 0.175),
    low: low + 0.027,
    top: Math.min(low + 2.17, top - 0.058),
    deep: deep - 0.035,
  }
  light(k, slider, seed, true)
  k.box(x, low - 0.016, -deep / 2, w, 0.061, deep + 0.047, 'castConcrete:#b4aea1')
  if (screen) {
    k.box(x, low + 0.536, -0.108, w, 1.014, 0.069, 'metal:#81878b')
    k.box(x, low + 1.05, -0.104, w, 0.055, 0.093, iron)
    for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.025), low + 0.542, -0.053, 0.044, 1.075, 0.058, iron)
  } else {
    k.at(x, low, -0.069, 0, () => rail(k, w, 0, metal))
    if (flowers) {
      k.box(x + w * 0.271, low + 0.96, 0.018, 0.479, 0.187, 0.179, '#aa3c52')
      k.box(x + w * 0.271, low + 1.066, 0.018, 0.524, 0.053, 0.209, '#cd5466')
      for (const d of [-0.165, 0, 0.165])
        k.ball(x + w * 0.271 + d, low + 1.128, 0.012, 0.118, 0.112, 0.093, '#58743a')
    }
  }
}

// A short glimpse of a common hall through the locked screen. Keep
// all the joinery behind the wall line, including in the public passages.
export function lobby(k: Kit, o: Hole) {
  k.at(o.x, o.low, -0.17, 0, () => {
    const w = o.w,
      h = o.top - o.low,
      back = 0.17 - o.deep
    panel(k, 0, h / 2, back, w, h, 'render:#cfbea8', 0.725, 0.94)
    panel(k, -0.13, 1.003, back + 0.013, 0.823, 2.01, 'matte:#866249')
    k.box(-0.131, 2.067, back + 0.049, 0.898, 0.093, 0.075, iron)
    k.box(-0.417, 1.017, back + 0.062, 0.105, 0.038, 0.06, 'metal:#bcbaab')
    k.box(0, h - 0.049, back / 2, 0.5, 0.078, 0.156, 'light:#ffe5b9')
    panel(k, 0, h / 2, 0, w - 0.057, h - 0.057, clearPane)
    for (const x of [-w / 2 + 0.034, 0.884 - w / 2, w / 2 - 0.034]) k.box(x, h / 2, 0, 0.07, h, 0.077, metal)
    for (const y of [0.065, 0.92, h - 0.067]) k.box(0, y, 0, w, y === 0.92 ? 0.055 : 0.135, 0.078, metal)
    k.box(0.765 - w / 2, 1.087, 0.072, 0.035, 0.584, 0.067, 'metal:#cbcbca')
    k.box(w / 2 - 0.108, 1.297, 0.058, 0.149, 0.268, 0.07, iron)
    panel(k, w / 2 - 0.108, 1.314, 0.098, 0.109, 0.203, 'metal:#a49e94')
    panel(k, w / 2 - 0.108, 1.364, 0.103, 0.067, 0.034, 'light:#d4e6cc')
    k.box(0, -0.023, 0.082, w, 0.065, 0.212, 'castConcrete:#c4bcb0')
  })
}
