import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { fan, glass, iron, light, pairedDoor, panel, stone } from './physiologyLabs'

// Physiology, D034. The portico faces the lawn behind Mineralogy.
// The exceptionally deep west bows face the approach from Tennis Court Road.
const brick = 'stock:#ae9e99'
const red = 'brick:#e5b698'
const buff = 'portland:#e3c395'
const cap = 'stone:#c5b296'
const copper = 'metal:#637973'

function lobby(k: Kit) {
  // The OSM doorway is in the low projection, ahead of the laboratory wall.
  k.box(0, 1.94, -0.966, 2.59, 4, 1.93, brick)
  for (const s of [-1, 1]) {
    k.box(s * 1.14, 1.97, 0.061, 0.31, 3.94, 0.173, red)
    k.box(s * 1.14, 2.53, 0.129, 0.097, 0.13, 0.142, iron)
    k.ball(s * 1.14, 2.7, 0.182, 0.149, 0.149, 0.149, '#f7f8ea')
    const x = 0.417 * s
    k.box(x, 1.118, 0.048, 0.824, 2.18, 0.09, '#78523b')
    for (const y of [0.43, 0.89, 1.35, 1.84]) {
      panel(k, x, y, 0.101, 0.544, 0.35, '#493322')
      panel(k, x, y, 0.115, 0.491, 0.299, y === 1.35 ? glass : '#64452e')
    }
    k.ball(s * 0.126, 1.11, 0.141, 0.04, 0.04, 0.045, 'metal:#c39657')
  }
  light(k, 0, 2.218, 1.68, 0.656, 3, 1, { paint: '#654731' })
  for (const x of [-0.54, 0, 0.54])
    for (const s of [-1, 1]) {
      k.box(x, 2.547, 0.109, 0.75, 0.029, 0.03, '#5e3e28', 0, 0, s * 0.795)
    }
  k.box(0, 3.013, 0.063, 2.59, 0.246, 0.161, stone)
  k.sign(0, 3.019, 0.151, 1.36, 0.205, 'PHYSIOLOGY', '#d4c4ae', '#6a6057', 0, {
    font: 'serif',
    weight: 400,
    tracking: 0.045,
  })
  k.box(0, 3.61, 0.015, 1.83, 0.25, 0.074, stone)
  k.box(0, 3.995, -0.91, 2.82, 0.179, 2.13, cap)
  k.box(0, 0.04, 0.084, 1.92, 0.09, 0.231, cap)
  k.at(1.295, 0, -0.96, Math.PI / 2, () => light(k, 0, 0.64, 1.21, 2.26, 3, 4, { sill: stone }))
}

// The open flight coils in the 4 m return between the classical front
// and the two oriels. Keep its foot and services against the collision wall.
function escapeStair(k: Kit) {
  k.box(0, 1.15, 0.075, 2.02, 2.32, 0.141, '#473e39')
  for (let i = 0; i < 9; i++) panel(k, 0, 0.25 + 0.212 * i, 0.153, 1.9, 0.064, iron)
  for (const y of [2.7, 6.95, 11.2, 15.45]) {
    if (y < 15) light(k, -0.91, y, 1.08, 2.23, 2, 1, { surround: buff })
    k.box(-0.92, y - 0.076, 0.71, 1.57, 0.154, 1.52, iron)
    k.box(-1.62, y + 0.49, 1.4, 0.056, 1.04, 0.056, iron)
    k.box(-1.62, y + 1, 0.7, 0.062, 0.065, 1.4, iron)
    k.box(-0.87, y + 1, 1.4, 1.51, 0.065, 0.056, iron)
  }
  const cx = 0.16,
    cz = 1.37,
    r = 1.25
  k.cyl(cx, 9.147, cz, 0.116, 0.116, 13.38, iron, 8)
  k.rod(cx, 2.48, 0, cx, 3.21, cz, 0.083, iron, 6)
  k.rod(-1.607, 2.215, 0, -1.607, 2.621, 1.425, 0.063, iron, 6)
  k.box(-0.834, 15.939, 0.051, 1.709, 0.92, 0.113, iron)
  for (const x of [-1.38, -0.955, -0.53, -0.105]) k.box(x, 15.996, 1.389, 0.037, 1.009, 0.037, iron)
  const step = (2 * Math.PI) / 20
  for (let i = 0; i < 60; i++) {
    const t = i * step + Math.PI
    const y = 2.7 + (4.25 * i) / 20
    const x = cx + r * Math.cos(t),
      z = cz + r * Math.sin(t)
    const X = cx + r * Math.cos(t + step),
      Z = cz + r * Math.sin(t + step)
    k.tri([cx, y, cz], [X, y, Z], [x, y, z], iron)
    k.tri([cx, y, cz], [x, y, z], [X, y, Z], iron)
    k.box((X + x) / 2, y - 0.046, (Z + z) / 2, 0.401, 0.093, 0.05, iron, 0, Math.PI / 2 - t - step / 2)
    if (i % 2 === 0) k.box(x, y + 0.5, z, 0.033, 1, 0.033, iron)
    k.rod(x, y + 1, z, X, y + 1.213, Z, 0.025, iron, 5)
  }
}

