import type { Feature, Vec2 } from '../../../geo'
import { bicycle } from '../../furniture'
import type { Kit } from '../../kit'
import { windowGlass } from '../../wallPanel'
import { flatRoof, glassDoor } from '../bakerWindows'
import { onGround } from '../brickWalls'
import { coat, panel } from '../homeFinish'
import { balustrade } from '../homeModern'
import { block, rect } from '../judgeParts'
import { dish } from '../matthewsVillaParts'
import type { Place } from '../placePainters'
import { along, cycleStand, lampColumn, sheet, walls, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import {
  boxes,
  bridge,
  bus,
  busYaw,
  end,
  fence,
  front,
  garden,
  lamp,
  porch,
  rack,
  signs,
  soffit,
  street,
  streetYaw,
  tall,
  west,
} from './plans/orchardGate'

const amber = coat('brick:#d39f77')
const iron = 'metal:#3f3c39'
const trim = 'metal:#989995'
const grain = ['#856f5d', '#776658', '#7c6d5c', '#86725f', '#7a695b']

// The upper storey is set apart by a thin projecting metal sill and
// weathered boarding, lighter in the strip protected by the eaves.
function shell(k: Kit, l: number, r: number, base: number, h: number, boards = h - 2.811) {
  if (boards > base) panel(k, l, r, base, boards, 0, amber)
  const foot = Math.max(base, boards)
  if (foot >= h) return
  block(k, [l - 0.014, r + 0.013], [h - 0.184, h + 0.214], [-0.091, 0.321], trim, 'flrtu')
  rect(k, l, r, foot, h, 0, '#594a3e')
  const count = Math.round((h - foot) / 0.16),
    step = (h - foot) / count
  for (let i = 0; i < count; i++) {
    const y = foot + i * step
    rect(
      k,
      l,
      r,
      y + 0.011,
      y + step,
      0.008,
      i > count - 3 ? '#b68d67' : grain[(i + Math.floor(h)) % grain.length]
    )
  }
  block(k, [l, r], [foot - 0.075, foot + 0.02], [-0.013, 0.071], iron)
}

function opening(k: Kit, x: number, y: number, w = 0.924, h = 2.126, n = 1, tilt = false) {
  const l = x - w / 2,
    r = x + w / 2,
    b = y - h / 2,
    t = y + h / 2
  block(k, [l - 0.025, r + 0.025], [b - 0.034, t + 0.036], [0, 0.056], iron, 'flrtu')
  const seed = Math.round(7 * x + 1.9 * y)
  for (let i = 0; i < n; i++) windowGlass(k, l + ((i + 0.5) * w) / n, y, 0.066, w / n - 0.068, h - 0.048, seed)
  if (h > 1.7) rect(k, l, r, b + 0.688, b + 0.744, 0.084, iron)
  if (tilt) {
    const z = 0.211
    k.box(x, t - 0.491, z, w, 1.022, 0.053, iron, -0.237)
    k.box(x, t - 0.481, z + 0.032, w - 0.087, 0.906, 0.021, 'glass:#6c7880', -0.237)
  }
  block(k, [l - 0.037, r + 0.037], [b - 0.094, b - 0.018], [0, 0.108], iron)
}

function stair(k: Kit, l: number, r: number, h: number, levels: number) {
  const y = h - 2.876 * levels
  block(k, [l, r], [y, h], [0, 0.095], iron, 'flru')
  for (let i = 0; i < levels; i++) {
    const bottom = y + i * 2.876 + (i === 0 ? 0.114 : 0.469)
    const top = y + (i + 1) * 2.876 - (i === levels - 1 ? 0.125 : 0.378)
    const mid = (bottom + top) / 2
    for (let j = 0; j < 3; j++) {
      const x = l + ((j + 0.5) * (r - l)) / 3
      windowGlass(k, x, mid, 0.102, (r - l) / 3 - 0.061, top - bottom, 2 + i, false, 'glass:#576570')
    }
    rect(k, l, r, mid - 0.021, mid + 0.022, 0.129, iron)
    if (i) rect(k, l + 0.06, r - 0.06, bottom - 0.798, bottom - 0.049, 0.102, 'metal:#484f54')
  }
  block(k, [l - 0.092, r + 0.082], [h - 0.176, h], [0, 0.904], trim, 'flru')
  block(k, [l - 0.092, r + 0.082], [h, h + 0.249], [0.281, 0.904], trim)
}

function court(k: Kit, w: number, h: number) {
  const n = Math.round(w / 3.448)
  for (let i = 0; i < n; i++) {
    const x = w * ((i + 0.5) / n - 0.5)
    for (let y = 1.492; y < h; y += 2.95) opening(k, x, y, 1.298, 1.571, 2)
  }
}

function guard(k: Kit, l: number, r: number, y: number) {
  balustrade(k, l, r, y, 0.087, 'glass:#858985', 1.091)
  k.box((l + r) / 2, y + 0.044, 0.089, r - l, 0.11, 0.094, iron)
  for (let j = 0; j <= 3; j++) k.box(l + (j * (r - l)) / 3, y + 0.518, 0.084, 0.047, 1.086, 0.04, trim)
}

function driveFlats(k: Kit, site: Feature) {
  const h = 9.176
  flatRoof(k, west, h, 0.271, trim)
  walls(
    k,
    site,
    h,
    ({ w }, base, i) => {
      const l = -w / 2,
        r = w / 2
      shell(k, l, r, base, h)
      if (i === 8) {
        stair(k, l, l + 2.322, h, 2)
        for (const x of [4.171, 6.662, 9.161, 11.647, 14.141]) {
          opening(k, l + x, 4.366, 0.852, 2.246, 1, x > 6)
          opening(k, l + x, 7.663, 0.859, 2.318)
          if (x > 6) opening(k, l + x, 1.5, 0.317, 1.441)
        }
        opening(k, r - 1.532, 7.663, 2.34, 2.318, 3)
        k.box(r - 0.311, 1.308, 0.11, 0.077, 2.691, 0.08, iron)
      } else if (i === 1) {
        opening(k, l + 1.046, 7.663, 1.513, 2.318, 2)
        glassDoor(k, 0, 3.091, 1.677, 2.222, false)
      } else if (i === 7) stair(k, l, r, h, 2)
      else if (w > 3.1) court(k, w, h)
    },
    west
  )
  flatRoof(k, front, h, 0.263, trim)
  walls(
    k,
    site,
    h,
    ({ w }, base, i) => {
      if (i === 2) return
      const l = -w / 2,
        r = w / 2
      shell(k, l, r, base, h)
      if (i === 1) {
        opening(k, l + 1.526, 7.661, 2.291, 2.304, 3)
        for (const x of [1.528, 3.981, 6.434, 8.887]) {
          opening(k, l + x, 4.366)
          if (x > 3) opening(k, l + x, 7.661, 0.879, 2.304)
          opening(k, l + x, 1.447, x > 3 ? 0.305 : 1.407, 1.576, x > 3 ? 1 : 2)
        }
        k.box(r - 1.793, 1.083, 0.116, 0.48, 0.571, 0.235, 'enamel:#a1352b')
      } else if (i === 5) glassDoor(k, 0, 3.091, 1.728, 2.221, false)
      else if (w > 3.1) court(k, w, h)
    },
    front
  )

  sheet(k, bridge.map(([x, z]): P3 => [x, soffit, z]).reverse(), '#777267')
  sheet(
    k,
    bridge.map(([x, z]): P3 => [x, 3.083, z]),
    '#817a70'
  )
  walls(
    k,
    site,
    3.083,
    ({ w }, _, i) => {
      rect(k, -w / 2, w / 2, soffit, 3.083, 0, '#5d534b')
      if (i === 0 || i === 2) {
        block(k, [-w / 2, w / 2], [2.918, 3.083], [0, 0.135], iron, 'flrtu')
        guard(k, -w / 2, w / 2, 3.083)
        k.box(0, 2.761, 0.048, 0.324, 0.118, 0.101, 'enamel:#dfdac9')
      }
    },
    bridge
  )
}

function balconies(k: Kit, l: number, r: number, h: number) {
  const d = 1.317,
    w = r - l
  k.at((l + r) / 2, 0, -d, 0, () => {
    shell(k, -w / 2, w / 2, 3.032, h, 3.032)
    for (const y of [3.159, 6.131, 9.129]) {
      for (const x of [-1.099, 1.094]) opening(k, x, y + 1.142, 1.557, 2.232, 2)
    }
  })
  for (const s of [-1, 1]) {
    k.at(s < 0 ? r : l, 0, 0, (s * Math.PI) / 2, () =>
      shell(k, Math.min(0, d * s), Math.max(0, d * s), 3.032, h, 3.032)
    )
  }
  block(k, [l, r], [2.804, 3.074], [-d, 0.203], iron, 'flrtu')
  guard(k, l, r, 3.074)
  k.at(0, 0, -d + 0.207, 0, () => {
    for (const x of [l + 1.135, r - 1.135]) {
      block(k, [x - 0.901, x + 0.901], [6.023, 6.117], [-0.257, 0.135], iron, 'flrtu')
      guard(k, x - 0.901, x + 0.901, 6.116)
    }
  })
  block(k, [l, r], [h - 0.056, h], [-d, 0.01], trim, 'u')
  block(k, [l, r], [8.932, 9.109], [-d, 0.029], iron, 'flrtu')
}

function busFlats(k: Kit, site: Feature) {
  const h = 12.013
  flatRoof(k, tall, h, 0.271, trim)
  walls(
    k,
    site,
    h,
    ({ w }, base, i) => {
      const l = -w / 2,
        r = w / 2
      if (i === 1) {
        const a = l + 10.786,
          b = l + 15.354
        shell(k, l, a, base, h)
        shell(k, b, r, base, h)
        panel(k, a, b, base, 3.032, 0, amber)
        balconies(k, a, b, h)
        stair(k, l, l + 2.793, h, 3)
        glassDoor(k, l + 1.382, 0, 1.677, 2.297, false)
        for (const y of [1.439, 4.378, 7.342, 10.436]) {
          for (const x of [4.343, 6.713, 9.079, 17.186, 20.043, 22.946]) opening(k, l + x, y)
        }
        for (const x of [11.944, 14.256]) opening(k, l + x, 1.453, 1.351, 1.992, 2)
        opening(k, l + 25.225, 10.435, 2.376, 2.147, 3)
        stair(k, r - 3.412, r, h, 1)
        opening(k, r - 1.947, 2.868, 1.418, 2.351, 2)
        dish(k, l + 24.098, 6.409)
        return
      }
      shell(k, l, r, i === 3 ? 6.144 : i === 7 ? 9.176 : base, h)
      if (i === 0) {
        stair(k, r - 2.527, r, h, 3)
        k.box(r - 0.567, 1.241, 0.054, 0.279, 0.382, 0.13, 'enamel:#c6af5b')
      } else if (i === 2) stair(k, l, r, h, 1)
      else if (i !== 3 && i !== 7 && w > 3) court(k, w, h)
    },
    tall
  )

  const low = 6.144
  flatRoof(k, [end[0], ...end.slice(3)], low, 0.248, trim)
  sheet(k, porch.map(([x, z]): P3 => [x, soffit, z]).reverse(), '#796f65')
  walls(
    k,
    site,
    low,
    ({ w }, base, i) => {
      if (i === 7) return
      if (i < 3) {
        panel(k, -w / 2, w / 2, base, soffit, 0, amber)
        if (i === 1) glassDoor(k, 0, 0, 1.58, 2.311, false)
      } else {
        shell(k, -w / 2, w / 2, base, low)
        if (i === 3) opening(k, w / 2 - 1.641, 4.575, 2.612, 2.205, 3)
        else if (w > 3.3) court(k, w, low)
      }
    },
    end
  )
  walls(
    k,
    site,
    low,
    ({ w }, _, i) => {
      if (i !== 0) return
      shell(k, -w / 2, w / 2, soffit, low)
      opening(k, w / 2 - 0.451, 4.585, 0.328, 2.211)
    },
    porch
  )
}

function flats(k: Kit, site: Feature) {
  driveFlats(k, site)
  busFlats(k, site)
}

export default {
  homes: { w262729090: flats },
  *paint(k) {
    yield* paintYard(k, garden)
    along(k, fence, 1.748, (w, _, last) => {
      k.box(-w / 2, 0.448, 0, 0.119, 1.247, 0.123, '#766754')
      if (last) k.box(w / 2, 0.448, 0, 0.119, 1.247, 0.123, '#766754')
      for (const y of [0.213, 0.521, 0.823]) k.box(0, y, 0.068, w + 0.021, 0.101, 0.048, '#93816c')
    })
    lampColumn(k, ...lamp, busYaw, 5.243)
    yield
    for (const [i, u] of rack.entries()) {
      onGround(k, street(u, 2.242), streetYaw, () => {
        cycleStand(k, 0, 0)
        if (i === 1) k.at(0.188, 0, 0, 0.033, () => bicycle(k, '#53696a', false))
      })
      yield
    }
    for (const [u, v, w, h] of boxes) {
      onGround(k, bus(u, v), busYaw, () => {
        k.box(0, h / 2 - 0.074, 0, w, h + 0.148, 0.415, u < 11 ? '#c4c7c5' : '#737e79')
        k.box(0, h, 0, w + 0.044, 0.046, 0.45, 'metal:#a1a6a3')
        k.box(0, h / 2, 0.212, 0.014, h, 0.016, iron)
        k.box(-0.079, h * 0.711, 0.22, 0.038, 0.126, 0.032, iron)
      })
      yield
    }
    for (const p of signs) {
      onGround(k, p, streetYaw + Math.PI / 2, () => {
        k.cyl(0, 1.49, 0, 0.051, 0.063, 3.156, trim, 8)
        k.box(0, 2.461, 0.091, 1.074, 1.143, 0.069, 'metal:#b6bbb6')
        for (const y of [2.012, 2.465, 2.893]) k.box(0, y, 0.036, 1.049, 0.043, 0.077, trim)
      })
    }
  },
} satisfies Place
