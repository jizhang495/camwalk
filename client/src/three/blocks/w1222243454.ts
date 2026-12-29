import type { Kit } from '../kit'
import { panel, sheet, stroke } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 14 King's Parade. The fluted frieze sits below the parapet of the 1787 house.
// https://historicengland.org.uk/listing/the-list/list-entry/1331881
// https://byardart.co.uk/about-us/
const stone = '#d1c3ab'
const white = '#faf7eb'
const slate = '#232526'
const grey = '#b8b6ad'
const glass = 'plateGlass:#aabec1'
const steel = 'metal:#cdc9be'
const sides = [-1, 1]

function upper(k: Kit, w: number, h: number) {
  for (const [base, height] of [
    [4.07, 2.064],
    [7.289, 1.982],
    [10.364, 1.734],
    [13.192, 1.388],
  ]) {
    k.box(0, base - 0.193, 0.061, w, 0.127, 0.202, stone)
    for (const s of sides) {
      const x = s * 1.185
      const y = base + height / 2
      k.box(x, y, 0.041, 1.755, height, 0.117, 'brick:#bd7958')
      k.box(x, y, 0.112, 1.393, height, 0.068, 'glass:#49525b')
      for (let i = -5; i <= 5; i++) {
        k.box(
          x + i * 0.153,
          base + height + 0.144,
          0.078,
          0.148,
          0.275,
          0.105,
          i % 2 ? '#a25f47' : '#b97352',
          0,
          0,
          -i * 0.042
        )
      }
      k.box(x, base - 0.057, 0.114, 1.627, 0.118, 0.295, white)
      for (const dx of sides) {
        k.box(x + dx * 0.677, y, 0.168, 0.081, height, 0.073, white)
        k.box(x + dx * 0.225, y, 0.169, 0.028, height, 0.05, white)
      }
      for (let j = -3; j <= 3; j++) {
        k.box(x, y + (j * height) / 6, 0.178, 1.388, j % 3 ? 0.028 : 0.071, 0.068, white)
      }
    }
  }
  k.box(0, h - 0.901, 0.055, w, 0.352, 0.158, stone)
  for (let i = -20; i <= 20; i++) k.box((i * w) / 41, h - 0.901, 0.155, 0.051, 0.289, 0.07, white)
  for (const y of [h - 1.126, h - 0.684, h]) k.box(0, y, 0.094, w, 0.118, 0.314, stone)
}

// Original compositions. The hanging frames have a plain backing board
// and the same mount and moulding as the work on the walls.
function painting(k: Kit, w: number, h: number, motif: number) {
  k.box(0, 0, 0, w, h, 0.049, [white, '#eee3ce', '#693e2b', slate][motif])
  panel(k, 0, 0, 0.026, w - 0.049, h - 0.049, '#fffbf2')
  const x = w * 0.406,
    y = h * 0.403
  if (motif === 1) {
    panel(k, 0, 0, 0.029, 2 * x, 2 * y, '#87808a')
    panel(k, 0, -0.89 * y, 0.031, 2 * x, 0.22 * y, '#373635')
    for (let i = 0; i < 21; i++) {
      const a = 2.4 * i,
        r = Math.sqrt(i / 21)
      const u = x * 0.811 * r * Math.sin(a),
        v = y * (0.238 + 0.584 * r * Math.cos(a))
      const z = 0.035 + i * 0.001
      stroke(k, 0, -0.54 * y, u, v, 0.033, 0.012, '#425337')
      const colour = ['#942445', '#bec550', '#ffdb65', '#e8cfb0', '#dd5a26', '#355039'][i % 6]
      k.cyl(u, v, z, 0.169 * x, 0.169 * x, 0.001, colour, 6, Math.PI / 2)
    }
    panel(k, 0, -0.624 * y, 0.056, x * 0.501, y * 0.582, '#bd9b60')
    panel(k, -0.161 * x, -0.603 * y, 0.057, x * 0.106, y * 0.521, '#f4d994')
    return
  }
  const [sky, water, dark, light] =
    motif === 0
      ? ['#d6dfc1', '#8fb1a4', '#20463a', '#7a9346']
      : motif === 2
        ? ['#d78265', '#eab17e', '#573349', '#ad5345']
        : ['#afcddc', '#6394a4', '#214055', '#547874']
  panel(k, 0, 0, 0.029, 2 * x, 2 * y, sky)
  panel(k, 0, -y / 2, 0.031, 2 * x, y, water)
  k.cyl(-0.32 * x, 0.53 * y, 0.031, 0.143 * y, 0.143 * y, 0.002, '#fff2c3', 12, Math.PI / 2)
  for (const s of sides) {
    const bank = s * x
    k.tri(
      [bank, s > 0 ? -y : 0.28 * y, 0.036],
      [bank, s > 0 ? 0.28 * y : -y, 0.036],
      [bank * 0.117, 0, 0.036],
      dark
    )
    for (let i = 0; i < 6; i++) {
      const u = bank * (0.923 - i * 0.145)
      const v = y * (0.768 - i * 0.084 + Math.sin(i * 5 + s) * 0.094)
      panel(k, u, v * 0.35, 0.038, 0.143 * x, v, i % 2 ? dark : light)
      panel(k, u, -v * 0.372, 0.039, 0.115 * x, v * 0.58, i % 2 ? light : dark)
    }
  }
}