function gable(k: Kit, x: number, y: number, w: number, h: number, wall: string, trim: string) {
  const a = Math.atan2(h, w / 2)
  k.tri([x - w / 2, y, 0.117], [x + w / 2, y, 0.117], [x, y + h, 0.117], wall)
  for (const s of [-1, 1]) {
    k.box(x + (s * w) / 4, y + h / 2, 0.079, Math.hypot(w / 2, h) + 0.14, 0.145, 0.332, trim, 0, 0, -s * a)
  }
}

function oriel(k: Kit, x: number) {
  for (const side of [-1, 0, 1]) {
    const w = side === 0 ? 1.48 : 1.42
    const angle = 0.608 * side
    const mid = side * (0.74 + (Math.cos(angle) * w) / 2)
    const depth = side === 0 ? 0.8 : 0.394
    k.at(x + mid, 0, depth, angle, () => {
      k.box(0, 10.677, -0.465, w + 0.016, 7.155, 0.93, brick)
      k.box(0, 7.108, -0.137, w + 0.11, 0.381, 0.518, buff)
      k.box(0, 7.405, -0.115, w + 0.142, 0.18, 0.602, cap)
      for (const base of [7.801, 11.422]) {
        light(k, 0, base, w - 0.29, 2.452, 2, 3, { surround: buff, pane: base > 9 ? 'glass:#7b8a8a' : glass })
        if (base < 9) k.box(0, base + 1.41, 0.134, w - 0.241, 0.123, 0.114, buff)
      }
      k.box(0, 14.154, -0.062, w + 0.12, 0.407, 0.428, stone)
      k.box(0, 14.411, -0.075, w + 0.198, 0.127, 0.571, cap)
    })
  }
}

function archedLights(k: Kit, x: number, width: number, round = false) {
  light(k, x, 0.63, 1.18, 1.24, 2, 2, { sill: cap })
  fan(k, x, 1.87, 1.18, 0.136, red, 2)
  light(k, x, 3.48, width, 2.072, round ? 3 : 4, 3, { sill: stone })
  fan(k, x, 5.552, width, round ? width / 2 : 0.523, buff, round ? 4 : 2)
}

function bows(k: Kit, w: number) {
  for (const y of [3.323, 5.541, 7.26, 10.81, 14.222]) k.box(0, y, 0.029, w, 0.208, 0.104, buff)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 16; i++) {
      k.box(s * (w / 2 - 0.222), 0.473 + i * 0.927, 0.033, i % 2 ? 0.422 : 0.65, 0.89, 0.091, buff)
    }
    const x = s * 2.69
    for (const dx of [-1.157, 1.157]) {
      archedLights(k, x + dx, 1.623, true)
    }
    k.box(x, 4.591, 0.101, 0.502, 4.016, 0.243, brick)
    k.box(x, 6.766, 0.166, 0.736, 0.272, 0.692, buff)
    oriel(k, x)
    light(k, x, 14.693, 4.036, 1.267, 6, 2, { surround: buff })
    for (const dx of [-0.679, 0.679]) k.box(x + dx, 15.33, 0.127, 0.146, 1.28, 0.094, buff)
  }
  k.box(0, 16.578, -0.269, 5.29, 0.72, 0.741, brick)
  gable(k, 0, 16.91, 5.17, 1.796, brick, buff)
  for (const s of [-1, 1]) {
    panel(k, s * 0.731, 17.005, 0.139, 0.542, 0.805, buff)
    panel(k, s * 0.731, 17.005, 0.153, 0.203, 0.51, '#443b35')
  }
  k.box(0, 18.21, -0.662, 0.76, 2.363, 0.717, brick)
  k.box(0, 19.28, -0.662, 0.952, 0.189, 0.924, cap)
  k.cyl(0, 19.59, -0.662, 0.179, 0.193, 0.449, '#995e42', 8)
}

