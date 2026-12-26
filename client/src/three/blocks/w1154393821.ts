import { city, type Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { between, edge, gault, iron, lead, pitch, slate, stone, strip, wall } from './darwinCollege'
import type { BuildingDetail } from './types'

const aluminium = 'metal:#abaeac'
const dark = 'metal:#4a4c4b'
const eave = 3.169

// Aluminium screens slide across the fixed lights beside the opening
// garden doors. The narrower returns are plain glass between the jambs.
function garden(k: Kit, w: number, screen: boolean) {
  wall(k, w, 0.16, stone)
  k.box(0, 1.58, -0.094, w, 2.94, 0.165, 'glass:#414e52')
  k.box(0, 2.961, 0.017, w + 0.112, 0.228, 0.232, dark)
  for (const side of [-1, 1]) {
    k.box(side * (w / 2 - 0.133), 1.528, 0.014, 0.21, 2.863, 0.203, dark)
    k.box(side * (w / 2 - 0.291), 1.542, 0.071, 0.089, 2.74, 0.093, aluminium)
    k.box(side * (w * 0.237), 1.534, 0.046, 0.071, 2.734, 0.093, aluminium)
  }
  for (const y of [0.192, 2.823]) k.box(0, y, 0.064, w - 0.343, 0.071, 0.091, aluminium)
  if (screen) {
    const span = w * 0.473
    k.box(0, 1.504, 0.035, span, 2.63, 0.069, 'glass:#363e3f')
    for (const y of [0.143, 2.822]) k.box(0, y, 0.164, span + 0.06, 0.056, 0.072, aluminium)
    const n = Math.round(span / 0.107)
    for (let i = 0; i <= n; i++) strip(k, (i / n - 0.5) * span, 1.486, 0.175, 0.023, 2.67, aluminium)
    for (let i = 1; i <= 6; i++) strip(k, 0, 0.142 + i * 0.383, 0.173, span, 0.021, aluminium)
  }
}

// Five main roof planes converge on paired bands of ventilation blades.
// Keep the smaller surveyed breaks in the garden wall below the hips.
function lantern(k: Kit, centre: Vec2, base: Vec2[], breaks: Vec2[][]) {
  const shoulder = base.map((p) => between(centre, p, 0.439))
  const high = base.map((p) => between(centre, p, 0.264))
  for (let j = 0; j < 5; j++) {
    const next = (j + 1) % 5
    const a = base[j],
      b = base[next],
      l = shoulder[j],
      r = shoulder[next],
      u = high[j],
      v = high[next]
    const run = [a, ...breaks[j], b]
    let start = l
    for (let i = 1; i < run.length; i++) {
      const end = between(l, r, i / (run.length - 1))
      pitch(k, run[i - 1], run[i], eave, start, end, 6.56, slate)
      edge(k, run[i - 1], run[i], (w) => k.box(0, eave - 0.074, 0, w + 0.185, 0.186, 0.293, dark))
      start = end
    }
    k.rod(a[0], eave, a[1], l[0], 6.56, l[1], 0.067, dark, 4)
    pitch(k, l, r, 6.56, u, v, 8.08, '#363c40')
    k.rod(l[0], 6.63, l[1], u[0], 8.12, u[1], 0.126, aluminium, 4)
    for (let i = 0; i <= 8; i++) {
      const p = between(l, u, i / 8),
        q = between(r, v, i / 8)
      edge(k, p, q, (w) =>
        k.box(0, 6.57 + i * 0.189, 0.047, w, 0.066, 0.221, i === 0 || i === 8 ? aluminium : lead, 0.23)
      )
    }
    edge(k, u, v, (w) => {
      k.box(0, 8.81, -0.186, w, 1.455, 0.072, '#313639')
      for (const side of [-1, 1]) k.box((w / 2 - 0.053) * side, 8.831, -0.019, 0.15, 1.586, 0.181, aluminium)
      for (let i = 0; i < 7; i++) k.box(0, 8.223 + i * 0.184, 0.035, w - 0.21, 0.066, 0.264, dark, 0.336)
      k.box(0, 9.548, 0, w + 0.081, 0.113, 0.258, aluminium)
    })
    pitch(k, u, v, 9.544, centre, centre, 9.572, lead)
  }
}

// The back of Bradfield sits directly on the Silver Street boundary.
// The 2020 street views show the older stock, the pale repair at the
// Granary and a closed boarded gate. Keep the facing on the existing
// wall centreline, including both short segments across the gate.
function streetFrontage(k: Kit) {
  const wallLine = city.walls.find((f) => f.id === 'w143469322')!.points
  for (let i = 1; i < wallLine.length; i++) {
    edge(k, wallLine[i], wallLine[i - 1], (w) => {
      if (i === 6 || i === 7) {
        k.box(0, 0.838, 0, w + 0.035, 3.09, 0.441, '#70432d')
        const n = Math.round(w / 0.118)
        for (let j = 0; j < n; j++)
          strip(k, ((j + 0.5) / n - 0.5) * w, 0.952, 0.228, w / n - 0.01, 2.794, j % 3 ? '#956040' : '#885135')
        k.box(0, 2.369, 0, w + 0.04, 0.077, 0.462, '#604332')
      } else {
        const h = i === 8 ? 2.971 : 3.078
        k.box(0, (h - 0.89) / 2, 0, w + 0.067, h + 0.89, 0.449, i === 8 ? 'stock:#ead3af' : 'stock:#c5b299')
        k.box(0, h - 0.046, 0, w + 0.082, 0.166, 0.486, 'stock:#dfc69e')
      }
    })
  }
}

const model: BuildingDetail = {
  id: 'w1154393821',
  name: 'Bradfield Room lantern',
  view: [-211.229, 340.418, -208.829, 331.827, 3.6],
  mass(k, { points: p }) {
    const west = between(p[0], p[1], 0.255),
      east = between(p[7], p[5], 0.289)
    const tip = between(p[2], p[3])
    const centre = between(between(west, east), tip, 0.444)
    // Service strip and low cover behind the surviving boundary wall.
    streetFrontage(k)
    pitch(k, p[7], p[0], 3.035, east, west, 3.074, lead)
    for (const [a, b] of [
      [p[0], west],
      [east, p[7]],
    ])
      edge(k, a, b, (w) => {
        wall(k, w, 3.112, gault)
        k.box(0, 1.21, 0.022, 1.546, 2.493, 0.083, dark)
        k.box(0, 1.22, 0.073, 1.357, 2.362, 0.064, '#63615b')
        k.box(0.536, 1.211, 0.136, 0.056, 0.473, 0.084, iron)
      })
    const gardenLine = [west, p[1], p[2], p[3], p[4], p[5], east]
    for (let i = 1; i < gardenLine.length; i++)
      edge(k, gardenLine[i - 1], gardenLine[i], (w) => garden(k, w, w > 4.8))
    lantern(k, centre, [west, p[1], tip, p[5], east], [[], [p[2]], [p[3], p[4]], [], []])
    return true
  },
}
export default model