function pot(k: Kit, x: number, base: number, z: number, i: number) {
  const glaze = ['#268680', '#b1523b', '#d8b570', '#463839', '#ddd7c6'][i % 5]
  const r = 0.085 + (i % 3) * 0.017
  const h = 0.09 + (i % 4) * 0.031
  k.ball(x, base + h * 0.902, z, r, h, r, glaze)
  k.cyl(x, base + h * 2, z, r * 0.34, r * 0.51, 0.71 * h, glaze, 10)
  k.cyl(x, base + 2.36 * h, z, r * 0.25, r * 0.25, 0.003, slate, 10)
  k.box(x + 0.098, base + 0.033, z + 0.104, 0.066, 0.051, 0.014, white, -0.231)
}

function room(k: Kit) {
  // The party walls run obliquely to the window line. Keep the skirting,
  // plinths and ceiling tracks parallel to the length of the gallery.
  const depth = 10.84
  sheet(
    k,
    [-2.5, 0.145, 0],
    [2.5, 0.145, 0],
    [1.31, 0.145, -depth],
    [-3.69, 0.145, -depth],
    'weatheredOak:#d7ae85'
  )
  sheet(k, [-2.5, 2.84, 0], [-3.69, 2.84, -depth], [1.31, 2.84, -depth], [2.5, 2.84, 0], white)
  k.box(-1.19, 1.47, -depth, 4.96, 2.86, 0.151, white)
  for (const s of sides) {
    k.at(s * 2.378, 0, 0, 0.109 - (s * Math.PI) / 2, () => {
      k.box(-s * 5.44, 1.48, -0.073, 11.15, 2.869, 0.146, white)
      k.box(-s * 5.44, 0.208, 0.022, 10.98, 0.127, 0.049, grey)
      k.box(-s * 5.42, 2.806, 1.412, 10.3, 0.054, 0.047, white)
      for (let i = 0; i < 6; i++) {
        const u = -s * (1.742 + i * 1.542)
        k.cyl(u, 2.721, 1.412, 0.07, 0.07, 0.143, grey, 8, 0.59)
        k.cyl(u, 2.658, 1.37, 0.058, 0.058, 0.008, white, 8, 0.59)
        k.at(u, 1.639 + (i % 2) * 0.105, 0.053, 0, () =>
          painting(k, i % 2 ? 1.213 : 0.789, i % 2 ? 0.947 : 0.821, (i + (s > 0 ? 2 : 0)) % 4)
        )
        k.box(u + 0.34, 1.129, 0.019, 0.091, 0.054, 0.01, grey)
        if (i % 2 === 0) {
          k.box(u, 0.325, 0.33, 1.241, 0.36, 0.583, white)
          for (let j = -1; j <= 1; j++) pot(k, u + j * 0.332, 0.505, 0.363, i + j + 2 + s)
        }
      }
      // Print browsers interrupt the low run of ceramic stands.
      const x = -s * 3.06
      k.box(x, 0.332, 0.391, 0.895, 0.374, 0.574, white)
      for (const end of sides) k.box(x + end * 0.369, 0.778, 0.391, 0.036, 0.518, 0.034, slate)
      for (let i = 0; i < 5; i++)
        k.box(
          x,
          0.893,
          0.254 + i * 0.063,
          0.697 - i * 0.027,
          0.653 - i * 0.036,
          0.043,
          i % 2 ? slate : '#dfd1b8',
          -0.061 * i
        )
      k.box(x, 0.681, 0.588, 0.811, 0.034, 0.04, slate)
    })
    k.at(-1.19 + s * 1.081, 1.72, -depth + 0.105, 0, () => painting(k, 1.688, 1.328, s > 0 ? 2 : 3))
  }

  // Offset the display island so the door looks down the length of the room.
  k.box(-1.12, 0.53, -4.88, 0.674, 0.77, 1.731, white)
  for (let i = 0; i < 3; i++) pot(k, -1.12, 0.915, -4.297 - i * 0.529, 3 + i)
  k.box(-0.216, 0.597, -8.467, 1.625, 0.904, 0.641, white)
  k.box(-0.216, 1.073, -8.467, 1.692, 0.054, 0.695, 'weatheredOak:#a97f56')
  k.box(0.314, 1.322, -8.504, 0.433, 0.337, 0.048, slate, -0.16)
  k.box(0.314, 1.153, -8.506, 0.131, 0.162, 0.037, slate)
}