function north(k: Kit, w: number) {
  for (const x of [-1.99, 1.8, 5.59]) {
    archedLights(k, x, 2.18)
    light(k, x, 7.93, 2.01, 2.22, 4, 3, { surround: buff })
    fan(k, x, 10.15, 2.01, 0.273, buff, 2)
    light(k, x, 11.925, 2.04, 1.81, 4, 3, { surround: buff })
  }
  for (const x of [-3.885, -0.095, 3.695, 7.485]) {
    k.box(x, 4.721, 0.041, 0.656, 4.752, 0.279, red)
    k.box(x, 5.519, 0.101, 0.79, 0.224, 0.246, buff)
    k.box(x, 8.104, 0.092, 0.603, 1.496, 0.448, stone)
    k.cyl(x, 11.255, 0.175, 0.241, 0.284, 5.22, buff, 10)
    for (const y of [7.41, 8.734, 13.818, 14.084]) k.box(x, y, 0.187, 0.792, 0.201, 0.646, buff)
  }
  k.box(1.8, 14.393, 0.103, 12.47, 0.431, 0.588, buff)
  k.box(1.8, 14.7, 0.165, 12.634, 0.181, 0.668, cap)
  gable(k, 1.8, 14.735, 12.5, 2.681, brick, buff)
  k.at(1.8, 0, 0.113, 0, () => fan(k, 0, 14.826, 2.207, 1.08, buff, 6))
  for (const x of [-9.04, -5.951, 9.939]) {
    if (x === -9.04) light(k, x, 0.654, 2.227, 2.289, 5, 4, { sill: stone })
    else archedLights(k, x, 1.837)
    for (const y of [7.93, 11.719]) light(k, x, y, 1.785, 2.14, 4, 3, { surround: buff })
    light(k, x, 14.863, 2.05, 1.04, 4, 2)
  }
  for (const x of [-4.42, 8.216]) k.box(x, 7.145, 0.144, 0.096, 14.29, 0.104, iron)
  k.box(0, 7.1, 0.055, w, 0.212, 0.352, cap)
}

function mineralogyCourt(k: Kit, w: number) {
  for (const x of [-3.892, 0, 3.892]) {
    light(k, x, 1.04, 2.41, 3.82, 5, 6, { sill: stone })
    fan(k, x, 4.86, 2.41, 1.205, brick, 5)
    k.box(x, 6.045, 0.134, 0.261, 0.496, 0.192, buff)
    for (const base of [7.171, 10.74, 14.486])
      light(k, x, base, 2.09, base > 14 ? 1.428 : 2.591, 5, base > 14 ? 3 : 5, { sill: stone })
  }
  for (const x of [-5.838, -1.946, 1.946, 5.838]) {
    k.box(x, 10.359, 0.061, 0.69, 6.739, 0.313, brick)
    for (const y of [7.053, 13.562]) k.box(x, y, 0.136, 0.956, 0.221, 0.34, buff)
  }
  for (const y of [6.731, 13.796]) {
    k.box(0, y, 0.102, w + 0.125, 0.437, 0.392, stone)
    k.box(0, y + 0.228, 0.152, w + 0.272, 0.122, 0.442, cap)
  }
}

function serviceWing(k: Kit, w: number, count: number, low: boolean) {
  const spacing = (w - 0.71) / count
  for (let i = 0; i < count; i++) {
    const x = spacing * (i - (count - 1) / 2)
    for (const base of [0.879, 4.214, 7.921, 11.467]) {
      if (!low && base < 4) continue
      light(k, x, base, Math.min(spacing * 0.716, 2.064), 2.271, 3, 3, { sill: cap })
    }
  }
  // Sheet copper clads the piers on the later top floor.
  k.box(0, 15.151, 0.017, w, 2.34, 0.116, copper)
  k.box(0, 13.988, 0.047, w, 0.12, 0.223, cap)
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.24), 6.967, 0.077, 0.086, 13.934, 0.088, iron)
  for (let i = 0; i < count; i++) {
    const x = spacing * (i - (count - 1) / 2)
    k.at(x, 0, 0.073, 0, () => light(k, 0, 14.338, spacing * 0.763, 1.433, 2, 1, { paint: '#525757' }))
  }
}

