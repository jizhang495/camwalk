import type { Vec2 } from '../../geo'
import { streetThreshold } from '../coreFrontage'
import { foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { arch, elevation, foliage, panel, saddle } from './queensEast'
import type { BuildingDetail, Elevation } from './types'

// Bodley & Garner, Queens’ College. The built chapel stops over the
// ridge of Walnut Tree Building. The low vestry fills the rest of the
// plot to Queens’ Lane, where the street cuts obliquely across the axis.
// https://history.queens.cam.ac.uk/college/buildings/chapel
const id = 'w148215571'
const brick = 'brick:#c89986',
  stone = 'portland:#e2cfad',
  weather = 'stone:#b7a389',
  tiles = 'slate:#cd876f'
const eaves = 11.68,
  ridge = 16.12,
  length = 32.05

function lancets(
  k: Kit,
  x: number,
  sill: number,
  spring: number,
  w: number,
  rise: number,
  lights: number,
  pane: string
) {
  const h = spring - sill,
    r = w / 2,
    pitch = w / lights
  const y = sill + h / 2
  panel(k, x, y, 0.041, w, h, pane)
  arch(k, x, spring, r, rise, 0.041, 0.123, weather, pane, 0.073, 6)
  arch(k, x, spring, r + 0.123, rise + 0.123, 0.114, 0.113, stone, undefined, 0, 6)
  arch(k, x, spring, r + 0.236, rise + 0.236, 0.114, 0.072, weather, undefined, -0.084, 6)
  for (const side of [-1, 1]) {
    k.box(x + side * (r + 0.117), y, 0.05, 0.233, h, 0.133, stone)
    k.box(x + side * (r + 0.024), y, 0.088, 0.063, h, 0.102, weather)
    for (let j = 0; j < 3; j++)
      panel(k, x + side * (r + 0.27), sill + ((j + 0.34) * h) / 3, 0.027, 0.074, h / 7, stone)
  }
  k.box(x, sill - 0.105, 0.082, w + 0.591, 0.21, 0.193, weather, -0.19)
  for (let i = 1; i < lights; i++) {
    const u = (i / lights - 0.5) * w
    const height = h + rise * Math.sqrt(1 - Math.abs(u) / r)
    k.box(x + u, sill + height / 2, 0.073, 0.087, height, 0.105, stone)
  }
  // Cusp each light separately, then carry the diagonal stone bars up
  // between them. The east window has seven lights divided 3 + 1 + 3.
  for (let i = 0; i < lights; i++) {
    const u = (i + 0.5 - lights / 2) * pitch
    const apex = rise * Math.sqrt(1 - Math.abs(u) / r)
    const y0 = spring + (lights === 7 && i === 3 ? rise * 0.4 : 0)
    const top = Math.min(apex * 0.65, 0.64)
    arch(k, x + u, y0, pitch / 2 - 0.041, top, 0.092, 0.055, stone, undefined, 0, 3)
    const fork = y0 + top + 0.034
    const dy = spring + apex * 0.903 - fork
    if (dy > 0.05) {
      for (const s of [-1, 1]) {
        const dx = s * pitch * 0.43
        const end = Math.min(spring + rise * Math.sqrt(1 - Math.abs(u + dx) / r), fork + dy)
        k.tri([x + u - 0.048, fork, 0.091], [x + u + 0.048, fork, 0.091], [x + u + dx, end, 0.091], stone)
        if (lights === 3 && i === 1) {
          const a = x + u + s * pitch * 0.319
          k.tri(
            [a - 0.061, fork + 0.344, 0.098],
            [a + 0.061, fork + 0.344, 0.098],
            [x + u, spring + rise - 0.058, 0.098],
            stone
          )
        }
      }
    }
  }
  for (const f of [0.28, 0.64]) panel(k, x, sill + h * f, 0.058, w, 0.038, 'metal:#514b4a')
  if (lights === 7) {
    k.box(x, sill + 1.293, 0.12, w, 0.131, 0.136, stone)
    for (const s of [-1, 1])
      arch(k, x + s * pitch * 2, spring + 0.306, 1.5 * pitch - 0.04, rise * 0.57, 0.099, 0.09, stone)
  }
}

function buttress(k: Kit, x: number, base: number) {
  k.box(x, (base + 1.07) / 2, 0.102, 0.703, 1.07 - base, 0.282, weather)
  k.box(x, 2.671, 0.096, 0.56, 3.322, 0.247, stone)
  k.box(x, 6.402, 0.071, 0.508, 4.261, 0.219, stone)
  k.box(x, 9.451, 0.055, 0.469, 2.007, 0.174, stone)
  for (const y of [1.042, 4.215, 8.479]) k.box(x, y, 0.09, y < 2 ? 0.687 : 0.592, 0.154, 0.265, weather, 0.24)
  k.tri([x - 0.236, 10.447, 0.139], [x + 0.236, 10.447, 0.139], [x, 11.199, 0.139], stone)
  for (const s of [-1, 1]) k.box(x + s * 0.127, 10.823, 0.058, 0.836, 0.083, 0.233, weather, 0, 0, -s * 1.246)
  k.box(x, 11.232, 0.114, 0.184, 0.161, 0.18, weather)
}

function parapet(k: Kit, w: number, y: number, n: number) {
  const pitch = w / n
  k.box(0, y - 0.277, -0.057, w, 0.574, 0.269, stone)
  k.box(0, y - 0.542, -0.031, w, 0.094, 0.351, weather)
  k.box(0, y + 0.024, -0.035, w, 0.077, 0.326, weather)
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5 - n / 2) * pitch
    k.box(x, y + 0.182, -0.04, pitch * 0.623, 0.342, 0.281, stone)
    k.box(x, y + 0.373, -0.04, pitch * 0.682, 0.075, 0.335, weather)
  }
}

