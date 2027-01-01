import type { Kit } from '../kit'
import { panel, sheet } from '../regional/westCambridgeLabs'

// AccessAble, 19 August 2024, reception desk and seating. Desk heights
// are measured. Estimate the lengths from the slate tile grid and the
// window divisions. The architect's photographs locate the projecting
// meeting room, the stair and the gallery above the yellow ceiling.
// https://www.accessable.co.uk/university-of-cambridge/west-cambridge-site/access-guides/department-of-physics-maxwell-centre
// https://www.bdp.com/uk/projects/maxwell-centre-university-of-cambridge
const white = 'matte:#eeeae1',
  alloy = 'metal:#b5b9b5',
  black = 'metal:#29292a',
  ochre = '#b67d24',
  glass = 'plateGlass:#b7cac5',
  oak = '#b28862',
  red = '#692e31'

function counter(k: Kit) {
  const tall = 0.704
  const tile = 'matte:#45464b'
  // Twenty-three 10 cm tiles on the higher counter with narrow joints.
  for (const [l, r, top] of [
    [-1.708, tall, 1.21],
    [tall, 1.709, 0.76],
  ]) {
    const centre = (l + r) / 2
    k.box(centre, (top - 0.063) / 2, -0.318, r - l, top - 0.063, 0.682, tile)
    k.box(centre + 0.048, top - 0.029, -0.294, r - l + 0.114, 0.058, 0.818, '#dbdad6')
    for (let y = 0.154; y < top - 0.067; y += 0.304) panel(k, centre, y, 0.025, r - l, 0.006, '#8c8d8f')
  }
  for (let i = 1; i < 33; i++) {
    const x = -1.708 + i * 0.1049,
      h = x <= tall ? 1.15 : 0.702
    panel(k, x, h / 2, 0.026, 0.005, h, '#98999d')
  }
  k.box(-0.49, 0.755, 0.041, 1.116, 0.352, 0.024, 'metal:#bcbec1')
  k.sign(-0.49, 0.756, 0.057, 0.83, 0.154, 'Reception', 'transparent', '#1e2027', 0, {
    font: 'Arial',
    border: false,
    pixelsPerMetre: 425,
    weight: 700,
  })
  for (const x of [-1.007, 0.028])
    for (const y of [0.62, 0.888]) k.cyl(x, y, 0.058, 0.009, 0.009, 0.016, alloy, 8, Math.PI / 2)

  k.box(-0.536, 0.789, -0.943, 2.216, 0.041, 0.581, oak)
  for (const x of [-0.936, -0.269]) {
    k.box(x, 1.141, -0.855, 0.59, 0.304, 0.056, black)
    k.box(x, 0.924, -0.855, 0.081, 0.239, 0.071, black)
  }
  k.box(1.112, 0.762, -1.069, 0.511, 0.598, 0.076, '#342f2f', -0.13)
  k.box(1.112, 0.482, -1.049, 0.52, 0.069, 0.443, '#342f2f')
  k.box(1.112, 0.237, -1.049, 0.07, 0.46, 0.07, black)
  k.box(1.055, 0.784, -0.045, 0.371, 0.035, 0.237, '#343643')
  k.box(1.542, 0.773, -0.074, 0.275, 0.018, 0.153, '#ece5cc')
  // Visitors' leaflets on the lower shelf. Only the size and colours
  // survive at pavement distance.
  for (const x of [1.057, 1.48]) {
    k.box(x, 0.902, -0.378, 0.37, 0.285, 0.072, glass)
    for (let j = 0; j < 3; j++) {
      const u = x + (j - 1) * 0.114
      k.box(u, 0.914 + j * 0.008, -0.378, 0.107, 0.287, 0.022, ['#d57950', '#e5d8b6', '#658060'][j], -0.124)
      panel(k, u, 0.99, -0.343, 0.088, 0.026, '#ebe9d8')
    }
  }
  // Frosted screen and the overhanging meeting room above the desk.
  k.box(0.315, 1.24, -1.815, 5.26, 2.48, 0.08, 'glass:#a5aba5')
  panel(k, 0.315, 1.262, -1.769, 5.145, 1.684, '#c7c6b9')
  for (const x of [-2.243, 1.604, 2.499]) k.box(x, 1.03, -1.744, 0.039, 2.06, 0.049, black)
  k.sign(-0.098, 1.596, -1.723, 1.123, 0.245, 'Maxwell', 'transparent', '#252732', 0, {
    font: 'Arial',
    border: false,
    pixelsPerMetre: 425,
    weight: 700,
  })
  k.sign(0.274, 1.427, -1.723, 0.386, 0.118, 'Centre', 'transparent', '#242529', 0, {
    font: 'Arial',
    border: false,
    pixelsPerMetre: 460,
    weight: 400,
  })
  for (let i = 0; i < 7; i++) {
    const t = i / 6
    k.box(
      -1.024 + t * 0.487,
      1.451 + t * 0.502,
      -1.727,
      0.157,
      0.133,
      0.023,
      ['#e16848', '#f09155', '#dbaa4b', '#a29d73', '#668a79', '#506688', '#554a72'][i],
      0,
      0,
      t * 0.9
    )
  }
  k.box(0.313, 2.304, -1.739, 5.263, 0.419, 0.068, white)
  k.box(0.07, 2.185, -1.661, 0.503, 0.177, 0.113, '#e0d9c6')
  k.box(-1.853, 1.255, -0.763, 0.285, 2.51, 2.039, white)
  k.box(-1.871, 1.024, 0.281, 0.109, 0.246, 0.076, black)
  k.box(-1.871, 1.079, 0.323, 0.064, 0.027, 0.021, '#91a6a0')
  k.box(0.294, 2.566, -0.014, 4.758, 0.112, 3.911, ochre)
  for (const x of [-1.21, 0.22, 1.623])
    for (const z of [-1.428, 0.341]) k.cyl(x, 2.505, z, 0.05, 0.05, 0.018, '!#ffe9bf', 8)
  for (let i = 0; i < 8; i++) {
    const x = -1.773 + i * 0.573
    k.box(x, 3.136, 1.866, 0.572, 0.983, 0.123, 'metal:#b4b4b1')
    k.box(x, 4.497, 1.772, 0.549, 1.722, 0.071, 'glass:#596365')
    k.box(x - 0.276, 4.497, 1.823, 0.031, 1.768, 0.062, black)
  }
}