const entry = 0.13
const recess = -0.88
const front = 0.203

function bay(k: Kit, s: number, w: number) {
  const inner = entry + s * 0.79
  const edge = s * (w / 2 - 0.219)
  const span = Math.abs(edge - inner)
  const x = (edge + inner) / 2
  const mid = (front + recess) / 2
  const run = front - recess

  // The dark sill and side pane both turn back into the recessed entrance.
  k.box(x, 0.126, mid, span, 0.494, run + 0.046, slate)
  k.box(x, 0.361, mid, span - 0.076, 0.086, run - 0.064, white)
  k.box(x, 1.594, front, span, 2.484, 0.009, glass)
  k.box(inner, 1.594, mid, 0.009, 2.484, run, glass)
  k.box(inner, 1.596, front, 0.035, 2.512, 0.04, slate)
  k.box(inner, 2.252, mid, 0.037, 0.046, run, slate)
  k.box(edge, 1.596, front, 0.05, 2.512, 0.043, slate)
  k.box(s * (w / 2 - 0.109), 1.423, 0.029, 0.219, 3.06, 0.491, grey)
  k.box(s * (w / 2 - 0.18), 0.136, 0.144, 0.36, 0.501, 0.235, slate)
  for (const side of sides) {
    const u = x + side * 0.313
    k.box(u, 0.269, recess - 0.027, 0.41, 0.098, 0.018, grey)
    for (let j = -3; j <= 3; j++) k.box(u + j * 0.052, 0.269, recess - 0.039, 0.031, 0.076, 0.011, slate)
  }

  // The display hangs clear of both the window and the low table.
  const width = s < 0 ? 0.861 : 0.684
  const height = s < 0 ? 0.986 : 0.728
  const y = s < 0 ? 1.667 : 1.562
  k.at(x, y, -0.269, 0, () => painting(k, width, height, s < 0 ? 0 : 1))
  const label = x + width * 0.32
  k.box(label, y - height / 2 - 0.123, -0.263, 0.127, 0.085, 0.018, white)
  k.rod(label, y - height / 2 - 0.1, -0.269, label, y - height / 2, -0.269, 0.003, steel, 5)
  for (const sign of sides) {
    const u = x + sign * width * 0.32
    k.rod(u, y + height / 2, -0.269, u, 2.84, -0.269, 0.004, steel, 5)
    const v = x + sign * (span / 2 - 0.223)
    k.rod(v, 0.394, -0.066, v, 2.84, -0.066, 0.004, steel, 5)
    for (const h of [0.995, 1.584, 2.345]) {
      k.box(v, h, -0.065, 0.105, 0.012, 0.017, steel)
      k.ball(v - sign * 0.059, h, -0.065, 0.034, 0.028, 0.035, white)
    }
  }
  for (const i of [-1, 0, 1]) {
    const u = x + i * 0.38
    const base = 0.516 + ((i + s + 2) % 3) * 0.105
    k.box(u, (base + 0.404) / 2, -0.229, 0.321, base - 0.404, 0.348, white)
    pot(k, u, base, -0.237, i + s + 2)
  }
}