function shield(k: Kit, x: number, y: number, z: number) {
  k.box(x, y, z, 0.306, 0.278, 0.087, weather)
  k.tri(
    [x - 0.153, y - 0.138, z + 0.044],
    [x, y - 0.326, z + 0.044],
    [x + 0.153, y - 0.138, z + 0.044],
    weather
  )
  k.box(x, y - 0.041, z + 0.048, 0.058, 0.32, 0.026, stone)
  k.box(x, y + 0.017, z + 0.048, 0.268, 0.057, 0.026, stone)
}

function portal(k: Kit, south: boolean) {
  const oak = south ? '#935632' : '#63402e'
  const spring = 1.64,
    r = south ? 0.815 : 0.74
  if (south) {
    k.box(0, 2.344, 0.031, 2.964, 4.716, 0.09, stone)
    k.box(0, 4.745, 0.09, 3.146, 0.191, 0.253, weather)
    for (const s of [-1, 1]) {
      k.box(s * 1.336, 2.393, 0.122, 0.208, 4.523, 0.193, weather)
      k.box(s * 1.336, 3.653, 0.161, 0.16, 1.541, 0.14, stone)
      k.box(s * 0.535, 3.176, 0.126, 1.387, 0.131, 0.137, weather, 0, 0, -s * 0.796)
      shield(k, s * 0.715, 3.951, 0.139)
    }
    k.box(0, 3.995, 0.153, 0.146, 1.351, 0.16, weather)
    for (const y of [3.663, 4.181, 4.529]) k.box(0, y, 0.14, 0.31, 0.073, 0.157, stone)
  }
  k.box(0, spring / 2, 0.096, r * 2, spring, 0.07, oak)
  arch(k, 0, spring, r, 0.858, 0.131, 0.083, weather, oak, 0.026, 6)
  arch(k, 0, spring, r + 0.083, 0.941, 0.157, 0.118, stone, undefined, 0.046, 6)
  arch(k, 0, spring, r + 0.201, 1.059, 0.203, 0.105, weather, undefined, -0.109, 6)
  for (const s of [-1, 1]) {
    k.box(s * (r + 0.155), spring / 2, 0.107, 0.302, spring, 0.142, weather)
    k.box(s * (r + 0.123), spring / 2, 0.177, 0.092, spring, 0.059, stone)
    k.box(s * (r + 0.149), 0.256, 0.138, 0.355, 0.515, 0.177, weather)
  }
  for (let j = -5; j <= 5; j++) {
    const height = spring + 0.858 * Math.sqrt(1 - Math.abs(j) / 6)
    k.box((j * r) / 6, height / 2, 0.135, j ? 0.008 : 0.031, height, 0.011, '#51321e')
  }
  k.box(0, 0.035, 0.134, 2.118, 0.078, 0.22, weather)
  k.cyl(0.287, 1.102, 0.178, 0.106, 0.106, 0.055, 'metal:#393435', 10, Math.PI / 2)
  k.box(0.287, 1.029, 0.219, 0.052, 0.198, 0.066, 'metal:#a27b50')
}