function sofa(k: Kit, n: number) {
  const w = n * 0.739
  k.box(0, 0.177, -0.37, w + 0.079, 0.066, 0.687, alloy)
  for (const x of [-w / 2, w / 2]) {
    k.box(x, 0.091, -0.368, 0.024, 0.182, 0.671, alloy)
    k.box(x, 0.46, -0.372, 0.113, 0.532, 0.746, red)
  }
  k.box(0, 0.51, -0.719, w, 0.632, 0.094, red)
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * 0.739 - w / 2
    k.box(x, 0.317, -0.336, 0.722, 0.232, 0.661, '#76383a')
    k.box(x, 0.64, -0.603, 0.715, 0.426, 0.156, '#743235', -0.196)
    for (const u of [-0.151, 0.151]) k.ball(x + u, 0.651, -0.519, 0.016, 0.014, 0.012, red)
  }
}

function rail(k: Kit, w: number) {
  k.box(0, 0.538, 0, w, 1.075, 0.026, glass)
  k.box(0, 1.108, 0, w, 0.052, 0.071, oak)
  const n = Math.ceil(w / 1.197)
  for (let i = 0; i <= n; i++) {
    const x = -w / 2 + (w * i) / n
    k.box(x, 0.509, 0, 0.04, 1.048, 0.056, black)
    for (const y of [0.24, 0.905]) k.box(x, y, 0, 0.132, 0.046, 0.042, black)
  }
}