function doorway(k: Kit) {
  k.box(entry, 0.016, -0.291, 1.581, 0.255, 1.19, slate)
  k.box(entry, 0.157, -0.284, 1.559, 0.025, 1.144, stone)
  k.box(entry, 2.544, front, 1.561, 0.584, 0.009, glass)
  k.at(entry, 0, recess, 0, () => {
    for (const s of sides) {
      k.box(s * 0.68, 1.494, 0, 0.235, 2.742, 0.178, grey)
      k.box(s * 0.564, 1.494, 0.021, 0.054, 2.742, 0.208, white)
      k.box(s * 0.518, 1.193, 0, 0.049, 2.072, 0.071, white)
      k.rod(0.413, 0.936, s * 0.096, 0.413, 1.484, s * 0.096, 0.018, steel)
    }
    for (const h of [0.966, 1.455]) k.box(0.413, h, 0, 0.028, 0.028, 0.192, steel)
    for (const h of [0.224, 2.241, 2.793]) k.box(0, h, 0, 1.107, 0.095, 0.105, white)
    k.box(0, 1.229, 0, 0.994, 1.956, 0.008, glass)
    k.box(0, 2.521, 0, 1.081, 0.465, 0.008, glass)
  })
}

export default {
  id: 'w1222243454',
  name: 'Byard Art · 14 King’s Parade',
  view: [14.15, -72.67, 19.58, -72.03, 3.14],
  shopOpenings: [{ from: [19.9, -74.74], to: [19.26, -69.32], head: 2.84 }],
  wall: 'brick:#bca48b',
  facade(k, { w, h, x }) {
    if (x > 20) return false
    upper(k, w, h)
    room(k)
    doorway(k)
    for (const s of sides) bay(k, s, w)

    k.box(0, 2.252, front, w - 0.411, 0.056, 0.066, slate)
    k.box(0, 2.893, 0.113, w, 0.12, 0.476, slate)
    k.box(0, 3.249, 0.144, w, 0.595, 0.341, grey)
    k.sign(0, 3.219, 0.322, 2.239, 0.404, 'byard art', 'transparent', white, 0, {
      font: 'Arial, sans-serif',
      weight: 400,
      height: 0.947,
      tracking: 0.131,
      border: false,
    })
    for (let i = -16; i <= 16; i++) k.box(i * 0.155, 3.531, 0.353, 0.077, 0.093, 0.147, grey)
    k.box(0, 3.62, 0.217, w, 0.134, 0.501, grey)
    k.box(0, 3.71, 0.218, w, 0.061, 0.53, slate)
    // Projecting gallery blade above the right-hand pier.
    k.at(w / 2 - 0.169, 4.379, 0.507, Math.PI / 2, () => {
      k.box(0, 0.556, 0, 1.076, 0.041, 0.058, slate)
      k.box(0, 0, 0, 0.863, 1.063, 0.051, white)
      for (const s of sides) {
        const face = s > 0 ? 0 : Math.PI
        k.sign(0, 0.352, s * 0.028, 0.32, 0.206, 'Art', 'transparent', '#b35589', face, { border: false })
        k.sign(0, 0, s * 0.028, 0.316, 0.433, 'b', 'transparent', slate, face, {
          font: 'Georgia, serif',
          border: false,
        })
        k.sign(0, -0.332, s * 0.028, 0.735, 0.228, 'Gallery', 'transparent', '#b35589', face, { border: false })
      }
    })
    return true
  },
} satisfies BuildingDetail