const model: BuildingDetail = {
  id: 'w28364543',
  name: 'Physiology west oriels',
  view: [328.58, 172.6, 342.08, 181.46, 7.83],
  wall: brick,
  roof: 'slate:#925f4e',
  shell(b) {
    // Carry the main wall through behind the single-storey entrance.
    // Rebuild the three omitted faces of the porch below.
    return {
      ...b,
      points: b.points
        .filter(([x, z]) => !(x >= 360.66 && x <= 363.08 && z >= 164.76 && z < 166))
        .map<Vec2>(([x, z]) => (x === 361.48 && z === 167.44 ? [363.76, 166.483] : [x, z])),
    }
  },
  extra(k) {
    k.at(361.875, 0, 165.28, Math.atan2(-1.02, -2.39), () => lobby(k))
  },
  facade(k, { x, z, w, h }) {
    if (x > 380 || (z < 144 && w > 10)) return true // party walls towards the Combined Facility and Mineralogy
    if (w > 24) north(k, w)
    else if (x < 344 && w > 10) bows(k, w)
    else if (x < 344 && w > 3.5) escapeStair(k)
    else if (x < 344) {
      archedLights(k, 0, 1.641)
      for (const y of [7.941, 11.731]) light(k, 0, y, 1.646, 2.17, 4, 3, { surround: buff })
      light(k, 0, 14.8, 2.12, 1.102, 4, 2)
    } else if (x < 360 && z < 160 && w > 10) mineralogyCourt(k, w)
    else if (z < 150 && x < 360 && w > 4) {
      pairedDoor(k, 0.298, 0, 1.759, 2.384, '#70523b', 0.58)
      light(k, 0.298, 3.051, 2.619, 1.346, 5, 2, { sill: stone })
      fan(k, 0.298, 4.397, 2.619, 1.131, brick, 4)
      for (const y of [7.321, 10.986, 14.482])
        light(k, 0, y, 2.003, y > 14 ? 1.307 : 2.204, 4, 4, { sill: stone })
    } else if (z > 205) {
      // The lane between Psychology and the workshop ends at a blue leaf
      // and high wired fanlight in a pale surround on this short return.
      k.box(0, 1.975, 0.024, 1.996, 3.978, 0.119, buff)
      k.box(0, 1.13, 0.093, 1.486, 2.29, 0.111, '#414d5c')
      panel(k, 0, 1.077, 0.153, 0.218, 1.822, glass)
      panel(k, -0.237, 1.142, 0.156, 0.042, 2.219, '#c8c8c4')
      panel(k, 0, 0.193, 0.16, 1.452, 0.294, 'metal:#bcbdb9')
      k.at(0, 0, 0.081, 0, () => light(k, 0, 2.281, 1.502, 1.514, 3, 3))
      k.box(0, 3.943, 0.059, w, 0.112, 0.181, copper)
    } else if (w > 6) serviceWing(k, w, w > 20 ? 7 : w > 16 ? 5 : w > 10 ? 4 : 2, z < 200)
    else if (z > 185 && w < 2) pairedDoor(k, 0.23, 0, 1.123, 2.149, '#644939', 0.653)
    else if (w > 3) {
      light(k, 0, 0.69, 1.662, 2.188, 3, 4, { sill: stone })
      for (const y of [4.21, 7.977, 11.78]) light(k, 0, y, 1.728, 2.214, 3, 3, { sill: stone })
    }
    if (w > 24) {
      // Let the pediment break the cornice on both sides.
      for (const [a, b] of [
        [-w / 2, -1],
        [4.6, w / 2],
      ]) {
        k.box((a + b) / 2, h - 0.052, 0.052, b - a, 0.197, 0.257, cap)
      }
    } else if (w > 2) {
      k.box(0, h - 0.052, 0.052, w + 0.095, 0.197, 0.257, cap)
      if (x < 344 || (x < 360 && z < 150)) k.box(0, 2.593, 0.057, w, 0.126, 0.188, cap)
    }
    return true
  },
}
export default model