function court(k: Kit, f: Elevation, base: number, south: boolean) {
  const left = -f.w / 2
  const bays = [0.35, 4.221, 8.132, 12.834, 17.535, 22.236, 26.937, 31.638]
  const u = (x: number) => (south ? left + x : -left - x)
  const door = u((bays[1] + bays[2]) / 2)
  parapet(k, f.w, 11.826, 28)
  for (const [a, b] of [
    [0, 4.221],
    [8.132, south ? 27.98 : f.w],
  ]) {
    const x = u((a + b) / 2)
    for (const y of [0.866, 4.078, 8.494])
      k.box(x, y, y > 5 ? -0.037 : 0.026, b - a, y < 5 ? 0.13 : 0.075, 0.11, weather)
  }
  for (let i = 0; i < bays.length; i++) {
    if (south && i === 7) continue
    buttress(k, u(bays[i]), base)
    if (!i || i === 2) continue
    const x = u((bays[i - 1] + bays[i]) / 2)
    if (i === 1) lancets(k, x, south ? 4.244 : 5.734, 8.49, 1.714, 1.512, 2, 'leaded:#6e7576')
    else lancets(k, x, 4.245, 8.491, 2.408, 1.845, 3, i % 2 ? 'leaded:#726977' : 'leaded:#616976')
  }
  for (const d of [13.636, 26.243]) {
    k.box(u(d), 5.559, 0.121, 0.102, 11.271, 0.128, 'metal:#687484')
    k.box(u(d), 10.987, 0.122, 0.395, 0.336, 0.193, 'metal:#657583')
    k.box(u(d), 11.141, 0.122, 0.475, 0.07, 0.221, weather)
  }
  const threshold = streetThreshold(k, id, f, door)
  k.at(door, threshold, 0, 0, () => portal(k, south))
  if (south) {
    // Trained roses below the lights, particularly the first choir bay.
    // https://cambridge2000.com/cambridge2000/html/0008/P8292267.html
    for (const [d, h] of [
      [2.564, 1.858],
      [10.147, 2.724],
      [16.582, 1.326],
      [19.947, 2.141],
      [23.815, 1.712],
      [25.512, 1.56],
    ]) {
      const x = u(d),
        ground = streetThreshold(k, id, f, x)
      foliage(k, x, ground, 1.693, h)
      foliage(k, x + 0.308, ground, 1.234, h * 0.72)
      k.box(x, ground + h / 2, 0.102, 0.033, h, 0.049, '#65513a', 0, 0, 0.123)
    }
    for (const y of [5.443, 6.132]) k.box(door, y, 0.026, 3.816, 0.218, 0.111, stone)
    k.box(door, 5.777, 0.086, 1.172, 1.192, 0.129, stone)
    panel(k, door, 5.777, 0.155, 0.876, 0.859, 'leaded:#504e48')
    for (const d of [-0.145, 0.145]) {
      k.box(door + d, 5.777, 0.162, 0.047, 0.849, 0.049, stone)
      k.box(door, 5.777 + d, 0.183, 0.876, 0.046, 0.047, stone)
    }
    k.box(door, 6.436, 0.091, 1.352, 0.116, 0.237, weather)
    shield(k, u(0.435), 11.761, 0.134)
  } else lancets(k, door, 3.875, 5.267, 0.801, 0.598, 2, 'leaded:#585a5d')
}