function gallery(k: Kit) {
  k.at(14.694, 0, -4.944, -Math.PI / 2, () => sofa(k, 5))
  k.at(13.948, 0, -2.995, Math.PI, () => sofa(k, 2))
  k.at(15.584, 0, -4.838, -Math.PI / 2, () => rail(k, 4.759))
  k.at(14.226, 0, -2.102, Math.PI, () => rail(k, 2.716))
  k.at(12.883, 0, -1.043, -Math.PI / 2, () => rail(k, 2.118))
  k.cyl(14.726, 3.437, -2.159, 0.129, 0.129, 6.874, white, 12)
  // Paired polished domes and ribbed supports are visible above the
  // flight. The apparatus below the rail and its identity are uncertain.
  for (const [x, z] of [
    [15.892, -2.347],
    [14.303, -0.971],
  ]) {
    k.ball(x, 1.192, z, 0.645, 0.46, 0.645, 'metal:#acadae')
    k.cyl(x, 1.106, z, 0.66, 0.663, 0.163, alloy, 16)
    for (const u of [-0.249, 0.249]) {
      k.cyl(x + u, 0.138, z, 0.054, 0.054, 1.87, black, 8)
      for (let i = 0; i < 8; i++) k.cyl(x + u, 0.146 + i * 0.106, z, 0.095, 0.085, 0.047, 'metal:#474748', 8)
    }
  }
  k.at(16.688, 0, -6.421, -Math.PI / 2, () => {
    k.box(0, 1.786, 0, 1.114, 0.659, 0.112, black)
    panel(k, 0, 1.786, 0.057, 1.063, 0.608, '#7798a6')
    panel(k, -0.223, 1.593, 0.064, 0.546, 0.097, '#ab6d4b')
    k.box(0.064, 1.838, 0.069, 0.226, 0.267, 0.015, '#bd9760', 0, 0, 0.843)
    k.cyl(-1.958, 2.01, 0.024, 0.132, 0.132, 0.053, black, 16, Math.PI / 2)
    k.cyl(-1.958, 2.01, 0.052, 0.118, 0.118, 0.021, white, 16, Math.PI / 2)
    k.box(-1.935, 2.032, 0.068, 0.016, 0.083, 0.013, black, 0, 0, -0.723)
    k.box(-1.975, 2.055, 0.068, 0.011, 0.111, 0.013, black, 0, 0, 0.401)
  })
}

export function maxwellReception(k: Kit) {
  const slate = 'flags:#454448'
  // The visitor route is one storey up. Leave the well behind the
  // seating visible through the glass at the south end of the lobby.
  k.box(7.619, -0.119, -6.263, 10.559, 0.238, 12.551, slate)
  k.box(14.847, -0.119, -7.328, 3.897, 0.238, 10.429, slate)
  k.box(14.829, -1.23, -1.049, 3.941, 0.125, 2.109, slate)
  // Line the three reveals down to the lower landing. From the
  // pavement the far reveal is visible under the return sofa.
  k.box(14.827, -0.718, -2.184, 3.895, 1.042, 0.164, white)
  k.box(12.846, -0.677, -1.052, 0.122, 1.134, 2.123, white)
  k.box(16.781, -0.637, -1.067, 0.104, 1.298, 2.147, white)
  k.box(16.781, 3.459, -6.207, 0.104, 7.08, 12.512, white)
  k.box(16.335, 2.53, -6.226, 0.867, 0.245, 12.41, white)
  k.box(9.545, 3.459, -12.475, 14.497, 7.08, 0.127, white)
  k.box(2.326, 3.459, -6.255, 0.136, 7.08, 12.515, white)
  k.box(4.573, 3.459, -0.117, 4.712, 7.08, 0.146, '#7b4443')
  k.box(9.551, 6.999, -6.232, 14.49, 0.152, 12.561, white)
  k.box(11.751, 0.009, -1.975, 2.164, 0.018, 3.722, '#2c2b32')
  k.at(12.25, 0, -9.41, 0, () => counter(k))
  gallery(k)
  // The upper gallery runs alongside the silver-clad meeting room.
  k.box(6.279, 2.797, -9.956, 7.917, 0.563, 5.162, white)
  k.box(6.279, 2.491, -9.956, 7.917, 0.052, 5.162, ochre)
  k.at(6.279, 3.081, -7.455, 0, () => rail(k, 7.902))
  k.box(8.217, 2.45, -7.631, 3.518, 0.036, 0.093, '!#fff1cb')
  k.box(6.625, 4.272, -11.447, 8.082, 2.482, 0.095, 'glass:#728083')
  for (const x of [5.069, 8.218, 11.594, 14.942]) k.box(x, 6.908, -4.59, 0.067, 0.035, 8.616, '!#fff0d0')
}