function gable(k: Kit, w: number, base: number, east: boolean) {
  const rise = ridge - eaves + 0.127
  k.tri([-w / 2, eaves, 0], [w / 2, eaves, 0], [0, eaves + rise, 0], brick)
  for (const s of [-1, 1]) {
    k.box(
      (s * w) / 4,
      eaves + rise / 2,
      0,
      Math.hypot(w / 2, rise) + 0.07,
      0.181,
      0.349,
      weather,
      0,
      0,
      -s * Math.atan2(rise, w / 2)
    )
    k.box(s * (w / 2 - 0.42), 11.717, 0, 0.845, 0.861, 0.341, stone)
    buttress(k, s * (w / 2 - 0.433), base)
  }
  k.box(0, ridge + 0.315, 0, 0.29, 0.492, 0.362, weather)
  k.box(0, ridge + 0.765, 0, 0.105, 0.872, 0.161, weather)
  k.box(0, ridge + 0.903, 0, 0.554, 0.096, 0.167, weather)
  if (east) {
    lancets(k, 0, 5.586, 10.027, 5.534, 3.575, 7, 'leaded:#555763')
    k.box(0, 14.531, 0.027, 0.735, 0.708, 0.109, stone)
    panel(k, 0, 14.531, 0.093, 0.428, 0.439, '#393438')
  } else {
    k.box(0, 0.914, 0.029, w, 0.153, 0.119, weather)
    k.box(0, 5.139, 0.029, w, 0.138, 0.126, weather)
    lancets(k, 0, 5.529, 9.956, 2.793, 2.859, 3, 'leaded:#62626d')
    for (const s of [-1, 1]) lancets(k, s * 3.039, 5.436, 7.281, 0.599, 0.422, 1, 'leaded:#5a595d')
  }
}

function vestry(k: Kit, w: number, base: number) {
  // Queens’ Lane, John Sutton, Geograph 3856475 and 7362975. Stone
  // covers the low bays right down to the splayed foot. Keep the lane
  // face of the piers at 211 mm and the intervening foot within 102 mm.
  const pitch = (w - 0.513) / 3
  const pale = 'portland:#f1e4ca'
  const dress = 'honedStone:#d5c8b0'
  const shaded = 'honedStone:#908575'
  const soot = 'honedStone:#736759'
  const coping = 'honedStone:#ad9e87'
  const sides = [-1, 1]
  const sill = 1.403,
    head = 2.987,
    centre = (sill + head) / 2
  const step = 0.568
  const width = step * 3
  const bay = pitch - 0.439

  // Stop the sill and sloping foot inside the end piers. Continuous ashlar
  // at the foot takes its own splash marks from the shared stone finish.
  const run = w - 0.4
  panel(k, 0, (base + 0.544) / 2, 0.098, run, 0.544 - base, 'portland:#e4d2b4')
  k.box(0, 0.568, 0.041, run, 0.051, 0.121, weather)
  k.box(0, 0.638, 0.03, run, 0.126, 0.102, coping, -0.36)
  k.box(0, 1.032, 0.017, run, 0.665, 0.062, 'portland:#e7d7c0')
  k.box(0, 1.365, 0.034, run, 0.076, 0.126, dress)

  // Narrow forks rise from the two mullions to the square lintel.
  // Leave the little triangular panes above them in the same leaded glass.
  function lights(x: number, shade: string) {
    panel(k, x, centre, 0.011, width, head - sill, shade)
    for (const s of sides) {
      k.box(x + (s * (bay + width)) / 4, centre, 0.015, (bay - width) / 2, head - sill, 0.117, pale)
      k.box(x + s * (width / 2 + 0.03), centre, 0.044, 0.075, head - sill, 0.071, shaded)
      // At the angle down the lane a deep bar hides almost the entire
      // pane. The slim forks stay close to the glass, well inside the jambs.
      k.box(x + (s * step) / 2, centre, 0.017, 0.028, head - sill, 0.014, '#e7ddc8')
      const fork = 0.255
      for (const i of [-1, 0, 1])
        k.box(
          x + i * step + (s * step) / 4,
          head - fork / 2,
          0.022,
          0.028,
          Math.hypot(step / 2, fork),
          0.016,
          '#ebe2d0',
          0,
          0,
          s * Math.atan2(step / 2, fork)
        )
    }
    k.box(x, head + 0.047, 0.025, bay, 0.094, 0.118, pale)
    k.box(x, head + 0.047, 0.033, width + 0.138, 0.094, 0.154, shaded)
    k.box(x, 3.307, 0.034, bay, 0.451, 0.128, pale)
    for (const i of [-1, 0, 1]) {
      const u = x + i * 0.798
      k.box(u, 3.46, 0.11, 0.153, 0.151, 0.085, shaded, 0.426)
      k.box(u, 3.517, 0.123, 0.204, 0.058, 0.165, coping)
      k.box(u, 3.558, 0.128, 0.255, 0.045, 0.188, dress)
    }
  }

  // Three framed merlons per bay, with darker recessed centres.
  // Match the height of the existing parapet round both short returns.
  k.box(0, 3.576, 0.059, w, 0.088, 0.212, soot)
  k.box(0, 3.65, 0.057, w, 0.086, 0.252, coping)
  k.box(0, 3.958, -0.048, w, 0.545, 0.25, pale)
  k.box(0, 4.235, -0.031, w, 0.091, 0.31, shaded)
  function merlon(x: number) {
    k.box(x, 4.45, -0.059, 0.781, 0.416, 0.242, weather)
    panel(k, x, 4.468, 0.074, 0.602, 0.322, shaded)
    for (const s of sides) k.box(x + s * 0.337, 4.465, 0.088, 0.073, 0.386, 0.08, coping)
    k.box(x, 4.309, 0.081, 0.695, 0.048, 0.091, coping)
    k.box(x, 4.65, 0.063, 0.761, 0.046, 0.154, soot)
    k.box(x, 4.6795, -0.04, 0.847, 0.058, 0.345, coping)
  }

  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * pitch
    k.box(x, (base + 0.612) / 2, 0.084, 0.473, 0.612 - base, 0.254, pale)
    k.box(x, 2.091, 0.077, 0.445, 3.018, 0.248, pale)
    k.box(x, 3.662, 0.082, 0.478, 0.126, 0.261, dress)
    k.tri([x - 0.236, 3.721, 0.191], [x + 0.236, 3.721, 0.191], [x, 4.284, 0.191], dress)
    for (const s of sides)
      k.box(x + s * 0.118, 4.001, 0.106, 0.642, 0.071, 0.234, soot, 0, 0, -s * Math.atan2(0.563, 0.236))
    if (i === 3) continue
    const mid = x + pitch / 2
    lights(mid, i === 1 ? 'leaded:#41413e' : 'leaded:#34363b')
    for (const n of [-1, 0, 1]) merlon(mid + (n * pitch) / 3)
  }
}

export default {
  id,
  name: 'Queens’ chapel from Walnut Tree Court',
  view: [-104.058, 153.834, -113.56, 127.15, 6.82],
  wall: brick,
  roof: tiles,
  eaves,
  roofRise: ridge - eaves,
  mass(k, b) {
    const [ne, se, , , , sw, nw] = b.points
    const split = (a: Vec2, b: Vec2): Vec2 => {
      const t = length / Math.hypot(b[0] - a[0], b[1] - a[1])
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
    }
    const south = split(sw, se),
      north = split(nw, ne)
    const level = foundationLevel(b)
    function wall(a: Vec2, b: Vec2, h: number, draw: (f: Elevation, base: number) => void) {
      elevation(k, a, b, h, (f) => {
        const base = k.scope === 'building' ? 0 : wallFooting(a, b, level, 0)
        k.box(0, (base + h) / 2, -0.101, f.w + 0.025, h - base, 0.202, brick)
        draw(f, base)
      })
    }
    wall(sw, south, eaves, (f, base) => {
      court(k, f, base, true)
      saddle(k, length, 10.09, eaves - 0.052, ridge - eaves + 0.052, tiles)
    })
    wall(north, nw, eaves, (f, base) => court(k, f, base, false))
    wall(nw, sw, eaves, (f, base) => gable(k, f.w, base, false))
    wall(south, north, eaves, (f, base) => gable(k, f.w, base, true))
    // Queens’ Lane is half a metre uphill from the chapel datum.
    const lift = 0.49,
      low = 4.102 + lift
    wall(se, ne, low, (f, base) => k.at(0, lift, 0, 0, () => vestry(k, f.w, base - lift)))
    for (const [a, b] of [
      [south, se],
      [ne, north],
    ])
      wall(a, b, low, (f) => parapet(k, f.w, 4.298 + lift, 10))
    const roof = ([x, z]: Vec2): [number, number, number] => [x, low, z]
    k.tri(roof(south), roof(se), roof(ne), 'metal:#6e7374')
    k.tri(roof(south), roof(ne), roof(north), 'metal:#6e7374')
    return true
  },
} satisfies BuildingDetail
